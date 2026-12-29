# create-fastgrid — Start a grid or spreadsheet project

[![npm version](https://img.shields.io/npm/v/create-fastgrid.svg)](https://www.npmjs.com/package/create-fastgrid)

Choose **Angular, React, Vue, Svelte or HTML / JavaScript** and try FastGrid and FastSheet in a local project. Use a simple editable grid to learn the API, or explore pivot tables and multi-sheet XLSX workbooks.

**[Live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)** · [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) · [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) · [API docs](https://www.treegrid.com/FDoc/Glossary.htm) · [Pricing](https://www.treegrid.com/Prices)

```bash
npm create fastgrid@latest my-grid
```

Use **Node.js 22.22.3+** and npm for the full flow. The selector itself supports Node.js 18+, but the generators it launches require 22.22.3 or newer. Use a directory that does not exist yet.

The generator source is MIT-licensed. The generated examples use the commercial runtime for **evaluation**. [Production licensing](https://www.treegrid.com/Licensing).

[![FastGrid: orders grouped by region, with expandable rows, monthly totals and in-cell charts](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastgrid-column-sets.png)](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)

[Try the live example](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html) without installing anything. Expand a group and inspect the individual rows behind the totals.

## Choose your project

1. Choose a framework by number or name.
2. Choose `quick-start` for one grid or `examples` for complex grids and workbooks.
3. Accept the startup prompt to run the project, or follow the manual steps below.

If you already have a project, use the wrapper directly. To start a new project for a specific framework, use the corresponding generator.

| Choice | Framework | New project | Existing app |
| --- | --- | --- | --- |
| 1 | [Angular](https://www.treegrid.com/FDoc/FastGridAngular.html) | [`create-fastgrid-angular`](https://www.npmjs.com/package/create-fastgrid-angular) | [`fastgrid-angular`](https://www.npmjs.com/package/fastgrid-angular) |
| 2 | [React](https://www.treegrid.com/FDoc/FastGridReact.html) | [`create-fastgrid-react`](https://www.npmjs.com/package/create-fastgrid-react) | [`fastgrid-react`](https://www.npmjs.com/package/fastgrid-react) |
| 3 | [Vue](https://www.treegrid.com/FDoc/FastGridVue.html) | [`create-fastgrid-vue`](https://www.npmjs.com/package/create-fastgrid-vue) | [`fastgrid-vue`](https://www.npmjs.com/package/fastgrid-vue) |
| 4 | [Svelte](https://www.treegrid.com/FDoc/FastGridSvelte.html) | [`create-fastgrid-svelte`](https://www.npmjs.com/package/create-fastgrid-svelte) | [`fastgrid-svelte`](https://www.npmjs.com/package/fastgrid-svelte) |
| 5 | [HTML / JavaScript](https://www.treegrid.com/FDoc/FastGridHtml.html) | [`create-fastgrid-html`](https://www.npmjs.com/package/create-fastgrid-html) | No wrapper required |

React, Vue and Svelte offer a separate `quick-start-typescript` template. Angular's quick start already uses TypeScript. In HTML, tutorials are part of `examples`.

## Start manually

If you declined automatic startup, run these commands for Angular, React, Vue or Svelte:

```bash
cd my-grid
npm install
npm run dev
```

For HTML, open `my-grid/index.html` for the basic grid. Use a local HTTP server for examples that fetch files. See the [HTML instructions](https://www.npmjs.com/package/create-fastgrid-html).

## Try the spreadsheet editor

[![FastSheet: an audit workbook with a formula bar, a selected range and multiple worksheets](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastsheet-xlsx.png)](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html)

[Open the sample workbook](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) to change a formula, edit a range or switch worksheets. For a larger test, [open a million-row workbook](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html).

## How the selector works

`npm create fastgrid@latest my-grid` runs **`create-fastgrid`**. The equivalent direct command is:

```bash
npx create-fastgrid@latest my-grid
```

The selector does not bundle every template or install a wrapper into an existing app. It runs the chosen generator at `@latest` through `npm exec --yes` and forwards the project name and extra arguments. There is no `postinstall` hook. Use a specific generator and version directly when you need a reproducible setup.

## Local example server

The optional Node.js server demonstrates features such as file access, SQL and PDF export. Use it for local development only. Do not expose it to the public internet. Production services need authentication, authorization, path validation, parameterized SQL, request size limits, a restrictive CORS policy and process isolation.

## License

The [MIT license](https://github.com/coqsoft/fastgrid-frameworks/blob/main/create-fastgrid/LICENSE.md) covers the generator and example source, not the commercial FastGrid/FastSheet runtime. Generated examples use the trial runtime for evaluation. [Production requires a commercial license.](https://www.treegrid.com/Licensing)

In a framework project, use the wrapper’s `/registered` import and supply the licensed `FGridE.js` separately. In plain HTML, replace the trial script. Never publish a registered runtime or serial code to npm or GitHub. [Read the notices](https://github.com/coqsoft/fastgrid-frameworks/blob/main/create-fastgrid/NOTICE.md).

## Documentation and support

[API search](https://www.treegrid.com/FDoc/SearchAttr.html) · [All examples](https://www.treegrid.com/Examples) · [Performance guide](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md)

[Source](https://github.com/coqsoft/fastgrid-frameworks/tree/main/create-fastgrid) · [Integration issues](https://github.com/coqsoft/fastgrid-frameworks/issues) · [Changelog](https://github.com/coqsoft/fastgrid-frameworks/blob/main/CHANGELOG.md) · [COQsoft support](https://www.treegrid.com/Contacts)

[FastGrid](https://www.treegrid.com/FastGrid) · [FastSheet](https://www.treegrid.com/FastSheet) · [Customer references](https://www.treegrid.com/References) · [Licensing](https://www.treegrid.com/Licensing) · [Purchase](https://www.treegrid.com/Purchase)
