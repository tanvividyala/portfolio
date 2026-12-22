#!/usr/bin/env python3
"""Turn the notes the Obsidian Digital Garden plugin publishes into garden.json.

The plugin commits each note to src/site/notes/ with JSON frontmatter (your own
properties are nested under "dg-note-properties") and each embedded image to
src/site/img/user/. This reads the notes and writes one file the garden page
can load. Standard library only.
"""
import argparse
import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMAGE_EXT = (".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg")

FRONTMATTER = re.compile(r"\A---\n(.*?)\n---\n?", re.S)
MD_IMAGE = re.compile(r"!\[([^\]]*)\]\(([^)\s]+)\)")
BARE_URL = re.compile(r"\Ahttps?://\S+\Z")


def image_url(value):
    """Map an image reference from a note to a site-root-relative (or remote) URL."""
    if not value:
        return None
    value = str(value).strip().strip("!").strip("[]").split("|")[0].rstrip("\\")
    if re.match(r"https?://", value):
        return value
    value = urllib.parse.unquote(value)
    if not value.lower().endswith(IMAGE_EXT):
        return None
    value = value.lstrip("/")
    for prefix in ("src/site/", "img/user/"):
        if value.startswith(prefix):
            value = value[len(prefix):]
    return "src/site/img/user/" + urllib.parse.quote(value)


def inline(text):
    """Inline markdown on already-escaped text."""
    codes = []

    def stash(markup):
        codes.append(markup)
        return f"\x00{len(codes) - 1}\x00"

    text = re.sub(r"`([^`]+)`", lambda m: stash(f"<code>{m[1]}</code>"), text)
    # [[path\|alias]] links between notes: keep the readable part only.
    text = re.sub(r"\[\[([^\]]+)\]\]", lambda m: re.split(r"\\?\|", m[1])[-1].split("/")[-1], text)

    def link(label, url):
        return stash(f'<a href="{url}" target="_blank" rel="noopener">{label}</a>')

    text = re.sub(r"\[([^\]]*)\]\(((?:https?://|mailto:)[^)\s]+)\)", lambda m: link(m[1], m[2]), text)
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"https?://[^\s<]+[^\s<.,)]", lambda m: link(m[0], m[0]), text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\w)[*_](?!\s)(.+?)(?<!\s)[*_](?!\w)", r"<em>\1</em>", text)
    text = re.sub(r"==(.+?)==", r"<mark>\1</mark>", text)
    while "\x00" in text:
        text = re.sub("\x00(\\d+)\x00", lambda m: codes[int(m[1])], text)
    return text


def to_html(markdown):
    """A small markdown subset. Raw HTML is always escaped."""
    out = []
    for block in re.split(r"\n\s*\n", markdown.strip()):
        lines = block.split("\n")
        if not block.strip():
            continue
        if all(line.lstrip().startswith(">") for line in lines):
            inner = "\n".join(re.sub(r"^\s*> ?", "", line) for line in lines)
            out.append(f"<blockquote>{to_html(inner)}</blockquote>")
        elif all(re.match(r"\s*([-*+]|\d+\.)\s", line) for line in lines):
            tag = "ol" if re.match(r"\s*\d", lines[0]) else "ul"
            marker = r"^\s*([-*+]|\d+\.)\s+"
            stripped = [html.escape(re.sub(marker, "", line)) for line in lines]
            items = "".join(f"<li>{inline(line)}</li>" for line in stripped)
            out.append(f"<{tag}>{items}</{tag}>")
        elif len(lines) == 1 and re.match(r"#{1,6}\s", block):
            out.append(f"<h3>{inline(html.escape(block.lstrip('# ')))}</h3>")
        else:
            out.append("<p>" + "<br>".join(inline(html.escape(line)) for line in lines) + "</p>")
    return "".join(out)


def plain(markdown):
    """Text for card faces and search."""
    text = re.sub(r"\[\[([^\]]+)\]\]", lambda m: re.split(r"\\?\|", m[1])[-1], markdown)
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"^\s*(>|#{1,6}|[-*+])\s?", "", text, flags=re.M)
    text = re.sub(r"(\*\*|==|`)", "", text)
    return text.strip()


def youtube_id(url):
    match = re.search(r"(?:youtube\.com/(?:watch\?(?:.*&)?v=|shorts/|embed/)|youtu\.be/)([\w-]{11})", url or "")
    return match[1] if match else None


SONG_URL = re.compile(
    r"https?://(open\.spotify\.com/(intl-\w+/)?(track|album)/|music\.apple\.com/|music\.youtube\.com/"
    r"|(www\.|on\.)?soundcloud\.com/|[\w-]+\.bandcamp\.com/(track|album)/)"
)


def link_type(url):
    if SONG_URL.match(url):
        return "song"
    return "video" if youtube_id(url) else "link"


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; garden-builder)"})
    with urllib.request.urlopen(request, timeout=10) as response:
        return response.read(400_000).decode("utf-8", "replace")


