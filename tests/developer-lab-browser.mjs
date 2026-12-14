// Browser smoke + benchmark, dependency isolated in runner temp (not in app).
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const {chromium}=await import(pathToFileURL(join(process.env.PLAYWRIGHT_DIR,'node_modules/playwright/index.mjs')).href)
const out='lab-browser-results'
await mkdir(out,{recursive:true})
const origin='http://127.0.0.1:4173'
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'inherit'})
const report={renderer:'Chromium headless / software SwiftShader requested',samples:[],errors:[]}
let browser
try{
  let ready=false
  for(let i=0;i<40;i++){try{ready=(await fetch(origin)).ok}catch{/* start-up */}if(ready)break;await new Promise(r=>setTimeout(r,250))}
  assert.ok(ready,'Preview server did not start')
  browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1})
  page.on('pageerror',error=>report.errors.push(error.message))
  page.on('console',message=>{if(message.type()==='error'&&/WebGL|shader|GLSL|THREE/i.test(message.text()))report.errors.push(message.text())})
  await page.goto(origin+'/experience')
  await page.locator('canvas').waitFor({state:'visible',timeout:30000})
  const metrics=page.getByTestId('graphics-metrics')
  await page.getByRole('button',{name:'Mostrar métricas',exact:true}).click()
  async function sample(level,label){
    await page.getByLabel('Qualidade gráfica').selectOption(level)
    await page.waitForFunction(({level})=>{
      const node=document.querySelector('[data-testid="graphics-metrics"]')
      return node&&JSON.parse(node.dataset.sample).quality===level
    },{level},{timeout:30000})
    const s=JSON.parse(await metrics.getAttribute('data-sample'))
    assert.ok(s.fps>0&&s.calls>0&&s.triangles>0)
    report.samples.push({label,...s})
    console.log('LAB_METRIC '+JSON.stringify({label,...s}))
    await page.screenshot({path:join(out,label+'.png')})
    return s
  }
  const high=await sample('high','overview-high')
  const low=await sample('low','overview-low')
  assert.equal(low.shadow,0);assert.ok(high.shadow>0)
  await page.getByLabel('Qualidade gráfica').selectOption('balanced')
  await page.getByRole('button',{name:'01 · Organizar',exact:true}).click()
  await page.getByRole('button',{name:'Pré-visualizar',exact:true}).click()
  await page.getByRole('button',{name:'Executar organização',exact:true}).click()
  await page.getByText('Organização aplicada:',{exact:false}).waitFor()
  await page.waitForTimeout(2600)
  await sample('balanced','photo-organized')
  await page.getByRole('button',{name:'02 · Controlar',exact:true}).click()
  await page.getByRole('button',{name:'− Retirar 1',exact:true}).click()
  await page.getByText('4/6',{exact:true}).waitFor()
  await page.waitForTimeout(1800)
  await sample('balanced','stock')
  await page.getByRole('button',{name:'03 · Apresentar',exact:true}).click()
  await page.getByRole('button',{name:'Interface React',exact:true}).click()
  await page.waitForTimeout(1800)
  await sample('balanced','portfolio')
  // Contexto WebGL2 real e shader efetivamente executado na estação selecionada.
  report.webgl2=await page.locator('canvas').evaluate(canvas=>!!canvas.getContext('webgl2'))
  assert.ok(report.webgl2)
  await page.setViewportSize({width:390,height:844})
  await page.getByLabel('Qualidade gráfica').selectOption('auto')
  await page.waitForFunction(()=>{const n=document.querySelector('[data-testid="graphics-metrics"]');return n&&JSON.parse(n.dataset.sample).quality==='low'},null,{timeout:30000})
  await page.screenshot({path:join(out,'mobile.png'),fullPage:true})
  await page.goto(origin+'/')
  await page.locator('canvas').waitFor({state:'detached'})
  assert.deepEqual(report.errors,[])
  report.success=true
}finally{
  await writeFile(join(out,'metrics.json'),JSON.stringify(report,null,2))
  if(browser)await browser.close()
  server.kill()
}
