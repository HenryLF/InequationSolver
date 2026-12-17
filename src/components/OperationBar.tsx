import { useState } from "preact/hooks";
import { MathError } from "solver-math/errors";
import {
  nextStep,
  parseOperation,
  type OperationKind,
} from "solver-math/inequation";
import { errorKey, useT, type MessageKey } from "../i18n";
import { useSolver } from "../store";
import KaTeX from "./KaTeX";

// The fourth operation divides, but is written "× 1/□": dividing by a number
// is multiplying by its inverse.
const KINDS: readonly {
  kind: OperationKind;
  tex: string;
  label: MessageKey;
}[] = [
  { kind: "add", tex: "+", label: "op.add" },
  { kind: "sub", tex: "-", label: "op.sub" },
  { kind: "mul", tex: "\\times", label: "op.mul" },
  { kind: "div", tex: "\\times\\tfrac{1}{\\square}", label: "op.div" },
];

export default function OperationBar() {
  const t = useT();
  const steps = useSolver((s) => s.steps);
  const push = useSolver((s) => s.push);
  const [kind, setKind] = useState<OperationKind>("add");
  const [text, setText] = useState("");
  const [error, setError] = useState<MathError | null>(null);

  const inequation = steps[steps.length - 1]?.inequation;
  if (inequation === undefined) return null;

  const submit = (e: SubmitEvent) => {
    e.preventDefault();
    try {
      const op = parseOperation(kind, text, inequation.variable);
      push(nextStep(inequation, op));
      setText("");
    } catch (err) {
      if (!(err instanceof MathError)) throw err;
      setError(err);
    }
  };

  return (
    <form class="opbar" onSubmit={submit}>
      <div class="opbar__row">
        <div class="toggle">
          {KINDS.map((k) => (
            <button
              key={k.kind}
              type="button"
              class={`toggle__button opbar__kind${
                k.kind === kind ? " toggle__button--active" : ""
              }`}
              aria-label={t(k.label)}
              title={t(k.label)}
              aria-pressed={k.kind === kind}
              onClick={() => {
                setKind(k.kind);
                setError(null);
              }}
            >
              <KaTeX tex={k.tex} aria-hidden="true" />
            </button>
          ))}
        </div>
        <input
          class="opbar__input"
          type="text"
          autocomplete="off"
          autocapitalize="off"
          spellcheck={false}
          placeholder={t("op.placeholder")}
          value={text}
          onInput={(e) => {
            setText(e.currentTarget.value);
            setError(null);
          }}
        />
        <button class="button button--primary" type="submit">
          {t("op.apply")}
        </button>
      </div>
      {error && (
        <p class="error" role="alert">
          {t(errorKey(error.code), error.params)}
        </p>
      )}
    </form>
  );
}