def preview(url):
    """Best-effort title and picture for a saved link."""
    try:
        video = youtube_id(url)
        if video:
            data = json.loads(fetch("https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(url, safe="")))
            return {"title": data.get("title"), "image": f"https://i.ytimg.com/vi/{video}/hqdefault.jpg"}
        page = fetch(url)
        meta = {}
        for tag in re.findall(r"<meta\b[^>]*>", page, re.I):
            attrs = {k.lower(): v for k, _, v in re.findall(r"""([\w:-]+)\s*=\s*(["'])(.*?)\2""", tag, re.S)}
            key = attrs.get("property") or attrs.get("name")
            if key and attrs.get("content"):
                meta.setdefault(key.lower(), html.unescape(attrs["content"]))
        title = re.search(r"<title[^>]*>(.*?)</title>", page, re.I | re.S)
        picture = meta.get("og:image") or meta.get("twitter:image")
        return {
            "title": meta.get("og:title") or (html.unescape(title[1]).strip() if title else None),
            "image": urllib.parse.urljoin(url, picture) if picture else None,
        }
    except Exception as error:  # a dead link must not break the build
        print(f"  no preview for {url}: {error}")
        return {}


def find_chrome():
    mac = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    for name in (os.environ.get("CHROME"), "google-chrome", "chromium", "chromium-browser", mac):
        if name and shutil.which(name):
            return shutil.which(name)
    return None


def screenshot(url, target):
    """Picture of a web page, taken once by headless Chrome. True if the file exists."""
    if target.exists():
        return True
    chrome = find_chrome()
    if not chrome:
        return False
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as profile:  # never the real browser profile
        try:
            subprocess.run(
                [chrome, "--headless=new", "--hide-scrollbars", "--mute-audio", "--no-first-run",
                 f"--user-data-dir={profile}", "--window-size=1200,900", "--force-device-scale-factor=0.6",
                 "--virtual-time-budget=10000", f"--screenshot={target}", url],
                capture_output=True, timeout=45,
            )
        except (subprocess.TimeoutExpired, OSError) as error:
            print(f"  no screenshot for {url}: {type(error).__name__}")
    return target.exists() and target.stat().st_size > 0


def first_commit_date(path):
    result = subprocess.run(
        ["git", "log", "--follow", "--diff-filter=A", "--format=%aI", "--", str(path)],
        cwd=ROOT, capture_output=True, text=True,
    )
    lines = result.stdout.split()
    return lines[-1] if lines else ""


def build_item(path, notes_dir, cache, offline, shots):
    raw = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    match = FRONTMATTER.match(raw)
    if not match:
        return None
    try:
        front = json.loads(match[1])
    except ValueError:
        print(f"  skipped {path.name}: frontmatter is not the plugin's JSON")
        return None
    if not front.get("dg-publish") or front.get("hide"):
        return None

    props = front.get("dg-note-properties") or {}
    body = raw[match.end():]
    body = re.sub(r"%%.*?%%|<(iframe|style|script)\b.*?</\1>", "", body, flags=re.S)
    body = re.sub(r"^\s*\^[\w-]+\s*$|\{ ?#[\w-]+\}", "", body, flags=re.M)

    images = [u for u in (image_url(m[2]) for m in MD_IMAGE.finditer(body)) if u]
    text = MD_IMAGE.sub("", body).strip()

    url = str(props.get("url") or props.get("link") or "").strip()
    if not url and BARE_URL.match(text):
        url, text = text, ""
    if not re.match(r"https?://", url):
        url = ""

    cover = image_url(props.get("cover") or props.get("image"))
    kind = str(props.get("type") or "").lower()
    kind = {"website": "link"}.get(kind, kind)
    if kind not in ("photo", "quote", "link", "note", "video", "song"):
        if url:
            kind = link_type(url)
        # A picture on its own is a photo; a picture with writing is an illustrated note.
        elif cover or (images and not text):
            kind = "photo"
        elif text and all(line.lstrip().startswith(">") for line in text.split("\n") if line.strip()):
            kind = "quote"
        else:
            kind = "note"

    title = str(front.get("title") or props.get("title") or "")
    found = {}
    if url and not (cover and title):
        if url in cache:
            found = cache[url]
        elif not offline:
            found = preview(url)
    # Thumbnail order: a picture embedded in the note, then the site's own preview
    # image (og:image), and for websites only, a screenshot of the page as a last resort.
    image = cover or (images[0] if images else None) or found.get("image")
    if not image and kind == "link":
        shot = shots / f"{hashlib.sha1(url.encode()).hexdigest()[:12]}.jpg"
        if shot.exists() or (not offline and screenshot(url, shot)):
            image = shot.relative_to(ROOT).as_posix()
    if not title:
        title = found.get("title") or ("" if path.stem.lower().startswith("untitled") else path.stem)

    tags = front.get("tags") or []
    return {
        "id": path.relative_to(notes_dir).with_suffix("").as_posix(),
        "type": kind,
        "title": title,
        "text": plain(text),
        "html": to_html(text),
        "url": url,
        "image": image,
        "images": images if len(images) > 1 else [],
        "by": str(props.get("by") or props.get("author") or ""),
        "tags": [str(t).lstrip("#") for t in tags if t != "gardenEntry"],
        "date": str(props.get("date") or front.get("created") or first_commit_date(path) or front.get("updated") or ""),
        "pinned": bool(front.get("pinned")),
        # Only remembered so the next build need not fetch the link again.
        "preview": found if url else {},
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--notes", default="src/site/notes")
    parser.add_argument("--out", default="garden/garden.json")
    parser.add_argument("--offline", action="store_true", help="do not fetch link previews")
    args = parser.parse_args()

    notes_dir = ROOT / args.notes
    out = ROOT / args.out
    cache = {}
    if out.exists():
        for item in json.loads(out.read_text(encoding="utf-8")):
            if item.get("preview"):
                cache[item["url"]] = item["preview"]

    # One folder of screenshots per output file: garden.json -> garden-previews/.
    shots = out.parent / f"{out.stem}-previews"
    items = []
    for path in sorted(notes_dir.rglob("*.md")):
        item = build_item(path, notes_dir, cache, args.offline, shots)
        if item:
            items.append(item)
    items.sort(key=lambda i: (i["pinned"], i["date"]), reverse=True)

    # Drop screenshots of links that have been removed.
    used = {item["image"] for item in items}
    for shot in shots.glob("*.jpg"):
        if shot.relative_to(ROOT).as_posix() not in used:
            shot.unlink()

    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(items, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(items)} items -> {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
