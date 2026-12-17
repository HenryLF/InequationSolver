import { frac } from "solver-math/fraction";
import {
  allowsEqual,
  biggerSide,
  inequationText,
} from "solver-math/inequation";
import { sideTokens, type Token } from "solver-math/tokens";
import { useT, type MessageKey } from "../i18n";
import { useSolver, type DrawingMode } from "../store";
import PanelsDrawing from "./PanelsDrawing";
import ScaleDrawing from "./ScaleDrawing";
import TokenView from "./TokenView";

const MODES: readonly { mode: DrawingMode; label: MessageKey }[] = [
  { mode: "scale", label: "drawing.scale" },
  { mode: "panels", label: "drawing.panels" },
];

const LEGEND_BOX: Token = {
  kind: "var",
  negative: false,
  fill: frac(1),
  badge: null,
};
const LEGEND_WEIGHT: Token = { ...LEGEND_BOX, kind: "unit" };
const LEGEND_NEGATIVE: Token = { ...LEGEND_WEIGHT, negative: true };

export default function Drawing() {
  const t = useT();
  const steps = useSolver((s) => s.steps);
  const drawingMode = useSolver((s) => s.drawingMode);
  const setDrawingMode = useSolver((s) => s.setDrawingMode);

  const inequation = steps[steps.length - 1]?.inequation;
  if (inequation === undefined) return null;

  const { variable, relation } = inequation;
  const orEqual = allowsEqual(relation);
  const sides = {
    left: sideTokens(inequation.left),
    right: sideTokens(inequation.right),
    variable,
    relation,
    bigger: biggerSide(relation),
    biggerLabel: t(orEqual ? "drawing.biggerOrEqual" : "drawing.bigger"),
    smallerLabel: t(orEqual ? "drawing.smallerOrEqual" : "drawing.smaller"),
  };

  return (
    <section class="drawing">
      <div class="toggle drawing__toggle">
        {MODES.map((m) => (
          <button
            key={m.mode}
            type="button"
            class={`toggle__button${
              m.mode === drawingMode ? " toggle__button--active" : ""
            }`}
            aria-pressed={m.mode === drawingMode}
            onClick={() => setDrawingMode(m.mode)}
          >
            {t(m.label)}
          </button>
        ))}
      </div>
      <div
        class="drawing__canvas"
        role="img"
        aria-label={inequationText(inequation)}
      >
        {drawingMode === "scale" ? (
          <ScaleDrawing {...sides} />
        ) : (
          <PanelsDrawing {...sides} />
        )}
      </div>
      <ul class="drawing__legend">
        <li class="drawing__legend-item">
          <TokenView token={LEGEND_BOX} variable={variable} />= {variable}
        </li>
        <li class="drawing__legend-item">
          <TokenView token={LEGEND_WEIGHT} variable={variable} />= 1
        </li>
        <li class="drawing__legend-item">
          <TokenView token={LEGEND_NEGATIVE} variable={variable} />={" "}
          {t("drawing.negative")}
        </li>
      </ul>
    </section>
  );
}
