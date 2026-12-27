import type {Range} from './index.js'
export function positive(n:number){
  if(!Number.isSafeInteger(n)||n<1) throw new RangeError('Positive integer required')
}
/** End verses for consecutive page segments within a single surah. */
export function splitPages([first,last]:Range, ends:readonly number[]){
  positive(first); positive(last)
  if(first>last || !ends.length || last>ends[ends.length-1]) throw new RangeError('Outside layout')
  const out: {segment:number, range:Range}[]=[]
  let start=1
  for(const [i,end] of ends.entries()){
    positive(end)
    if(end<start) throw new RangeError('Page ends must increase')
    if(start<=last && end>=first) out.push({segment:i+1,range:[Math.max(first,start),Math.min(last,end)]})
    start=end+1
  }
  return out
}
