// Gravação automatizada do browser real, não síntese de imagens. Ambiente isolado.
import assert from 'node:assert/strict'
import {spawn,execFileSync} from 'node:child_process'
import {mkdir,writeFile,stat} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const {chromium}=await import(pathToFileURL(join(process.env.PLAYWRIGHT_DIR,'node_modules/playwright/index.mjs')).href)
const out=process.env.DELIVERY_MEDIA_DIR||'delivery-media'
await mkdir(out,{recursive:true})
const origin='http://127.0.0.1:5173'
// Executa precisamente o comando documentado, em cópia extraída do código.
const server=spawn('npm',['start'],{stdio:'inherit',detached:true})
const report={method:'Playwright/Chromium actual WebGL capture; no narration; SwiftShader requested',events:[],errors:[]}
let browser,context,recording,start
try{
 let ready=false
 for(let i=0;i<180;i++){try{ready=(await fetch(origin)).ok}catch{/* start-up */}if(ready)break;await new Promise(r=>setTimeout(r,500))}
 assert.ok(ready,'npm start did not serve the application')
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
 context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1,colorScheme:'dark',reducedMotion:'no-preference',recordVideo:{dir:out,size:{width:1152,height:800}}})
 const page=await context.newPage()
 recording=page.video()
 start=Date.now()
 const mark=label=>{report.events.push({label,seconds:(Date.now()-start)/1000});console.log('VIDEO_EVENT '+JSON.stringify(report.events.at(-1)))}
 const wait=ms=>page.waitForTimeout(ms)
 const button=name=>page.getByRole('button',{name,exact:true})
 const click=async name=>{const b=button(name);await b.hover();await wait(300);await b.click()}
 const top=()=>page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
 page.on('pageerror',e=>report.errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error'&&/WebGL|shader|GLSL|THREE/i.test(m.text()))report.errors.push(m.text())})
 await page.goto(origin)
 await page.getByRole('link',{name:'3D Lab',exact:true}).waitFor()
 mark('Portefólio clássico');await wait(3200)
 await page.getByRole('link',{name:'3D Lab',exact:true}).click()
 await page.locator('canvas').waitFor({state:'visible',timeout:30000})
 assert.ok(await page.locator('canvas').evaluate(canvas=>!!canvas.getContext('webgl2')))
 await top();await page.getByLabel('Qualidade gráfica').selectOption('balanced')
 mark('Developer Lab 2.1 — vista ampla');await wait(2500)
 await click('Apresentar bancada');mark('Apresentação cinematográfica');await wait(4800)
 await click('01 · Organizar');mark('Destaque 1 — navegação');await wait(1800)
 await click('Pré-visualizar');mark('Photo Organizer — plano');await wait(2400)
 await click('Executar organização');mark('Destaque 2 — shader e fluxo');await top();await wait(5000)
 await click('02 · Controlar');mark('GI&AS — stock');await wait(1800)
 for(let i=0;i<3;i++){await click('− Retirar 1');await wait(850)}
 await page.getByText('2/6',{exact:true}).waitFor();await top();await wait(1900)
 await click('+ Adicionar 1');await top();await wait(2100)
 await click('03 · Apresentar');mark('Portfolio — arquitetura');await wait(1700)
 await click('Interface React');await top();await wait(2300)
 await click('Dados locais');await top();await wait(2000)
 await click('00 · Vista geral');await wait(1700)
 await click('Vista compacta');mark('Vista compacta');await wait(700)
 await click('Mostrar métricas');mark('Destaque 3 — diagnóstico');await page.getByTestId('graphics-metrics').waitFor({timeout:30000});await wait(2000)
 await page.getByLabel('Qualidade gráfica').selectOption('low');await wait(2400)
 await page.getByLabel('Qualidade gráfica').selectOption('high');await wait(2400)
 await click('Ocultar métricas');await top();await wait(1200)
 await page.getByRole('link',{name:'Portefólio clássico',exact:false}).click()
 await page.getByRole('link',{name:'3D Lab',exact:true}).waitFor()
 mark('Regresso ao clássico')
 await wait(Math.max(2500,75000-(Date.now()-start)))
 assert.deepEqual(report.errors,[])
 await context.close();context=null
 const raw=await recording.path()
 const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',raw],{encoding:'utf8'}).trim())
 assert.ok(Number.isFinite(duration)&&duration>0)
 // Se o runner for lento, normalizar a duração sem cortar interações; indicar o fator.
 const target=duration>88?82:duration<62?70:duration
 const factor=target/duration
 const mp4=join(out,'VIDEO_APRESENTACAO.mp4')
 execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',raw,'-vf','setpts='+factor+'*PTS,fps=24,scale=1152:-2','-an','-c:v','libx264','-preset','fast','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart',mp4],{stdio:'inherit'})
 const finalDuration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',mp4],{encoding:'utf8'}).trim())
 assert.ok(finalDuration>=60&&finalDuration<=90,'video duration '+finalDuration)
 report.rawSeconds=duration;report.durationSeconds=finalDuration;report.timeScale=factor;report.bytes=(await stat(mp4)).size
 report.events=report.events.map(e=>({...e,videoSeconds:Math.round(e.seconds*factor*10)/10}))
 report.success=true
 console.log('VIDEO_RESULT '+JSON.stringify(report))
}finally{
 if(context)await context.close()
 if(browser)await browser.close()
 await writeFile(join(out,'video-timeline.json'),JSON.stringify(report,null,2))
 try{process.kill(-server.pid,'SIGTERM')}catch{/* already stopped */}
}
