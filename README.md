# Fajr Path Hifz

An offline TypeScript library for Quran memorization. Track exactly which verses someone knows and decide when to review each page segment. No runtime dependencies, account, network calls or bundled Quran text.

## Try the demo
With Node 22+ in a checkout, run:

```sh
npm install
npm test
node demo.mjs
```

## Use in an app
Build with `npm run build` and run `npm pack`. Install the resulting .tgz in your project with npm.

```js
import { empty, learn, forget, waiting, review } from 'fajrpath-hifz'

let part = learn(empty(), [1, 7], '2027-01-01')
part = forget(part, [4, 5])
const queue = waiting({ '1:1': part }, '2027-01-02')
// [{ id: '1:1', known: [[1, 3], [6, 7]] }]
part = review(part, 'sure', '2027-01-02')
// next due 2027-01-05
```

Use one record per surah and page segment. Supply your own page boundaries and stable IDs. Split passages crossing a boundary before calling learn. Verse ranges are inclusive and start at 1. Pass the learner's local calendar date as YYYY-MM-DD. Treat returned records as immutable and persist them yourself. Only use validated records from your own store.

Learning resets that segment to tomorrow. Forgetting the last verse clears its schedule. Review intervals are 1, 3, 7, 14 and 30 days. A sure rating advances one step, slips backs up one, and notYet resets. The queue shows overdue segments first. This is a scheduling convention, not a measure of mastery.

## Contributing
Open an issue with synthetic examples, expected output and actual output. Please keep personal study records private. Include regression tests with changes. Planned work includes a page-splitting helper and storage validation.

Adapted from Fajr Path's memorization logic. This package contains no mobile app, account data, translations or audio. MIT licensed.
