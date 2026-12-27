import {positive,splitPages} from './navigation.js'
import type {Range} from './index.js'
/** One word count per verse, indexed from verse 1 at offset 0. */
export function nextLesson(words:readonly number[], ends:readonly number[], known:readonly Range[], target=30, cursor=1):Range|null{
  positive(target); positive(cursor)
  words.forEach(positive)
  if(cursor>words.length || ends.at(-1)!==words.length) throw new RangeError('Layout mismatch')
  const pages=splitPages([1,words.length],ends)
  for(const r of known) splitPages(r,ends)
  const learned=(v:number)=>known.some(([a,b])=>a<=v&&v<=b)
  let from=cursor
  for(let i=0;learned(from);i++){
    if(i>=words.length-1) return null
    from=from%words.length+1
  }
  const end=pages.find(p=>p.range[1]>=from)!.range[1]
  let to=from, sum=words[from-1]
  while(to<end&&!learned(to+1)&&sum+words[to]/2<=target) sum+=words[to++]
  let tail=to
  while(tail<end&&!learned(tail+1)) tail++
  if(words.slice(to,tail).reduce((a,b)=>a+b,0)<=target/3) to=tail
  return [from,to]
}
