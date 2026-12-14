import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import useDocumentTitle from '../../hooks/useDocumentTitle'
import ExperienceHUD from './components/ExperienceHUD.jsx'
import { createLabScene } from './scene/createLabScene.js'
import styles from './Experience3D.module.css'

export default function Experience3D() {
  const host = useRef(null)
  const controller = useRef(null)
  const [error, setError] = useState(null)
  useDocumentTitle('Developer Lab | Interactive Engineering Portfolio')
  useEffect(() => {
    let active = true
    const root = document.documentElement
    const report = failure => queueMicrotask(() => { if (active) setError(failure instanceof Error ? failure.message : String(failure)) })
    let themeObserver
    try {
      controller.current = createLabScene(host.current, { theme: root.dataset.theme, onFailure: report })
      // data-theme pertence ao modo clássico. Não criamos outro estado de preferência.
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
  return (
    <main className={styles.lab}>
      <header className={styles.header}>
        <div><p className={styles.eyebrow}>DEVELOPER LAB / FASE 01</p><h1>Interactive Engineering Portfolio</h1><p>Organizar · Controlar · Apresentar</p></div>
        <Link className={styles.back} to="/">← Portefólio clássico</Link>
      </header>
      <section className={styles.viewport} aria-label="Vista geral da bancada tridimensional">
        <div className={styles.canvas} ref={host}/>
        <div className={styles.status}>● VISTA GERAL <span> / BASE GRÁFICA</span></div>
        {error && <div className={styles.fallback} role="alert"><h2>Não foi possível iniciar a experiência 3D.</h2><p>{error}</p><p>Confirma a aceleração gráfica do browser ou consulta o modo clássico.</p><Link to="/">Regressar ao portefólio</Link></div>}
        <p className={styles.viewportNote}>Fase 1 · Cenário provisório. Navegação e demonstrações na próxima etapa.</p>
      </section>
      <ExperienceHUD/>
      <footer className={styles.footer}>Geometria procedural · Three.js / WebGL · João Fernandes Carvalho</footer>
    </main>
  )
}
