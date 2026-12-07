import { DM_Mono, Inter, Just_Me_Again_Down_Here } from "next/font/google";

/* Type used by the Featured Works and Experiments sections (the same faces kushbothra.com uses there):
   handwriting for the small labels, Inter for text, DM Mono for dates and stickers. The big titles use the
   site's own serif. Loaded only where these sections are. */
export const hand = Just_Me_Again_Down_Here({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
export const inter = Inter({ subsets: ["latin"], axes: ["opsz"], display: "swap", preload: false });
export const dmMono = DM_Mono({ subsets: ["latin"], weight: "500", display: "swap", preload: false });
