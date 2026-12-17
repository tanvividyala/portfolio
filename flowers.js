// Retro flower motifs — the same four-petal bloom that plays on the TV logo's
// screen, scattered down the page gutters. They drift and spin on their own,
// speed up when you point at one, and burst into petals when you click.
// Purely decorative: hidden from assistive tech and out of the tab order.

const SCHEME_COUNT = 4;

// Outlines wobble a little, as if drawn by hand. Each petal differs slightly.
const PETAL_STACKS = [
  `
  <path class="flower__l1" d="M0.0 0.2 L1.7 -2.8 L3.5 -5.5 L5.5 -8.2 L7.3 -10.9 L9.3 -13.5 L11.1 -16.3 L13.0 -18.9 L14.0 -21.0 L15.2 -23.0 L15.9 -25.2 L16.5 -27.6 L16.3 -29.9 L15.4 -32.1 L14.8 -34.4 L13.8 -36.5 L12.3 -38.4 L10.7 -40.0 L8.6 -41.1 L6.5 -42.0 L4.5 -42.9 L2.2 -43.4 L0.0 -43.9 L-2.3 -43.9 L-4.6 -43.4 L-6.8 -42.7 L-8.8 -41.4 L-10.8 -40.2 L-12.4 -38.4 L-13.9 -36.6 L-14.8 -34.4 L-15.4 -32.2 L-15.5 -29.8 L-15.5 -27.6 L-15.7 -25.3 L-15.3 -23.0 L-14.5 -20.8 L-13.2 -18.8 L-11.2 -16.2 L-9.3 -13.5 L-7.6 -10.7 L-5.8 -8.0 L-4.2 -5.1 L-2.1 -2.6Z"/>
  <path class="flower__l2" d="M-0.0 0.1 L1.8 -2.7 L3.4 -5.4 L5.5 -8.0 L7.7 -10.4 L9.5 -13.0 L10.4 -14.4 L10.7 -16.1 L10.8 -17.7 L11.2 -19.3 L11.2 -20.9 L10.7 -22.5 L10.0 -23.9 L9.2 -25.3 L8.5 -26.8 L7.5 -28.0 L6.2 -29.0 L4.8 -29.9 L3.2 -30.4 L1.6 -30.6 L0.0 -31.0 L-1.6 -30.7 L-3.3 -30.5 L-4.7 -29.7 L-6.0 -28.7 L-7.3 -27.8 L-8.3 -26.6 L-9.5 -25.5 L-10.2 -24.0 L-10.8 -22.5 L-11.0 -20.9 L-11.2 -19.3 L-11.4 -17.6 L-11.0 -16.0 L-10.2 -14.5 L-9.3 -13.1 L-7.1 -10.7 L-5.3 -8.1 L-3.6 -5.3 L-1.8 -2.7Z"/>
  <path class="flower__l3" d="M0.0 0.0 L2.2 -2.8 L4.3 -5.6 L6.1 -8.7 L6.5 -9.6 L6.9 -10.6 L7.1 -11.6 L7.3 -12.7 L7.1 -13.7 L6.9 -14.7 L6.6 -15.8 L6.3 -16.8 L5.9 -17.8 L5.0 -18.5 L4.1 -19.1 L3.2 -19.7 L2.1 -20.0 L1.1 -20.2 L0.0 -20.3 L-1.0 -20.0 L-2.0 -19.7 L-3.0 -19.4 L-4.1 -19.1 L-5.0 -18.5 L-5.6 -17.6 L-6.4 -16.8 L-7.0 -15.9 L-7.4 -14.9 L-7.4 -13.8 L-7.2 -12.7 L-7.0 -11.7 L-7.0 -10.6 L-6.5 -9.6 L-6.0 -8.7 L-3.9 -5.9 L-2.0 -2.9Z"/>
  <path class="flower__l4" d="M0.0 -0.0 L1.8 -2.7 L3.5 -5.4 L3.9 -5.9 L4.3 -6.4 L4.6 -7.0 L4.6 -7.7 L4.4 -8.4 L4.5 -9.0 L4.2 -9.7 L3.8 -10.2 L3.3 -10.6 L2.9 -11.1 L2.3 -11.4 L1.9 -11.8 L1.3 -12.1 L0.6 -12.3 L0.0 -12.2 L-0.7 -12.4 L-1.4 -12.4 L-2.0 -12.1 L-2.5 -11.6 L-2.9 -11.1 L-3.4 -10.7 L-3.7 -10.1 L-4.0 -9.6 L-4.1 -9.0 L-4.4 -8.4 L-4.6 -7.7 L-4.7 -7.0 L-4.3 -6.4 L-4.1 -5.8 L-3.7 -5.3 L-1.9 -2.6Z"/>`,
  `
  <path class="flower__l1" d="M0.0 0.1 L2.2 -2.5 L4.0 -5.2 L5.8 -8.0 L7.4 -10.9 L9.1 -13.7 L11.1 -16.3 L13.2 -18.8 L14.2 -20.9 L15.2 -23.0 L15.8 -25.2 L16.1 -27.6 L16.0 -29.9 L15.9 -32.3 L15.2 -34.6 L13.9 -36.6 L12.4 -38.4 L10.5 -39.8 L8.7 -41.2 L6.7 -42.4 L4.5 -43.1 L2.3 -43.8 L0.0 -44.0 L-2.3 -43.7 L-4.5 -43.2 L-6.7 -42.5 L-9.0 -41.7 L-10.9 -40.3 L-12.5 -38.5 L-13.8 -36.6 L-14.5 -34.3 L-15.6 -32.2 L-15.8 -29.9 L-16.1 -27.6 L-15.6 -25.3 L-14.8 -23.1 L-14.0 -21.0 L-12.8 -19.0 L-11.2 -16.2 L-9.6 -13.3 L-7.6 -10.7 L-5.6 -8.1 L-3.8 -5.4 L-2.0 -2.6Z"/>
  <path class="flower__l2" d="M-0.0 0.4 L2.1 -2.4 L3.8 -5.2 L5.6 -7.9 L7.2 -10.7 L9.2 -13.2 L9.9 -14.7 L10.5 -16.1 L10.9 -17.7 L11.1 -19.3 L11.1 -20.9 L10.9 -22.5 L10.5 -24.2 L9.7 -25.6 L8.6 -26.8 L7.5 -28.0 L6.3 -29.1 L4.8 -30.0 L3.2 -30.4 L1.6 -30.7 L0.0 -30.4 L-1.6 -30.3 L-3.2 -30.2 L-4.7 -29.7 L-6.2 -29.0 L-7.5 -28.0 L-8.6 -26.9 L-9.6 -25.6 L-10.5 -24.1 L-11.2 -22.6 L-11.4 -21.0 L-11.1 -19.3 L-10.6 -17.7 L-10.3 -16.2 L-10.0 -14.6 L-9.0 -13.3 L-7.3 -10.6 L-5.4 -8.0 L-3.6 -5.3 L-2.0 -2.5Z"/>
  <path class="flower__l3" d="M0.0 0.1 L2.1 -2.9 L4.2 -5.7 L6.0 -8.7 L6.6 -9.6 L7.0 -10.6 L7.4 -11.6 L7.3 -12.7 L7.1 -13.7 L6.9 -14.7 L6.8 -15.8 L6.4 -16.8 L5.7 -17.7 L4.8 -18.3 L4.1 -19.1 L3.2 -19.7 L2.1 -20.0 L1.1 -20.3 L0.0 -20.2 L-1.0 -19.9 L-2.1 -19.8 L-3.1 -19.5 L-4.0 -19.0 L-4.8 -18.3 L-5.6 -17.6 L-6.4 -16.8 L-7.0 -15.9 L-7.4 -14.9 L-7.5 -13.8 L-7.2 -12.7 L-7.3 -11.6 L-7.0 -10.6 L-6.4 -9.7 L-5.9 -8.8 L-3.9 -5.9 L-2.0 -2.9Z"/>
  <path class="flower__l4" d="M0.0 0.1 L1.8 -2.6 L3.7 -5.3 L4.0 -5.9 L4.2 -6.5 L4.2 -7.1 L4.4 -7.7 L4.5 -8.4 L4.5 -9.0 L4.3 -9.7 L3.8 -10.2 L3.5 -10.8 L3.1 -11.3 L2.5 -11.7 L1.9 -11.9 L1.2 -12.0 L0.6 -12.1 L0.0 -12.3 L-0.7 -12.4 L-1.3 -12.2 L-1.9 -11.9 L-2.5 -11.6 L-3.1 -11.3 L-3.6 -10.8 L-3.8 -10.2 L-3.9 -9.5 L-4.2 -9.0 L-4.3 -8.4 L-4.5 -7.7 L-4.3 -7.1 L-4.2 -6.5 L-4.1 -5.8 L-3.8 -5.2 L-1.9 -2.6Z"/>`,
  `
  <path class="flower__l1" d="M-0.0 -0.1 L1.7 -2.8 L3.8 -5.4 L5.5 -8.1 L7.6 -10.7 L9.0 -13.7 L10.9 -16.4 L13.0 -18.9 L14.3 -20.8 L15.6 -22.9 L16.2 -25.2 L16.3 -27.6 L16.1 -29.9 L15.5 -32.2 L14.6 -34.3 L13.6 -36.4 L12.4 -38.4 L10.6 -40.0 L8.5 -41.0 L6.6 -42.2 L4.6 -43.2 L2.3 -43.8 L0.0 -44.2 L-2.3 -44.0 L-4.6 -43.5 L-6.8 -42.6 L-8.9 -41.5 L-10.6 -40.0 L-12.6 -38.6 L-13.7 -36.5 L-14.5 -34.3 L-15.2 -32.1 L-15.5 -29.8 L-15.7 -27.6 L-15.7 -25.3 L-15.0 -23.1 L-14.3 -20.8 L-13.1 -18.9 L-11.4 -16.1 L-9.7 -13.3 L-7.7 -10.6 L-6.0 -7.8 L-3.9 -5.3 L-1.9 -2.7Z"/>
  <path class="flower__l2" d="M0.0 -0.3 L1.7 -2.7 L3.7 -5.3 L5.6 -7.8 L7.5 -10.5 L9.1 -13.2 L10.2 -14.5 L10.7 -16.1 L11.2 -17.7 L11.1 -19.3 L11.0 -20.9 L10.5 -22.4 L10.1 -24.0 L9.5 -25.5 L8.4 -26.7 L7.4 -28.0 L6.0 -28.8 L4.7 -29.8 L3.2 -30.5 L1.7 -30.9 L0.0 -31.1 L-1.6 -30.7 L-3.2 -30.2 L-4.7 -29.6 L-6.1 -28.9 L-7.3 -27.9 L-8.4 -26.6 L-9.3 -25.4 L-10.1 -24.0 L-10.8 -22.5 L-11.4 -21.0 L-11.5 -19.3 L-11.3 -17.6 L-10.6 -16.1 L-10.1 -14.5 L-9.4 -13.1 L-7.5 -10.4 L-5.5 -8.0 L-3.4 -5.4 L-1.7 -2.8Z"/>
  <path class="flower__l3" d="M0.0 0.3 L2.1 -2.8 L4.1 -5.7 L6.1 -8.7 L6.4 -9.7 L6.8 -10.7 L7.3 -11.6 L7.3 -12.7 L7.2 -13.7 L6.9 -14.7 L6.7 -15.8 L6.5 -16.9 L5.7 -17.7 L4.9 -18.4 L4.1 -19.1 L3.1 -19.6 L2.1 -20.1 L1.0 -20.0 L0.0 -20.1 L-1.0 -20.0 L-2.1 -19.8 L-3.1 -19.6 L-4.1 -19.1 L-4.9 -18.4 L-5.6 -17.6 L-6.2 -16.7 L-6.9 -15.9 L-7.2 -14.8 L-7.3 -13.7 L-7.1 -12.7 L-6.9 -11.7 L-6.8 -10.6 L-6.7 -9.6 L-6.2 -8.6 L-4.1 -5.7 L-1.9 -2.9Z"/>
  <path class="flower__l4" d="M0.0 0.0 L2.0 -2.5 L3.8 -5.2 L4.1 -5.8 L4.2 -6.4 L4.4 -7.1 L4.5 -7.7 L4.3 -8.4 L4.2 -9.0 L4.0 -9.6 L3.7 -10.2 L3.5 -10.8 L3.1 -11.3 L2.5 -11.6 L1.9 -11.9 L1.3 -12.2 L0.7 -12.4 L0.0 -12.2 L-0.6 -12.2 L-1.3 -12.0 L-1.9 -11.9 L-2.5 -11.7 L-3.0 -11.2 L-3.4 -10.7 L-3.9 -10.2 L-4.3 -9.7 L-4.6 -9.1 L-4.5 -8.4 L-4.3 -7.7 L-4.4 -7.1 L-4.2 -6.4 L-4.0 -5.8 L-3.6 -5.3 L-1.7 -2.7Z"/>`,
  `
  <path class="flower__l1" d="M-0.0 -0.2 L2.0 -2.6 L4.0 -5.2 L5.8 -7.9 L7.8 -10.6 L9.3 -13.5 L11.3 -16.1 L13.3 -18.8 L14.3 -20.8 L15.3 -23.0 L15.7 -25.3 L15.7 -27.6 L15.3 -29.8 L15.3 -32.1 L14.7 -34.3 L13.6 -36.4 L12.3 -38.4 L10.6 -40.0 L8.8 -41.4 L6.8 -42.6 L4.7 -43.9 L2.4 -44.3 L0.0 -44.4 L-2.3 -43.9 L-4.6 -43.3 L-6.5 -42.0 L-8.7 -41.2 L-10.6 -40.0 L-12.1 -38.2 L-13.4 -36.3 L-14.3 -34.2 L-15.2 -32.1 L-15.9 -29.9 L-16.2 -27.6 L-16.1 -25.2 L-15.7 -22.9 L-14.4 -20.8 L-13.1 -18.9 L-11.4 -16.1 L-9.4 -13.5 L-7.7 -10.7 L-5.6 -8.1 L-3.6 -5.5 L-1.4 -3.0Z"/>
  <path class="flower__l2" d="M0.0 -0.4 L1.8 -2.7 L3.5 -5.4 L5.5 -8.0 L7.2 -10.7 L9.1 -13.3 L10.0 -14.6 L10.6 -16.1 L11.5 -17.6 L11.5 -19.3 L11.3 -20.9 L10.8 -22.5 L10.1 -24.0 L9.4 -25.4 L8.6 -26.8 L7.4 -27.9 L6.0 -28.7 L4.6 -29.6 L3.2 -30.1 L1.6 -30.6 L0.0 -31.0 L-1.6 -30.8 L-3.2 -30.3 L-4.8 -29.9 L-6.2 -29.0 L-7.6 -28.2 L-8.7 -26.9 L-9.3 -25.3 L-10.1 -24.0 L-10.6 -22.5 L-10.8 -20.9 L-11.4 -19.3 L-11.1 -17.7 L-10.7 -16.1 L-10.2 -14.5 L-9.2 -13.2 L-7.6 -10.4 L-5.9 -7.7 L-3.8 -5.2 L-1.7 -2.7Z"/>
  <path class="flower__l3" d="M0.0 -0.1 L2.0 -2.9 L4.2 -5.6 L6.2 -8.6 L6.6 -9.6 L6.9 -10.6 L7.3 -11.6 L7.3 -12.7 L7.2 -13.7 L7.0 -14.8 L6.5 -15.7 L6.1 -16.7 L5.7 -17.7 L5.0 -18.5 L4.1 -19.2 L3.1 -19.6 L2.2 -20.1 L1.1 -20.4 L0.0 -20.4 L-1.0 -20.0 L-2.0 -19.6 L-3.1 -19.4 L-4.0 -19.0 L-4.9 -18.4 L-5.6 -17.6 L-6.2 -16.7 L-6.8 -15.8 L-7.3 -14.9 L-7.6 -13.8 L-7.5 -12.7 L-7.2 -11.6 L-6.8 -10.7 L-6.4 -9.7 L-6.1 -8.6 L-4.0 -5.8 L-2.0 -2.9Z"/>
  <path class="flower__l4" d="M0.0 0.0 L2.0 -2.6 L3.8 -5.2 L4.0 -5.9 L4.3 -6.4 L4.4 -7.1 L4.4 -7.7 L4.4 -8.4 L4.2 -9.0 L4.0 -9.6 L3.8 -10.2 L3.5 -10.8 L3.0 -11.2 L2.5 -11.6 L1.9 -12.0 L1.3 -12.3 L0.7 -12.3 L0.0 -12.2 L-0.6 -12.2 L-1.3 -12.0 L-1.9 -11.9 L-2.4 -11.5 L-2.9 -11.1 L-3.4 -10.7 L-3.9 -10.3 L-4.3 -9.7 L-4.5 -9.0 L-4.5 -8.4 L-4.4 -7.7 L-4.4 -7.1 L-4.3 -6.4 L-4.0 -5.8 L-3.5 -5.4 L-1.7 -2.7Z"/>`,
];

