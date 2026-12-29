# FastGrid for React — Data Grid & XLSX Spreadsheet

[![npm version](https://img.shields.io/npm/v/fastgrid-react.svg)](https://www.npmjs.com/package/fastgrid-react)
[![React 16.14+](https://img.shields.io/badge/React-16.14%2B-15657d.svg)](https://www.treegrid.com/FDoc/FastGridReact.html)
[![TypeScript declarations](https://img.shields.io/badge/TypeScript-included-3178c6.svg)](https://www.treegrid.com/FDoc/FastGridReact.html)

Add a virtualized data grid to a React app, group orders by customer and edit XLSX workbooks with the same `<FastGrid>` component. Use a `ref` for the grid API and props for events.

**[Live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)** · [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) · [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) · [1M-row XLSX demo](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html) · [React guide](https://www.treegrid.com/FDoc/FastGridReact.html) · [Pricing](https://www.treegrid.com/Prices)

```bash
npm install fastgrid-react
```

Need a new project? Use [`create-fastgrid-react`](https://www.npmjs.com/package/create-fastgrid-react) instead. COQsoft’s wrapper is MIT-licensed. The runtime is a [commercial trial](https://www.treegrid.com/Licensing).

[![FastGrid: orders grouped by region, with expandable rows, monthly totals and in-cell charts](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastgrid-column-sets.png)](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)

[Explore the live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html): expand a group to see how the same grid displays customer records, charts and monthly detail rows with different columns. Choose the million-row dataset under **Data** to test virtual scrolling.

## Start a new React project

If you don't already have an app, run this command with Node.js 22.22.3+ and npm:

```bash
npm create fastgrid-react@latest my-grid
```

Choose `quick-start` for one grid or `examples` for large datasets, pivot tables and XLSX workbooks. Accept the prompt to install dependencies and start the dev server.

## Render a grid

Use a client-side component for the grid. `useMemo` keeps the same source object across re-renders so the grid is not rebuilt on every update.

```jsx
import { useMemo } from "react";
import { FastGrid } from "fastgrid-react";

export default function App() {
   const src = useMemo(() => ({
      Cols: ["Customer", "Country", "Orders"],
      Head: [{ D: "Header", V: { Customer: "Customer", Country: "Country", Orders: "Orders" } }],
      Body: [
         { V: { Customer: "Alice", Country: "United States", Orders: 120 } },
         { V: { Customer: "Bob", Country: "Germany", Orders: 85 } }
      ]
   }), []);

   return <FastGrid src={src} style={{ height: 500, width: "100%" }} />;
}
```

`Cols` defines the columns, `Head` sets their labels and `Body` supplies row values. Give the grid a height so it has space to scroll.

## Open an XLSX workbook with FastSheet

Keep the component above and replace its `src` definition with this one. Serve an XLSX file at `/reports/orders.xlsx` in your app, or change the URL to point to your file.

```jsx
const src = useMemo(() => [
   { Cfg: { Style: "Bare" } },
   "/reports/orders.xlsx"
], []);
```

[![FastSheet: an audit workbook with a formula bar, a selected range and multiple worksheets](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastsheet-xlsx.png)](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html)

[Try the sample workbook](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) or [open a million-row sheet](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html). You can switch worksheets, edit formulas and format cell ranges without installing a second React package.

## Trial and registered runtime

The default entry point contains the FastGrid/FastSheet trial runtime:

```jsx
import { FastGrid } from "fastgrid-react";
```

For a purchased runtime, use:

```jsx
import { FastGrid } from "fastgrid-react/registered";
```

The registered entry point does not load `FGridE.js`. Supply the registered
runtime separately:

```html
<script src="/FGridE.js"></script>
```

or:

```js
import "./FGridE.js";
```

Do not publish a registered `FGridE.js` or serial code to npm or GitHub.

## Accessing the API with `ref`

```jsx
import { useRef } from "react";
import { FastGrid } from "fastgrid-react";

const src = { Cols: ["A"], Body: [{ V: ["Hello"] }] };

export default function Example() {
   const gridRef = useRef(null);

   function readValue() {
      console.log(gridRef.current?.Get(1, "A"));
   }

   function writeValue() {
      gridRef.current?.Set(1, "A", "", "Updated", 1);
   }

   return (
      <>
         <FastGrid ref={gridRef} src={src} style={{ height: 320 }} />
         <button onClick={readValue}>Read value</button>
         <button onClick={writeValue}>Write value</button>
      </>
   );
}
```

The wrapper forwards the FastGrid API, including `GetValue`, `Reload` and `Export`, through the React ref. For example:

```js
gridRef.current?.Get(1, "A");
gridRef.current?.Set(1, "A", "", "Updated", 1);
```

## React event props

FastGrid events are exposed as React props:

```jsx
<FastGrid
   src={src}
   onSetValue={onSetValue}
   onClick={onClick}
/>
```

The wrapper maps:

```text
onSetValue → FastGrid OnSetValue
onReady    → FastGrid OnReady
onClick    → FastGrid OnClick
onFilter   → FastGrid OnFilter
onSort     → FastGrid OnSort
onSave     → FastGrid OnSave
```

Example handlers for a grid configured with `src`:

```jsx
function onSetValue(grid, row, col, value, changes) {
   if(changes && row && col) {
      console.log("Changed", row.id, col.id, value);
   }
}

function onClick(grid, row, col) {
   if(row && col) {
      console.log("Clicked", row.id, col.id);
   }
}
```

## TypeScript

The package includes TypeScript declarations for the React wrapper and the
FastGrid API.

```tsx
import { useMemo, useRef } from "react";
import { FastGrid } from "fastgrid-react";

export function TypedGrid() {
   const gridRef = useRef<TGrid | null>(null);
   const src = useMemo(() => ({ Cols: ["A"], Body: [{ V: ["Hello"] }] }), []);
   return <FastGrid ref={gridRef} src={src} style={{ height: 320 }} />;
}

export function onSetValue(
   grid: TGrid,
   row?: TRow,
   col?: TCol,
   value?: unknown,
   changes?: number
): void {
   console.log(grid.id, row?.id, col?.id, value, changes);
}
```

## Large datasets and virtual scrolling

FastGrid renders visible cells instead of creating DOM elements for the entire dataset. In the [column sets demo](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html), choose a larger dataset under **Data**, then scroll, sort and expand groups. Try the [pivot grid](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) to compare totals by location and date.

Performance depends on your data format, browser, device, layout, event handlers, formulas and custom cell content. [Measure a representative workload](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md) before choosing a configuration.

## AI-assisted React data grids

FastGrid can expose grid structure, data descriptions, permissions and custom API
functions to an AI provider. Depending on configuration, AI can assist with:

- searching and analyzing grid data;
- filtering, sorting and grouping;
- selecting or editing cells;
- generating formulas;
- manipulating large spreadsheets;
- exporting and formatting.

Never place a production AI API key directly in a public React bundle. Use a
secured server-side bridge or another approved credential mechanism.

## React SSR and browser rendering

The FastGrid runtime is browser-oriented. With Next.js, Remix, Astro or another
SSR framework, initialize the component only in the browser when required by the
runtime and application architecture.

## Documentation and support

[React integration](https://www.treegrid.com/FDoc/FastGridReact.html) · [API search](https://www.treegrid.com/FDoc/SearchAttr.html) · [All examples](https://www.treegrid.com/Examples) · [Performance guide](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md)

[Source](https://github.com/coqsoft/fastgrid-frameworks/tree/main/fastgrid-react) · [Integration issues](https://github.com/coqsoft/fastgrid-frameworks/issues) · [Changelog](https://github.com/coqsoft/fastgrid-frameworks/blob/main/CHANGELOG.md) · [COQsoft support](https://www.treegrid.com/Contacts)

[FastGrid](https://www.treegrid.com/FastGrid) · [FastSheet](https://www.treegrid.com/FastSheet) · [Customer references](https://www.treegrid.com/References) · [Licensing](https://www.treegrid.com/Licensing) · [Purchase](https://www.treegrid.com/Purchase)

## FAQ

### Is `fastgrid-react` the official React wrapper for FastGrid?

Yes. It is the official React integration maintained for FastGrid and
FastSheet by COQsoft.

### Is the React wrapper open source?

Yes. The React wrapper source code is open source. The included trial runtime
and externally supplied registered `FGridE.js` are covered by separate
FastGrid/FastSheet trial or commercial terms.

### Does the package include FastGrid?

The default entry point includes an evaluation runtime. Licensed production
applications use the `fastgrid-react/registered` entry point with a separately
supplied registered `FGridE.js`.

### Can the wrapper display FastSheet spreadsheets?

Yes. FastGrid and FastSheet use the same runtime and React component.
Available functionality depends on the runtime license and enabled features.

### Does it work with the latest React version?

The peer dependency intentionally supports React 16.14 and newer without an
upper version limit. Current and future React versions should still be tested
because a future React release can introduce breaking changes.

### Can FastGrid handle millions of rows?

FastGrid is designed for very large datasets and virtual scrolling. Actual
limits and performance depend on the grid configuration, browser, data format
and application logic.

### Does FastGrid replace an HTML table?

FastGrid is intended for interactive data-grid and spreadsheet applications.
For a small static table, a standard HTML `<table>` may be simpler.

### Can I use FastGrid without AI?

Yes. AI integration is optional. FastGrid can be controlled entirely through
its user interface and JavaScript/TypeScript API.

## License

[License](https://github.com/coqsoft/fastgrid-frameworks/blob/main/fastgrid-react/LICENSE.md) · [Notices](https://github.com/coqsoft/fastgrid-frameworks/blob/main/fastgrid-react/NOTICE.md) · [Production licensing](https://www.treegrid.com/Licensing)

The React wrapper source code is open source under the terms in `LICENSE.md`.

The included trial `FGridE.js` and any generated or embedded representation of
that runtime remain commercial COQsoft evaluation software. Production use
requires an appropriate FastGrid/FastSheet license and an externally supplied
registered runtime.
