// Same-run comparison: same Chromium, viewport, DPR, profile, poses and warmup.
// This is still a software-rendering observation, not physical GPU benchmarking.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const {chromium}=await import(pathToFileURL(join(process.env.PLAYWRIGHT_DIR,'node_modules/playwright/index.mjs')).href)
const out='lab-comparison-results'
await mkdir(out,{recursive:true})
const versions=[{name:'phase9-5',dir:process.env.BASELINE_DIR,port:4175},{name:'phase9-6',dir:process.cwd(),port:4176}]
const report={viewport:{width:1280,height:800},deviceScaleFactor:1,profiles:['high','low'],comparisonView:'compact 55vh; same camera poses, updated station panels',renderer:'Chromium headless / SwiftShader requested',samples:[],errors:[]}
const servers=[]
let browser
try{
 for(const v of versions){
  const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port',String(v.port),'--strictPort'],{cwd:v.dir,stdio:'inherit'})
  servers.push(server)
  let ready=false
  for(let i=0;i<60;i++){try{ready=(await fetch('http://127.0.0.1:'+v.port)).ok}catch{/* start-up */}if(ready)break;await new Promise(r=>setTimeout(r,250))}
  assert.ok(ready,v.name+' preview did not start')
 }
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
 for(const v of versions){
  const context=await browser.newContext({viewport:report.viewport,deviceScaleFactor:1,colorScheme:'dark',reducedMotion:'reduce'})
  const page=await context.newPage()
  page.on('pageerror',e=>report.errors.push(v.name+': '+e.message))
  page.on('console',m=>{if(m.type()==='error'&&/WebGL|shader|GLSL|THREE/i.test(m.text()))report.errors.push(v.name+': '+m.text())})
  await page.goto('http://127.0.0.1:'+v.port+'/experience')
  await page.locator('canvas').waitFor({state:'visible',timeout:30000})
  await page.getByLabel('Qualidade gráfica').selectOption('high')
  if(v.name==='phase9-5'||v.name==='phase9-6'){
   await page.waitForTimeout(1800)
   await page.locator('canvas').screenshot({path:join(out,v.name+'-expanded.png')})
   await page.getByRole('button',{name:'Vista compacta',exact:true}).click()
  }
  await page.getByRole('button',{name:'Mostrar métricas',exact:true}).click()
  const metrics=page.getByTestId('graphics-metrics')
  await metrics.waitFor({timeout:30000})
  await page.waitForTimeout(3000)
  for(let i=0;i<3;i++){
   await page.waitForTimeout(1200)
   const sample=JSON.parse(await metrics.getAttribute('data-sample'))
   assert.equal(sample.quality,'high')
   report.samples.push({version:v.name,view:'overview',sample:i+1,...sample})
   console.log('COMPARE_METRIC '+JSON.stringify(report.samples.at(-1)))
  }
  await page.locator('canvas').screenshot({path:join(out,v.name+'-overview.png')})
  await page.getByLabel('Qualidade gráfica').selectOption('low')
  await page.waitForFunction(()=>{const n=document.querySelector('[data-testid="graphics-metrics"]');return n&&JSON.parse(n.dataset.sample).quality==='low'},null,{timeout:30000})
  await page.waitForTimeout(3000)
  for(let i=0;i<3;i++){
   await page.waitForTimeout(1200)
   const sample=JSON.parse(await metrics.getAttribute('data-sample'))
   assert.equal(sample.quality,'low')
   report.samples.push({version:v.name,view:'overview',sample:i+1,...sample})
   console.log('COMPARE_METRIC '+JSON.stringify(report.samples.at(-1)))
  }
  await page.locator('canvas').screenshot({path:join(out,v.name+'-low.png')})
  await page.getByLabel('Qualidade gráfica').selectOption('high')
  for(const [name,button] of [['photo','01 · Organizar'],['stock','02 · Controlar'],['portfolio','03 · Apresentar']]){
   await page.getByRole('button',{name:button,exact:true}).click()
   await page.getByText('ESTAÇÃO PRONTA',{exact:false}).waitFor()
   await page.waitForTimeout(1500)
   await page.locator('canvas').screenshot({path:join(out,v.name+'-'+name+'.png')})
  }
  await page.getByRole('button',{name:'00 · Vista geral',exact:true}).click()
  await page.getByText('ESTAÇÃO PRONTA',{exact:false}).waitFor()
  await page.evaluate(()=>{document.documentElement.dataset.theme='light'})
  await page.waitForTimeout(1000)
  await page.locator('canvas').screenshot({path:join(out,v.name+'-light.png')})
  await context.close()
 }
 assert.deepEqual(report.errors,[])
 const old=report.samples.filter(s=>s.version==='phase9-5'),next=report.samples.filter(s=>s.version==='phase9-6')
 assert.ok(old.length===6&&next.length===6)
 assert.ok([...old,...next].every(s=>s.width===old[0].width&&s.height===old[0].height&&s.dpr===old[0].dpr))
 report.budget={calls:185,triangles:6000,withinBudget:next.every(s=>s.calls<=185&&s.triangles<=6000)}
 console.log('COMPARE_BUDGET '+JSON.stringify(report.budget))
 assert.ok(report.budget.withinBudget,'final scene exceeds draw call / triangle budget')
 report.success=true
}finally{
 await writeFile(join(out,'comparison.json'),JSON.stringify(report,null,2))
 if(browser)await browser.close()
 for(const server of servers)server.kill()
}
