import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

/** Naya's console type pair, loaded only for the specimen block (not the site's own fonts). */
export const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", preload: false });
export const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", preload: false });
