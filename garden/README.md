# The garden

Write in Obsidian, publish with the [Digital Garden plugin](https://community.obsidian.md/plugins/digitalgarden),
and it shows up on `/garden/`.

```
Obsidian → plugin commits src/site/notes/ + src/site/img/user/
         → .github/workflows/garden.yml rebuilds garden/garden.json
         → GitHub Pages publishes
```

## One-time setup

1. Merge this into `main` (the workflow only runs there).
2. In Obsidian, install and enable **Digital Garden**.
3. Create a [fine-grained token](https://github.com/settings/personal-access-tokens/new) limited to this
   repository, with **Contents: read and write** and **Pull requests: read and write**.
4. In the plugin settings, fill in your GitHub username, repo name (`portfolio`) and the token.
   Leave the content base directory empty.

**Don't use "Manage site template → Create PR".** It would add the plugin's own website to this repo.

The token is saved inside your vault (`.obsidian/plugins/digitalgarden/data.json`), so don't sync that
file anywhere public.

## Adding things

Every note needs `dg-publish: true`. Then run **Digital Garden: Publish Single Note** (or use the
publication center). Everything published is public, including in the repo's history.

| To save a… | Put this in the note |
| --- | --- |
| note | just write; pictures can go in too |
| quote | the body as a `> blockquote`; optional `by:` property |
| photo | `![[photo.jpg]]` with no other text (add `type: photo` to keep a caption) |
| website | a `url:` property (or make the whole body the URL); a screenshot of the page and its title are made for you (set `cover:` if a site blocks it) |
| video | a YouTube `url:` |
| song | a Spotify, Apple Music, SoundCloud, Bandcamp or YouTube Music `url:`; optional `by:` for the artist |

```yaml
---
dg-publish: true
url: https://everynoise.com/
tags: [music]        # tags become filters
---
A map of every genre.
```

Other optional properties: `title`, `cover: "[[image.jpg]]"`, `date`, `dg-pinned: true`,
`type:` (`note`, `quote`, `photo`, `website`, `video` or `song`, to override the guess).

The **notes** and **websites** filters read as a plain blog, with each entry written out in full.

## Working on it locally

```bash
python3 scripts/build_garden.py
```

On macOS, if link previews fail with a
certificate error, prefix the command with `SSL_CERT_FILE=/etc/ssl/cert.pem`.
