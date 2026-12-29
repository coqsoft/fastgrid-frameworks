# create-fastgrid-svelte — Svelte grid and spreadsheet examples

[![npm version](https://img.shields.io/npm/v/create-fastgrid-svelte.svg)](https://www.npmjs.com/package/create-fastgrid-svelte)
[![Node.js 22.22.3+](https://img.shields.io/badge/Node.js-22.22.3%2B-29774f.svg)](https://nodejs.org/)

Create a Svelte app with an editable grid in JavaScript or TypeScript. The examples let you try virtual scrolling, pivot tables and spreadsheet editing with the same component.

**[Live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)** · [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) · [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) · [1M-row XLSX demo](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html) · [Svelte guide](https://www.treegrid.com/FDoc/FastGridSvelte.html) · [Pricing](https://www.treegrid.com/Prices)

Already have a Svelte app? Install [`fastgrid-svelte`](https://www.npmjs.com/package/fastgrid-svelte) instead of running the generator.

```bash
npm create fastgrid-svelte@latest my-grid
```

Use Node.js 22.22.3+ and a folder name that does not exist yet. Select `quick-start` for one grid or `examples` for a grid like this one.

The examples include an evaluation runtime. [Production requires a commercial license.](https://www.treegrid.com/Licensing)

[![FastGrid: orders grouped by region, with expandable rows, monthly totals and in-cell charts](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastgrid-column-sets.png)](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)

[Explore the grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html) and use **Data** to compare different dataset sizes.

## Run the project

Answer **yes** to install dependencies and start the development server. If you decline, run:

```bash
cd my-grid
npm install
npm run dev
```

Open the local URL printed by the dev server.

## Choose a template

| Choice | Template | What you get |
| --- | --- | --- |
| 1 | `quick-start` | A small Svelte app with one grid in JavaScript. |
| 2 | `quick-start-typescript` | The same grid in a TypeScript starter. |
| 3 | `tutorials` | Individual tutorials on editing, grouping, tree data and working with spreadsheets. |
| 4 | `examples` | Large grids, pivot tables, XLSX workbooks, SQL and file examples with an optional local Node.js server. |

**Want the full examples?** Use this command instead of the one above to skip the template menu. The startup prompt still appears.

```bash
npm create fastgrid-svelte@latest my-examples -- --template examples
```

You can also launch the interactive generator with `npx create-fastgrid-svelte@latest my-grid`. To pick another framework, use [`create-fastgrid`](https://www.npmjs.com/package/create-fastgrid).

## Edit an XLSX workbook with FastSheet

[Open the workbook](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html), select a range and change its borders. Switch worksheets to inspect formulas and formatting.

[![FastSheet: choosing a border color for a range of cells in a workbook](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastsheet-formatting.png)](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html)

## Use FastGrid in your own project

**Already have a Svelte app?** You only need the [`fastgrid-svelte`](https://www.npmjs.com/package/fastgrid-svelte) component:

```bash
npm install fastgrid-svelte
```

The generator is a one-time tool, not a runtime dependency.

## Local example server

The optional Node.js server demonstrates features such as file access, SQL and PDF export. Use it for local development only. Do not expose it to the public internet. Production services need authentication, authorization, path validation, parameterized SQL, request size limits, a restrictive CORS policy and process isolation.

## License

The [MIT license](https://github.com/coqsoft/fastgrid-frameworks/blob/main/create-fastgrid-svelte/LICENSE.md) covers the generator and example source, not the commercial FastGrid/FastSheet runtime. Generated examples use the trial runtime for evaluation. [Production requires a commercial license.](https://www.treegrid.com/Licensing)

For production, use `fastgrid-svelte/registered` and supply your licensed `FGridE.js` separately. Never publish a registered runtime or serial code to npm or GitHub. [Read the notices](https://github.com/coqsoft/fastgrid-frameworks/blob/main/create-fastgrid-svelte/NOTICE.md).

## Documentation and support

[Svelte integration](https://www.treegrid.com/FDoc/FastGridSvelte.html) · [API search](https://www.treegrid.com/FDoc/SearchAttr.html) · [All examples](https://www.treegrid.com/Examples) · [Performance guide](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md)

[Source](https://github.com/coqsoft/fastgrid-frameworks/tree/main/create-fastgrid-svelte) · [Integration issues](https://github.com/coqsoft/fastgrid-frameworks/issues) · [Changelog](https://github.com/coqsoft/fastgrid-frameworks/blob/main/CHANGELOG.md) · [COQsoft support](https://www.treegrid.com/Contacts)

[FastGrid](https://www.treegrid.com/FastGrid) · [FastSheet](https://www.treegrid.com/FastSheet) · [Customer references](https://www.treegrid.com/References) · [Licensing](https://www.treegrid.com/Licensing) · [Purchase](https://www.treegrid.com/Purchase)
