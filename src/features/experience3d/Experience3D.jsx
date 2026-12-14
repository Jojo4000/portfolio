import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import useDocumentTitle from '../../hooks/useDocumentTitle'
import useTheme from '../../hooks/useTheme.js'
import { resolveStation, STATIONS } from './data/stations.js'
import ExperienceHUD from './components/ExperienceHUD.jsx'
import DemoPanel from './components/DemoPanel.jsx'
import PerformancePanel from './components/PerformancePanel.jsx'
import { QUALITY } from './performance/quality.js'
import { initialPhoto, photoReducer } from './demos/photoModel.js'
import { initialStock, stockReducer } from './demos/stockModel.js'
import { initialPortfolio, portfolioReducer } from './demos/portfolioModel.js'
import { createLabScene } from './scene/createLabScene.js'
import styles from './Experience3D.module.css'

export default function Experience3D() {
  const host = useRef(null)
  const controller = useRef(null)
  const selectionHandler = useRef(null)
  const [search, setSearch] = useSearchParams()
  const station = resolveStation(search.get('station'))
  const selected = station?.projectId ?? null
  const [arrived, setArrived] = useState(null)
  const [paused, setPaused] = useState(false)
  const [compact,setCompact]=useState(false)
  const {theme,toggleTheme}=useTheme()
  const [quality,setQuality]=useState('auto')
  const [diagnostics,setDiagnostics]=useState(false)
  const [metrics,setMetrics]=useState(null)
  const [presenting,setPresenting]=useState(false)
  const [introMessage,setIntroMessage]=useState('')
  const [error, setError] = useState(null)
  const [attempt,setAttempt]=useState(0)
  const [photo,photoDispatch]=useReducer(photoReducer,undefined,initialPhoto)
  const [stock,stockDispatch]=useReducer(stockReducer,undefined,initialStock)
  const [portfolio,portfolioDispatch]=useReducer(portfolioReducer,undefined,initialPortfolio)
  useDocumentTitle('Developer Lab | Interactive Engineering Portfolio')

  // O URL é a fonte única da seleção: botões, raycasting, reload e voltar/avançar.
  const selectStation = useCallback(id => {
    const nextId = resolveStation(id)?.projectId ?? null
    if(nextId===null)controller.current?.stopIntro()
    const next = new URLSearchParams(search)
    if (nextId) next.set('station', nextId)
    else next.delete('station')
    if (next.toString() !== search.toString()) setSearch(next)
  }, [search, setSearch])

  useEffect(() => { selectionHandler.current = selectStation }, [selectStation])
  useEffect(() => {
    let active = true
    const root = document.documentElement
    const report = failure => queueMicrotask(() => { if (active) setError(failure instanceof Error ? failure.message : String(failure)) })
    const arrival = id => queueMicrotask(() => { if (active) setArrived(id) })
    let themeObserver
    try {
      controller.current = createLabScene(host.current, {
        theme: root.dataset.theme,
        onFailure: report,
        onSelect: id => selectionHandler.current?.(id),
        onArrival: arrival,
        onDeparture: () => arrival('moving'),
        onModule: id => portfolioDispatch({type:'select',id}),
        onIntroChange: value=>queueMicrotask(()=>{if(active)setPresenting(value)}),
        onMetrics: value=>queueMicrotask(()=>{if(active)setMetrics(value)}),
      })
      // A rota clássica e o Lab usam o mesmo hook, storage e atributo data-theme.
      themeObserver = new MutationObserver(() => controller.current?.setTheme(root.dataset.theme))
      themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    } catch (failure) { report(failure) }
    return () => {
      active = false
      themeObserver?.disconnect()
      controller.current?.dispose()
      controller.current = null
    }
  }, [attempt])

  useEffect(() => {
    controller.current?.select(selected)
  }, [selected,attempt])
  useEffect(() => { controller.current?.setPaused(paused) }, [paused,attempt])
  useEffect(()=>{controller.current?.setQuality(quality)},[quality,attempt])
  useEffect(()=>{controller.current?.setMetricsEnabled(diagnostics)},[diagnostics,attempt])
  // Um efeito por estado: não há setState React no ciclo de rendering.
  useEffect(()=>{controller.current?.setDemoState('photo-organizer',photo)},[photo,attempt])
  useEffect(()=>{controller.current?.setDemoState('gias',stock)},[stock,attempt])
  useEffect(()=>{controller.current?.setDemoState('portfolio',portfolio)},[portfolio,attempt])

  const moving = arrived !== selected
  const activeIndex=STATIONS.findIndex(item=>item.projectId===selected)
  return (
    <main lang="pt-PT" className={styles.lab} data-station={selected??'overview'} data-compact={compact}>
      <header className={styles.header}>
        <div><p className={styles.eyebrow}>DEVELOPER LAB <span className={styles.edition}>/ ENGINEERING PORTFOLIO · 2.1</span></p><h1>Do dado à interface.</h1><p>Três projetos, três fluxos de trabalho. Explora a bancada interativa.</p></div>
        <div className={styles.headerActions}><button type="button" className={styles.control} aria-pressed={theme==='light'} onClick={toggleTheme}>Tema claro</button><Link className={styles.back} to="/">← Portefólio clássico</Link></div>
      </header>
      <nav className={styles.controls} aria-label="Navegação 3D">
        <div className={styles.stationNav}>
          <button type="button" className={styles.control} aria-pressed={selected===null} onClick={()=>selectStation(null)}>00 · Vista geral</button>
          {STATIONS.map(item=><button type="button" key={item.projectId} className={styles.control} aria-pressed={selected===item.projectId} onClick={()=>selectStation(item.projectId)}>{item.label.replace(' / ',' · ')}</button>)}
        </div>
        <div className={styles.effectControls}>
          <button type="button" className={styles.control} disabled={Boolean(error)||selected!==null||moving||(paused&&!presenting)} onClick={()=>{
            if(presenting){controller.current?.stopIntro();setIntroMessage('');return}
            const started=controller.current?.startIntro()
            setIntroMessage(started?'':'Apresentação indisponível com movimento reduzido ou durante a navegação.')
          }}>{presenting?'Terminar apresentação':'Apresentar bancada'}</button>
          <button type="button" className={styles.control} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Retomar animações' : 'Pausar animações'}</button>
        </div>
      </nav>
      <div className={styles.qualityControls}><label>Qualidade gráfica <select className={styles.control} value={quality} onChange={event=>setQuality(event.target.value)}><option value="auto">Automática</option>{Object.entries(QUALITY).map(([id,preset])=><option key={id} value={id}>{preset.label}</option>)}</select></label><button type="button" className={styles.control} disabled={Boolean(error)} aria-pressed={diagnostics} onClick={()=>setDiagnostics(value=>!value)}>{diagnostics?'Ocultar métricas':'Mostrar métricas'}</button><button type="button" className={styles.control} aria-pressed={compact} onClick={()=>setCompact(v=>!v)}>Vista compacta</button></div>
      {introMessage&&<p className={styles.introMessage} role="status">{introMessage}</p>}
      <div className={styles.stageFrame}>
      <div className={styles.stageRail}><span>DEVELOPER LAB / 2.1</span><span>{selected?'EXPLORAÇÃO DE ESTAÇÃO':'ORGANIZAR / CONTROLAR / APRESENTAR'}</span></div>
      <section className={styles.viewport} data-testid="lab-viewport" aria-label="Bancada tridimensional interativa">
        <div className={styles.canvas} ref={host}/>
        <div className={styles.status} role="status" aria-live="polite">● {error ? 'WEBGL INDISPONÍVEL' : station?.label.toUpperCase() ?? 'VISTA GERAL'} <span>/ {error ? 'MODO ALTERNATIVO' : presenting ? 'APRESENTAÇÃO' : moving ? 'EM MOVIMENTO' : 'ESTAÇÃO PRONTA'}</span></div>
        {error && <div className={styles.fallback} role="alert"><h2>Não foi possível iniciar a experiência 3D.</h2><p>{error}</p><p>Podes continuar a consultar os projetos através dos cartões abaixo ou regressar ao modo clássico.</p><button type="button" className={styles.control} onClick={()=>{setError(null);setPresenting(false);setArrived(null);setMetrics(null);setAttempt(n=>n+1)}}>Tentar novamente</button><Link to="/">Regressar ao portefólio</Link></div>}
        <p className={styles.viewportNote}>Explora por clique, toque ou teclado.</p>
      </section>
      <div className={styles.stageFooter}><span>{selected?'ESTAÇÃO '+String(activeIndex+1).padStart(2,'0')+' / 03':'VISTA GERAL / 03 ESTAÇÕES'}</span><span>3D EM TEMPO REAL · WEBGL</span><div className={styles.stepControls}><button type="button" className={styles.control} disabled={activeIndex<0} onClick={()=>selectStation(STATIONS[activeIndex-1]?.projectId??null)}>← Anterior</button><button type="button" className={styles.control} disabled={activeIndex===2} onClick={()=>selectStation(STATIONS[activeIndex+1]?.projectId??null)}>Seguinte →</button></div></div>
      </div>
      {diagnostics&&!error&&<PerformancePanel metrics={metrics}/>}
      <DemoPanel selected={selected} photo={photo} photoDispatch={photoDispatch} stock={stock} stockDispatch={stockDispatch} portfolio={portfolio} portfolioDispatch={portfolioDispatch} paused={paused}/>
      <ExperienceHUD selected={selected} onSelect={selectStation} moving={moving && !error}/>
      <footer className={styles.footer}>Geometria procedural · Three.js / WebGL · João Fernandes Carvalho · Fase 9.6</footer>
    </main>
  )
}
