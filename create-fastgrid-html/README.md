# create-fastgrid-html — HTML / JavaScript grid and spreadsheet examples

[![npm version](https://img.shields.io/npm/v/create-fastgrid-html.svg)](https://www.npmjs.com/package/create-fastgrid-html)
[![Node.js 22.22.3+](https://img.shields.io/badge/Node.js-22.22.3%2B-29774f.svg)](https://nodejs.org/)

Build an editable grid or a spreadsheet in plain HTML and JavaScript. Start with a single page, or try tree grids, pivot tables and XLSX files. No frontend framework is required.

**[Live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)** · [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) · [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) · [1M-row XLSX demo](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html) · [HTML / JavaScript guide](https://www.treegrid.com/FDoc/FastGridHtml.html) · [Pricing](https://www.treegrid.com/Prices)

Already have a page? [Embed the script directly](https://www.treegrid.com/FDoc/FastGridHtml.html) without a generator.

```bash
npm create fastgrid-html@latest my-grid
```

Use Node.js 22.22.3+ and a folder name that does not exist yet. Select `quick-start` for one page or `examples` for a grid like this one.

The examples include an evaluation runtime. [Production requires a commercial license.](https://www.treegrid.com/Licensing)

[![FastGrid: orders grouped by region, with expandable rows, monthly totals and in-cell charts](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastgrid-column-sets.png)](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)

[Explore the grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html) and use **Data** to compare different dataset sizes.

## Run the project

Answer **yes** to run the local `serve` tool on port 3000 and open the browser, or open `my-grid/index.html` directly for the minimal example.

For tutorials and examples that fetch local files, use HTTP rather than `file://`. If you declined automatic startup, you can run:

```bash
cd my-grid
python -m http.server 8000 --bind 127.0.0.1
```

With Python 3 installed, open `http://127.0.0.1:8000/`. A static HTTP server does not run the SQL or PDF backend examples.

## Choose a template

| Choice | Template | What you get |
| --- | --- | --- |
| 1 | `quick-start` | One HTML page with a grid and JavaScript API examples. |
| 2 | `examples` | Tutorials, large grids, XLSX workbooks, SQL and file examples with an optional local Node.js server. |

**Want the full examples?** Use this command instead of the one above to skip the template menu. The startup prompt still appears.

```bash
npm create fastgrid-html@latest my-examples -- --template examples
```

You can also launch the interactive generator with `npx create-fastgrid-html@latest my-grid`. To pick another framework, use [`create-fastgrid`](https://www.npmjs.com/package/create-fastgrid).

## Edit an XLSX workbook with FastSheet

[Open the workbook](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html), select a range and change its borders. Switch worksheets to inspect formulas and formatting.

[![FastSheet: choosing a border color for a range of cells in a workbook](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastsheet-formatting.png)](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html)

## Use FastGrid in your own project

## Add a grid to an existing page

Place the trial `FGridE.js` from the quick start next to your page. This example defines the layout and rows inline:

```html
<script src="./FGridE.js"></script>
<fast-grid
   id="Grid1"
   src='{ Cols:["A","B"], Head:["Header"], Body:[{ V:[1,2] },{ V:[3,4] }] }'
   style="display:block;height:380px">
</fast-grid>
```

Or use the JavaScript API instead of the custom element. This version logs the initial cell value, edits and clicks.

```html
<script src="./FGridE.js"></script>
<div id="GridTag" style="height:380px"></div>
<script>
   FGrid.FastGrid({
      Cols: ["A", "B"],
      Head: ["Header"],
      Body: [{ V: [1, 2] }, { V: [3, 4] }],
      Events: {
         OnReady(grid) {
            console.log(grid.Get(1, "A"));
         },
         OnSetValue(grid, row, col, value, changes) {
            if (changes && row && col) console.log(row.id, col.id, value);
         },
         OnClick(grid, row, col) {
            if (row && col) console.log("Clicked", row.id, col.id);
         }
      }
   }, "GridTag");
</script>
```

For the custom element with `id="Grid1"`, run this after the grid is ready:

```js
const grid = FGrid.Grids.Grid1;
console.log(grid.Get(1, "A"));
grid.Set(1, "A", "", "Updated", 1);
```

## Local example server

The optional Node.js server demonstrates features such as file access, SQL and PDF export. Use it for local development only. Do not expose it to the public internet. Production services need authentication, authorization, path validation, parameterized SQL, request size limits, a restrictive CORS policy and process isolation.

## License

The [MIT license](https://github.com/coqsoft/fastgrid-frameworks/blob/main/create-fastgrid-html/LICENSE.md) covers the generator and example source, not the commercial FastGrid/FastSheet runtime. Generated examples use the trial runtime for evaluation. [Production requires a commercial license.](https://www.treegrid.com/Licensing)

In HTML, replace the trial script with your registered `FGridE.js`. Never publish a registered runtime or serial code to npm or GitHub. [Read the notices](https://github.com/coqsoft/fastgrid-frameworks/blob/main/create-fastgrid-html/NOTICE.md).

## Documentation and support

[HTML / JavaScript integration](https://www.treegrid.com/FDoc/FastGridHtml.html) · [API search](https://www.treegrid.com/FDoc/SearchAttr.html) · [All examples](https://www.treegrid.com/Examples) · [Performance guide](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md)

[Source](https://github.com/coqsoft/fastgrid-frameworks/tree/main/create-fastgrid-html) · [Integration issues](https://github.com/coqsoft/fastgrid-frameworks/issues) · [Changelog](https://github.com/coqsoft/fastgrid-frameworks/blob/main/CHANGELOG.md) · [COQsoft support](https://www.treegrid.com/Contacts)

[FastGrid](https://www.treegrid.com/FastGrid) · [FastSheet](https://www.treegrid.com/FastSheet) · [Customer references](https://www.treegrid.com/References) · [Licensing](https://www.treegrid.com/Licensing) · [Purchase](https://www.treegrid.com/Purchase)
