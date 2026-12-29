const $=s=>document.querySelector(s),main=$('main'),page=$('#page'),art=$('#art'),modal=$('dialog')
const key='anne.novel38.v1'
let state={},stored=true,typing=0,complete=null,advance=null,scene=-1,timer,volume=false,audio
try{state=JSON.parse(localStorage.getItem(key))||{}}catch{stored=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{stored=false}}
function init(){
 if(typeof state!=='object'||Array.isArray(state))state={}
 if(!Number.isInteger(state.c)||!chapters[state.c])state.c=0
 if(!Number.isInteger(state.i)||!chapters[state.c][2][state.i])state.i=0
 const current=chapters[state.c][2][state.i][3]
 if(!current)state.play=false
 if(typeof state.level!=='number'||!(state.level>=0&&state.level<=100))delete state.level
 for(const k of ['wins','log','replies'])if(!state[k]||typeof state[k]!=='object'||Array.isArray(state[k]))state[k]={}
 if(!Array.isArray(state.path)||state.path.length>9||state.path.some(n=>!Number.isInteger(n)||n<0||n>4))state.path=[]
 state.replies||={};state.log||={};state.wins||={};state.best=Math.max(state.c,state.best||0)
 if(state.solved)state.wins.stars=true
 volume=!!state.sound
}
init()
// Existing anne soundtrack, grouped by story events. Leave the bereavement chapter quiet.
const tracks=[1,1,1,1,1,1,1,1,2,2,3,3,3,2,4,5,5,6,3,6,7,7,4,3,3,3,8,9,3,10,10,10,10,10,10,10,0,10]
const music=new Audio()
music.loop=true
let track=0,unlocked=false
function syncMusic(){
 const n=main.classList.contains('cover')?1:tracks[state.c]
 if(!unlocked||!state.music||!n||document.hidden){music.pause();return}
 if(track!==n){track=n;music.src='assets/music/bgm_ch'+n+'.mp3'}
 music.volume=(state.level??18)/100
 if(music.paused)music.play().catch(err=>{
 if(err.name!=='AbortError'&&track===n&&state.music){
 const status=$('#audioStatus')
 if(status)status.textContent='음악을 재생할 수 없어요. 음악 파일과 브라우저 설정을 확인해 주세요.'
 }
 })
}
document.addEventListener('visibilitychange',syncMusic)
window.addEventListener('pagehide',()=>music.pause())
window.addEventListener('pageshow',syncMusic)
function unlock(){unlocked=true;syncMusic()}
document.addEventListener('click',unlock,true)
document.addEventListener('keydown',unlock,true)
function settings(){
 popup('읽기 설정');modal.className='preferences'
 const row=el(modal,'div','switches')
 function toggle(label,k,fn){
 const b=button(row,'',()=>{state[k]=!state[k];save();refresh();fn()})
 function refresh(){b.textContent=label+(state[k]?'　켜짐':'　꺼짐');b.setAttribute('aria-pressed',String(!!state[k]))}
 refresh()
 }
 toggle('배경 음악','music',syncMusic)
 toggle('효과음','sound',()=>{volume=state.sound;if(volume)beep(950)})
 toggle('대사 한 번에 보기','fast',()=>{if(state.fast)complete?.()})
 toggle('큰 글씨','large',applySize)
 const label=el(modal,'label','level')
 const caption=el(label,'span'),slider=el(label,'input')
 slider.type='range';slider.min=0;slider.max=100;slider.value=state.level??18
 function update(){caption.textContent='음악 크기　'+slider.value+'%'}
 slider.oninput=()=>{state.level=Number(slider.value);save();update();syncMusic()}
 update()
 el(modal,'p','fine',music.error?'음악 파일을 열 수 없어요.':'37장 본문은 음악 없이 읽습니다.').id='audioStatus'
 closeBtn()
}
function applySize(){document.documentElement.classList.toggle('largeBook',!!state.large)}
applySize()

