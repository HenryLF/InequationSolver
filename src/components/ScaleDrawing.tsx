import { relationTex } from "solver-math/inequation";
import KaTeX from "./KaTeX";
import Side, { SideTag, type SidesProps } from "./Side";

/**
 * A balance scale that leans towards the bigger side. The beam and the two
 * posts carrying the pans are one stretched SVG, drawn for a scale leaning
 * right and mirrored in CSS when it leans left. The pans are centered at 22%
 * and 78% of the width, which is where the posts are drawn.
 */
export default function ScaleDrawing({
  left,
  right,
  variable,
  relation,
  bigger,
  biggerLabel,
  smallerLabel,
}: SidesProps) {
  const sides = [
    { name: "left", tokens: left },
    { name: "right", tokens: right },
  ] as const;

  return (
    <div class={`scale scale--${bigger}`}>
      <div class="scale__pans">
        {sides.map((side) => {
          const isBigger = side.name === bigger;
          return (
            <div
              key={side.name}
              class={`scale__side scale__side--${isBigger ? "bigger" : "smaller"}`}
            >
              <SideTag
                bigger={isBigger}
                label={isBigger ? biggerLabel : smallerLabel}
              />
              <div class="scale__pan">
                <Side tokens={side.tokens} variable={variable} />
              </div>
            </div>
          );
        })}
        <KaTeX class="scale__relation" tex={relationTex(relation)} />
      </div>
      <svg
        class="scale__beam"
        viewBox="0 0 100 56"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line class="scale__post" x1="22" y1="0" x2="22" y2="14" />
        <line class="scale__post" x1="78" y1="28" x2="78" y2="42" />
        <line class="scale__bar" x1="14" y1="10" x2="86" y2="46" />
      </svg>
      <div class="scale__stand" />
    </div>
  );
}