const FLOWER_SVG = `
  <svg class="flower__svg" viewBox="-46 -46 92 92" aria-hidden="true" focusable="false">
    <g transform="rotate(0)">${PETAL_STACKS[0]}</g>
    <g transform="rotate(90)">${PETAL_STACKS[1]}</g>
    <g transform="rotate(180)">${PETAL_STACKS[2]}</g>
    <g transform="rotate(270)">${PETAL_STACKS[3]}</g>
    <path class="flower__ring" d="M7.1 -0.0 L6.9 0.9 L6.4 1.7 L6.2 2.6 L5.8 3.4 L5.6 4.3 L5.0 5.0 L4.4 5.8 L3.6 6.2 L2.7 6.5 L1.9 7.0 L0.9 7.2 L0.0 7.2 L-0.9 7.1 L-1.9 6.9 L-2.7 6.5 L-3.4 5.9 L-4.0 5.3 L-4.8 4.8 L-5.6 4.3 L-6.0 3.4 L-6.4 2.6 L-6.5 1.8 L-6.7 0.9 L-6.9 0.0 L-7.1 -0.9 L-7.0 -1.9 L-6.8 -2.8 L-6.3 -3.6 L-5.6 -4.3 L-4.8 -4.8 L-4.1 -5.4 L-3.5 -6.1 L-2.7 -6.5 L-1.8 -6.7 L-0.9 -6.8 L-0.0 -6.8 L0.9 -6.7 L1.8 -6.8 L2.7 -6.5 L3.6 -6.2 L4.4 -5.8 L5.0 -5.0 L5.6 -4.3 L6.2 -3.6 L6.4 -2.7 L6.7 -1.8 L7.1 -0.9Z"/>
    <path class="flower__eye" d="M4.4 0.0 L4.4 0.6 L4.1 1.1 L3.9 1.6 L3.6 2.1 L3.4 2.6 L3.0 3.0 L2.6 3.4 L2.3 4.0 L1.8 4.3 L1.2 4.3 L0.6 4.3 L0.0 4.5 L-0.6 4.4 L-1.2 4.4 L-1.7 4.1 L-2.2 3.8 L-2.7 3.5 L-3.0 3.0 L-3.3 2.5 L-3.7 2.1 L-3.9 1.6 L-4.3 1.1 L-4.4 0.6 L-4.3 0.0 L-4.3 -0.6 L-4.3 -1.1 L-4.2 -1.7 L-3.9 -2.3 L-3.6 -2.8 L-3.1 -3.1 L-2.7 -3.5 L-2.1 -3.7 L-1.6 -3.9 L-1.1 -4.1 L-0.6 -4.2 L-0.0 -4.3 L0.6 -4.2 L1.1 -4.0 L1.6 -3.9 L2.2 -3.8 L2.7 -3.5 L3.2 -3.2 L3.7 -2.8 L4.0 -2.3 L4.2 -1.7 L4.2 -1.1 L4.2 -0.6Z"/>
  </svg>`;

