const fs=require('node:fs')
const {weeks,totalContributions}=JSON.parse(fs.readFileSync(process.argv[2]))
if(!weeks.length||!Number.isInteger(totalContributions)) throw Error('Incomplete calendar')
const cells=[],path=[]
weeks.forEach(({contributionDays:days},i)=>{
 const column=[]
 for(const {weekday,contributionCount:n} of days){
  const x=24+i*18,y=60+18*weekday
  const color=['#11213b','#103e98','#006bff','#199dff','#65e5ff'][Math.min(4,Math.ceil(Math.log2(n+1)))]
  cells.push(`<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="${color}"/>`)
  column.push([x+7,y+7])
 }
 path.push(...(i%2?column.reverse():column))
})
fs.writeFileSync('activity.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1020 210" width="1020">
<style>@keyframes move{from{stroke-dashoffset:120}to{stroke-dashoffset:-7100}}.snake{animation:move 42s linear infinite}@media(prefers-reduced-motion:reduce){.snake{display:none}}</style>
<rect width="1020" height="210" rx="14" fill="#030711"/>
<text x="24" y="37" fill="#acdfff" font-family="monospace" font-size="20">${totalContributions} contributions · past year</text>
${cells.join('')}
<path class="snake" d="M${path.join(' L')}" fill="none" stroke="#7eeaff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="105 8000"/></svg>`)
