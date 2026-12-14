// FPS = número de intervalos entre frames / tempo efetivo observado.
// CPU é tempo de submissão do render no JS, não duração da execução na GPU.
export function createMetricsSampler(interval=1000){
  let start=null,count=0,cpu=0,shadowUpdates=0
  function reset(){start=null;count=0;cpu=0;shadowUpdates=0}
  function record(now,cpuMs,shadow,info){
    if(start===null){start=now;return null}
    count++;cpu+=cpuMs;if(shadow)shadowUpdates++
    const elapsed=now-start
    if(elapsed<interval)return null
    const snapshot={...info,fps:count*1000/elapsed,frameMs:elapsed/count,cpuMs:cpu/count,shadowUpdates,windowMs:elapsed,frames:count}
    reset();start=now
    return snapshot
  }
  return {record,reset}
}
