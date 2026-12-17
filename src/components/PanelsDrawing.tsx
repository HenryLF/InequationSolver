import { relationTex } from "solver-math/inequation";
import KaTeX from "./KaTeX";
import Side, { SideTag, type SidesProps } from "./Side";

export default function PanelsDrawing({
  left,
  right,
  variable,
  relation,
  bigger,
  biggerLabel,
  smallerLabel,
}: SidesProps) {
  const panel = (name: "left" | "right", tokens: SidesProps["left"]) => {
    const isBigger = name === bigger;
    return (
      <div class="panels__side">
        <SideTag bigger={isBigger} label={isBigger ? biggerLabel : smallerLabel} />
        <div class="panels__panel">
          <Side tokens={tokens} variable={variable} />
        </div>
      </div>
    );
  };

  return (
    <div class="panels">
      {panel("left", left)}
      <KaTeX class="panels__relation" tex={relationTex(relation)} />
      {panel("right", right)}
    </div>
  );
}
