import { getStatus, intervalTex, solutionTex } from "solver-math/inequation";
import { useT } from "../i18n";
import { useSolver } from "../store";
import KaTeX from "./KaTeX";

export default function StatusBanner() {
  const t = useT();
  const lang = useSolver((s) => s.lang);
  const steps = useSolver((s) => s.steps);
  const inequation = steps[steps.length - 1]?.inequation;
  if (inequation === undefined) return null;

  const { variable } = inequation;
  const status = getStatus(inequation);
  switch (status.kind) {
    case "solved": {
      const solution = solutionTex(variable, status.relation, status.value);
      const interval = intervalTex(status.relation, status.value, lang);
      return (
        <p class="status status--solved" role="status">
          {t("status.solved")}{" "}
          <KaTeX tex={`${solution} \\qquad ${variable} \\in ${interval}`} />
        </p>
      );
    }
    case "identity":
      return (
        <p class="status status--identity" role="status">
          {t("status.identity", { variable })}
        </p>
      );
    case "contradiction":
      return (
        <p class="status status--contradiction" role="status">
          {t("status.contradiction")}
        </p>
      );
    case "progress":
      return null;
  }
}
