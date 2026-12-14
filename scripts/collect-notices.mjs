// Inventário reprodutível de licenças; nunca inventar textos ausentes.
import fs from 'node:fs'
import path from 'node:path'
const lock=JSON.parse(fs.readFileSync('package-lock.json','utf8'))
const entries=Object.entries(lock.packages).filter(([name])=>name)
const lines=['# Third-party dependency notices','','Generated from package-lock.json and files installed with npm ci. Optional foreign-platform packages can be absent. Tool binaries are not distributed.','']
for(const [dir,meta] of entries){
 const installed=fs.existsSync(path.join(dir,'package.json'))
 lines.push('## '+dir+' @ '+(meta.version||'unknown'),'','Declared license: '+(meta.license||'not specified in lockfile')+'; installed: '+installed,'')
 if(!installed)continue
 const files=fs.readdirSync(dir).filter(name=>/^(licen[cs]e|copying|notice|copyright)([._-]|$)/i.test(name)&&fs.statSync(path.join(dir,name)).isFile())
 if(!files.length){lines.push('No top-level license/notice file found; see upstream package.','');continue}
 for(const name of files){lines.push('### '+name,'','    '+fs.readFileSync(path.join(dir,name),'utf8').replace(/\r/g,'').replace(/\n/g,'\n    '),'')}
}
fs.writeFileSync('THIRD_PARTY_NOTICES.md',lines.join('\n')+'\n')
console.log('LICENSE_INVENTORY '+entries.length)
