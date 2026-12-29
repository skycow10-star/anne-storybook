const sheets=castSources.map(src=>{const img=new Image();img.src=src;return img.decode().then(()=>img)})
const sketches=new Map()
// Composite the paper-backed portraits at draw time. Only paper connected to
// a tile edge is transparent, leaving eyes and light fabrics intact.
function sketch(id){
 if(!sketches.has(id))sketches.set(id,sheets[Math.floor(id/9)].then(img=>{
 const c=document.createElement('canvas'),w=c.width=c.height=410
 const g=c.getContext('2d')
 g.drawImage(img,Math.round(id%3*img.width/3)+4,Math.round(Math.floor(id%9/3)*img.height/3)+4,w,w,0,0,w,w)
 const pixels=g.getImageData(0,0,w,w),d=pixels.data,queue=[]
 function visit(p){
 const k=p*4
 if(d[k+3]&&d[k]>237&&d[k+1]>217&&d[k+2]>188&&d[k]-d[k+1]<30){
 d[k+3]=0;queue.push(p)
 }
 }
 for(let i=0;i<w;i++){visit(i);visit(i*w);visit(i*w+w-1);visit(w*(w-1)+i)}
 for(let j=0;j<queue.length;j++){
 const p=queue[j]
 if(p%w)visit(p-1);if(p%w<w-1)visit(p+1)
 visit(p-w);visit(p+w)
 }
 // Remove enclosed paper between curls, preserving the face and light collars.
 const original=d.slice(),seen=new Uint8Array(w*w)
 for(let p=0;p<w*w;p++){
  if(seen[p]||!d[p*4+3])continue
  const x=p%w,y=Math.floor(p/w)
  if(y>w*.79||x>w*.35&&x<w*.66&&y>w*.31&&y<w*.67)continue
  if(d[p*4]<247||d[p*4+1]<235||d[p*4+2]<210)continue
  queue.length=0
  function paper(n){
   const k=n*4
   if(d[k+3]&&d[k]>244&&d[k+1]>231&&d[k+2]>206){
    d[k+3]=0;seen[n]=1;queue.push(n)
   }
  }
  paper(p)
  for(let i=0;i<queue.length;i++){
   const a=queue[i];paper(a-1);paper(a+1);paper(a-w);paper(a+w)
  }
  if(queue.length<245)for(const a of queue)d[4*a+3]=original[4*a+3]
 }
 g.putImageData(pixels,0,0)
 return c
 }))
 return sketches.get(id)
}
const stageBox=document.querySelector('#cast')
const actors=['left','right'].map(place=>{
 const wrap=document.createElement('div')
 wrap.className='actor '+place;stageBox.append(wrap)
 return wrap
})
function stageBeat(pair,side){
 stageBox.hidden=!pair
 if(!pair){actors.forEach(a=>{a.dataset.id='';a.replaceChildren()});return}
 actors.forEach((a,i)=>{
 const id=pair[i],active=side===(i?'right':'left')
 a.hidden=id==null
 a.classList.toggle('listening',!active)
 a.classList.toggle('mirror',!!i&&(id<6||id>=9&&id<=14||id>=17&&id<27||id>=42))
 if(a.dataset.id===String(id))return
 a.dataset.id=String(id)
 if(id==null){a.replaceChildren();return}
 sketch(id).then(source=>{
 if(a.dataset.id!==String(id))return
 const frame=document.createElement('canvas')
 frame.width=frame.height=source.width
 frame.getContext('2d').drawImage(source,0,0)
 const old=a.lastChild
 if(old){old.style.opacity=0;setTimeout(()=>old.remove(),210)}
 a.append(frame)
 })
 })
}
function stageFor(c,i){
 const {pair,side}=chapters[c][2][i]
 stageBeat(pair?.map(n=>n==='h'?null:n),side)
 return side
}
