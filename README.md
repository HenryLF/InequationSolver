# inequation

A single-page site that teaches how to solve a first-degree inequation in one variable, such as `3(x - 1) ≥ 5x + 5`. Sister site of `../equation`, same stack: Bun, Preact, zustand, KaTeX.

- The student types both sides and picks `<`, `≤`, `>` or `≥` (or asks for a random inequation).
- The drawing starts in **scale** view. The scale leans towards the bigger side, and each side is described in words by a centered caption ("is smaller than", "is bigger than or equal to", …).
- The student applies an operation to both sides. In the history, each step shows the unsimplified line in grey (the operation written out on both sides), flanked by the operation in small type and a curved arrow coming down from the previous line, then the simplified result.
- The divide control shows `÷`, but the history writes a division as a multiplication by the inverse: `× 1/2`.
- Multiplying by a negative number reverses the sign; the history marks that step in red.
- When the variable is alone, the banner shows the solution and its interval (`]-∞ ; 2[` in French, `(-∞, 2)` in English).

The math lives in the shared package `../solver-math` (module `solver-math/inequation`), installed by path. After adding a file to that package, run `bun install` again here.

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # production build in dist/
bun test
```
