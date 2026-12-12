/**
 * The page change from terishim.com: the next tab wipes up over the current one (a View Transition; the
 * keyframes are in globals.css). Browsers without the API, and reduced motion, just navigate.
 */

let finish: (() => void) | null = null;

/** Call once the new route has rendered. */
export function finishPageWipe(pathname: string) {
  const done = finish;
  if (!done) return;
  finish = null;
  // The browser holds rendering during the swap, so observers and animation frames do not run yet: put the home
  // page on its work list and hide the floating header by hand before the new page is captured.
  setTimeout(() => {
    if (pathname === "/") {
      document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
      document.documentElement.setAttribute("data-rail", "");
    }
    done();
  }, 60);
}

export function wipeTo(push: () => void) {
  if (finish) return; // one at a time
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    push();
    return;
  }
  // from now on the sidebar and cards stay put instead of replaying their entrance on every tab
  document.documentElement.setAttribute("data-swapped", "");
  document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(() => {
          finish = null;
          resolve();
        }, 2000);
        finish = () => {
          clearTimeout(timer);
          resolve();
        };
        push();
      })
  );
}

/** For a nav link: wipe on a plain left click to another page, leave everything else to the browser. */
export function wipeClick(e: React.MouseEvent, pathname: string, href: string, push: (href: string) => void) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if ((href.split("#")[0] || "/") === pathname) return;
  e.preventDefault();
  wipeTo(() => push(href));
}
