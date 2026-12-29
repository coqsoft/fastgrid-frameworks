# Evaluate FastGrid and FastSheet with large datasets

[Packages and quick starts](README.md) · [All demos](https://www.treegrid.com/Examples) · [API reference](https://www.treegrid.com/FDoc/Glossary.htm)

## Start with a live example

| Workload | What to try |
| --- | --- |
| [Grouped rows and column sets](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html) | Pick a dataset in **Data**. Expand a customer, scroll to another group and compare monthly values. |
| [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) | Change the row and column dimensions. Compare how long it takes to change the grouping after the data loads. |
| [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) | Edit an input cell, inspect a formula and switch worksheets. |
| [One million XLSX rows](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html) | Inspect a large workbook on your target device. Start with the smaller workbook if memory is limited. |

[![FastGrid in a dark theme with grouped rows, monthly values and totals](.github/images/fastgrid-dark.png)](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)

[Explore column sets](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html) in the browser. This screenshot shows the **40,000-row** dataset with a dark theme. The screenshot is not a benchmark result.

## Reproduce a local workload

Choose a [starter](README.md) and select `quick-start`. Instead of a server request, use this deterministic source for a three-column grid. Start with 10,000 rows, then test 100,000 and, if memory permits, 1,000,000. Generate a fresh object for each run.

```js
function makeOrders(count = 10_000) {
   return {
      Cols: ["Order", "Region", "Units"],
      Head: [{ D: "Header", V: { Order: "Order", Region: "Region", Units: "Units" } }],
      Body: Array.from({ length: count }, (_, i) => ({
         V: {
            Order: i + 1,
            Region: ["North", "South", "East", "West"][i % 4],
            Units: 1 + (i * 37) % 100
         }
      }))
   };
}
```

Place the function in the same module as the grid. For TypeScript, let the default parameter infer the number type. Replace the **source definition** in your quick start; do not regenerate it on every render.

| Integration | Source definition |
| --- | --- |
| [React](fastgrid-react/README.md) | `const src = useMemo(() => makeOrders(10_000), []);` inside the component |
| [Angular](fastgrid-angular/README.md) | `readonly src = makeOrders(10_000);` in the component class |
| [Vue](fastgrid-vue/README.md) | `const src = makeOrders(10_000);` in the setup script |
| [Svelte](fastgrid-svelte/README.md) | `const src = makeOrders(10_000);` in the component script |
| [HTML / JavaScript](create-fastgrid-html/README.md) | `FGrid.FastGrid(makeOrders(10_000), "GridTag");` after loading the runtime and creating the host element |

Check the first row before timing: order **1**, region **North**, units **1**. At 10,000 rows the last order is **10,000**, region **West**, units **64**. Virtual scrolling reduces the number of rendered cells, but the array above still lives in memory.

## Measure the same operations

1. Record the runtime and wrapper versions, browser, device, available memory, build mode, viewport size and zoom. Use a production build for comparisons.
2. Use the browser performance panel. Record data generation separately from grid initialization and the first visible rows. If the data comes from a server, record transfer time separately too.
3. Scroll to the end and back, sort by **Units**, then edit a cell. Record slow frames or pauses and check that the sort and edit were applied. Compare equivalent operations and column types.
4. Repeat at least five times per configuration. Report the median and range; keep cold loads and warm runs separate. Record failures, including memory limits.
5. Repeat with your own row shapes, formulas and event handlers. A synthetic three-column grid does not predict the cost of opening a formatted workbook or recalculating a pivot.

## Results template

```text
Runtime / wrapper / framework versions:
Device / OS / browser / memory:
Build / viewport / zoom / cache:
Rows × columns / format / features:
Repetitions / data generation / transfer:
First visible rows (median and range):
Scroll / sort / edit observations:
Peak memory and measurement method:
Reproduction steps and limitations:
```

For integration issues, [share a minimal reproduction](https://github.com/coqsoft/fastgrid-frameworks/issues) with synthetic data. Do not include customer workbooks, private keys, serial codes or registered runtime files.
