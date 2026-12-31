# Solar by Scale

An interactive industry report on U.S. photovoltaic electricity generation, 2016–2025. Select a starting year to compare each installation size with 2025, read the ten-year table on a common bar scale, or download the underlying observations as CSV. [Open the report](https://melvyncodes.github.io/industry-report/).

## Finding

Utility-scale PV grew by 80,733 GWh and estimated small-scale PV by 9,123 GWh between 2024 and 2025. The first accounted for 89.8% of their combined increase. Over the full 2016–2025 period its contribution was 78.1%. Small-scale output rose in both comparisons even as its share of the increase was smaller. For a reader tracking electricity supply, looking at incremental output shows which segment added the most energy.

## Data and method

The CSV transcribes the annual utility-scale Solar Photovoltaic and small-scale Estimated Solar Photovoltaic columns from the December 22, 2026 release of [EIA Electric Power Monthly, Table 1.1.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_1_01_a). The live table rolls forward. This repository freezes ten complete calendar years. One thousand MWh equals 1 GWh. The table displays GWh divided by 1,000 as TWh. Calculations use the original integers. EIA rounds its columns independently, so adding the parts can differ by 1 GWh from the separately published total.

Subtract each starting value from its endpoint. Divide utility-scale growth by the sum of both changes. This is a share of added generation. It does not measure installed capacity, revenue, market value, causes or future output. The small-scale series includes installations beyond homes. Solar thermal is excluded.

## Run and check

From this folder run `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. Run `node --test report.test.mjs` for the source endpoints, reconciliation, share calculation, period checks and CSV validation. No package install, account, external font or API key is required. The browser reads the static CSV; changing years keeps the selection in page memory. Refresh restores the latest year pair.

Start with [solar.csv](./solar.csv), [report.mjs](./report.mjs) and [app.mjs](./app.mjs). The HTML supplies the source notes and table headings; the CSS supplies the common visual styles.

## Design references

The UK Office for National Statistics assigns consistent category colours across charts and uses directly readable labels. We carried its ocean blue (#206095) and beetroot purple (#871a5b) into two separate bar columns with printed values. Text uses #222222, the report surface is white, and the surrounding canvas uses Grey 5 (#f5f5f6). The chart stack is Open Sans, Helvetica, Arial, sans-serif using installed faces. [ONS chart colours](https://service-manual.ons.gov.uk/data-visualisation/colours/using-colours-in-charts), [chart typography](https://service-manual.ons.gov.uk/data-visualisation/build-specifications/typography), [colour roles](https://service-manual.ons.gov.uk/design-system/foundations/colours).

The U.S. Web Design System documents a Georgia, Cambria, Times New Roman, Times, serif stack. We used it for the report title and narrative. A plum masthead and a chronological table keep the reading order closer to a short publication than the adjacent bakery dashboard or booking experiment. [USWDS font stacks](https://designsystem.digital.gov/design-tokens/typesetting/font/).