function beep(freq=620){
 if(!volume||document.hidden||state.c===36&&freq===950)return
 try{
 audio||=new AudioContext()
 if(audio.state==='suspended')audio.resume()
 // Adapt the page, selection and chime cues from anne/index.html.
 const t0=audio.currentTime
 function tone(f,delay,d,type='sine'){
 const osc=audio.createOscillator(),gain=audio.createGain(),at=t0+delay
 osc.type=type;osc.frequency.value=f
 gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.026,at+.008);gain.gain.exponentialRampToValueAtTime(.0001,at+d)
 osc.connect(gain);gain.connect(audio.destination);osc.start(at);osc.stop(at+d+.02)
 }
 if(freq===950)return [784,988,1175,1568].forEach((f,i)=>tone(f,i*.08,.35))
 if(freq===523){tone(523,0,.15);return tone(784,.1,.25)}
 if(freq===659){tone(659,0,.12,'triangle');return tone(988,.07,.18,'triangle')}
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
 const b=el(parent,'button',cls,text);b.onclick=()=>{if(!b.hasAttribute('aria-pressed')&&fn!==next&&!b.closest('.maze'))beep(b.closest('.replies,.zone')?659:620);fn()};return b
}
function clean(){
 stageBox.hidden=true
 clearInterval(typing);clearTimeout(timer);complete=advance=null
 page.replaceChildren();main.scrollTop=0;page.onclick=null
}
const names=['매슈','매슈','매슈','마릴라','마릴라','마릴라','앤','앤','앤','다이애나','다이애나','길버트','린드 부인','배리 부인','스테이시 선생님','앤','앤','길버트','역장','스펜서 부인','필립스 선생님','미니 메이','의사','조세핀 할머니','앨런 부인','루비','제인',...Array(15).fill('앤'),'블루엣 부인','조시 파이','점원']
const sites=['브라이트 리버 역','사과꽃 길','배리 씨네 연못','초록지붕집','부엌','동쪽 방','배리 씨네 정원','에이번리 학교','다과회','배리 씨네 집','퀸스 학교','초록지붕집','에이번리','린드 부인의 창가','초록지붕집 부엌','해안 마을','교회','소풍날','유령의 숲','목사관','배리 씨네 마당','카모디 잡화점','크리스마스','연못의 다리','샬럿타운','무대','하숙방','작은 묘지','블라이스네 대문']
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
   layer.style.backgroundImage='url(assets/backgrounds/'+['arrival','village','future','island','summer','gifts','college'][Math.floor(n/4)]+'.png)'
   layer.style.backgroundPosition=(n%2?99:1)+'% '+(n%4>1?99:1)+'%'
  }
  if(prev)setTimeout(()=>prev.remove(),800)
 }
 art.classList.toggle('moonlit',bg===5&&[3,7,32,36,37,38].includes(state.c+1))
 syncMusic();art.dataset.side=side;art.dataset.bg=bg
 $('#wind').className=[0,1,6,12].includes(bg)?'':bg===9||bg===26?'snow':'still'
}
for(let i=0;i<22;i++){
 const p=el($('#wind'),'i')
 p.style.cssText='left:'+Math.random()*115+'%;animation-delay:-'+Math.random()*16+'s;animation-duration:'+(10+Math.random()*9)+'s'
}
function cover(){
 clean();main.className='cover';backdrop(0)
 page.innerHTML='<div class="intro"><small>ANNE OF GREEN GABLES</small><h1><em>빨강</em> 머리 앤</h1><p>길모퉁이 너머</p><nav></nav></div>'
 button($('nav'),state.started?(state.finished?'마지막 편지':'이어서 읽기　→'):'첫 장 펼치기　→',()=>state.finished?ending():render(),'primary')
 button($('nav'),'목차',contents);button($('nav'),'설정',settings)
 el($('.intro'),'div','edition','원작 38장　❧　독서 그림책')
}
function popup(title){
 modal.className='';modal.replaceChildren();el(modal,'h2','',title)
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
9:'배리 씨네 검은 머리 소녀. 앤과 정원 길을 시냇물이라 상상하며 우정을 약속한다.',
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
42:'앤을 집안일과 아이 돌보는 일에 쓰고 싶어 했던 이웃.',43:'친구들에게 내기를 걸기 좋아하는 앤의 동급생. 훗날 퀸스에서도 만난다.',26:'차분하고 실용적인 친구. 루비, 앤과 함께 교사가 되려고 공부한다.'}
const grid=el(modal,'div','album')
 for(const id of [7,1,4,9,11,12,13,14,15,17,18,19,20,21,22,23,24,25,26,42,43]){
 const title=([15,17].includes(id)?'성장한 ':'')+names[id]
 const box=button(grid,'',()=>{popup(title);portrait(modal,id);el(modal,'p','',bios[id]);button(modal,'수첩으로',album);closeBtn()})
 portrait(box,id);el(box,'span','',title)
 }
 button(modal,'앤의 초상화',()=>{popup('앤 셜리');el(modal,'img').src='design/anne-final.png';closeBtn()})
 closeBtn()
}
function reader(){
 const [title,,,anchor]=chapters[state.c]
 popup((state.c+1)+'장　'+title)
 modal.className='reader'
 const lines=original[state.c].split(/\n+/)
 el(modal,'p','fine','L. M. Montgomery　·　1908　·　영문 원작')
 const controls=el(modal,'div','bookTools')
 const pageText=el(modal,'div','english')
 pageText.lang='en';el(pageText,'h3','',lines.shift())
 let focus
 for(const line of lines){
 const p=el(pageText,'p','',line)
 if(!focus&&line.toLowerCase().includes(anchor.toLowerCase())){focus=p;p.className='highlight'}
 }
 button(controls,'핵심 대목',()=>focus?.scrollIntoView({block:'center'}),'primary')
 button(controls,'맨 위',()=>modal.scrollTop=0)
 button(controls,'닫기',()=>modal.close())
}
$('#source').onclick=reader
function notes(){
 popup('나의 독서 수첩')
 for(const [i,chapter] of chapters.entries()){
 for(const line of chapter[2]){
 if(!line[3])continue
 const k=line[3].slice(1)
 if(!state.wins[k]&&!state.log[k])continue
 el(modal,'p','record',(i+1)+'장　'+tasks[k]+'　✓'+(state.log[k]?'　“'+state.log[k]+'”':''))
 }
 }
 if(!Object.keys(state.wins).length)el(modal,'p','','놀이를 마치면 여기에 기록이 쌓여요.')
 button(modal,'목차',contents);closeBtn()
}
function contents(){
 popup('이야기 목차')
 modal.className='contents'
 const tools=el(modal,'div','bookTools')
 button(tools,'나의 수첩　'+Object.keys(state.wins).length+' / '+Object.keys(tasks).length,notes)
 button(tools,'설정',settings);button(tools,'닫기',()=>modal.close())
 const grid=el(modal,'div','toc')
 chapters.forEach(([title],i)=>{
 const b=button(grid,(i+1)+'　'+title,()=>{
 modal.close();state.reward=null;state.c=i;state.i=0;state.play=state.finished=false;render()
 },i===state.c?'primary':'')
 if(chapters[i][2].filter(l=>l[3]).every(l=>!l[3]||state.wins[l[3].slice(1)]))b.textContent+=' ✓'
 })
 el(modal,'p','fine',(stored?'진행 상황은 이 브라우저에 저장돼요.':'저장이 차단되어 창을 닫으면 기록이 사라져요.')+' 원하는 장을 고르면 그 장 처음부터 읽어요. ✓ 표시는 놀이를 마친 장이에요.')
 button(modal,'인물 수첩',album)
 button(modal,'새로 시작',()=>{popup('기록을 지우고 처음부터 읽을까요?');button(modal,'처음부터',()=>{modal.close();state={sound:volume,music:state.music,level:state.level,fast:state.fast,large:state.large};init();render()});closeBtn()})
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
const responses=[
 [
  2,
  "늦어서 미안",
  "가방 이야기",
  "반가운 마음",
  "정말 와 주셨네요! 아저씨가 와 주셔서 얼마나 기쁜지 몰라요. 가방은 제가 들게요. 잘못 들면 손잡이가 빠져요."
 ],
 [
  3,
  "자, 울지",
  "코딜리아",
  "진짜 이름",
  "앤 셜리예요. 그런데 여기 머무는 동안만이라도 코딜리아라고 부르시면 안 될까요? 입 밖에 내는 것만으로도 근사하잖아요."
 ],
 [
  4,
  "접시를 닦고",
  "밖에 안 갈래요",
  "헤어질 걱정",
  "벌써 저 나무들이 좋아지려는걸요. 꽃 사이를 걸으면 하나하나 다 사랑하게 될 거예요. 그러고 나서 어떻게 떠나요?"
 ],
 [
  5,
  "그 아주머니들이",
  "감싸기",
  "머뭇거리기",
  "글쎄요…… 두 분 다 일이 너무 많았어요. 잘해 주고 싶은 마음은 있으셨을 거예요. 정말로요."
 ],
 [
  8,
  "앤, 오라버니와",
  "기쁜 눈물",
  "다시 묻기",
  "여기서요? 내일 아침에도, 그다음 아침에도요? 전 분명히 기쁜데 왜 눈물이 나는 걸까요?"
 ],
 [
  10,
  "글쎄다, 앤",
  "매슈를 위해",
  "솔직한 사과",
  "이제는 소리를 지른 게 정말 미안해요. 아저씨가 그렇게 바라신다면 내려가서 사과할래요."
 ],
 [
  12,
  "왜 그렇게 떨고",
  "맹세할래?",
  "내 친구가 될래?",
  "다이애나, 내 마음의 친구가 되어 줄래? 그게 평생 변하지 않을 거라고 나랑 맹세해 줄 수 있어?"
 ],
 [
  14,
  "여기 멀쩡히",
  "믿어 주지 않아서",
  "소풍에 가려고",
  "소풍에 가고 싶었어요. 진짜 얘길 해도 고백하라고만 하셔서, 할 수 있는 한 그럴듯한 이야기를 만들어 냈어요."
 ],
 [
  21,
  "넌 내일도",
  "희망 찾기",
  "웃으며 대답",
  "그건 그래요. 하지만 한번 저지른 실수는 다시 안 해요. 내일 할 실수라면 아주 새로운 실수겠죠!"
 ],
 [
  25,
  "크리스마스 아침",
  "놀라서 묻기",
  "고마움 전하기",
  "매슈 아저씨…… 고맙다는 말이 너무 작게 느껴져요. 이 소매를 얼마나 갖고 싶었는지 어떻게 아셨어요?"
 ],
 [
  30,
  "퀸스에 들어갈",
  "정말 저도요?",
  "꿈 이야기",
  "선생님이 되고 싶다는 생각은 해 봤어요. 그런데 정말 제가 퀸스에 갈 수 있는 거예요?"
 ],
 [
  38,
  "그럼 우리 이제",
  "선착장의 기억",
  "후회 털어놓기",
  "그때 네 손을 잡지 않은 걸 두고두고 후회했어. 사실 연못 선착장에서 벌써 널 용서했던 거야. 내가 미처 몰랐을 뿐이지."
 ]
]
function next(){
 state.reward=null
 if(state.i===chapters[state.c][2].length-1){
 if(state.c===chapters.length-1)return ending()
 state.c++;state.i=0;if(state.c!==36)beep(523)
 }else state.i++
 state.play=false;render()
}
function previous(){
 state.reward=null
 if(state.i)state.i--
 else if(state.c)state.i=chapters[--state.c][2].length-1
 state.play=false;render()
}
function render(){
 clean()
 const [title,season,lines]=chapters[state.c], [bg,id,text,...actions]=lines[state.i]
 const who=id
 const name=who==='h'?'앤':names[who]
 const side=state.play?'':stageFor(state.c,state.i)
 state.started=true;state.best=Math.max(state.c,state.best);save()
 main.className='reading '+(state.i===0?'opening':'')
 backdrop(bg,side)
 const task=actions[0]?.startsWith('@')&&actions[0].slice(1)
 if(task&&state.reward?.key===task&&!state.play)return win(task,state.reward.msg)
 if(task&&state.play){if(task==='bottle')backdrop(8);return play(task)}
 if(side)main.classList.add('duet')
 el(page,'div','ribbon',(state.c+1)+'장　'+title+(state.i===0?'　·　'+season:''))
 const box=el(page,'article','speech '+(side||'narrate'))
 if(name){
 el(box,'strong','speaker',name)
 }
 if(text.startsWith('딱!')){box.classList.add('crack');beep(145)}
 const line=el(box,'p')
 const branch=responses.find(([n,start])=>n===state.c+1&&text.startsWith(start))
 const answer=state.replies[state.c+'.'+state.i]
 reveal(line,answer||text)
 const nav=el(box,'nav')
 if(state.i||state.c)button(nav,'‹',previous,'prev').setAttribute('aria-label','앞 대사')
 if(branch){
 nav.classList.add('replies')
 for(let j=0;j<2;j++)button(nav,branch[2+j],()=>{
 state.replies[state.c+'.'+(state.i+1)]=j?branch[4]:lines[state.i+1][2];next()
 },j?'':'primary')
 }else if(!actions.length){
 const last=state.i===lines.length-1
 const label=last?(state.c===chapters.length-1?'앤의 편지':'다음 장　→'):'다음　›'
 advance=()=>complete?complete():next()
 button(nav,label,next,'primary')
 }else if(task){
 button(nav,tasks[task],()=>{state.play=true;if(task==='stars'&&state.path?.length===9)state.path=[];render()},'primary')
 button(nav,'이야기로 계속',next)
 }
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
 clean();state.finished=true;state.play=false;save();main.className='ending';backdrop(12)
 const box=el(page,'article','letter')
 el(box,'small','','작품을 읽고 쓴 상상 편지　 ❧　 FIN')
 el(box,'h2','','역에서 기다리던 나에게')
 el(box,'p','','그 작은 가방 하나로 충분했어. 너를 데리러 올 사람은 말수가 적어. 그래도 네 이야기를 누구보다 좋아한단다. 기쁨의 하얀 길을 지나면 우리 집이 보여.')
 el(box,'p','',state.log.bend?'오늘 일기장에 써 두었어. “'+state.log.bend+'.” 그 말을 기억하며 내일도 걸어가 볼게.':'여기선 마음의 친구도 만나고 네가 먼저 누군가에게 손을 내미는 날도 올 거야.')
 el(box,'b','','끝에 e가 붙는 Anne')
 el(box,'p','fine','놀이 '+Object.keys(state.wins).length+' / '+Object.keys(tasks).length+'　·　L. M. 몽고메리 원작 각색')
 const row=el(box,'nav')
 button(row,'나의 수첩',notes,'primary');button(row,'목차',contents);button(row,'책 덮기',cover)
}

const tasks={stars:'별을 이어 궁전 짓기',pond:'물에 비친 풍경 맞추기',name:'이름 써 주기',room:'방을 둘러보기',promise:'맹세를 기억하기',bottle:'식탁 조사하기',signal:'창문 신호 읽기' ,...Object.fromEntries(Object.entries(games).map(([k,v])=>[k,v[0]]))}
function card(title,desc){
 const box=el(page,'section','activity')
 el(box,'h2','',title);el(box,'p','desc',desc)
 return box
}
function win(key,msg){
 clean();state.reward={key,msg};state.wins[key]=true;state.play=false;save();beep(950)
 main.className='playing'
 const box=card('❧　'+tasks[key],msg)
 button(box,'이야기 계속　→',next,'primary')
 button(box,'한 번 더',()=>{if(key==='stars')state.path=[];state.play=true;render()})
}
function play(key){
 main.className='playing';page.onclick=null
 if(games[key])return activity(key)
 if(key==='stars')return puzzle()
 if(key==='pond')return restorePond()
 if(key==='room'||key==='bottle')return inspect(key)
 if(key==='signal')return signal()
 const sequence=key==='name'?['A','n','n','e']:key==='promise'?['해와 달이','있는 한','마음의 친구에게','변함없을 것을','맹세합니다']:['역에서 매슈를 만났다','꽃길에 이름을 붙였다','마릴라가 머물러도 좋다고 했다','다이애나와 맹세했다','석판이 깨졌다','다과회를 열었다']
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
 const spots=room?[[45,30,'창문','창밖 가득 벚꽃이야. 눈의 여왕이라고 불러야지!'],[21,65,'노란 의자','내일도 여기 앉아서 양말을 신을 수 있을까?'],[85,58,'침대','이불에 조그만 천들이 모여 있어. 내 치마에 댄 천하고 닮았네.']]:[[56,60,'유리병','찬장에서 가져온 병. 산딸기 주스라기엔 향이 유난히 진해.'],[48,51,'잔','다이애나가 마신 건 세 잔. 나는 사과를 잔뜩 먹어서 주스는 한 모금도 안 마셨어.'],[74,62,'찻잔','차를 내기도 전에 다이애나가 어지럽다고 했지.']]
 const message=el(page,'div','clue','빛나는 곳 세 군데를 눌러 살펴보세요.')
 const seen=new Set(),row=el(page,'nav','inspectNav')
 for(const [x,y,title,desc] of spots){
 const b=button(page,'✧',()=>{
 seen.add(title);b.textContent='✓';message.textContent=title+'　·　'+desc
 if(seen.size===3){
 row.replaceChildren()
 if(room)button(row,'기억에 담기',()=>win(key,'이 방을 떠나게 된다면 눈의 여왕과 어떻게 작별하지?'),'primary')
 else for(const a of ['차','붉은 음료','케이크'])button(row,a+' 살펴보기',()=>{if(a==='붉은 음료')win(key,'마릴라가 찬장에서 익숙한 병을 찾아냈어요. “이런, 앤. 이 병이었니?”');else message.textContent='두 사람 중 다이애나만 세 잔 마신 걸 찾아보세요.'})
 button(row,'건너뛰기',next,'skipInspect')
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
 if(modal.open||document.hidden){timer=setTimeout(pulse,140);return}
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
 button(nav,'힌트',()=>{stars.forEach(b=>b.classList.remove('hint'));const sol=solve(path);if(sol){stars[sol[path.length]].classList.add('hint');msg.textContent='새로 빛난 별을 눌러 보세요.'}else msg.textContent='이 길로는 끝까지 갈 수 없어요. 한 수 뒤로 가 보세요.'})
 button(nav,'다시',()=>{path.length=0;draw()})
 button(nav,'건너뛰기',next)
 }
 function visit(i){
 if(path.length===9)return
 if(!options(path).includes(i)){msg.textContent='아직 지나지 않은 점선을 따라가세요.';return}
 path.push(i);draw()
 }
 draw()
}
cover()
