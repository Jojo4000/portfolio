import { PHOTOS, RULES, makePhotoPlan } from '../demos/photoModel.js'
import { STOCK_CAPACITY, stockStatus } from '../demos/stockModel.js'
import { MODULES, resolveModule, relatedModules } from '../demos/portfolioModel.js'
import styles from '../Experience3D.module.css'

function PhotoDemo({ state, dispatch, paused }) {
  const plan=makePhotoPlan(state.rule)
  return (
    <section className={styles.demo} aria-label="Demonstração Photo Organizer">
      <div className={styles.demoHeading}><div><span className={styles.stationLabel}>01 / PHOTO ORGANIZER</span><h2>Organizar sem perder ficheiros</h2></div><span className={styles.demoTag}>Dados fictícios</span></div>
      <p>Seis fotografias sintéticas, incluindo uma cópia. Escolhe a regra, consulta o plano e só depois executa. Não são lidos nem alterados ficheiros reais.</p>
      <div className={styles.demoControls}>
        <label>Regra <select className={styles.control} value={state.rule} onChange={event=>dispatch({type:'rule',rule:event.target.value})}>{Object.entries(RULES).map(([id,rule])=><option key={id} value={id}>{rule.label}</option>)}</select></label>
        <button className={styles.control} type="button" disabled={state.stage!=='idle'} onClick={()=>dispatch({type:'preview'})}>Pré-visualizar</button>
        <button className={styles.control} type="button" disabled={state.stage!=='preview'} onClick={()=>dispatch({type:'execute'})}>Executar organização</button>
        <button className={styles.control} type="button" onClick={()=>dispatch({type:'reset'})}>Reiniciar</button>
      </div>
      <p role="status">{state.stage==='idle'?PHOTOS.length+' fotografias por organizar.':state.stage==='preview'?'Plano calculado: '+plan.duplicates+' duplicado separado, sem mover cartões.':'Organização aplicada: '+(PHOTOS.length-plan.duplicates)+' originais e '+plan.duplicates+' duplicado separado.'}{paused&&' Animações em pausa.'}</p>
      {state.stage!=='idle'&&<><div className={styles.demoMetrics}>{plan.groups.map(group=><span key={group.name}><strong>{group.count}</strong> {group.name}</span>)}</div><div className={styles.tableWrap}><table className={styles.demoTable}><thead><tr><th>Fotografia</th><th>Destino</th><th>Estado</th></tr></thead><tbody>{plan.rows.map(row=><tr key={row.id}><td>{row.name}</td><td>{row.destination}</td><td>{row.duplicate?'Duplicado — separado':'Original'}</td></tr>)}</tbody></table></div></>}
    </section>
  )
}
function StockDemo({ state, dispatch }) {
  const status=stockStatus(state.quantity)
  return (
    <section className={styles.demo} aria-label="Demonstração de inventário GIAS">
      <div className={styles.demoHeading}><div><span className={styles.stationLabel}>02 / GI&AS</span><h2>Controlar movimentos de stock</h2></div><span className={styles.demoTag}>Dados fictícios</span></div>
      <p>Cada caixa representa uma unidade. A prateleira tem capacidade para seis unidades; o alerta de stock baixo é ativado com duas ou menos.</p>
      <div className={styles.demoMetrics} role="status"><span><strong>{state.quantity}/{STOCK_CAPACITY}</strong> unidades</span><span className={styles.stockStatus} data-status={status}>{status==='empty'?'Sem stock':status==='low'?'Stock reduzido':'Stock normal'}</span></div>
      <div className={styles.demoControls}>
        <button type="button" className={styles.control} disabled={state.quantity===STOCK_CAPACITY} onClick={()=>dispatch({type:'add'})}>+ Adicionar 1</button>
        <button type="button" className={styles.control} disabled={state.quantity===0} onClick={()=>dispatch({type:'remove'})}>− Retirar 1</button>
        <button type="button" className={styles.control} onClick={()=>dispatch({type:'reset'})}>Reiniciar</button>
      </div>
      <h3>Últimos movimentos</h3>
      {state.movements.length===0?<p>Sem movimentos nesta sessão.</p>:<ol className={styles.movements}>{state.movements.map((item,i)=><li key={i}>{item.delta>0?'Entrada +1':'Saída −1'} · saldo {item.quantity}</li>)}</ol>}
      <p>Simulação conceptual; não está ligada à aplicação C#/.NET original.</p>
    </section>
  )
}
function PortfolioDemo({ state, dispatch }) {
  const current=resolveModule(state.module)
  const links=relatedModules(state.module).map(id=>resolveModule(id).title)
  return (
    <section className={styles.demo} aria-label="Demonstração de arquitetura Portfolio">
      <div className={styles.demoHeading}><div><span className={styles.stationLabel}>03 / PORTFOLIO</span><h2>Explorar a arquitetura</h2></div><span className={styles.demoTag}>Grafo conceptual</span></div>
      <p>Seleciona um nó do grafo 3D ou um botão. Os nós relacionados e as ligações relevantes ficam destacados.</p>
      <div className={styles.demoControls}>
        {MODULES.map(module=><button type="button" className={styles.control} key={module.id} aria-pressed={state.module===module.id} onClick={()=>dispatch({type:'select',id:module.id})}>{module.title}</button>)}
        <button type="button" className={styles.control} onClick={()=>dispatch({type:'reset'})}>Ver grafo completo</button>
      </div>
      <div role="status">{current?<><h3>{current.title}</h3><p>{current.description}</p><p>Relações: {links.join(' · ')}</p></>:<p>Os dados locais e os serviços de metadados alimentam a interface React. Seleciona um módulo para ver a sua função.</p>}</div>
      <p>Representação da arquitetura descrita no catálogo; não executa pedidos à API.</p>
    </section>
  )
}
export default function DemoPanel({ selected, photo, photoDispatch, stock, stockDispatch, portfolio, portfolioDispatch, paused }) {
  if(selected==='photo-organizer')return <PhotoDemo state={photo} dispatch={photoDispatch} paused={paused}/>
  if(selected==='gias')return <StockDemo state={stock} dispatch={stockDispatch}/>
  if(selected==='portfolio')return <PortfolioDemo state={portfolio} dispatch={portfolioDispatch}/>
  return null
}
