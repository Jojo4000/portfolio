import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import useDocumentTitle from '../../hooks/useDocumentTitle'
import { resolveStation } from './data/stations.js'
import ExperienceHUD from './components/ExperienceHUD.jsx'
import DemoPanel from './components/DemoPanel.jsx'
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
  const [error, setError] = useState(null)
  const [photo,photoDispatch]=useReducer(photoReducer,undefined,initialPhoto)
  const [stock,stockDispatch]=useReducer(stockReducer,undefined,initialStock)
  const [portfolio,portfolioDispatch]=useReducer(portfolioReducer,undefined,initialPortfolio)
  useDocumentTitle('Developer Lab | Interactive Engineering Portfolio')

  // O URL é a fonte única da seleção: botões, raycasting, reload e voltar/avançar.
  const selectStation = useCallback(id => {
    const nextId = resolveStation(id)?.projectId ?? null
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
      })
      // O tema continua a pertencer ao modo clássico.
      themeObserver = new MutationObserver(() => controller.current?.setTheme(root.dataset.theme))
      themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    } catch (failure) { report(failure) }
    return () => {
      active = false
      themeObserver?.disconnect()
      controller.current?.dispose()
      controller.current = null
    }
  }, [])

  useEffect(() => {
    controller.current?.select(selected)
  }, [selected])
  useEffect(() => { controller.current?.setPaused(paused) }, [paused])
  // Um efeito por estado: não há setState React no ciclo de rendering.
  useEffect(()=>{controller.current?.setDemoState('photo-organizer',photo)},[photo])
  useEffect(()=>{controller.current?.setDemoState('gias',stock)},[stock])
  useEffect(()=>{controller.current?.setDemoState('portfolio',portfolio)},[portfolio])

  const moving = arrived !== selected
  return (
    <main className={styles.lab}>
      <header className={styles.header}>
        <div><p className={styles.eyebrow}>DEVELOPER LAB / FASE 03</p><h1>Interactive Engineering Portfolio</h1><p>Organizar · Controlar · Apresentar</p></div>
        <Link className={styles.back} to="/">← Portefólio clássico</Link>
      </header>
      <nav className={styles.controls} aria-label="Navegação 3D">
        <button type="button" className={styles.control} aria-pressed={selected === null} onClick={() => selectStation(null)}>Vista geral</button>
        <button type="button" className={styles.control} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Retomar animações' : 'Pausar animações'}</button>
        <span className={styles.controlHint}>Seleciona um objeto 3D ou uma estação abaixo.</span>
      </nav>
      <section className={styles.viewport} aria-label="Bancada tridimensional interativa">
        <div className={styles.canvas} ref={host}/>
        <div className={styles.status} role="status" aria-live="polite">● {error ? 'WEBGL INDISPONÍVEL' : station?.label.toUpperCase() ?? 'VISTA GERAL'} <span>/ {error ? 'MODO ALTERNATIVO' : moving ? 'EM MOVIMENTO' : 'ESTAÇÃO PRONTA'}</span></div>
        {error && <div className={styles.fallback} role="alert"><h2>Não foi possível iniciar a experiência 3D.</h2><p>{error}</p><p>Podes continuar a consultar os projetos através dos cartões abaixo ou regressar ao modo clássico.</p><Link to="/">Regressar ao portefólio</Link></div>}
        <p className={styles.viewportNote}>Clica ou toca nos objetos. Usa Tab e Enter nos controlos. A navegação respeita a preferência de movimento reduzido.</p>
      </section>
      <DemoPanel selected={selected} photo={photo} photoDispatch={photoDispatch} stock={stock} stockDispatch={stockDispatch} portfolio={portfolio} portfolioDispatch={portfolioDispatch} paused={paused}/>
      <ExperienceHUD selected={selected} onSelect={selectStation} moving={moving && !error}/>
      <footer className={styles.footer}>Geometria procedural · Three.js / WebGL · João Fernandes Carvalho</footer>
    </main>
  )
}
