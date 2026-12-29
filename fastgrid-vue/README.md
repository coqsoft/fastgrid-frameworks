# FastGrid for Vue — Data Grid & XLSX Spreadsheet

[![npm version](https://img.shields.io/npm/v/fastgrid-vue.svg)](https://www.npmjs.com/package/fastgrid-vue)
[![Vue 3.2+](https://img.shields.io/badge/Vue-3.2%2B-15657d.svg)](https://www.treegrid.com/FDoc/FastGridVue.html)
[![TypeScript declarations](https://img.shields.io/badge/TypeScript-included-3178c6.svg)](https://www.treegrid.com/FDoc/FastGridVue.html)

Build an editable tree grid or an XLSX editor with a Vue single-file component. Bind data with `:src`, listen for edits with `@set-value` and access the grid through a template ref.

**[Live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)** · [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) · [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) · [1M-row XLSX demo](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html) · [Vue guide](https://www.treegrid.com/FDoc/FastGridVue.html) · [Pricing](https://www.treegrid.com/Prices)

```bash
npm install fastgrid-vue
```

Need a new project? Use [`create-fastgrid-vue`](https://www.npmjs.com/package/create-fastgrid-vue) instead. COQsoft’s wrapper is MIT-licensed. The runtime is a [commercial trial](https://www.treegrid.com/Licensing).

[![FastGrid: orders grouped by region, with expandable rows, monthly totals and in-cell charts](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastgrid-column-sets.png)](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)

[Explore the live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html): expand a group to see how the same grid displays customer records, charts and monthly detail rows with different columns. Choose the million-row dataset under **Data** to test virtual scrolling.

## Start a new Vue project

If you don't already have an app, run this command with Node.js 22.22.3+ and npm:

```bash
npm create fastgrid-vue@latest my-grid
```

Choose `quick-start` for one grid or `examples` for large datasets, pivot tables and XLSX workbooks. Accept the prompt to install dependencies and start the dev server.

## Render a grid

Paste this into a Vue single-file component. For Nuxt or other SSR setups, render the grid on the client.

```vue
<script setup>
import { FastGrid } from "fastgrid-vue";

const src = {
   Cols: ["Customer", "Country", "Orders"],
   Head: [{ D: "Header", V: { Customer: "Customer", Country: "Country", Orders: "Orders" } }],
   Body: [
      { V: { Customer: "Alice", Country: "United States", Orders: 120 } },
      { V: { Customer: "Bob", Country: "Germany", Orders: 85 } }
   ]
};
</script>

<template>
   <FastGrid :src="src" style="display:block;height:500px;width:100%" />
</template>
```

`Cols` defines the columns, `Head` sets their labels and `Body` supplies row values. Give the grid a height so it has space to scroll.

## Open an XLSX workbook with FastSheet

Keep the component above and replace its `src` definition with this one. Serve an XLSX file at `/reports/orders.xlsx` in your app, or change the URL to point to your file.

```js
const src = [{ Cfg: { Style: "Bare" } }, "/reports/orders.xlsx"];
```

[![FastSheet: an audit workbook with a formula bar, a selected range and multiple worksheets](https://raw.githubusercontent.com/coqsoft/fastgrid-frameworks/main/.github/images/fastsheet-xlsx.png)](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html)

[Try the sample workbook](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) or [open a million-row sheet](https://www.treegrid.com/FExamples/Complex/07-Excel1M/Excel1M.html). You can switch worksheets, edit formulas and format cell ranges without installing a second Vue package.

## Trial and registered runtime

The default entry point contains the trial FastGrid/FastSheet runtime:

```js
import { FastGrid } from "fastgrid-vue";
```

For a purchased runtime:

```js
import { FastGrid } from "fastgrid-vue/registered";
```

The registered entry point does not load `FGridE.js`. Supply it separately:

```html
<script src="/FGridE.js"></script>
```

or:

```js
import "./FGridE.js";
```

Do not publish registered `FGridE.js` or serial code.

## Accessing the FastGrid API with `ref`

```vue
<script setup>
import { ref } from "vue";
import { FastGrid } from "fastgrid-vue";

const src = { Cols: ["A"], Body: [{ V: ["Hello"] }] };
const gridRef = ref(null);

function readValue() {
   console.log(gridRef.value?.Get(1, "A"));
}

function writeValue() {
   gridRef.value?.Set(1, "A", "", "Updated", 1);
}
</script>

<template>
   <FastGrid ref="gridRef" :src="src" style="height:320px" />
   <button @click="readValue">Read value</button>
   <button @click="writeValue">Write value</button>
</template>
```

## Vue events

FastGrid events are exposed as Vue event props:

```vue
<FastGrid
   :src="src"
   @set-value="onSetValue"
   @click="onClick"
/>
```

The wrapper maps:

```text
@set-value → FastGrid OnSetValue
@ready     → FastGrid OnReady
@click     → FastGrid OnClick
@filter    → FastGrid OnFilter
@sort      → FastGrid OnSort
@save      → FastGrid OnSave
```

Example handlers for a grid configured with `src`:

```js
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

## TypeScript and Vue

The wrapper includes TypeScript declarations and can be used with Vue and
`<script setup lang="ts">`.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { FastGrid } from "fastgrid-vue";

const src = { Cols: ["A"], Body: [{ V: ["Hello"] }] };
const gridRef = ref<TGrid | null>(null);

function writeValue(): void {
   gridRef.value?.Set(1, "A", "", "Updated", 1);
}
</script>

<template>
   <FastGrid ref="gridRef" :src="src" style="height:320px" />
   <button @click="writeValue">Write value</button>
</template>
```

## Large datasets and virtual scrolling

FastGrid renders visible cells instead of creating DOM elements for the entire dataset. In the [column sets demo](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html), choose a larger dataset under **Data**, then scroll, sort and expand groups. Try the [pivot grid](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) to compare totals by location and date.

Performance depends on your data format, browser, device, layout, event handlers, formulas and custom cell content. [Measure a representative workload](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md) before choosing a configuration.

## AI-assisted Vue data grids

FastGrid can describe grid structure, data fields, permissions and custom API
functions to an AI provider. It can assist with analysis, filtering, sorting,
grouping, editing, formulas and spreadsheet operations.

Do not expose production AI API keys in a public Vue bundle. Use a secured
server-side bridge.

## Vue SSR

The runtime is browser-oriented. If using Nuxt or another SSR environment,
initialize the grid in a browser-only component or after browser mounting as
appropriate for your application.

## Documentation and support

[Vue integration](https://www.treegrid.com/FDoc/FastGridVue.html) · [API search](https://www.treegrid.com/FDoc/SearchAttr.html) · [All examples](https://www.treegrid.com/Examples) · [Performance guide](https://github.com/coqsoft/fastgrid-frameworks/blob/main/PERFORMANCE.md)

[Source](https://github.com/coqsoft/fastgrid-frameworks/tree/main/fastgrid-vue) · [Integration issues](https://github.com/coqsoft/fastgrid-frameworks/issues) · [Changelog](https://github.com/coqsoft/fastgrid-frameworks/blob/main/CHANGELOG.md) · [COQsoft support](https://www.treegrid.com/Contacts)

[FastGrid](https://www.treegrid.com/FastGrid) · [FastSheet](https://www.treegrid.com/FastSheet) · [Customer references](https://www.treegrid.com/References) · [Licensing](https://www.treegrid.com/Licensing) · [Purchase](https://www.treegrid.com/Purchase)

## FAQ

### Is `fastgrid-vue` the official Vue wrapper for FastGrid?

Yes. It is the official Vue integration maintained for FastGrid and
FastSheet by COQsoft.

### Is the Vue wrapper open source?

Yes. The Vue wrapper source code is open source. The included trial runtime
and externally supplied registered `FGridE.js` are covered by separate
FastGrid/FastSheet trial or commercial terms.

### Does the package include FastGrid?

The default entry point includes an evaluation runtime. Licensed production
applications use the `fastgrid-vue/registered` entry point with a separately
supplied registered `FGridE.js`.

### Can the wrapper display FastSheet spreadsheets?

Yes. FastGrid and FastSheet use the same runtime and Vue component.
Available functionality depends on the runtime license and enabled features.

### Does it work with the latest Vue version?

The peer dependency intentionally supports Vue 3.2 and newer without an
upper version limit. Current and future Vue versions should still be tested
because a future Vue release can introduce breaking changes.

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

[License](https://github.com/coqsoft/fastgrid-frameworks/blob/main/fastgrid-vue/LICENSE.md) · [Notices](https://github.com/coqsoft/fastgrid-frameworks/blob/main/fastgrid-vue/NOTICE.md) · [Production licensing](https://www.treegrid.com/Licensing)

The Vue wrapper source code is open source under the terms in `LICENSE.md`.

The included trial `FGridE.js` remains commercial COQsoft evaluation software.
Production use requires an appropriate FastGrid/FastSheet license and a
separately supplied registered runtime.
