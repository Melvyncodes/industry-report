export function parseSeries(csv) {
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  if (header !== "year,utility_gwh,small_gwh" || lines.length < 2) {
    throw new Error("Expected at least two years of solar generation.");
  }
  let previous;
  return lines.map(line => {
    const fields = line.split(",");
    if (fields.length !== 3 || !fields.every(field => /^\d+$/.test(field))) {
      throw new Error("Expected whole numbers in every column.");
    }
    const [year, utility, small] = fields.map(Number);
    if (!fields.map(Number).every(Number.isSafeInteger) || (previous !== undefined && year !== previous + 1)) {
      throw new Error("Expected consecutive years and safe whole numbers.");
    }
    previous = year;
    return { year, utility, small };
  });
}

export function compare(start, end) {
  if (start.year >= end.year) throw new Error("Choose an earlier comparison year.");
  const utility = end.utility - start.utility;
  const small = end.small - start.small;
  const total = utility + small;
  return { utility, small, total, utilityShare: total > 0 ? utility / total : null };
}
