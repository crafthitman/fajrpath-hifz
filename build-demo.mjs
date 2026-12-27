import fs from 'node:fs'
const code=['index','navigation','lessons','night','reminders','streaks'].map(name=>fs.readFileSync('dist/'+name+'.js','utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n')
fs.mkdirSync('docs',{recursive:true})
fs.writeFileSync('docs/index.html',fs.readFileSync('demo.html','utf8').replace('/* LIBRARY */',()=>code))
