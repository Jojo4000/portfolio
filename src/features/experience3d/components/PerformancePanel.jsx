import { QUALITY } from '../performance/quality.js'
import styles from '../Experience3D.module.css'

export default function PerformancePanel({metrics}){
  const values=metrics?[
    ['FPS',metrics.fps.toFixed(1)],['Tempo / frame',metrics.frameMs.toFixed(1)+' ms'],
    ['Submissão CPU',metrics.cpuMs.toFixed(2)+' ms'],['Draw calls',metrics.calls],
    ['Triângulos',metrics.triangles],['Geometrias',metrics.geometries],['Texturas',metrics.textures],
    ['Buffer',metrics.width+' × '+metrics.height],['Pixel ratio',metrics.dpr.toFixed(2)],
    ['Shadow map',metrics.shadow?metrics.shadow+' × '+metrics.shadow:'Desligada'],
    ['Atualizações de sombra',metrics.shadowUpdates],
  ]:[]
  return <section className={styles.performance} aria-label="Métricas gráficas">
    <div className={styles.demoHeading}><h2>Diagnóstico gráfico</h2><span className={styles.demoTag}>{metrics?QUALITY[metrics.quality].label:'A medir'}</span></div>
    {metrics?<dl className={styles.metricGrid} data-testid="graphics-metrics" data-sample={JSON.stringify(metrics)}>{values.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>:<p>A recolher uma janela de fotogramas ativos…</p>}
    <p>Valores observados neste browser, não garantias de desempenho. Draw calls/triângulos são os contadores do renderer; geometrias e texturas são contagens, não MB. Tempo CPU mede submissão do rendering, não tempo GPU. O diagnóstico atualiza cerca de uma vez por segundo e suspende em separadores ocultos.</p>
  </section>
}
