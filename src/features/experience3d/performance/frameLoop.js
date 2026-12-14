// Um único RAF pendente. A suspensão elimina o intervalo oculto do delta time.
export function createFrameLoop({request,cancel,onFrame}){
  let running=false,pending=null,last=null
  function tick(now){
    pending=null
    if(!running)return
    const dt=last===null?0:Math.max(0,(now-last)/1000)
    last=now
    onFrame(now,dt)
    if(running&&pending===null)pending=request(tick)
  }
  function start(){
    if(running)return
    running=true;last=null;pending=request(tick)
  }
  function stop(){
    running=false;last=null
    if(pending!==null){cancel(pending);pending=null}
  }
  return {start,stop,get running(){return running}}
}
