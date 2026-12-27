export function reminders(times:Record<string,Date>, offsets:Record<string,number>={}, after?:Date){
  if(after&&!Number.isFinite(after.getTime())) throw new RangeError('Invalid cutoff')
  return Object.entries(times).map(([name,time])=>{
    const minutes=Object.hasOwn(offsets,name)?offsets[name]:0
    const at=new Date(time.getTime()+minutes*60000)
    if(!Number.isSafeInteger(minutes)||!Number.isFinite(at.getTime())) throw new RangeError('Invalid time or offset')
    return {name,at}
  }).filter(x=>!after||x.at>after).sort((a,b)=>a.at.getTime()-b.at.getTime())
}
