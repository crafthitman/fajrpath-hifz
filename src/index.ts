export type Range = [number, number]
export type Verdict = 'sure' | 'slips' | 'notYet'
export type Progress = { known: Range[], step: number, due: string | null }
export const REST_DAYS = Object.freeze([1, 3, 7, 14, 30])
export function empty(): Progress { return {known: [], step: 0, due: null} }

function shift(day: string, days: number) {
  const date = new Date(day + 'T00:00:00Z')
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0,10) !== day)
    throw new RangeError('Expected YYYY-MM-DD')
  date.setUTCDate(date.getUTCDate() + days)
  if (date.getUTCFullYear() > 9999) throw new RangeError('Date overflow')
  return date.toISOString().slice(0,10)
}
function validate([a,b]: Range) {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a < 1 || b < a)
    throw new RangeError('Expected an inclusive positive verse range')
}

/** Keep a separate progress record for each surah and page segment. */
export function learn(state: Progress, span: Range, today: string): Progress {
  validate(span)
  const known = addRange(state.known,span)
  return {known, step: 0, due: shift(today,1)}
}
export function forget(state: Progress, span: Range): Progress {
  validate(span)
  const known = removeRange(state.known,span)
  return known.length ? {...state, known} : empty()
}
export function review(state: Progress, verdict: Verdict, today: string): Progress {
  if (!state.known.length) throw new Error('Learn a passage first')
  if (!['sure','slips','notYet'].includes(verdict)) throw new TypeError('Unknown verdict')
  const step = verdict === 'sure' ? Math.min(state.step+1, REST_DAYS.length-1)
    : verdict === 'slips' ? Math.max(state.step-1,0) : 0
  return {...state,step,due:shift(today,REST_DAYS[step])}
}
export function waiting(records: Record<string,Progress>, today: string) {
  shift(today,0)
  return Object.entries(records).filter(([,p])=>p.due !== null && p.due <= today)
    .sort(([,a],[,b])=>a.due!.localeCompare(b.due!))
    .map(([id,p])=>({id,known:p.known}))
}
function addRange(ranges: Range[], [from, to]: Range): Range[] {
  const out: Range[] = [];
  let joined: Range = [from, to];
  for (const range of ranges) {
    if (range[1] < joined[0] - 1 || range[0] > joined[1] + 1) out.push(range);
    else joined = [Math.min(joined[0], range[0]), Math.max(joined[1], range[1])];
  }
  return [...out, joined].sort((a, b) => a[0] - b[0]);
}

function removeRange(ranges: Range[], [from, to]: Range): Range[] {
  return ranges.flatMap(([a, b]) => [[a, Math.min(b, from - 1)], [Math.max(a, to + 1), b]] as Range[]).filter(([a, b], i, all) => a <= b && all.findIndex((r) => r[0] === a && r[1] === b) === i);
}


