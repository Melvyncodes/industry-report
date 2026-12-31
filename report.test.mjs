import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {parseSeries, compare} from "./report.mjs";

const csv = readFileSync(new URL("./solar.csv", import.meta.url), "utf8");
const series = parseSeries(csv);
test("snapshot covers ten complete years and reproduces the EIA endpoint figures", () => {
  assert.deepEqual(series.map(row => row.year), Array.from({length:10}, (_, i) => 2016+i));
  assert.deepEqual(series[0], {year:2016, utility:32670, small:18812});
  assert.deepEqual(series.at(-1), {year:2025, utility:297448, small:93041});
});
test("2024 to 2025 uses the sum of changes as the denominator", () => {
  assert.deepEqual(compare(series.at(-2), series.at(-1)), {
    utility:80733, small:9123, total:89856, utilityShare:80733/89856
  });
});
test("every comparison reconciles to the difference between endpoint totals", () => {
  const end = series.at(-1);
  for (const start of series.slice(0,-1)) {
    const result = compare(start,end);
    assert.equal(result.total, end.utility + end.small - start.utility - start.small);
    assert.ok(result.utilityShare > 0 && result.utilityShare < 1);
  }
});
test("zero and negative total growth have no share of an increase", () => {
  for (const small of [10, 9]) {
    const result = compare({year:2020, utility:0, small:20}, {year:2021, utility:10, small});
    assert.equal(result.utilityShare,null);
  }
  assert.throws(() => compare(series[1],series[0]), /earlier/);
});
test("CSV accepts Windows line endings and rejects missing or malformed observations", () => {
  assert.deepEqual(parseSeries(csv.trim().split(/\r?\n/).join("\r\n")),series);
  for (const change of [csv.replace("2017,","2018,"),csv.replace("32670,",","),csv.replace("small_gwh","other"),csv.replace("18812","-1")]) {
    assert.throws(() => parseSeries(change));
  }
});
