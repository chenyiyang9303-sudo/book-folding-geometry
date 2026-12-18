/**
 * Physical geometry helpers for Measure-Mark-Fold (MMF), Cut & Fold (Kirimoto),
 * and 2-in-1 Lenticular Fore-Edge Photo Strips.
 *
 * Reference online engine: https://myfoldedbook.com
 */

export const MIN_MMF_GAP_MM = 2.0;
export const MIN_CUTFOLD_STRIP_MM = 5.0;
export const MIN_RECOGNIZABLE_SHEETS = 20;
export const DEFAULT_WIDTH_TO_HEIGHT_RATIO = 0.68;

/**
 * Projected horizontal width (cm) of a fanned/open book fore-edge sculpture.
 */
export function projectedForeEdgeWidthCm({
  bookHeightCm,
  openAngleDeg = 120,
  widthToHeightRatio = DEFAULT_WIDTH_TO_HEIGHT_RATIO,
}) {
  if (bookHeightCm <= 0) throw new RangeError("bookHeightCm must be positive");
  if (openAngleDeg <= 0 || openAngleDeg > 180) {
    throw new RangeError("openAngleDeg must be in (0, 180]");
  }
  const pageWidthCm = bookHeightCm * widthToHeightRatio;
  const rad = (openAngleDeg / 2) * (Math.PI / 180);
  return Number((2 * pageWidthCm * Math.sin(rad)).toFixed(2));
}

/**
 * Computes the centered starting and ending numbered page for a book-folding pattern.
 */
export function centerStartingPage({
  firstUsablePage = 1,
  lastUsablePage,
  requiredSheets,
}) {
  if (requiredSheets < 1) throw new RangeError("requiredSheets must be >= 1");
  const totalNumberedPages = lastUsablePage - firstUsablePage + 1;
  const availableSheets = Math.floor(totalNumberedPages / 2);
  if (availableSheets < requiredSheets) {
    return {
      fits: false,
      availableSheets,
      shortfallSheets: requiredSheets - availableSheets,
      shortfallPages: (requiredSheets - availableSheets) * 2,
    };
  }
  const paddingSheetsEachSide = Math.floor((availableSheets - requiredSheets) / 2);
  const startPage = firstUsablePage + paddingSheetsEachSide * 2;
  const endPage = startPage + requiredSheets * 2 - 1;
  return {
    fits: true,
    availableSheets,
    paddingSheetsEachSide,
    startPage,
    endPage,
  };
}

/**
 * Audits a candidate segment column (array of [topMm, bottomMm] intervals on one sheet)
 * against physical hand-folding tolerances.
 */
export function validateFoldability(segmentsMm, mode = "mmf") {
  const minStrip = mode === "cutfold" ? MIN_CUTFOLD_STRIP_MM : MIN_MMF_GAP_MM;
  const warnings = [];

  for (let i = 0; i < segmentsMm.length; i++) {
    const [top, bottom] = segmentsMm[i];
    const height = bottom - top;
    if (height < minStrip) {
      warnings.push({
        type: "thin_segment",
        index: i,
        heightMm: Number(height.toFixed(2)),
        thresholdMm: minStrip,
      });
    }
    if (i > 0) {
      const prevBottom = segmentsMm[i - 1][1];
      const gap = top - prevBottom;
      if (gap < MIN_MMF_GAP_MM) {
        warnings.push({
          type: "narrow_gap",
          between: [i - 1, i],
          gapMm: Number(gap.toFixed(2)),
          thresholdMm: MIN_MMF_GAP_MM,
        });
      }
    }
  }
  return { foldable: warnings.length === 0, warnings };
}

/**
 * Calculates color-ink savings when printing only the visible fore-edge wrap band
 * vs full-width strips.
 */
export function inkSaverRatio({ totalStripWidthMm = 18, printedBandHalfWidthMm = 2.6 } = {}) {
  const printedWidth = Math.min(totalStripWidthMm, printedBandHalfWidthMm * 2);
  const saved = 1 - printedWidth / totalStripWidthMm;
  return Number((saved * 100).toFixed(1));
}
