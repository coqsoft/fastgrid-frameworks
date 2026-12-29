# FastGrid for Angular — Data Grid & XLSX Spreadsheet

[![npm version](https://img.shields.io/npm/v/fastgrid-angular.svg)](https://www.npmjs.com/package/fastgrid-angular)
[![Angular 17+](https://img.shields.io/badge/Angular-17%2B-15657d.svg)](https://www.treegrid.com/FDoc/FastGridAngular.html)
[![TypeScript declarations](https://img.shields.io/badge/TypeScript-included-3178c6.svg)](https://www.treegrid.com/FDoc/FastGridAngular.html)

Add an editable data grid or an XLSX editor to an Angular app with one standalone component. Bind data with `[src]`, listen for edits with `(setValue)` and access the API with `ViewChild`.

**[Live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)** · [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) · [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) · [1M-row XLSX demo](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html) · [Angular guide](https://www.treegrid.com/FDoc/FastGridAngular.html) · [Pricing](https://www.treegrid.com/Prices)

```bash
npm install fastgrid-angular
```

Need a new project? Use [`create-fastgrid-angular`](https://www.npmjs.com/package/create-fastgrid-angular) instead. COQsoft’s wrapper is MIT-licensed. The runtime is a [commercial trial](https://www.treegrid.com/Licensing).

[![FastGrid: orders grouped by region, with expandable rows, monthly totals and in-cell charts](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastgrid-column-sets.png)](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)

[Explore the live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html): expand a group to see how the same grid displays customer records, charts and monthly detail rows with different columns. Choose the million-row dataset under **Data** to test virtual scrolling.

## Start a new Angular project

If you don't already have an app, run this command with Node.js 22.22.3+ and npm:

```bash
npm create fastgrid-angular@latest my-grid
```

Choose `quick-start` for one grid or `examples` for large datasets, pivot tables and XLSX workbooks. Accept the prompt to install dependencies and start the dev server.

## Render a grid

Import `FastGridComponent` in a standalone component. The wrapper declares Angular 17+ and RxJS 7.8+ as peer dependencies.

```ts
import { Component } from "@angular/core";
import { FastGridComponent } from "fastgrid-angular";

@Component({
   selector: "app-root",
   standalone: true,
   imports: [FastGridComponent],
   template: `<fast-grid [src]="src" style="display:block;height:500px"></fast-grid>`
})
export class AppComponent {
   readonly src = {
      Cols: ["Customer", "Country", "Orders"],
      Head: [{ D: "Header", V: { Customer: "Customer", Country: "Country", Orders: "Orders" } }],
      Body: [
         { V: { Customer: "Alice", Country: "United States", Orders: 120 } },
         { V: { Customer: "Bob", Country: "Germany", Orders: 85 } }
      ]
   };
}
```

`Cols` defines the columns, `Head` sets their labels and `Body` supplies row values. Give the grid a height so it has space to scroll.

## Open an XLSX workbook with FastSheet

Keep the component above and replace its `src` definition with this one. Serve an XLSX file at `/reports/orders.xlsx` in your app, or change the URL to point to your file.

```ts
readonly src = [
   { Cfg: { Style: "Bare" } },
   "/reports/orders.xlsx"
];
```

[![FastSheet: an audit workbook with a formula bar, a selected range and multiple worksheets](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastsheet-xlsx.png)](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html)

[Try the sample workbook](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) or [open a million-row sheet](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html). You can switch worksheets, edit formulas and format cell ranges without installing a second Angular package.

## FastGrid trial entry point

The default entry point includes the FastGrid/FastSheet trial runtime:

```ts
import {
   FastGridComponent,
   type FastGridOutputEvent
} from "fastgrid-angular";
```

The trial runtime is initialized automatically when the first grid component is
created. No separate `FGridE.js` script tag is required for evaluation.

```html
<fast-grid [src]="src"></fast-grid>
```

## Registered FastGrid entry point

Licensed applications should use:

```ts
import { FastGridComponent } from "fastgrid-angular/registered";
```

The registered entry point does not contain or automatically load `FGridE.js`.
Load your externally supplied registered runtime before creating the Angular
component.

For example:

```html
<script src="/FGridE.js"></script>
```

or import the licensed runtime from your application source:

```ts
import "./FGridE.js";
```

Do not publish or commit your registered `FGridE.js` or FastGrid serial code.

## Accessing the FastGrid API with `ViewChild`

```html
<fast-grid #grid [src]="src" style="display:block;height:320px"></fast-grid>

<button type="button" (click)="readValue()">Read value</button>
<button type="button" (click)="writeValue()">Write value</button>
```

```ts
import { Component, ViewChild } from "@angular/core";
import { FastGridComponent } from "fastgrid-angular";

@Component({
   selector: "app-root",
   standalone: true,
   imports: [FastGridComponent],
   templateUrl: "./app.component.html"
})
export class AppComponent {
   readonly src = {
      Cols: ["A", "B", "C"],
      Head: ["Header"],
      Body: [
         { V: [100, 200, 300] },
         { V: [400, 500, 600] }
      ]
   };

   @ViewChild(FastGridComponent)
   grid!: FastGridComponent;

   readValue(): void {
      console.log(this.grid.Get(1, "A"));
   }

   writeValue(): void {
      this.grid.Set(1, "A", "", "Updated", 1);
   }
}
```

The component exposes the FastGrid API directly and also provides:

```ts
grid.grid
grid.api
grid.getGrid()
```

## Angular inputs

The primary input is `src`:

```html
<fast-grid [src]="src"></fast-grid>
```

`src` can contain:

- a FastGrid JSON configuration object;
- a URL;
- CSV data;
- an XLSX file URL;
- an array combining configuration and data sources;
- workbook and sheet definitions.

You can pass an event map:

```html
<fast-grid [src]="src" [events]="events"></fast-grid>
```

```ts
readonly events = {
   OnReady: (grid: TGrid) => {
      console.log("Ready:", grid.id);
   },
   OnSetValue: (
      grid: TGrid,
      row: TRow,
      col: TCol,
      value: unknown,
      changes: number
   ) => {
      console.log("Changed:", row.id, col.id, value, changes);
   }
};
```

Set `runInsideAngular` to control whether FastGrid callbacks re-enter the Angular
zone:

```html
<fast-grid
   [src]="src"
   [runInsideAngular]="false">
</fast-grid>
```

This can be useful for performance-sensitive grids with frequent events.

## Angular input event handlers

Use an Angular input when the FastGrid event handler needs to return a value:

```html
<fast-grid
   [src]="src"
   [onEndEdit]="onEndEdit">
</fast-grid>
```

```ts
readonly onEndEdit: TFGrid["OnEndEdit"] =
   (grid, row, col, value, save) => {
      if(!save) return null;
      return null;
   };
```

Input event names use the FastGrid event name with a lowercase `on` prefix:

```text
OnClick     → onClick
OnReady     → onReady
OnSetValue  → onSetValue
OnEndEdit   → onEndEdit
```

## Angular output events

Use Angular outputs for notification-style events whose return value is ignored:

```html
<fast-grid
   [src]="src"
   (ready)="onReady($event)"
   (click)="onClick($event)"
   (setValue)="onSetValue($event)">
</fast-grid>
```

```ts
import type { FastGridOutputEvent } from "fastgrid-angular";

onReady(event: FastGridOutputEvent<"ready">): void {
   console.log("FastGrid ready:", event.grid.id);
}

onClick(event: FastGridOutputEvent<"click">): void {
   if(event.row && event.col) {
      console.log("Clicked:", event.row.id, event.col.id);
   }
}

onSetValue(event: FastGridOutputEvent<"setValue">): void {
   console.log("New value:", event.value);
}
```

## Entry points

| Entry point | Description |
| --- | --- |
| `fastgrid-angular` | Angular component with the included trial runtime |
| `fastgrid-angular/registered` | Angular component for an externally supplied registered runtime |
| `fastgrid-angular/core` | Shared Angular wrapper types, event bindings and base implementation |

## Angular compatibility

The package declares Angular 17 and newer as supported peer versions:

```json
{
  "peerDependencies": {
    "@angular/common": ">=17.0.0",
    "@angular/core": ">=17.0.0",
    "rxjs": ">=7.8.0"
  }
}
```

There is intentionally no upper Angular major-version limit. This allows:

```bash
npm install fastgrid-angular
```

in newer Angular projects without requiring a wrapper release only to widen the
peer dependency range.

Future Angular versions can still introduce breaking changes. The current
Angular release should therefore be tested regularly in CI.

## Server-side rendering

The Angular wrapper checks whether it is running in a browser before creating
the FastGrid runtime. The actual data grid is initialized only in the browser.

When using Angular SSR:

- do not access the grid API before the component view is initialized;
- keep browser-only FastGrid operations behind Angular lifecycle checks;
- load a registered `FGridE.js` only in the browser.

## Large datasets and virtual scrolling

FastGrid renders visible cells instead of creating DOM elements for the entire dataset. In the [column sets demo](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html), choose a larger dataset under **Data**, then scroll, sort and expand groups. Try the [pivot grid](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) to compare totals by location and date.

Performance depends on your data format, browser, device, layout, event handlers, formulas and custom cell content. [Measure a representative workload](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md) before choosing a configuration.

## AI-assisted Angular data grids

FastGrid can expose the structure, data and allowed operations of a grid to an
AI provider. Depending on configuration and permissions, AI can assist users
with tasks such as:

- searching and analyzing grid data;
- filtering and sorting;
- grouping;
- selecting rows and cells;
- editing values;
- creating or modifying spreadsheet content;
- generating formulas;
- working with images;
- exporting data.

API keys must not be embedded in public production frontend code. Production
applications should communicate with AI services through an appropriately
secured server-side bridge or another approved credential mechanism.

## Documentation and support

[Angular integration](https://www.treegrid.com/FDoc/FastGridAngular.html) · [API search](https://www.treegrid.com/FDoc/SearchAttr.html) · [All examples](https://www.treegrid.com/Examples) · [Performance guide](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md)

[Source](https://github.com/coqsoft/fastgrid-frameworks/tree/main/fastgrid-angular) · [Integration issues](https://github.com/coqsoft/fastgrid-frameworks/issues) · [Changelog](https://github.com/coqsoft/fastgrid-frameworks/blob/main/CHANGELOG.md) · [COQsoft support](https://www.treegrid.com/Contacts)

[FastGrid](https://www.treegrid.com/FastGrid) · [FastSheet](https://www.treegrid.com/FastSheet) · [Customer references](https://www.treegrid.com/References) · [Licensing](https://www.treegrid.com/Licensing) · [Purchase](https://www.treegrid.com/Purchase)

## FAQ

### Is `fastgrid-angular` the official Angular wrapper for FastGrid?

Yes. It is the official Angular integration maintained for FastGrid and
FastSheet by COQsoft.

### Is the Angular wrapper open source?

Yes. The Angular wrapper source code is open source. The included trial runtime
and externally supplied registered `FGridE.js` are covered by separate
FastGrid/FastSheet trial or commercial terms.

### Does the package include FastGrid?

The default entry point includes an evaluation runtime. Licensed production
applications use the `fastgrid-angular/registered` entry point with a separately
supplied registered `FGridE.js`.

### Can the wrapper display FastSheet spreadsheets?

Yes. FastGrid and FastSheet use the same runtime and Angular component.
Available functionality depends on the runtime license and enabled features.

### Does it work with the latest Angular version?

The peer dependency intentionally supports Angular 17 and newer without an
upper version limit. Current and future Angular versions should still be tested
because a future Angular release can introduce breaking changes.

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

[License](https://github.com/coqsoft/fastgrid-frameworks/blob/main/fastgrid-angular/LICENSE.md) · [Notices](https://github.com/coqsoft/fastgrid-frameworks/blob/main/fastgrid-angular/NOTICE.md) · [Production licensing](https://www.treegrid.com/Licensing)

The Angular wrapper source code is open source.

The included trial `FGridE.js` and any generated or embedded representation of
that runtime remain commercial COQsoft evaluation software. Production use
requires an appropriate FastGrid/FastSheet license and an externally supplied
registered runtime.

See `LICENSE.md`, `NOTICE.md` and the official
[licensing information](https://www.treegrid.com/Licensing).
