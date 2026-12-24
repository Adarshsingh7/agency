/** Page numbers to show, with null where numbers are skipped: 1 … 4 5 6 … 12 */
export function pageWindow(current: number, total: number): (number | null)[] {
  const wanted = [1, current - 1, current, current + 1, total].filter(
    (n, i, all) => n >= 1 && n <= total && all.indexOf(n) === i
  );
  const out: (number | null)[] = [];
  wanted.sort((a, b) => a - b).forEach((n, i) => {
    if (i > 0 && n - wanted[i - 1] === 2) out.push(n - 1);
    else if (i > 0 && n - wanted[i - 1] > 2) out.push(null);
    out.push(n);
  });
  return out;
}

/** Strict page number from a URL segment: "2" → 2; "0", "02", "x" → null. */
export function parsePageNumber(value: string | undefined): number | null {
  return value && /^[1-9]\d{0,5}$/.test(value) ? Number(value) : null;
}
