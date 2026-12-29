const $=s=>document.querySelector(s),main=$('main'),page=$('#page'),art=$('#art'),modal=$('dialog')
const key='anne.station.v1'
let state={},stored=true,typing=0,complete=null,advance=null,scene=-1,timer,volume=false,audio
try{state=JSON.parse(localStorage.getItem(key))||{}}catch{stored=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{stored=false}}
function init(){
 if(state.c==null){
 const old=state.step
 state.c=['end','diary'].includes(old)?1:0
 state.i=({bag:1,tree:2,stars:2,dream:3,meet:5,hello:6,fear:6})[old]||0
 state.play=old==='stars'
 state.started=!!old&&old!=='intro'
 }
 state.log||={};state.wins||={};state.best=Math.max(state.c,state.best||0)
 if(state.solved)state.wins.stars=true
 volume=!!state.sound
}
init()
function beep(freq=620){
 if(!volume)return
 try{
 audio||=new AudioContext()
 if(audio.state==='suspended')audio.resume()
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*.63,t+.08)
 g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0001,t+.15)
 o.connect(g);g.connect(audio.destination);o.start();o.stop(t+.16)
 }catch{}
}
function el(parent,tag,cls='',text=''){
 const n=document.createElement(tag);n.className=cls;n.textContent=text;parent.append(n);return n
}
function button(parent,text,fn,cls=''){
 const b=el(parent,'button',cls,text);b.onclick=()=>{beep();fn()};return b
}
function clean(){
 stageBox.hidden=true
 clearInterval(typing);clearTimeout(timer);complete=advance=null
 page.replaceChildren();main.scrollTop=0
}
const names=['매슈','매슈','매슈','마릴라','마릴라','마릴라','앤','앤','앤','다이애나','다이애나','길버트','린드 부인','배리 부인','스테이시 선생님','앤','앤','길버트','역장','스펜서 부인','필립스 선생님','미니 메이','의사','조세핀 할머니','앨런 부인','루비','제인']
const sites=['브라이트 리버 역','사과꽃 길','배리 씨네 연못','초록지붕집','부엌','동쪽 방','배리 씨네 정원','에이번리 학교','다과회','배리 씨네 집','퀸스 학교','초록지붕집','에이번리']
function portrait(parent,id){
 const n=el(parent,'div','portrait')
 const k=id%9
 n.style.backgroundImage='url('+castSources[Math.floor(id/9)]+')'
 n.style.backgroundPosition=(1+49*(k%3))+'% '+(1+49*Math.floor(k/3))+'%'
 return n
}
function backdrop(bg,side=''){
 if(scene!==bg){
  scene=bg
  const prev=art.firstChild
  const layer=el(art,'div','painting')
  if(bg===0)layer.style.backgroundImage='url(assets/backgrounds/b3.png)'
  else{
   const n=bg-1
   layer.classList.add('tile')
   layer.style.backgroundImage='url(assets/backgrounds/'+['arrival','village','future'][Math.floor(n/4)]+'.png)'
   layer.style.backgroundPosition=(n%2?99:1)+'% '+(n%4>1?99:1)+'%'
  }
  if(prev)setTimeout(()=>prev.remove(),800)
 }
 art.dataset.side=side;art.dataset.bg=bg
 $('#wind').className=[0,1,6,12].includes(bg)?'':bg===9?'snow':'still'
}
for(let i=0;i<22;i++){
 const p=el($('#wind'),'i')
 p.style.cssText='left:'+Math.random()*115+'%;animation-delay:-'+Math.random()*16+'s;animation-duration:'+(10+Math.random()*9)+'s'
}
function cover(){
 clean();main.className='cover';backdrop(0)
 page.innerHTML='<div class="intro"><small>ANNE OF GREEN GABLES</small><h1><em>빨강</em> 머리 앤</h1><p>길모퉁이 너머</p><nav></nav></div>'
 button($('nav'),state.started?(state.finished?'마지막 편지':'이어서 읽기　→'):'첫 장 펼치기　→',()=>state.finished?ending():render(),'primary')
 if(state.started)button($('nav'),'목차',contents)
}
function popup(title){
 modal.replaceChildren();el(modal,'h2','',title)
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function closeBtn(){button(modal,'닫기',()=>modal.close(),'primary')}
function album(){
 popup('에이번리 사람들')
 const bios={
7:'상상 속에서 평범한 길과 연못에 새 이름을 붙이는 아이. 이름 끝의 e를 소중히 여긴다.',
1:'초록지붕집의 농부. 마릴라의 오빠다. 직접 말하기보다 앤의 이야기를 듣는 쪽이 편하다.',
4:'매슈와 농장을 꾸려 가는 동생. 깐깐해 보여도 앤의 눈물을 닦아 줄 손수건을 잊지 않는다.',
9:'배리 씨네 검은 머리 소녀. 앤과 흐르는 물 앞에서 우정을 약속한다.',
11:'앤의 반 친구. 짓궂은 말 한마디 때문에 사과할 기회를 오래 기다린다.',
12:'마릴라의 오랜 이웃. 마을의 작은 변화도 놓치지 않는 솔직한 사람이다.',
13:'다이애나와 미니 메이의 어머니. 아이들에게 무슨 일이 생길까 늘 걱정한다.',
14:'앤의 재능을 알아보고 퀸스 입학을 준비하도록 돕는 선생님.',
15:'퀸스에서 공부한 앤. 집과 자신의 꿈을 함께 지킬 길을 찾는다.',
17:'앤과 수석을 다툰 오랜 경쟁자. 앤이 집 가까이에서 일할 수 있도록 배려한다.',
18:'브라이트 리버 역에서 혼자 기다리던 앤을 처음 만난 사람.',
19:'커스버트 남매의 부탁을 잘못 전해 듣고 앤을 섬으로 데려왔다.',
20:'앤이 처음 학교에 다닐 때 만난 선생님. 칠판에 앤의 이름을 잘못 적는다.',
21:'다이애나의 어린 동생. 눈 내린 밤 갑자기 아파서 온 가족을 놀라게 한다.',
22:'눈길을 돌아 어린 미니 메이를 보러 온 의사.',
23:'다이애나의 친척 어른. 앤의 엉뚱하고 솔직한 이야기에 마음을 연다.',
24:'새로 부임한 목사님의 아내. 케이크를 망친 앤에게 따뜻한 위로를 건넨다.',
25:'에이번리에서 함께 자란 금발의 친구. 앤과 함께 퀸스에서 공부한다.',
26:'차분하고 실용적인 친구. 루비, 앤과 함께 교사가 되려고 공부한다.'}
const grid=el(modal,'div','album')
 for(const id of [7,1,4,9,11,12,13,14,15,17,18,19,20,21,22,23,24,25,26]){
 const title=([15,17].includes(id)?'성장한 ':'')+names[id]
 const box=button(grid,'',()=>{popup(title);portrait(modal,id);el(modal,'p','',bios[id]);button(modal,'수첩으로',album);closeBtn()})
 portrait(box,id);el(box,'span','',title)
 }
 button(modal,'앤의 초상화',()=>{popup('앤 셜리');el(modal,'img').src='design/anne-final.png';closeBtn()})
 closeBtn()
}
function contents(){
 popup('이야기 목차')
 const grid=el(modal,'div','toc')
 chapters.forEach(([title],i)=>{
 const b=button(grid,(i+1)+'　'+title,()=>{
 modal.close();state.c=i;state.i=0;state.play=state.finished=false;render()
 },i===state.c?'primary':'')
 b.disabled=i>state.best
 })
 el(modal,'p','fine',(stored?'진행 상황은 이 브라우저에 저장돼요.':'저장이 차단되어 창을 닫으면 기록이 사라져요.')+' 펼친 장을 고르면 그 장 처음부터 읽어요.')
 button(modal,'인물 수첩',album)
 button(modal,volume?'효과음 끄기':'효과음 켜기',()=>{state.sound=volume=!volume;save();beep();contents()})
 button(modal,state.fast?'천천히 쓰기':'대사 한 번에 보기',()=>{state.fast=!state.fast;save();contents()})
 button(modal,'새로 시작',()=>{popup('기록을 지우고 처음부터 읽을까요?');button(modal,'처음부터',()=>{modal.close();state={sound:volume};init();render()});closeBtn()})
 closeBtn()
}
$('#home').onclick=cover;$('#gallery').onclick=album;$('#menu').onclick=contents
function reveal(n,text){
 n.textContent=text
 if(state.fast||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 n.textContent=''
 let i=0
 complete=()=>{clearInterval(typing);n.textContent=text;complete=null}
 typing=setInterval(()=>{if(modal.open)return;n.textContent=text.slice(0,++i);if(i>=text.length)complete()},28)
}
function next(){
 if(state.i===chapters[state.c][2].length-1){
 if(state.c===chapters.length-1)return ending()
 state.c++;state.i=0
 }else state.i++
 state.play=false;render()
}
function previous(){
 if(state.i)state.i--
 else if(state.c)state.i=chapters[--state.c][2].length-1
 state.play=false;render()
}
function render(reply){
 clean()
 const [title,season,lines]=chapters[state.c], [bg,id,text,...actions]=lines[state.i]
 const who=reply?reply[0]:id
 const name=who==='h'?'앤':names[who]
 const side=state.play?'':stageFor(state.c,state.i,reply,who)
 state.started=true;state.best=Math.max(state.c,state.best);save()
 main.className='reading '+(state.i===0?'opening':'')
 backdrop(bg,side)
 const task=actions[0]?.startsWith('@')&&actions[0].slice(1)
 if(task&&state.play)return play(task)
 if(side)main.classList.add('duet')
 el(page,'div','ribbon',(state.c+1)+'장　'+title+'　·　'+(state.i===0?season:sites[bg]))
 const box=el(page,'article','speech '+(side||'narrate'))
 if(name){
 el(box,'strong','speaker',name)
 }
 if(text.startsWith('딱!')){box.classList.add('crack');beep(145)}
 const line=el(box,'p')
 const answerMap={'0.6':{'걱정':'그래, 많이 기다렸겠구나. 미안하다. 이제 내가 왔으니 그 가방은 들어 줘도 되겠니?'},'1.5':{'눈꽃 궁전 길':'궁전이라…… 허허, 그럼 저 아래 배리 씨네 연못은 뭐라고 부르겠니? 저 집엔 다이애나가 살지.'},'3.8':{'친구':'그럼! 어쩐지 네가 오자마자 우리가 친구가 될 줄 알았어. 맹세하려면 흐르는 물이 필요하다며?'},'2.5':{'코딜리아':'앤이라고 부르셔도 돼요. 대신 꼭 맨 끝에 e를 붙여 주세요. 그래야 제 마음에 쏙 드는 이름이 돼요.'}}
 const alt=answerMap[state.c+'.'+state.i]?.[state.log[state.c+'.'+(state.i-1)]]
 reveal(line,reply?reply[1]:(alt||text))
 const nav=el(box,'nav')
 if(state.i||state.c)button(nav,'‹',previous,'prev').setAttribute('aria-label','앞 대사')
 if(reply||!actions.length){
 const last=state.i===lines.length-1
 const label=last?(state.c===chapters.length-1?'앤의 편지':'다음 장　→'):'다음　›'
 advance=()=>complete?complete():next()
 button(nav,label,next,'primary')
 }else if(task){
 button(nav,tasks[task],()=>{state.play=true;if(task==='stars'&&state.path?.length===9)state.path=[];render()},'primary')
 button(nav,'이야기로 계속',next)
 }else actions.forEach((a,i)=>{
 const [label,val,answer]=a.split('|')
 button(nav,label,()=>{
 state.log[state.c+'.'+state.i]=val;save()
 render([bg<=2?'h':bg===4?6:bg===7?8:bg===11?15:7,answer])
 },i?'':'primary')
 })
 const progress=el(page,'div','progress');progress.style.width=100*(state.i+1)/lines.length+'%'
 page.onclick=e=>{if(!e.target.closest('button')&&main.classList.contains('reading')){if(complete)complete();else advance?.()}}
}
document.addEventListener('keydown',e=>{
 if(modal.open||e.repeat||!main.classList.contains('reading'))return
 if(e.key==='ArrowLeft'){previous();return}
 if(e.key==='ArrowRight'||((e.key===' '||e.key==='Enter')&&!e.target.closest('button'))){
 e.preventDefault();if(complete)complete();else advance?.()
 }
})
function ending(){
 clean();state.finished=true;save();backdrop(12);main.className='ending'
 const box=el(page,'article','letter')
 el(box,'small','','GREEN GABLES　 ❧　 FIN')
 el(box,'h2','','역에서 기다리던 나에게')
 const road=state.log['1.4']||'하얀 환희의 길'
 el(box,'p','', (state.log['0.1']==='가방'||state.bag?'그 작은 가방 하나로 충분했어. ':'')+'너를 데리러 올 사람은 말수가 적어. 그래도 네 이야기를 누구보다 좋아한단다. '+road+'을 지나면 우리 집이 보여.')
 el(box,'p','',(state.log['3.7']==='책'?'같이 책을 읽을 친구도 생기고, ':'평생의 친구도 생기고, ')+(state.log['8.5']==='공부'?'창가에선 밤마다 책을 펼칠 거야.':'이젠 내가 누군가를 기다려 줄 수도 있어.')+' 모퉁이를 돌면 또 어떤 일이 기다릴까?')
 el(box,'b','','끝에 e가 붙는 Anne')
 el(box,'p','fine','놀이 '+Object.keys(state.wins).length+' / '+Object.keys(tasks).length+'　·　L. M. 몽고메리 원작 각색')
 const row=el(box,'nav')
 button(row,'목차',contents,'primary');button(row,'인물 수첩',album);button(row,'책 덮기',cover)
}
const tasks={stars:'별을 이어 궁전 짓기',pond:'물에 비친 풍경 맞추기',name:'이름 써 주기',room:'방을 둘러보기',promise:'맹세를 기억하기',bottle:'식탁 조사하기',signal:'창문 신호 읽기',order:'기억을 순서대로'}
function card(title,desc){
 const box=el(page,'section','activity')
 el(box,'h2','',title);el(box,'p','desc',desc)
 return box
}
function win(key,msg){
 clean();state.wins[key]=true;state.play=false;save();beep(950)
 main.className='playing'
 const box=card('❧　'+tasks[key],msg)
 button(box,'이야기 계속　→',next,'primary')
 button(box,'한 번 더',()=>{if(key==='stars')state.path=[];state.play=true;render()})
}
function play(key){
 main.className='playing';page.onclick=null
 if(key==='stars')return puzzle()
 if(key==='pond')return restorePond()
 if(key==='room'||key==='bottle')return inspect(key)
 if(key==='signal')return signal()
 const sequence=key==='name'?['A','n','n','e']:key==='promise'?['손을 잡고','흐르는 물 앞에서','기쁠 때도','슬플 때도','영원한 친구로']:['역에서 매슈를 만났다','꽃길에 이름을 붙였다','마릴라가 머물러도 좋다고 했다','다이애나와 맹세했다','석판이 깨졌다','다과회를 열었다']
 const box=card(tasks[key],key==='name'?'네 글자를 골라 앤이 부탁한 이름을 완성하세요.':key==='promise'?'맹세의 순서를 기억하세요.':'먼저 일어난 일부터 골라 앤의 기억을 이으세요.')
 const note=el(box,'div','note'),pool=el(box,'div','pool')
 const buttons=[]
 let pos=0
 function begin(){
 pool.replaceChildren();note.textContent=key==='name'?'＿ ＿ ＿ ＿':'첫 조각을 골라 보세요.'
 const choices=key==='name'?[...sequence,'a','i']:sequence.slice()
 for(let i=choices.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]]}
 for(const word of choices){
 const b=button(pool,word,()=>{
 if(sequence[pos]!==word){note.textContent=key==='name'?'앤이 마지막에 부탁한 글자를 기억해 보세요.':'조금 더 앞에 오는 말이 있어요. 다시 골라 보세요.';return}
 b.disabled=true;pos++;note.textContent=sequence.slice(0,pos).join(key==='name'?'':' · ')
 if(pos===sequence.length)win(key,key==='name'?'Anne　·　앤이 눈을 감고도 볼 수 있는 이름이에요.':key==='order'?'장면들이 이어져 한 편의 이야기가 됐어요. 제목은 ‘내가 집을 찾은 날’로 정했어요.':sequence.join(' ')+'! 두 아이의 목소리가 나란히 울렸어요.')
 });buttons.push(b)
 }
 }
 if(key==='promise'){
 note.textContent=sequence.join(' → ');button(pool,'기억했어요',begin,'primary')
 }else begin()
 const row=el(box,'nav')
 button(row,'힌트',()=>{buttons.find(b=>!b.disabled&&b.textContent===sequence[pos])?.classList.add('primary')})
 button(row,'건너뛰기',next)
}
function restorePond(){
 const box=card('반짝이는 호수','두 조각을 차례로 눌러 자리를 바꾸세요. 하늘과 물결을 이어 보세요.')
 const grid=el(box,'div','landscape'),places=[3,1,5,0,2,4]
 let pick=-1
 function paint(){
 grid.replaceChildren()
 places.forEach((n,i)=>{
 const b=button(grid,'',()=>{
 if(pick<0){pick=i;b.classList.add('pick');return}
 ;[places[i],places[pick]]=[places[pick],places[i]];pick=-1;paint()
 if(places.every((v,j)=>v===j))win('pond','다리 아래로 노을이 길게 번졌어요. 마치 호수가 빛을 머금은 것처럼요.')
 })
 b.style.backgroundPosition=(60+n%3*20)+'% '+(n<3?0:33.333)+'%'
 b.setAttribute('aria-label',(i+1)+'번 자리, 원래 '+(n+1)+'번 풍경')
 })
 }
 paint()
 button(box,'한 쌍 맞추기',()=>{const i=places.findIndex((v,j)=>v!==j);if(i<0)return;pick=places.indexOf(i);grid.children[i].click()})
 button(box,'건너뛰기',next)
}
function inspect(key){
 const room=key==='room'
 const spots=room?[[45,30,'창문','창밖 가득 벚꽃이야. 눈의 여왕이라고 불러야지!'],[21,65,'노란 의자','내일도 여기 앉아서 양말을 신을 수 있을까?'],[85,58,'침대','이불에 조그만 천들이 모여 있어. 내 치마에 댄 천하고 닮았네.']]:[[56,60,'유리병','찬장에서 가져온 병. 산딸기 주스라기엔 향이 유난히 진해.'],[48,51,'잔','다이애나가 마신 건 세 잔. 나는 차를 준비하느라 한 모금도 안 마셨어.'],[74,62,'찻잔','차를 내기도 전에 다이애나가 어지럽다고 했지.']]
 const message=el(page,'div','clue','빛나는 곳 세 군데를 눌러 살펴보세요.')
 const seen=new Set(),row=el(page,'nav','inspectNav')
 for(const [x,y,title,desc] of spots){
 const b=button(page,'✧',()=>{
 seen.add(title);b.textContent='✓';message.textContent=title+'　·　'+desc
 if(seen.size===3){
 row.replaceChildren()
 if(room)button(row,'기억에 담기',()=>win(key,'이 방을 떠나게 된다면 눈의 여왕과 어떻게 작별하지?'),'primary')
 else for(const a of ['차','붉은 음료','케이크'])button(row,a+' 살펴보기',()=>{if(a==='붉은 음료')win(key,'마릴라가 병마개를 열고 냄새를 맡았어요. “이런, 앤. 이 병이었니?”');else message.textContent='두 사람 중 다이애나만 세 잔 마신 걸 찾아보세요.'})
 }
 },'spot')
 b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',title)
 }
 button(row,'건너뛰기',next)
}
function signal(){
 const box=card('창가의 암호','두 번은 “거기 있니?”　세 번은 “응”\n네 번은 “아니”　다섯 번은 “어서 와!”')
 const light=el(box,'div','lamp','✦'),note=el(box,'div','note','다이애나의 창이 몇 번 빛나는지 세어 보세요.'),row=el(box,'nav')
 function send(){
 let k=0;row.replaceChildren()
 function pulse(){
 if(modal.open){timer=setTimeout(pulse,140);return}
 light.classList.toggle('on',k%2===0&&k<10)
 if(k<10){if(k%2===0)beep(810);k++;timer=setTimeout(pulse,480);return}
 for(const word of ['거기 있니?','응','아니','어서 와!'])button(row,word,()=>{if(word==='어서 와!')win('signal','다섯 번! 중요한 소식이 있다는 뜻이에요. 마릴라가 허락한 시간은 딱 십 분, 앤은 눈길을 달렸어요.');else note.textContent='다섯 번 빛났어요. 약속표를 다시 볼까요?'})
 button(row,'다시 보기',send)
 }
 timer=setTimeout(pulse,600)
 }
 button(row,'신호 보기',send,'primary');button(box,'건너뛰기',next)
}
const points=[[18,88],[18,44],[50,12],[82,44],[82,88]]
const edges=[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3],[0,3],[1,4]]
function puzzle(){
 main.className='night'
 page.innerHTML='<div class="puzzle"><h2>달빛 궁전</h2><p>별을 차례로 눌러 모든 선을 한 번씩만 지나가세요.</p><div class="board"><svg viewBox="0 0 100 100" preserveAspectRatio="none"></svg></div><p id="msg" role="status"></p><nav></nav></div>'
 const board=$('.board'),svg=$('svg'),path=state.path||[],msg=$('#msg')
 const lines=edges.map(([i,j])=>{
 const line=document.createElementNS(svg.namespaceURI,'line')
 ;[i,j].forEach((n,k)=>{line.setAttribute('x'+(k+1),points[n][0]);line.setAttribute('y'+(k+1),points[n][1])})
 svg.append(line);return line
 })
 const stars=points.map(([x,y],i)=>{
 const b=button(board,'✦',()=>visit(i),'star')
 b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',['왼쪽 아래','왼쪽 위','지붕 꼭대기','오른쪽 위','오른쪽 아래'][i]);return b
 })
 const edge=(a,b)=>edges.findIndex(pair=>a!==b&&pair.includes(a)&&pair.includes(b))
 function options(p){
  const used=p.slice(1).map((n,i)=>edge(p[i],n))
  return points.map((_,i)=>i).filter(i=>!p.length||edge(p.at(-1),i)>=0&&!used.includes(edge(p.at(-1),i)))
 }
 function solve(p){
  if(p.length===9)return p
  for(const i of options(p)){const result=solve([...p,i]);if(result)return result}
 }
 function draw(){
 state.path=path;save()
 lines.forEach((l,i)=>l.classList.toggle('on',path.some((n,j)=>j&&edge(path[j-1],n)===i)))
 stars.forEach((b,i)=>b.className='star'+(i===path.at(-1)?' active':''))
 msg.textContent=!path.length?'아래쪽 별에서 출발해 볼까요?':path.length===9?'달빛 궁전이 완성됐어요!':!options(path).length?'길이 막혔어요. 한 수만 되돌려 볼까요?':(path.length-1)+' / 8　·　빛나는 별에서 이어 가세요.'
 const nav=$('nav');nav.replaceChildren()
 if(path.length===9){state.solved=true;state.wins.stars=true;save();button(nav,'궁전 안을 들여다본다',()=>win('stars','하얀 꽃 사이에 달빛 궁전이 생겼어요. 그런데 저기, 발소리가 들리지 않나요?'),'primary');return}
 button(nav,'한 수 뒤로',()=>{path.pop();draw()})
 button(nav,'힌트',()=>{const sol=solve(path);if(sol){stars[sol[path.length]].classList.add('hint');msg.textContent='새로 빛난 별을 눌러 보세요.'}else msg.textContent='이 길로는 끝까지 갈 수 없어요. 한 수 뒤로 가 보세요.'})
 button(nav,'다시',()=>{path.length=0;draw()})
 button(nav,'건너뛰기',next)
 }
 function visit(i){
 if(!options(path).includes(i)){msg.textContent='아직 지나지 않은 점선을 따라가세요.';return}
 path.push(i);draw()
 }
 draw()
}
cover()
