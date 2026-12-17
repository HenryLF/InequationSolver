import { useState } from "preact/hooks";
import { MathError } from "solver-math/errors";
import { rawSideTex } from "solver-math/format";
import {
  firstStep,
  randomInequation,
  RELATIONS,
  relationTex,
  relationText,
  type Relation,
} from "solver-math/inequation";
import { errorKey, useT } from "../i18n";
import { useSolver } from "../store";
import KaTeX from "./KaTeX";

export default function InequationForm() {
  const t = useT();
  const start = useSolver((s) => s.start);
  const [left, setLeft] = useState("");
  const [relation, setRelation] = useState<Relation>("lt");
  const [right, setRight] = useState("");
  const [error, setError] = useState<MathError | null>(null);

  const submit = (e: SubmitEvent) => {
    e.preventDefault();
    try {
      start(firstStep(left, relation, right));
    } catch (err) {
      if (!(err instanceof MathError)) throw err;
      setError(err);
    }
  };

  const startRandom = () => {
    const r = randomInequation();
    start(firstStep(r.left, r.relation, r.right));
  };

  return (
    <form class="form" onSubmit={submit}>
      <div class="form__row">
        <input
          class="form__input"
          type="text"
          autocomplete="off"
          autocapitalize="off"
          spellcheck={false}
          placeholder="2x + 3"
          aria-label={t("form.left")}
          value={left}
          onInput={(e) => {
            setLeft(e.currentTarget.value);
            setError(null);
          }}
        />
        <div class="toggle" role="group" aria-label={t("form.relation")}>
          {RELATIONS.map((r) => (
            <button
              key={r}
              type="button"
              class={`toggle__button form__relation${
                r === relation ? " toggle__button--active" : ""
              }`}
              aria-pressed={r === relation}
              onClick={() => setRelation(r)}
            >
              {relationText(r)}
            </button>
          ))}
        </div>
        <input
          class="form__input"
          type="text"
          autocomplete="off"
          autocapitalize="off"
          spellcheck={false}
          placeholder="7"
          aria-label={t("form.right")}
          value={right}
          onInput={(e) => {
            setRight(e.currentTarget.value);
            setError(null);
          }}
        />
        <button class="button button--primary" type="submit">
          {t("form.start")}
        </button>
      </div>
      <div class="form__random">
        <button class="button" type="button" onClick={startRandom}>
          {t("form.random")}
        </button>
      </div>
      {(left.trim() !== "" || right.trim() !== "") && (
        <KaTeX
          class="form__preview"
          tex={`${rawSideTex(left)} ${relationTex(relation)} ${rawSideTex(right)}`}
        />
      )}
      {error && (
        <p class="error" role="alert">
          {t(errorKey(error.code), error.params)}
        </p>
      )}
    </form>
  );
}