// A flatter, single-layer version of the same petal for the experience-list
// markers — a bullet point, not a centrepiece, so it skips the nested rings.
const MARKER_SVG = `
  <svg class="marker__svg" viewBox="-46 -46 92 92" aria-hidden="true" focusable="false">
    <path class="marker__petal" transform="rotate(0)" d="M0.0 0.4 L3.6 -4.5 L6.3 -9.6 L9.6 -14.3 L12.2 -19.5 L13.9 -21.1 L14.8 -23.1 L15.7 -25.3 L16.0 -27.6 L15.6 -29.9 L15.6 -32.2 L15.5 -34.7 L14.3 -36.8 L12.6 -38.6 L10.2 -39.4 L8.4 -40.8 L6.6 -42.1 L4.5 -42.9 L2.2 -43.1 L0.0 -43.5 L-2.3 -43.5 L-4.6 -43.3 L-6.9 -42.9 L-9.1 -41.8 L-10.7 -40.0 L-12.5 -38.5 L-13.6 -36.4 L-15.0 -34.5 L-15.7 -32.2 L-15.4 -29.8 L-14.9 -27.6 L-15.4 -25.3 L-15.4 -22.9 L-14.5 -20.8 L-13.5 -18.6 L-10.3 -13.8 L-6.7 -9.3 L-3.5 -4.6Z"/>
    <path class="marker__petal" transform="rotate(90)" d="M0.0 0.3 L3.7 -4.4 L7.3 -8.9 L10.3 -13.8 L13.0 -18.9 L14.6 -20.7 L15.4 -22.9 L15.6 -25.3 L15.3 -27.6 L15.1 -29.8 L14.6 -31.9 L14.6 -34.3 L14.0 -36.7 L12.7 -38.7 L10.7 -40.0 L8.7 -41.3 L6.8 -42.6 L4.7 -43.6 L2.4 -44.6 L0.0 -44.0 L-2.2 -43.3 L-4.5 -42.9 L-6.5 -41.9 L-8.8 -41.3 L-10.5 -39.8 L-12.4 -38.4 L-13.2 -36.2 L-15.2 -34.6 L-16.5 -32.4 L-17.0 -30.0 L-16.0 -27.6 L-15.3 -25.3 L-14.9 -23.1 L-13.7 -21.2 L-13.0 -19.0 L-9.6 -14.3 L-6.5 -9.5 L-3.0 -4.9Z"/>
    <path class="marker__petal" transform="rotate(180)" d="M0.0 0.2 L3.1 -4.9 L6.6 -9.4 L9.6 -14.3 L13.8 -18.4 L14.9 -20.6 L15.9 -22.8 L15.9 -25.2 L15.4 -27.6 L15.9 -29.9 L15.2 -32.1 L14.3 -34.2 L12.8 -35.9 L11.6 -37.7 L10.4 -39.7 L9.0 -41.8 L7.0 -43.1 L4.8 -44.1 L2.3 -43.8 L0.0 -44.0 L-2.3 -44.0 L-4.8 -44.0 L-6.9 -42.7 L-8.5 -41.0 L-9.8 -39.0 L-11.7 -37.8 L-13.7 -36.5 L-14.8 -34.4 L-15.8 -32.3 L-16.0 -29.9 L-15.8 -27.6 L-16.7 -25.1 L-16.1 -22.7 L-14.4 -20.8 L-13.0 -19.0 L-9.1 -14.7 L-5.9 -9.9 L-3.1 -4.9Z"/>
    <path class="marker__petal" transform="rotate(270)" d="M0.0 0.7 L3.7 -4.4 L6.2 -9.7 L9.4 -14.5 L13.1 -18.9 L14.1 -21.0 L15.2 -23.0 L15.1 -25.4 L15.6 -27.6 L15.8 -29.9 L16.3 -32.4 L15.0 -34.5 L13.7 -36.5 L12.1 -38.2 L10.8 -40.2 L9.0 -41.7 L6.7 -42.4 L4.5 -42.9 L2.2 -43.3 L0.0 -43.3 L-2.2 -43.2 L-4.6 -43.3 L-6.8 -42.6 L-8.7 -41.3 L-10.7 -40.0 L-12.3 -38.3 L-14.5 -37.0 L-15.1 -34.6 L-15.4 -32.2 L-15.4 -29.8 L-15.5 -27.6 L-15.6 -25.3 L-15.0 -23.1 L-14.1 -21.0 L-12.8 -19.0 L-9.4 -14.5 L-6.8 -9.3 L-4.1 -4.1Z"/>
    <path class="marker__eye" d="M6.1 -0.0 L5.9 0.8 L5.7 1.5 L5.2 2.2 L4.9 2.8 L4.5 3.5 L4.3 4.3 L3.7 4.8 L3.0 5.2 L2.2 5.4 L1.5 5.7 L0.8 6.0 L0.0 6.5 L-0.8 6.3 L-1.6 6.0 L-2.3 5.7 L-3.0 5.2 L-3.5 4.6 L-4.2 4.2 L-4.6 3.5 L-4.9 2.9 L-5.4 2.2 L-5.5 1.5 L-5.5 0.7 L-5.9 0.0 L-5.8 -0.8 L-6.0 -1.6 L-6.0 -2.5 L-5.7 -3.3 L-5.0 -3.9 L-4.3 -4.3 L-3.6 -4.7 L-3.0 -5.2 L-2.2 -5.4 L-1.6 -5.9 L-0.8 -5.8 L-0.0 -5.8 L0.7 -5.3 L1.5 -5.6 L2.2 -5.2 L3.0 -5.3 L3.8 -4.9 L4.4 -4.4 L5.0 -3.8 L5.1 -3.0 L5.5 -2.3 L5.9 -1.6 L6.2 -0.8Z"/>
  </svg>`;

