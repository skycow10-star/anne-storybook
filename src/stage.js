// Each beat holds the two performers in place across a cut. null means off stage.
// In the station illustration Anne is already seated at the right.
const duets=[
 [0,0,0,0,[18],[0],[1],[1],0],
 [[1,28],[1,27],0,[1,29],[1,27],[1,27],[1,29],[1,28],[1,27],[1,29]],
 [[3,2],[3,2],[3,6],0,[3,31],[3,33],[4,30],[4,2],0,0,[19,3],0,[4,32],[4,6],[4,34]],
 [0,[12,32],[12,8],[3,31],0,[12,30],0,[9,30],[9,34],[9,7],[9,34]],
 [0,[11,32],[11,8],0,[11,20],[11,20],0,[9,31],0],
 [[9,7],[9,30],[10,32],0,[3,31],[3,32],[3,6],[13,31],0],
 [0,[10,32],[2,31],[10,35],0,[22,13],[13,30],[13,7],0,[9,32],[9,7],0,[23,31],[23,33],[23,30]],
 [0,[24,6],[24,30],0,[14,30],[14,32],[14,30],[25,26],[25,26],0,0,[2,15],[2,15],[2,15],[2,15]],
 [0,[5,16],[5,16],0,[5,15],[5,15],0,[17,15],[17,15],[17,15],[17,15],0]
]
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
 a.classList.toggle('mirror',!!i&&id<27&&![6,7,8,15,16].includes(id))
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
function stageFor(c,i,reply,who){
 const pair=duets[c][i]
 if(!pair)return ''
 const cast=pair.slice()
 if(reply&&c!==0)cast[1]=({1:28,2:33,3:7,4:35,8:15})[c]
 const side=reply||who==='h'||[6,7,8,15,16].includes(who)||pair[1]===who?'right':'left'
 stageBeat(cast,side)
 return side
}
