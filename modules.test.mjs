import test from 'node:test'
import assert from 'node:assert/strict'
import {splitPages} from 'fajrpath-hifz/navigation'
import {nextLesson} from 'fajrpath-hifz/lessons'
import {nightWindow} from 'fajrpath-hifz/night'
import {reminders} from 'fajrpath-hifz/reminders'
import {streaks} from 'fajrpath-hifz/streaks'
test('page boundaries',()=>{
 assert.deepEqual(splitPages([3,8],[4,7,9]).map(p=>p.range),[[3,4],[5,7],[8,8]])
 assert.throws(()=>splitPages([1,4],[4,3,6]))
})
test('lesson wraps, skips known verses and stops at page boundaries',()=>{
 const w=[5,4,3,3,5], p=[3,5]
 assert.deepEqual(nextLesson(w,p,[[4,5]],30,4),[1,3])
 assert.deepEqual(nextLesson(w,p,[[2,3]]),[1,1])
 assert.equal(nextLesson(w,p,[[1,5]]),null)
 assert.deepEqual(nextLesson(w,p,[],5),[1,1])
 assert.throws(()=>nextLesson(w,[3],[]))
})
test('night across offset change',()=>{
 const start=new Date('2026-03-07T18:00:00-05:00'), end=new Date('2026-03-08T07:00:00-04:00')
 assert.equal(nightWindow(start,end).lastThird.toISOString(),'2026-03-08T07:00:00.000Z')
 assert.throws(()=>nightWindow(end,start))
})
test('offsets applied before cutoff',()=>{
 const times={a:new Date(0),b:new Date(60000)}
 assert.deepEqual(reminders(times,{a:2,b:-1},new Date(0)),[{name:'a',at:new Date(120000)}])
 assert.throws(()=>reminders(times,{a:NaN}))
})
test('streaks deduplicate, ignore future and allow today',()=>{
 const days=['2028-02-29','2028-02-28','2028-02-29','2028-03-04']
 assert.deepEqual(streaks(days,'2028-03-01'),{current:2,best:2})
 assert.deepEqual(streaks(days,'2028-03-02'),{current:0,best:2})
 assert.throws(()=>streaks(['2028-02-30'],'2028-03-01'))
})