// side / depth down the page / size in rem / spin + bob seconds.
// Negative delays start each one mid-cycle so they never move in lockstep.
const PLACEMENTS = [
  { side: 'left',  top: '6%',  size: 5.0, spin: 34, bob: 7.4, delay: -1.2 },
  { side: 'right', top: '12%', size: 3.4, spin: 26, bob: 6.1, delay: -3.5 },
  { side: 'left',  top: '22%', size: 3.0, spin: 30, bob: 8.2, delay: -0.4 },
  { side: 'right', top: '30%', size: 5.6, spin: 38, bob: 7.0, delay: -2.6 },
  { side: 'left',  top: '40%', size: 4.2, spin: 28, bob: 6.6, delay: -4.1 },
  { side: 'right', top: '48%', size: 3.2, spin: 33, bob: 7.8, delay: -1.8 },
  { side: 'left',  top: '58%', size: 6.4, spin: 24, bob: 6.9, delay: -3.0 },
  { side: 'right', top: '65%', size: 3.6, spin: 30, bob: 7.1, delay: -2.1 },
  { side: 'left',  top: '74%', size: 4.8, spin: 32, bob: 6.4, delay: -0.7 },
  // `nudge` shifts a bloom in rem: positive moves it inward off its gutter
  // edge, negative pushes it further out. These last two keep clear of the
  // footer's contact rows.
  { side: 'left',  top: '90%', size: 3.0, spin: 36, bob: 6.8, delay: -1.6, nudge: -2.5 },
  { side: 'right', top: 'calc(100% - 9rem)', size: 5.2, spin: 25, bob: 7.3, delay: -0.9, nudge: 6, byTv: true },
];

