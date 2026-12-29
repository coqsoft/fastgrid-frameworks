# FastGrid & FastSheet

**Build an editable data grid or an XLSX editor in your web app.** Group orders by region, expand a customer to see monthly totals, or open a workbook and edit its formulas. Both views use the same JavaScript runtime.

**[Live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)** · [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) · [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) · [1M-row XLSX demo](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html) · [API docs](https://www.treegrid.com/FDoc/Glossary.htm) · [Pricing](https://www.treegrid.com/Prices)

```bash
npm create fastgrid@latest my-grid
```

With **Node.js 22.22.3+**, choose **Angular, React, Vue, Svelte or plain HTML**. Select `quick-start` for one grid or `examples` for large datasets and spreadsheets. See the [project selector](create-fastgrid/README.md) for details.

**License:** MIT wrappers, generators and examples. The included runtime is for evaluation. [Production use requires a commercial license.](https://www.treegrid.com/Licensing)

[![FastGrid: orders grouped by region, with expandable rows, monthly totals and in-cell charts](.github/images/fastgrid-column-sets.png)](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)

[Open the grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html) and use **Data** to switch from the 40,000-row sample shown here to the million-row dataset. The customer and monthly detail rows use different columns.

## Choose your integration

**Existing app?** Install the wrapper. **New project?** Run the generator instead. Click a command below for the package README or the framework name for the full integration guide.

| Framework | Existing project | New project |
| --- | --- | --- |
| [Angular](https://www.treegrid.com/FDoc/FastGridAngular.html) | [`npm install fastgrid-angular`](fastgrid-angular/README.md) | [`npm create fastgrid-angular@latest`](create-fastgrid-angular/README.md) |
| [React](https://www.treegrid.com/FDoc/FastGridReact.html) | [`npm install fastgrid-react`](fastgrid-react/README.md) | [`npm create fastgrid-react@latest`](create-fastgrid-react/README.md) |
| [Vue](https://www.treegrid.com/FDoc/FastGridVue.html) | [`npm install fastgrid-vue`](fastgrid-vue/README.md) | [`npm create fastgrid-vue@latest`](create-fastgrid-vue/README.md) |
| [Svelte](https://www.treegrid.com/FDoc/FastGridSvelte.html) | [`npm install fastgrid-svelte`](fastgrid-svelte/README.md) | [`npm create fastgrid-svelte@latest`](create-fastgrid-svelte/README.md) |
| [HTML / JavaScript](https://www.treegrid.com/FDoc/FastGridHtml.html) | [Use `FGridE.js`](https://www.treegrid.com/FDoc/FastGridHtml.html) | [`npm create fastgrid-html@latest`](create-fastgrid-html/README.md) |

The Node.js requirement applies to the generators, not to rendering a grid in the browser.

## What can you build?

- **An order editor.** Validate changes, format cells, paste ranges and export data to CSV, XLSX, HTML or PDF.
- **A tree grid.** Group rows and columns independently, or give summary and detail rows different layouts. Scroll through large datasets with virtual rendering.
- **A pivot report.** [Try the pivot demo](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) and compare totals by location and date.
- **A spreadsheet.** Edit formulas across multiple worksheets, format ranges and work with images and charts. [Open a million-row workbook](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html).
- **An optional AI assistant.** Connect your provider to the data and operations you allow. Keep credentials on the server.

[Evaluate performance with your own data](PERFORMANCE.md) · [Explore all examples and tutorials](https://www.treegrid.com/Examples)

## FastSheet: edit an XLSX workbook

[![FastSheet: an audit workbook with a formula bar, a selected range and multiple worksheets](.github/images/fastsheet-xlsx.png)](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html)

[Open the workbook](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html), select a cell with a formula and inspect the formula bar. To use your own file, see the XLSX example in your framework's README.

## From evaluation to production

The default wrapper entry point includes the FastGrid/FastSheet trial runtime. For production, load your licensed `FGridE.js` separately and use the wrapper's `/registered` entry point. For plain HTML, replace the trial script with your registered file. Never publish the registered runtime or a serial code to npm or GitHub.

[License details](LICENSE.md) · [Notices](NOTICE.md) · [Commercial terms](https://www.treegrid.com/Licensing) · [Pricing](https://www.treegrid.com/Prices)

## Resources and support

COQsoft maintains these official integrations for [FastGrid](https://www.treegrid.com/FastGrid) and [FastSheet](https://www.treegrid.com/FastSheet). The repository contains the wrappers and example projects, not the commercial engine's source code.

- [Documentation](https://www.treegrid.com/FDoc/Glossary.htm) · [API search](https://www.treegrid.com/FDoc/SearchAttr.html) · [Integration changelog](CHANGELOG.md) · [Product history](https://www.treegrid.com/News)
- [COQsoft customer references](https://www.treegrid.com/References) · [Runtime support and sales](https://www.treegrid.com/Contacts)
- [Report a wrapper or generator issue](https://github.com/coqsoft/fastgrid-frameworks/issues) with the package version, framework version and a minimal reproduction. Report security issues privately using the repository's security policy.
