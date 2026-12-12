/**
 * The Playground wall: real clips and screens, shown edge to edge. Add an experiment by adding a tile here.
 * `ratio` is the tile's width / height. Phone screens are cropped to 4 / 5 from the top.
 */
export type PlaygroundTile = {
  title: string;
  href: string;
  video?: string;
  poster?: string;
  image?: string;
  ratio: string;
  /** A standalone page under public/: opens in its own tab. */
  external?: boolean;
};

export const PLAYGROUND_TILES: PlaygroundTile[] = [
  {
    title: "Dungaw, a world clock with a view",
    href: "/experiments/dungaw.html",
    video: "/experiments/dungaw-demo.mp4",
    poster: "/experiments/dungaw-poster.jpg",
    ratio: "1 / 1",
    external: true,
  },
  { title: "latag, suggestions", href: "/work/latag", video: "/latag/clip-suggest.mp4", ratio: "8 / 5" },
  { title: "Naya, tracking", href: "/work/naya", image: "/naya/app-track.png", ratio: "4 / 5" },
  { title: "noot, check in", href: "/work/noot", video: "/noot/clip-checkin.mp4", ratio: "8 / 5" },
  { title: "Camiguin Trip, the plan", href: "/work/camiguin-trip", video: "/camiguin/clip-days.mp4", ratio: "8 / 5" },
  { title: "Himmel, recording", href: "/work/himmel", image: "/himmel/record.png", ratio: "4 / 5" },
  { title: "latag, four views", href: "/work/latag", video: "/latag/clip-views.mp4", ratio: "8 / 5" },
  { title: "noot, calendar", href: "/work/noot", video: "/noot/clip-calendar.mp4", ratio: "8 / 5" },
  { title: "Naya, care", href: "/work/naya", image: "/naya/app-care.png", ratio: "4 / 5" },
  { title: "Camiguin Trip, who paid", href: "/work/camiguin-trip", video: "/camiguin/clip-money.mp4", ratio: "8 / 5" },
  { title: "Himmel, postcards", href: "/work/himmel", image: "/himmel/postcards.png", ratio: "4 / 5" },
  { title: "noot, home", href: "/work/noot", video: "/noot/clip-home.mp4", ratio: "8 / 5" },
  { title: "latag, overview", href: "/work/latag", video: "/latag/clip-overview.mp4", ratio: "8 / 5" },
  { title: "Naya, home", href: "/work/naya", image: "/naya/app-home.png", ratio: "4 / 5" },
  { title: "Camiguin Trip, joining", href: "/work/camiguin-trip", video: "/camiguin/clip-join.mp4", ratio: "8 / 5" },
  { title: "Himmel, memorial", href: "/work/himmel", image: "/himmel/memorial.png", ratio: "4 / 5" },
  { title: "noot, profile", href: "/work/noot", video: "/noot/clip-profile.mp4", ratio: "8 / 5" },
  { title: "Naya, learn", href: "/work/naya", image: "/naya/app-learn.png", ratio: "4 / 5" },
];