const field = document.createElement('div');
field.className = 'flower-field';
field.setAttribute('aria-hidden', 'true');

export let tvBloom;

// The percentages above were tuned to one long home page. The home and Projects
// pages are each much shorter, so there they would bunch up. Both keep the old
// distances instead: the first blooms measured from the top, the footer's from
// the bottom, and none in between.
const HOME_TOPS = {
  0: '132px', 1: '264px', 2: '484px', 3: '660px',
  8: 'max(880px, calc(100% - 572px))', 9: 'calc(100% - 220px)', 10: '',
};
const fixedLayout = Boolean(document.querySelector('.intro, .projects-page'));

function plant(i, top) {
  const spot = PLACEMENTS[i];
  const flower = document.createElement('span');
  flower.className = 'flower';
  flower.dataset.side = spot.side;
  flower.dataset.scheme = String(i % SCHEME_COUNT);
  flower.style.cssText = `top:${top};--size:${spot.size}rem;--spin:${spot.spin}s;--bob:${spot.bob}s;--delay:${spot.delay}s;--nudge:${spot.nudge ?? 0}rem`;
  flower.innerHTML = `<span class="flower__bob"><span class="flower__pop">${FLOWER_SVG}</span></span>`;
  flower.addEventListener('click', () => bloom(flower));
  field.append(flower);
  if (spot.byTv) tvBloom = flower; // global.js stands this one beside the TV
  return flower;
}

