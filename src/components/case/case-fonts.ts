import { Homemade_Apple, IBM_Plex_Mono, IBM_Plex_Sans, Inter, Newsreader } from "next/font/google";

/** Naya's console type pair, loaded only for the specimen block (not the site's own fonts). */
export const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", preload: false });
export const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", preload: false });

/** Himmel's trio (handwriting, storyteller, utility), also only for the specimen block. */
export const himmelScript = Homemade_Apple({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
export const himmelSerif = Newsreader({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], display: "swap", preload: false });
export const himmelSans = Inter({ subsets: ["latin"], weight: ["400", "500"], display: "swap", preload: false });
