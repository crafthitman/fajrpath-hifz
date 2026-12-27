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
Open an issue with synthetic examples, expected output and actual output. Please keep personal study records private. Include regression tests with changes. Planned work includes storage validation.

Adapted from Fajr Path's memorization logic. This package contains no mobile app, account data, translations or audio. MIT licensed.

## Interactive demo and installation

[Open the interactive practice demo](https://crafthitman.github.io/fajrpath-hifz/) or open docs/index.html offline. Use sample verses, advance the date and rate a review. Rebuild it with npm run build followed by node build-demo.mjs.

    npm install https://github.com/crafthitman/fajrpath-hifz/releases/download/v0.2.0/fajrpath-hifz-0.2.0.tgz

## New in 0.2.0

Each module is an independent ESM import. The original root API still works.

~~~js
import { splitPages } from 'fajrpath-hifz/navigation'
import { nextLesson } from 'fajrpath-hifz/lessons'
import { nightWindow } from 'fajrpath-hifz/night'
import { reminders } from 'fajrpath-hifz/reminders'
import { streaks } from 'fajrpath-hifz/streaks'

splitPages([2,5], [3,6]) // segments 1 and 2, ranges [2,3] and [4,5]
nextLesson([8,7,9,5,6,5], [3,6], [[1,1]], 20) // [2,3]
const sunset = new Date('2027-01-01T18:00Z')
const dawn = new Date('2027-01-02T06:00Z')
nightWindow(sunset, dawn) // middle and lastThird as Dates
reminders({fajr:dawn}, {fajr:-15}) // sorted, 15 minutes early
streaks(['2027-01-01'], '2027-01-02') // {current:1,best:1}
~~~

Use a single surah per call. Supply inclusive page end verses and positive integer word counts. The optional fifth lesson argument is the starting verse (default 1). Lessons wrap to the first unlearned verse and return null when complete. Target word counts are approximate.

Night and reminder helpers consume supplied instants. They do not calculate astronomical times or send notifications. Supply the next Fajr within 24 hours. Optional third reminders argument excludes times at or before a cutoff Date. Streaks use unique local calendar days, ignore future dates and allow today to remain incomplete.

Feedback welcome via GitHub Issues. Include synthetic inputs, expected output and runtime version. Never post real user records.