for (const i of PLACEMENTS.keys()) {
  if (fixedLayout && !(i in HOME_TOPS)) continue;
  plant(i, fixedLayout ? HOME_TOPS[i] : PLACEMENTS[i].top);
}

// The Projects page has a long stretch of empty gutter beside its Research
// section, so one bloom goes on each side of it, placed from where it lands.
const research = document.querySelector('.work-split');
if (research) {
  const left = plant(4, '0px');
  const right = plant(5, '0px');
  const place = () => {
    const top = research.getBoundingClientRect().top + scrollY - field.getBoundingClientRect().top - scrollY;
    left.style.top = `${top + 24}px`;
    right.style.top = `${top + research.offsetHeight * 0.55}px`;
  };
  place();
  addEventListener('load', place);
  addEventListener('resize', place);
  new ResizeObserver(place).observe(document.body);
}

// Pages can opt out of the gutter blooms with <body data-no-flowers>. The empty
// field stays, to hold what the TV throws.
if (document.body.hasAttribute('data-no-flowers')) field.replaceChildren();
document.body.append(field);

// Click a bloom: pop it, throw a ring of petals, and roll to the next palette.
function bloom(flower) {
  flower.classList.remove('is-bloom');
  void flower.offsetWidth; // restart the pop even on a rapid second click
  flower.classList.add('is-bloom');

  const petals = 6;
  for (let i = 0; i < petals; i++) {
    const petal = document.createElement('span');
    petal.className = 'flower-petal';
    petal.style.setProperty('--a', `${(360 / petals) * i + (Math.random() * 24 - 12)}deg`);
    petal.style.setProperty('--d', `${30 + Math.random() * 26}px`);
    petal.addEventListener('animationend', () => petal.remove());
    flower.append(petal);
  }

  const next = (Number(flower.dataset.scheme) + 1) % SCHEME_COUNT;
  flower.dataset.scheme = String(next);
}

