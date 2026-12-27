/** Caller supplies local prayer times as absolute instants, including next-day Fajr. */
export function nightWindow(maghrib:Date,fajr:Date){
  const start=maghrib.getTime(), duration=fajr.getTime()-start
  if(!(duration>0 && duration<=86400000)) throw new RangeError('Expected the next Fajr')
  return {middle:new Date(start+duration/2),lastThird:new Date(start+duration*2/3)}
}
