function ordinal(day:string){
  const d=new Date(day+'T00:00:00Z')
  if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==day) throw new RangeError('Expected YYYY-MM-DD')
  return +d/86400000
}
/** A day still in progress does not break yesterday's streak. */
export function streaks(days:readonly string[],today:string){
  const now=ordinal(today)
  const dates=[...new Set(days.map(ordinal))].filter(d=>d<=now).sort((a,b)=>a-b)
  let run=0,best=0,previous=-Infinity
  for(const d of dates){
    run=d===previous+1?run+1:1
    best=Math.max(run,best)
    previous=d
  }
  return {current:previous>=now-1?run:0,best}
}
