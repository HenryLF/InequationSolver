import { relationTex } from "solver-math/inequation";
import KaTeX from "./KaTeX";
import Side, { type SidesProps } from "./Side";

export default function PanelsDrawing({
  left,
  right,
  variable,
  relation,
}: SidesProps) {
  return (
    <div class="panels">
      <div class="panels__panel">
        <Side tokens={left} variable={variable} />
      </div>
      <KaTeX class="panels__relation" tex={relationTex(relation)} />
      <div class="panels__panel">
        <Side tokens={right} variable={variable} />
      </div>
    </div>
  );
}
