import { parseSeries, compare } from "./report.mjs";

const start = document.querySelector("#start");
const finding = document.querySelector("#finding");
const format = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const twh = value => format.format(value / 1000);

function drawHistory(series) {
  const max = Math.max(...series.flatMap(row => [row.utility, row.small]));
  for (const row of series) {
    const tr = document.querySelector("#years").insertRow();
    const year = document.createElement("th");
    year.scope = "row";
    year.textContent = row.year;
    tr.append(year);
    for (const value of [row.utility, row.small]) {
      const cell = tr.insertCell();
      cell.textContent = twh(value);
      const bar = document.createElement("span");
      bar.className = "bar";
      bar.style.width = (100 * value / max) + "%";
      bar.setAttribute("aria-hidden","true");
      cell.append(bar);
    }
  }
}

function update(series) {
  const first = series[start.selectedIndex];
  const end = series.at(-1);
  const result = compare(first, end);
  finding.textContent = result.utilityShare === null
    ? "Combined generation did not increase over this period."
    : "Utility-scale plants supplied " + (100 * result.utilityShare).toFixed(1) + "% of the combined increase from " + first.year + " to " + end.year + ".";
  const changes = document.querySelector("#changes");
  changes.replaceChildren();
  for (const [label, amount] of [["Utility-scale", result.utility], ["Small-scale", result.small], ["Combined change", result.total]]) {
    const group = document.createElement("div");
    const term = document.createElement("dt");
    const value = document.createElement("dd");
    term.textContent = label;
    value.textContent = (amount > 0 ? "+" : "") + twh(amount) + " TWh";
    group.append(term, value);
    changes.append(group);
  }
  for (const row of document.querySelector("#years").rows) {
    row.classList.toggle("selected", [first.year, end.year].includes(Number(row.cells[0].textContent)));
  }
}

try {
  const response = await fetch("./solar.csv");
  if (!response.ok) throw new Error("Data unavailable");
  const series = parseSeries(await response.text());
  drawHistory(series);
  for (const row of series.slice(0, -1)) start.add(new Option(row.year, row.year));
  start.selectedIndex = start.options.length - 1;
  start.addEventListener("change", () => update(series));
  update(series);
  start.disabled = false;
} catch {
  finding.textContent = "Could not load the annual figures. Reload the page or use the EIA source below.";
}
