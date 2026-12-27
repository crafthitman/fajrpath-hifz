import {empty,learn,review,waiting} from './dist/index.js'
const first = learn(empty(),[1,4],'2027-01-01')
console.log('Due on January 2:',JSON.stringify(waiting({'1:1':first},'2027-01-02')))
for (const rating of ['sure','slips','notYet']) {
  console.log(rating,'=> next review',review(first,rating,'2027-01-02').due)
}
