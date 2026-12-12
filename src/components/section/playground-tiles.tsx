import AsciiHover from "./ascii-hover";
import AutoVideo from "./auto-video";
import DeliveryTable from "./delivery-table";
import NeuIntro from "./neu-intro";
import WrappedTile from "./wrapped-tile";
import "./playground-tiles.css";

type Tile = {
  /** What the cursor pill says over the tile. */
  name: string;
  alt: string;
  video: string;
  poster?: string;
  /** Source size: the tile keeps this shape. */
  size: [number, number];
};

const dungaw: Tile = {
  name: "Dungaw, a world clock",
  alt: "Dungaw, a world clock that shows each city as a view out of a window",
  video: "/experiments/dungaw-demo.mp4",
  poster: "/experiments/dungaw-poster.jpg",
  size: [720, 720],
};

/** Two columns, balanced by hand: the last tile of the shorter column stretches to close the bottom edge. */
const COLUMNS: (Tile | "ascii" | "wrapped")[][] = [["wrapped"], [dungaw, "ascii"]];

/**
 * A wall with no gaps, after terishim.com/playground: every tile keeps its own shape, none is a link,
 * and the only information is the name in the cursor pill (a caption on touch screens).
 * The Wrapped story is the exception: it is embedded and takes taps.
 */
export default function PlaygroundTiles() {
  return (
    <div className="pg-wall">
      {COLUMNS.map((column, i) => (
        <div className="pg-column" key={i}>
          {column.map((tile) =>
            tile === "ascii" ? (
              <AsciiHover key="ascii" />
            ) : tile === "wrapped" ? (
              // the one tile you can play with
              <WrappedTile key="wrapped" />
            ) : (
              <figure key={tile.name} className="pg-tile" data-cursor={tile.name} style={{ aspectRatio: tile.size.join(" / ") }}>
                <AutoVideo src={tile.video} poster={tile.poster} label={tile.alt} />
                <figcaption>{tile.name}</figcaption>
              </figure>
            ),
          )}
        </div>
      ))}
      {/* the two wide pieces go last so they don't push the rest down */}
      <DeliveryTable />
      <NeuIntro />
    </div>
  );
}
