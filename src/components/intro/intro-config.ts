// First-visit intro on the home page.
// Timing here must stay in sync with the "FIRST-VISIT INTRO" block in globals.css:
//   words start at 120ms, 70ms apart, 450ms each (4 words end at ~780ms)
//   lede, timeline + projects fade in at 700ms for 300ms
//   sky clouds condense out of the white page over 0-1200ms, rippling out from the middle (hero-sky.tsx);
//   that part also runs on every later load of the home page

export const INTRO_SESSION_KEY = "intro:seen";
/** Longest we hold the headline hidden while the display font loads. */
export const INTRO_FONT_WAIT_MS = 600;
/** When every intro animation has settled and the hooks can be removed. */
export const INTRO_TOTAL_MS = 1100;

/**
 * Runs in <head> before first paint, so the headline never flashes in ahead of
 * its animation. Plays once per tab session, only on "/", never under reduced
 * motion. States on <html data-intro>: "armed" (hidden, waiting for fonts),
 * "run" (playing), then removed. Works even if the JS bundle is slow, because
 * the headline animation itself is pure CSS.
 */
export const introBootScript = `(function(){try{
var d=document.documentElement,K=${JSON.stringify(INTRO_SESSION_KEY)};
if(location.pathname!=="/")return;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(sessionStorage.getItem(K))return;
sessionStorage.setItem(K,"1");
d.dataset.intro="armed";
var started=false;
function go(){
if(started)return;started=true;
window.__introStart=performance.now();
d.dataset.intro="run";
d.dispatchEvent(new Event("intro:run"));
setTimeout(function(){delete d.dataset.intro;},${INTRO_TOTAL_MS});
}
setTimeout(go,${INTRO_FONT_WAIT_MS});
document.addEventListener("DOMContentLoaded",function(){
var f=getComputedStyle(document.body).getPropertyValue("--font-display").trim();
if(!f||!document.fonts){go();return;}
document.fonts.load("italic 400 96px "+f).then(go,go);
});
}catch(e){}})();`;
