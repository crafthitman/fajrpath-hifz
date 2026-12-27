import {test} from 'node:test'
import assert from 'node:assert/strict'
import {empty,learn,forget,review,waiting} from './dist/index.js'
const day='2028-02-28'
const a=learn(empty(),[1,4],day)
test('merges adjacent spans without modifying input',()=>{
  assert.deepEqual(learn(a,[5,7],day).known,[[1,7]])
  assert.deepEqual(a.known,[[1,4]])
})
test('keeps gaps in reviews',()=>{
  const b=forget(a,[2,3])
  assert.deepEqual(waiting({b},'2028-02-29'),[{id:'b',known:[[1,1],[4,4]]}])
  assert.deepEqual(forget(b,[1,4]),empty())
})
test('orders overdue before due and excludes future',()=>{
  const b=learn(empty(),[1,2],'2028-02-27')
  assert.deepEqual(waiting({a,b},day).map(x=>x.id),['b'])
  assert.deepEqual(waiting({a,b},'2028-02-29').map(x=>x.id),['b','a'])
})
test('leap day and year rollover',()=>{
  assert.equal(a.due,'2028-02-29')
  assert.equal(review(a,'sure','2028-12-31').due,'2029-01-03')
})
test('cap, slips and reset',()=>{
  let p=a
  for(let i=0;i<8;i++) p=review(p,'sure',p.due)
  assert.equal(p.step,4)
  assert.equal(review(p,'slips',day).step,3)
  assert.equal(review(p,'notYet',day).due,a.due)
})
test('rejects invalid input',()=>{
  for(const r of [[0,1],[2,1],[1.5,2]]) assert.throws(()=>learn(a,r,day))
  assert.throws(()=>learn(a,[1,2],'2027-02-29'))
  assert.throws(()=>review(empty(),'sure',day))
})
test('range operations match a set across 1000 edits',()=>{
  const known=new Set()
  let p=empty()
  for(let i=0;i<1000;i++){
    const start=1+(i*17)%43,end=start+i%9
    const add=i%3!==0
    p=add?learn(p,[start,end],day):forget(p,[start,end])
    for(let j=start;j<=end;j++) add?known.add(j):known.delete(j)
    assert.deepEqual(p.known.flatMap(([l,r])=>Array.from({length:r-l+1},(_,k)=>l+k)),[...known].sort((a,b)=>a-b))
  }
})