// The experience entries are <details> toggles; give each one a bloom for a
// marker so the motif does the work the usual disclosure triangle would.
document.querySelectorAll('.role > .role__line').forEach((summary, i) => {
  const marker = document.createElement('span');
  marker.className = 'role__marker';
  marker.dataset.scheme = String(i % SCHEME_COUNT);
  marker.setAttribute('aria-hidden', 'true');
  marker.innerHTML = MARKER_SVG;
  summary.prepend(marker);
});

// The TV logo is the source of the motif, so clicking it sends a handful of
// blooms drifting up off the screen.
function throwBlooms(siteIcon) {
  for (let i = 0; i < 5; i++) {
    const sprite = document.createElement('span');
    sprite.className = 'flower-sprite';
    sprite.dataset.scheme = String(i % SCHEME_COUNT);
    sprite.innerHTML = FLOWER_SVG;
    sprite.style.left = `${siteIcon.offsetLeft + siteIcon.offsetWidth * (0.2 + Math.random() * 0.55)}px`;
    sprite.style.top = `${siteIcon.offsetTop + siteIcon.offsetHeight * (0.3 + Math.random() * 0.35)}px`;
    sprite.style.setProperty('--size', `${0.9 + Math.random() * 0.9}rem`);
    sprite.style.setProperty('--drift', `${(Math.random() - 0.5) * 100}px`);
    sprite.style.setProperty('--rise', `${100 + Math.random() * 80}px`);
    sprite.style.animationDelay = `${i * 70}ms`;
    sprite.addEventListener('animationend', () => sprite.remove());
    field.append(sprite);
  }
}

document.addEventListener('click', (event) => {
  const siteIcon = event.target.closest('.site-icon');
  if (siteIcon) throwBlooms(siteIcon);
});
