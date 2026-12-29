# FastGrid framework detector (source only)

**Looking for the grid?** Use the public packages below. This directory is a development tool in the FastGrid repository. Its `package.json` is marked `private: true`; the detector is not distributed as an npm package.

**[Live grid](https://www.treegrid.com/FExamples/Complex/02-Sets/Sets.html)** · [Pivot table](https://www.treegrid.com/FExamples/Complex/03-Pivot/Pivot.html) · [XLSX editor](https://www.treegrid.com/FExamples/Complex/05-Excel/Excel.html) · [API docs](https://www.treegrid.com/FDoc/Glossary.htm) · [Pricing](https://www.treegrid.com/Prices)

| Framework | Existing project | New project |
| --- | --- | --- |
| [Angular](https://www.treegrid.com/FDoc/FastGridAngular.html) | [`fastgrid-angular`](https://www.npmjs.com/package/fastgrid-angular) | [`create-fastgrid-angular`](https://www.npmjs.com/package/create-fastgrid-angular) |
| [React](https://www.treegrid.com/FDoc/FastGridReact.html) | [`fastgrid-react`](https://www.npmjs.com/package/fastgrid-react) | [`create-fastgrid-react`](https://www.npmjs.com/package/create-fastgrid-react) |
| [Vue](https://www.treegrid.com/FDoc/FastGridVue.html) | [`fastgrid-vue`](https://www.npmjs.com/package/fastgrid-vue) | [`create-fastgrid-vue`](https://www.npmjs.com/package/create-fastgrid-vue) |
| [Svelte](https://www.treegrid.com/FDoc/FastGridSvelte.html) | [`fastgrid-svelte`](https://www.npmjs.com/package/fastgrid-svelte) | [`create-fastgrid-svelte`](https://www.npmjs.com/package/create-fastgrid-svelte) |
| [HTML / JavaScript](https://www.treegrid.com/FDoc/FastGridHtml.html) | [Use `FGridE.js`](https://www.treegrid.com/FDoc/FastGridHtml.html) | [`create-fastgrid-html`](https://www.npmjs.com/package/create-fastgrid-html) |

For a new project, choose a framework interactively with the separate [`create-fastgrid`](https://www.npmjs.com/package/create-fastgrid) selector:

```bash
npm create fastgrid@latest my-grid
```

## Run the detector from a checkout

From an existing project, call `fastgrid.mjs` using the path to your local clone. Replace `/path/to/fastgrid-frameworks` with the actual path. Start with a preview:

```bash
node /path/to/fastgrid-frameworks/fastgrid/fastgrid.mjs --dry-run
```

To install after checking the preview, omit `--dry-run`:

```bash
node /path/to/fastgrid-frameworks/fastgrid/fastgrid.mjs --framework react
```

The script reads the nearest `package.json` and looks for project files and dependencies. It does not install a wrapper already declared in the project.

## Options

```text
--framework <angular|react|vue|svelte>
--pm <npm|pnpm|yarn|bun>
--save-dev
--dry-run
--yes
--help
--version
```

## Detection rules

- **Angular:** `angular.json`, `@angular/core` or `@angular/cli`.
- **React:** `react` or `react-dom`.
- **Vue:** `vue`.
- **Svelte:** `svelte`, `svelte.config.js` or `svelte.config.ts`.

If the result is ambiguous or no framework is detected, the interactive CLI asks you to choose. In a non-interactive environment, pass `--framework` explicitly in those cases.

The detector checks the project's `packageManager` field first, then looks for pnpm, Yarn or Bun lockfiles or a `.yarn` directory. It falls back to npm. Use `--pm` to override the selection.

## License

See [LICENSE.md](LICENSE.md). The installed wrappers include a trial runtime for evaluation. Production use requires a [commercial license](https://www.treegrid.com/Licensing) and a registered runtime.
