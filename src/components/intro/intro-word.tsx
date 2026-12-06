import type { CSSProperties, ReactNode } from "react";

interface IntroWordProps {
  /** Position in the headline; drives the stagger. */
  i: number;
  /** Which side the pixel mark sits on and the word grows from. */
  side: "left" | "right";
  children: ReactNode;
}

/**
 * One headline word for the first-visit intro. Static markup only: the
 * animation lives in globals.css and only runs while <html data-intro> is set,
 * so on every other visit this renders as plain text.
 */
export default function IntroWord({ i, side, children }: IntroWordProps) {
  return (
    <span
      className="intro-word"
      data-side={side}
      style={{ "--i": i } as CSSProperties}
    >
      <span className="intro-mark" aria-hidden="true" />
      <span className="intro-text">{children}</span>
    </span>
  );
}
