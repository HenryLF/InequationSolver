import type { Relation } from "solver-math/inequation";
import type { Token } from "solver-math/tokens";
import TokenView from "./TokenView";

/** What both drawings receive. */
export interface SidesProps {
  left: Token[];
  right: Token[];
  variable: string;
  relation: Relation;
  bigger: "left" | "right"; // the side the relation says is bigger
  biggerLabel: string;
  smallerLabel: string;
}

/** The label above a side: "bigger" or "smaller". */
export function SideTag({ bigger, label }: { bigger: boolean; label: string }) {
  return (
    <span class={`drawing__tag drawing__tag--${bigger ? "bigger" : "smaller"}`}>
      {label}
    </span>
  );
}

/** The objects of one side, or a muted 0 when there is none. */
export default function Side({
  tokens,
  variable,
}: {
  tokens: Token[];
  variable: string;
}) {
  if (tokens.length === 0) return <span class="drawing__zero">0</span>;
  return (
    <>
      {tokens.map((token, i) => (
        <TokenView key={i} token={token} variable={variable} />
      ))}
    </>
  );
}
