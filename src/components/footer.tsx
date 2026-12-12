import { DATA } from "@/data/resume";
import PixelGrass from "@/components/pixel-grass";

/** Footer: just the pixel grass hill and its credit. Links live in the sidebar (page-rail.tsx) and the nav. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <PixelGrass>
        <p className="site-footer-credit">Designed + coded by {DATA.name}</p>
      </PixelGrass>
    </footer>
  );
}
