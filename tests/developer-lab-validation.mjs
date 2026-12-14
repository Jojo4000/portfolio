// Regressão em browser com rede GitHub simuladamente indisponível.
// Não altera dados reais; usa um contexto novo e WebGL software.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const {chromium}=await import(pathToFileURL(join(process.env.PLAYWRIGHT_DIR,'node_modules/playwright/index.mjs')).href)
const out='lab-browser-results',origin='http://127.0.0.1:4174'
await mkdir(out,{recursive:true})
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4174','--strictPort'],{stdio:'inherit'})
const report={checks:[],errors:[]}
let browser
const pass=name=>{report.checks.push(name);console.log('LAB_CHECK '+name)}
try{
  let ready=false
  for(let i=0;i<60;i++){try{ready=(await fetch(origin)).ok}catch{/* start-up */}if(ready)break;await new Promise(r=>setTimeout(r,250))}
  assert.ok(ready)
  browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
  const context=await browser.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'})
  await context.route('https://api.github.com/**',r=>r.abort())
  const page=await context.newPage()
  page.on('pageerror',e=>report.errors.push(e.message))
  await page.goto(origin)
  await page.getByRole('link',{name:'3D Lab',exact:true}).waitFor()
  await page.getByRole('link',{name:'Explorar Developer Lab em 3D',exact:false}).waitFor()
  assert.equal(await page.locator('canvas').count(),0)
  pass('Homepage e navegação clássica sem canvas')
  await page.goto(origin+'/projects')
  await page.getByRole('heading',{name:'Projects',exact:true}).waitFor()
  await page.getByText('Live GitHub metadata is temporarily unavailable.',{exact:false}).waitFor()
  await page.getByRole('button',{name:'Python',exact:true}).click()
  await page.getByText('1 project',{exact:true}).waitFor()
  pass('Filtro de projetos e fallback da API GitHub')
  for(const [slug,title] of [['photo-organizer','Photo Organizer'],['gias-inventory-management','GIAS'],['portfolio','Portfolio']]){
    await page.goto(origin+'/projects/'+slug)
    await page.getByRole('heading',{level:1,name:new RegExp(title,'i')}).waitFor()
  }
  await page.goto(origin+'/projects/unknown');await page.getByRole('heading',{name:'Project not found'}).waitFor()
  await page.goto(origin+'/unknown');await page.getByRole('heading',{name:'404',exact:true}).waitFor()
  pass('Três detalhes de projeto e páginas 404')
  for(const lang of ['EN','PT']){
    const response=await context.request.get(origin+'/cv/Joao_Fernandes_Carvalho_CV_'+lang+'.pdf')
    assert.ok(response.ok());assert.equal((await response.body()).subarray(0,4).toString(),'%PDF')
  }
  pass('CVs em inglês e português')
  await page.goto(origin+'/experience?station=gias')
  await page.locator('canvas').waitFor({state:'visible'})
  await page.getByText('ESTAÇÃO PRONTA',{exact:false}).waitFor()
  assert.equal(await page.locator('main').getAttribute('data-station'),'gias')
  await page.getByRole('button',{name:'01 · Organizar',exact:true}).focus()
  await page.keyboard.press('Enter')
  await page.waitForURL('**/experience?station=photo-organizer')
  await page.goBack();await page.waitForURL('**/experience?station=gias')
  await page.reload();await page.getByText('ESTAÇÃO PRONTA',{exact:false}).waitFor()
  pass('Deep links, teclado, histórico e reload com movimento reduzido')
  await page.goto(origin+'/experience?station=unknown')
  await page.getByText('ESTAÇÃO PRONTA',{exact:false}).waitFor()
  assert.equal(await page.locator('main').getAttribute('data-station'),'overview')
  await page.getByRole('button',{name:'Apresentar bancada',exact:true}).click()
  await page.getByText('Apresentação indisponível',{exact:false}).waitFor()
  pass('ID inválido e respeito por movimento reduzido')
  await page.getByRole('button',{name:'02 · Controlar',exact:true}).click()
  await page.getByRole('button',{name:'− Retirar 1',exact:true}).click()
  await page.getByText('4/6',{exact:true}).waitFor()
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:844})
    await page.waitForTimeout(250)
    const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}))
    assert.ok(dimensions.scroll<=dimensions.client+1,'horizontal overflow at '+width+': '+JSON.stringify(dimensions))
  }
  pass('Layout sem overflow horizontal em quatro larguras')
  await page.setViewportSize({width:1280,height:800})
  const stage=page.getByTestId('lab-viewport')
  const expanded=await stage.boundingBox()
  await page.getByRole('button',{name:'Vista compacta',exact:true}).click()
  await page.waitForTimeout(300)
  const compact=await stage.boundingBox()
  assert.ok(expanded.height>compact.height+50)
  assert.equal(await page.getByRole('button',{name:'Vista compacta',exact:true}).getAttribute('aria-pressed'),'true')
  await page.getByRole('button',{name:'Vista compacta',exact:true}).click()
  const toggle=page.getByRole('button',{name:'Tema claro',exact:true})
  const before=await page.locator('html').getAttribute('data-theme')
  await toggle.click()
  const after=before==='dark'?'light':'dark'
  await page.waitForFunction(t=>document.documentElement.dataset.theme===t,after)
  assert.equal(await page.evaluate(()=>localStorage.getItem('portfolio-theme')),after)
  await toggle.click()
  await page.waitForFunction(t=>document.documentElement.dataset.theme===t,before)
  await page.getByText('4/6',{exact:true}).waitFor()
  pass('Vista ampla/compacta e tema partilhado sem perder estado da demo')
  await page.evaluate(()=>{document.documentElement.dataset.theme='light'})
  await page.screenshot({path:join(out,'validation-light.png'),fullPage:true})
  await page.evaluate(()=>{document.documentElement.dataset.theme='dark'})
  await page.screenshot({path:join(out,'validation-dark.png'),fullPage:true})
  pass('Mudança de tema em cena ativa (capturas)')
  // Perda real de contexto; o fallback não apaga o estado lógico da demo.
  await page.locator('canvas').evaluate(canvas=>{
    const gl=canvas.getContext('webgl2'),ext=gl.getExtension('WEBGL_lose_context')
    if(!ext)throw Error('WEBGL_lose_context indisponível')
    ext.loseContext()
  })
  await page.getByRole('alert').filter({hasText:'Não foi possível iniciar'}).waitFor()
  await page.locator('canvas').waitFor({state:'detached'})
  await page.getByText('4/6',{exact:true}).waitFor()
  await page.getByRole('button',{name:'Tentar novamente'}).click()
  await page.locator('canvas').waitFor({state:'visible'})
  await page.getByText('ESTAÇÃO PRONTA',{exact:false}).waitFor()
  await page.getByText('4/6',{exact:true}).waitFor()
  pass('Perda WebGL, fallback e reconstrução com estado preservado')
  for(let i=0;i<3;i++){
    await page.getByRole('link',{name:'Portefólio clássico',exact:false}).click()
    await page.locator('canvas').waitFor({state:'detached'})
    await page.getByRole('link',{name:'3D Lab',exact:true}).click()
    await page.locator('canvas').waitFor({state:'visible'})
    assert.equal(await page.locator('canvas').count(),1)
  }
  pass('Três ciclos de montagem/desmontagem SPA, um canvas')
  const fallback=await browser.newContext({reducedMotion:'reduce'})
  await fallback.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(type==='webgl'||type==='webgl2'||type==='experimental-webgl')return null;return original.call(this,type,...args)}})
  const p=await fallback.newPage();await p.goto(origin+'/experience?station=gias')
  await p.getByRole('alert').filter({hasText:'Não foi possível iniciar'}).waitFor()
  await p.getByRole('button',{name:'− Retirar 1',exact:true}).click()
  await p.getByText('4/6',{exact:true}).waitFor()
  await p.screenshot({path:join(out,'validation-no-webgl.png'),fullPage:true})
  await p.getByRole('link',{name:'Regressar ao portefólio',exact:true}).click()
  await p.getByRole('link',{name:'3D Lab',exact:true}).waitFor()
  pass('WebGL indisponível desde início, demo HTML e regresso')
  assert.deepEqual(report.errors,[])
  report.success=true
}finally{
  await writeFile(join(out,'validation.json'),JSON.stringify(report,null,2))
  if(browser)await browser.close()
  server.kill()
}
