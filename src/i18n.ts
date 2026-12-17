import type { Lang } from "./lang";
import type { MathErrorCode } from "solver-math/errors";
import { useSolver } from "./store";

// Language detection lives in lang.ts, so that store.ts can use it without
// importing this file (this file imports the store: a cycle breaks the dev server).
export { detectLang, LANG_STORAGE_KEY, pickLang, type Lang } from "./lang";

const en = {
  "app.title": "Inequality Solver",
  "lang.label": "Language",
  "form.left": "Left side",
  "form.right": "Right side",
  "form.relation": "Comparison sign",
  "form.start": "Start",
  "form.random": "Random inequality",
  "status.solved": "Solved:",
  "status.identity": "Always true: every value of {variable} is a solution.",
  "status.contradiction": "Never true: this inequality has no solution.",
  "drawing.scale": "Scale",
  "drawing.panels": "Panels",
  "drawing.negative": "negative",
  "drawing.smaller": "smaller",
  "drawing.smallerOrEqual": "smaller or equal",
  "drawing.bigger": "bigger",
  "drawing.biggerOrEqual": "bigger or equal",
  "op.add": "Add",
  "op.sub": "Subtract",
  "op.mul": "Multiply",
  "op.div": "Multiply by 1 over",
  "op.placeholder": "3 or 2x",
  "op.apply": "Apply to both sides",
  "history.title": "History",
  "history.flipped": "negative number: the sign flips",
  "history.undo": "Undo",
  "history.new": "New inequality",
  "history.confirmGoTo":
    "Go back to this step? The {n} later steps will be deleted.",
  "history.confirmReset": "Start over? The history will be deleted.",
  "error.emptyExpression": "Empty expression",
  "error.invalidExpression": "Invalid expression",
  "error.unexpectedChar": 'Unexpected character "{char}"',
  "error.numberTooLong": "Number too long",
  "error.numberTooLarge": "Number too large",
  "error.divisionByZero": "Division by zero",
  "error.notFirstDegree": "This is not a first-degree inequality",
  "error.divideByVariable": "Cannot divide by the variable",
  "error.oneVariable": "Use only one variable",
  "error.needVariable": "The inequality must contain a variable",
  "error.useVariable": 'Use the variable "{variable}"',
  "error.constantOnly": "You can only multiply or divide by a number",
  "error.zeroFactor": "Cannot multiply or divide by 0",
};

export type MessageKey = keyof typeof en;

//   is the non-breaking space French puts before ":" and "?".
const fr: Record<MessageKey, string> = {
  "app.title": "Solveur d'inéquations",
  "lang.label": "Langue",
  "form.left": "Membre de gauche",
  "form.right": "Membre de droite",
  "form.relation": "Signe de comparaison",
  "form.start": "Commencer",
  "form.random": "Inéquation aléatoire",
  "status.solved": "Résolu :",
  "status.identity":
    "Toujours vrai : toute valeur de {variable} est solution.",
  "status.contradiction":
    "Jamais vrai : cette inéquation n'a pas de solution.",
  "drawing.scale": "Balance",
  "drawing.panels": "Panneaux",
  "drawing.negative": "négatif",
  "drawing.smaller": "plus petit",
  "drawing.smallerOrEqual": "plus petit ou égal",
  "drawing.bigger": "plus grand",
  "drawing.biggerOrEqual": "plus grand ou égal",
  "op.add": "Additionner",
  "op.sub": "Soustraire",
  "op.mul": "Multiplier",
  "op.div": "Multiplier par 1 sur",
  "op.placeholder": "3 ou 2x",
  "op.apply": "Appliquer aux deux membres",
  "history.title": "Historique",
  "history.flipped": "nombre négatif : le sens change",
  "history.undo": "Annuler",
  "history.new": "Nouvelle inéquation",
  "history.confirmGoTo":
    "Revenir à cette étape ? Les {n} étapes suivantes seront supprimées.",
  "history.confirmReset": "Recommencer ? L'historique sera supprimé.",
  "error.emptyExpression": "Expression vide",
  "error.invalidExpression": "Expression invalide",
  "error.unexpectedChar": "Caractère inattendu « {char} »",
  "error.numberTooLong": "Nombre trop long",
  "error.numberTooLarge": "Nombre trop grand",
  "error.divisionByZero": "Division par zéro",
  "error.notFirstDegree": "Ce n'est pas une inéquation du premier degré",
  "error.divideByVariable": "Impossible de diviser par l'inconnue",
  "error.oneVariable": "Utilisez une seule inconnue",
  "error.needVariable": "L'inéquation doit contenir une inconnue",
  "error.useVariable": "Utilisez l'inconnue « {variable} »",
  "error.constantOnly": "On ne peut multiplier ou diviser que par un nombre",
  "error.zeroFactor": "Impossible de multiplier ou de diviser par 0",
};

export function translate(
  lang: Lang,
  key: MessageKey,
  params: Record<string, string | number> = {},
): string {
  const text = lang === "fr" ? fr[key] : en[key];
  return text.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = params[name];
    return value === undefined ? match : String(value);
  });
}

export function useT(): (
  key: MessageKey,
  params?: Record<string, string | number>,
) => string {
  const lang = useSolver((s) => s.lang);
  return (key, params) => translate(lang, key, params);
}

export function errorKey(code: MathErrorCode): MessageKey {
  return `error.${code}`;
}
