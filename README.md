# Book Folding & Fore-Edge Strip Geometry

Physical constraints, aspect-ratio projections, and page-centering formulas for **Measure-Mark-Fold (MMF)**, **Shadow Fold**, **Cut & Fold (Kirimoto / Combi)**, and **2-in-1 Lenticular Fore-Edge Photo Strips**.

Extracted from the browser-side geometry engine powering **[MyFoldedBook](https://myfoldedbook.com)** (`myfoldedbook.com`).

---

## Why Many Generated Patterns Fail on Physical Paper

A digital image rendered onto a 3D book mockup often hides three physical failure modes that only appear after hours of creasing:

| Physical Limit | Threshold | What Happens Below Threshold |
|---|---|---|
| **Minimum MMF white gap** | **`2.0 mm`** | Hand-scored creases land within `±1.0 mm` of pencil marks; adjacent folds closer than `2 mm` touch and close up the negative space. |
| **Minimum Cut & Fold tab height** | **`5.0 mm`** | Paper strips narrower than `5 mm` lose structural stiffness, curl unpredictably, and tear at the scissor snip (`~10 mm` inward cut). |
| **Minimum recognizable sheet count** | **`≥ 20 sheets` (`40` numbered pages)** | Each physical sheet (`2` numbered pages) resolves **one vertical column** of the silhouette. Fine serifs or thin strokes narrower than `1 / N_sheets` of design width vanish. |

---

## 1. Display-Angle Aspect Distortion (`90°` vs `120°` vs Flat)

When a hardcover book of page height $H$ and page width $W \approx 0.68 H$ is stood open at display angle $\theta$, the projected horizontal width of the fanned fore-edge sculpture is:

$$W_{\text{display}}(\theta) = 2 W \sin\left(\frac{\theta}{2}\right)$$

Consequently, the effective aspect ratio ($W_{\text{display}} / H$) shifts substantially depending on how the finished book is displayed on a shelf or mantel:

| Display Posture | Opening Angle $\theta$ | Effective Aspect Ratio ($W/H = 0.68$) | Visual Stretch vs `120°` Reference |
|---|---|---|---|
| Upright right-angle stand | `90°` | `0.962` | `−18.3%` narrower |
| Standard shelf display | `120°` | `1.178` | `0%` (reference) |
| Wide open / laid flat | `180°` | `1.360` | `+15.5%` wider |

> **Practical takeaway:** Previews drawn directly from per-sheet fold coordinates at the target display angle prevent circles and monograms from looking squashed or stretched on the shelf. You can compare `90°`, `120°`, and flat projections interactively in the **[Free Book Folding Pattern Generator](https://myfoldedbook.com)**.

---

## 2. Centering a Pattern Inside Any Book

Books rarely have the exact page count a static template was written for. Given:

- $P_{\text{first}}, P_{\text{last}}$: first and last usable numbered pages in your hardcover (excluding weak endpapers),
- $S_{\text{design}}$: number of folded sheets required by the pattern (where `1 sheet = 2 numbered pages`).

Total available sheets:

$$S_{\text{avail}} = \left\lfloor \frac{P_{\text{last}} - P_{\text{first}} + 1}{2} \right\rfloor$$

Centered starting numbered page:

$$P_{\text{start}} = P_{\text{first}} + 2 \left\lfloor \frac{S_{\text{avail}} - S_{\text{design}}}{2} \right\rfloor$$

*(Always verify whether your book places odd page numbers on the right-hand recto leaf before marking Sheet 1.)*

---

## 3. Fore-Edge Photo Strip & 2-in-1 Lenticular Slice Math

Instead of freehand watercolor fore-edge painting, **Fore-Edge Photo Strips** slice an image across $N$ sheets so each page edge carries one numbered vertical strip:

- **Single-image mode:** Strip $i \in [0, N-1]$ samples normalized horizontal interval $[i/N, (i+1)/N]$ scaled to exact page height $H$.
- **2-in-1 Lenticular flip mode:** Each strip is divided down its vertical center crease (`|`). The **left facet** prints slice $i$ of Image A (visible when tilted left), and the **right facet** prints slice $i$ of Image B (visible when tilted right).
- **Ink-Saver White Wings:** Only the narrow **`±2.6 mm`** band wrapping the fore-edge is printed in color; the inner glue/tuck wings remain unprinted white paper, saving ~80–85% color ink while keeping crisp `|` center fold ticks and `45°` corner miters.

Try the live 3D fanned-book simulator and 4 free 10-page sample PDFs at **[Fore-Edge Photo Strip & 2-in-1 Lenticular Generator](https://myfoldedbook.com/fore-edge-photo-strip)**.

---

## Included TypeScript Reference Module

Zero-dependency helper functions in [`geometry.mjs`](./geometry.mjs):

```js
import {
  projectedForeEdgeWidthCm,
  centerStartingPage,
  validateFoldability,
  inkSaverRatio,
} from "./geometry.mjs";

console.log(centerStartingPage({ firstUsablePage: 5, lastUsablePage: 344, requiredSheets: 130 }));
// => { availableSheets: 170, paddingSheetsEachSide: 20, startPage: 45, endPage: 304 }

console.log(projectedForeEdgeWidthCm({ bookHeightCm: 21, openAngleDeg: 120 }));
// => 24.73
```

Run tests locally with Node.js (no install required):

```bash
node --test test.mjs
```

---

## Free Crafter & Library Makerspace Resources

- **[Free Book Folding Pattern Generator](https://myfoldedbook.com)** — Custom name, date, word, and silhouette PDF generator sized to your book's exact height and page range.
- **[350+ Free Printable Book Folding Patterns (PDF)](https://myfoldedbook.com/free-patterns)** — Ready-made MMF and Cut & Fold templates (hearts, trees, faith, seasonal, animals) with no login or unlock code.
- **[Book Folding Name & Date Generator](https://myfoldedbook.com/name-generator)** — 1st ("paper") wedding anniversary names, dates, and monograms.
- **[Fore-Edge Photo Strip & 2-in-1 Lenticular Maker](https://myfoldedbook.com/fore-edge-photo-strip)** — Printable numbered photo strips with Ink-Saver wings and interactive 3D preview.
- **[Free 1:1 Printable A4 Book Folding Ruler (PDF)](https://myfoldedbook.com/tools/ruler)** — Millimeter marking ruler for classrooms, public library upcycling workshops, and beginners.
- **[Kostenlose Orimoto & Buchfalten Vorlagen (Deutsch)](https://myfoldedbook.com/de/vorlagen)** — German-language Orimoto & Kirimoto PDF templates without unlock codes.

## License

MIT
