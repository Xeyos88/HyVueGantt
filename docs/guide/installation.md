# Installation

This guide will help you install and setup HyVue Gantt in your Vue 3 project.

## Requirements

Before installing HyVue Gantt, ensure your project meets these prerequisites:

- Vue 3.5.42 or later in the Vue 3 series
- TypeScript 5.0 or higher (recommended but optional)
- Node.js 24.x for developing and building this repository. Applications consuming the library should follow their build tool's Node.js requirements.
- npm bundled with Node.js, or another compatible package manager

## Dependencies

HyVue Gantt relies on the following peer dependencies:

```json
{
  "peerDependencies": {
    "@e965/xlsx": "^0.20.3",
    "@fortawesome/free-brands-svg-icons": "^7.1.0",
    "@fortawesome/free-regular-svg-icons": "^7.1.0",
    "@fortawesome/free-solid-svg-icons": "^7.1.0",
    "@fortawesome/vue-fontawesome": "^3.0.8",
    "@vueuse/core": "^14.2.0",
    "date-holidays": "^3.23.14",
    "dayjs": "^1.11.13",
    "html2canvas": "^1.4.1",
    "jspdf": "^4.2.1",
    "lodash-es": "^4.18.0",
    "papaparse": "^5.5.2",
    "uuid": "^13.0.1",
    "vue": "^3.5.42"
  }
}
```

npm installs missing peers automatically. When upgrading an existing application, check its own lockfile with `npm audit --omit=dev`. If it still pins older versions of `dompurify`, `moment` or `source-map-js`, run `npm update dompurify moment source-map-js` in the application.

## Installation Methods

### Using npm

```bash
npm install hy-vue-gantt
```

### Using yarn

```bash
yarn add hy-vue-gantt
```

## Basic Setup

### Global Registration

Add HyVue Gantt to your Vue application by registering it in your main entry file:

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import hyvuegantt from 'hy-vue-gantt'


const app = createApp(App)
app.use(hyvuegantt)
app.mount('#app')
```

### Component Registration

Alternatively, you can import components individually:

```typescript
import { GGanttChart, GGanttRow, extendDayjs } from 'hy-vue-gantt'

extendDayjs()

export default {
  components: {
    GGanttChart,
    GGanttRow
  }
}
```

## TypeScript Support

HyVue Gantt includes built-in TypeScript declarations. To get full TypeScript support, ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "types": ["hy-vue-gantt"]
  }
}
```

## What's Next?

After installation, you might want to:

- Check out our [Quick Start Guide](/guide/quick-start) for your first Gantt chart
- Learn about [Chart Configuration](/guide/chart-configuration)
- Explore [Examples](/examples/basic) to see what's possible

## Troubleshooting

If you encounter any installation issues:

1. Ensure all peer dependencies are correctly installed
2. Check that your Vue version is compatible
3. Clear your package manager cache and node_modules
4. Try with a fresh installation

For more help, visit our [GitHub Issues](https://github.com/Xeyos88/HyVueGantt/issues) page.

## Loading optional features

The library uses dynamic imports for heavier feature dependencies:

| Dependency | Loaded when |
| --- | --- |
| `html2canvas` | Exporting PNG, SVG or PDF |
| `jspdf` | Exporting PDF |
| `papaparse` | Importing a CSV file; Jira JSON imports do not need it |
| `date-holidays` | `holidayHighlight` has a country code |
| `@e965/xlsx` | Exporting Excel (already loaded on demand) |

A bundler that supports code splitting can keep these modules out of the initial
application download. The first use of a feature waits for its chunk to load;
subsequent uses reuse the loaded module. Holiday highlighting appears once the
calendar is available and updates automatically for country/date-range changes.

These are still peer dependencies: install them as before. This changes browser
loading, not the installation size. Keep loading the Day.js locales used by your
application explicitly. Consumers that import one of these dependencies statically
elsewhere may include it in their initial bundle again.

In the sibling playground production build, with holidays disabled and before
using import/export, initial JavaScript decreased from approximately **2.43 MB to
436 kB** (gzip: **543 kB to 136 kB**, about **75% less**). This measures the entry
chunk and its static JavaScript imports, excluding CSS and deferred chunks; it is
not a measurement of total installed size or page-load time. The full calendar
remains a sizeable deferred download when holiday highlighting is enabled.
