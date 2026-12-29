// 한 장 한 놀이. 뒤의 설명은 게임에서 원작과 상상을 구분해 준다.
const games={
 table:['린드 부인의 관찰','pick','평소와 다른 오후를 알려 주는 단서 셋을 골라 보세요.',['매슈의 흰 깃','마차','세 사람 몫의 접시'],['최고급 식기','달려가는 말','커다란 잔칫상'],'외출복을 입었지만 급하게 달리지 않았어요. 평소 그릇이 세 사람 몫이니 화려한 잔치도 아니었지요.'],
 homes:['앤의 발자취','order','앤이 어린 시절 지낸 곳을 차례대로 이어요.',['볼링브로크에서 태어남','토머스네','해먼드네','고아원','초록지붕집'],'앤은 집을 옮길 때마다 작별해야 했어요. 이번에는 얼마나 머물 수 있을까요?'],
 decision:['마릴라의 마음','think','마릴라가 아이를 곧장 넘기지 않은 가장 중요한 까닭은?',['앤이 또 아이 돌보는 일에 시달릴까 봐','매슈가 당장 데리러 오겠다고 해서','스펜서 부인이 마음을 바꿔서'],'마릴라는 블루엣 부인 밑에서 일한 사람들이 들려준 말을 떠올렸어요. 앤의 얼굴도 간절했지요.'],
 prayer:['고마움과 바람','pick','앤이 감사한 것 둘과 부탁한 것 둘을 찾아보세요.',['기쁨의 하얀 길','반짝이는 호수','여기 남는 것','예뻐지는 것'],['아이스크림','새 구두','학교에서 일등 하기'],'편지처럼 기도를 끝낸 앤. 형식은 서툴러도 그 마음은 또렷했어요.'],
 bosom:['마음의 친구','imagine','앤처럼 아직 만나지 못한 단짝에게 하고 싶은 말을 골라 보세요.',['나랑 비밀 장소를 만들래?','오늘 무슨 꿈을 꿨니?','내가 말이 많아도 괜찮을까?'],'원작에서 앤은 무엇이든 털어놓을 수 있는 친구를 바랐어요.'],
 apology:['두 마음 듣기','pairs','같은 사람의 말과 속마음을 한 쌍씩 이어요.',['린드 부인','앤','마릴라'],['생김새를 대수롭지 않게 이야기함','모욕당해서 되갚고 싶음','아이 마음도 이해하고 예절도 가르치고 싶음'],'마릴라는 앤을 꾸중하면서도 린드 부인 앞에서는 앤의 편을 들었어요.'],
 auburn:['사과 뒤에 남은 말','think','린드 부인의 어떤 말이 앤에게 가장 큰 희망이 되었을까요?',['머리가 적갈색으로 변할 수도 있다는 말','사과를 아주 잘한다는 말','다시는 안 만나도 된다는 말'],'작은 희망을 얻은 앤에게는 돌아오는 길도 한결 밝아 보였어요.'],
 hat:['모자를 장식해요','pick','예배당 가는 길에서 앤이 고른 꽃 두 가지를 찾아요.',['들장미','미나리아재비'],['제비꽃','백합','수선화','사과꽃'],'꾸민 모자에 꽂은 조화는 괜찮은데 진짜 꽃은 왜 이상할까? 앤에게는 이해하기 어려운 일이었어요.'],
 picnic:['기다리는 맛','memory','소풍을 상상하며 가려진 그림 기호를 두 장씩 맞춰요.',['바구니','아이스크림','호수','보트'],'아직 소풍을 가지 않았어도 앤은 기다리는 것만으로 벌써 행복했어요.'],
 brooch:['브로치의 행방','detect','앤의 고백과 확인된 사실을 구분해 진짜 단서를 찾아요.',[['다리 난간','앤이 꾸며 낸 고백에 나오는 곳이에요. 실제로 브로치를 보았다는 증인은 없어요.'],['화장대','앤이 만져 본 장소예요. 마릴라는 이곳을 여러 번 뒤졌어요.'],['일요일의 검은 숄','뜯어진 레이스를 펼치자 보라색이 반짝였어요.']],'사실을 말할 때 믿어 주지 않으면 어떤 일이 생길까요?'],
 slate:['칠판의 이름','think','화가 난 앤을 더 아프게 한 칠판의 철자는?',['Ann Shirley','Anne Shirley','Anne Barry'],'선생님은 앤이 그토록 아끼는 끝의 e를 두 번이나 빼고 썼어요.'],
 rivals:['달라진 등굣길','order','다이애나와의 이별 뒤에 일어난 일을 순서대로 놓아요.',['작별과 검은 머리카락','다시 학교로','책상 위 사과','길버트와 성적 경쟁'],'학교에 돌아간 까닭은 다이애나였지만, 공부를 계속하게 한 힘에는 경쟁심도 있었어요.'],
 twins:['떠오른 경험','think','앤이 겁에 질린 다이애나 앞에서도 침착할 수 있었던 까닭은?',['해먼드네의 어린아이들을 돌본 경험','의사가 미리 써 준 편지','학교에서 읽은 모험 이야기'],'5장에서 들은 지난날이 다시 이어져요. 매슈는 의사를 부르러 떠났고 앤은 동생 곁을 지켰어요.'],
 forest:['유령의 숲 건너기','maze','나뭇가지를 피해 별이 있는 배리 씨네까지 길을 찾아요.','숲길은 상상 놀이예요. 원작에서 앤을 가장 무섭게 한 건 자신이 지어낸 이야기였어요.'],
 cake:['향료의 비밀','detect','케이크가 이상해진 까닭을 찾아보세요.',[['밀가루 통','케이크는 예쁘게 잘 부풀었어요.'],['잼 단지','잼이 상했다는 단서는 없어요. 앤은 코감기로 냄새를 맡지 못했지요.'],['바닐라 병','마릴라가 깨진 약병 대신 이 빈 병에 바르는 약을 옮겨 두었어요.']],'병에 적힌 글자와 실제 내용물이 달랐어요. 다과회에서 찬장에 있던 병이 생각나나요?'],
 visit:['첫 초대의 걱정','think','초대받은 앤이 자기 실수만 걱정하자 마릴라는 어떤 조언을 했을까요?',['너 자신에 대한 생각을 줄여 보렴','예절 책을 통째로 외우렴','초대를 거절하렴'],'자기 모습만 걱정하는 대신 상대와 보내는 시간에 마음을 쏟으라는 힌트였어요.'],
 dare:['친구에게 한마디','imagine','지붕에 오르기 전의 앤에게 전해 줄 말을 골라요.',['싫다고 해도 넌 용감해.','내기보다 네가 훨씬 소중해.','우리 다른 놀이를 찾자.'],'이건 내가 건네는 말이에요. 이제 앤이 실제로 한 선택을 따라갑니다.'],
 flag:['발표회의 목적','think','아이들이 공연 수익금으로 마련하려는 것은?',['학교에 달 깃발','선생님의 새 모자','졸업 여행 경비'],'앤은 깃발이 나라를 사랑하는 마음을 키워 줄 거라고 마릴라를 설득했어요.'],
 shop:['매슈의 장바구니','pick','옷 얘기를 차마 못 꺼낸 매슈! “정원 일을 할 도구 하나랑, 갈색으로 스무 파운드……” 산 것 두 개를 고르세요.',['갈퀴','흑설탕'],['건초 씨앗','옷감','장화','리본'],'씨앗도 물어봤지만 봄에만 팔았어요. 옷을 사러 갔다가 엉뚱한 두 가지를 들고 왔지요.'],
 story:['이야기 클럽','compose','주인공, 장소, 사건을 하나씩 골라 내 이야기를 써요.','이야기 클럽에서 앤은 글쓰기를 연습하면 상상력도 자란다고 믿었어요.'],
 hair:['거울 앞의 마음','imagine','머리카락을 잃기 직전, 앤에게 꼭 들려주고 싶은 말은?',['내가 좋아한 건 네 이야기를 듣는 시간이야.','빨강은 노을과 같은 색이야.','머리가 짧아져도 넌 내 친구야.'],'내가 보낸 말은 독서 수첩에 남아요. 앤에게는 빨간 머리를 받아들이기까지 시간이 필요했어요.'],
 boat:['다리 아래의 배','river','물살을 따라 내려오는 배를 좌우로 움직여 금빛 말뚝에 닿으세요.','연극 속 소녀와 달리 앤은 물이 차오르자 살 길을 찾아 힘껏 다리 말뚝을 붙잡았어요.'],
 visitTown:['샬럿타운의 추억','memory','여행에서 만난 풍경과 물건을 두 장씩 짝지어요.',['박람회','경마장','아이스크림','손님방','음악회'],'모든 것이 화려한 도시에서도 앤은 돌아갈 곳을 떠올렸어요.'],
 classmates:['준비반 출석부','pick','함께 입학시험을 준비하는 친구 여섯 명을 찾아보세요.',['길버트','제인','루비','조시','찰리','무디'],['다이애나','미니 메이'],'친구와 같은 길을 걷지 못해도 우정은 계속될까요?'],
 real:['우리 마을의 글감','imagine','스테이시 선생님의 작문 시간입니다. 일상에서 글감을 하나 골라요.',['새벽 우체국 앞에서 기다리는 사람','부엌에서 갑자기 끊긴 노랫소리','짝을 잃은 빨간 장갑 한 짝'],'전에는 먼 나라의 비극을 즐겨 쓰던 앤도 이제 가까운 곳을 눈여겨보기 시작했어요.'],
 list:['한 줄의 기쁜 소식','order','다이애나가 전한 소식을 명단 순서와 함께 완성해요.',['앤 셜리','길버트 블라이스','두 사람의 점수는','공동 수석!'],'점수는 동점이고 명단에는 앤이 먼저예요. 가장 먼저 달려온 사람은 다이애나였어요.'],
 recite:['무대에서 숨 고르기','rhythm','빛이 가운데 금빛 영역에 오면 낭송을 눌러 세 번 호흡을 맞춰요.','무대 위에서 앤은 마음을 다잡았어요. 이제 앤이 객석에서 본 미소의 의미를 살펴봐요.'],
 avery:['꿈의 사다리','pairs','퀸스에서 앤의 계획을 이어 보세요.',['상급 과정','에이버리 장학금','레드먼드'],['일급 교사 자격','진학을 도울 학비','공부하고 싶은 대학'],'장학금 소식은 앤이 상상하던 앞길을 더 멀리 열어 주었어요.'],
 winter:['메달 후보의 이름','memory','퀸스의 경쟁자들을 두 장씩 찾아보세요.',['앤 셜리','길버트','루이스 윌슨'],'이 세 사람은 메달 후보예요. 에이버리 장학금은 따로 심사해요.'],
 prize:['두 갈래의 영광','pairs','발표장에서 들은 이름과 소식을 이어요.',['길버트','앤','제인'],['메달','에이버리 장학금','앤을 축하한 친구'],'메달에 대한 실망과 장학금의 기쁨이 한순간에 교차했어요.'],
 silence:['잠시 머물기','imagine','마릴라가 늦게야 꺼낸 이야기를 들었어요. 어떻게 곁에 있어 줄까요?',['말없이 곁에 앉는다','손을 가만히 잡는다','그때의 마음을 더 들어 본다'],'마릴라가 놓친 화해의 기회가 앤에게 어떤 뜻이 될지 생각해 보세요.'],
 bend:['길모퉁이에 남기는 문장','imagine','이제 앤과 헤어지며 마음에 간직할 생각을 골라요.',['먼저 손을 내밀기','다른 길에서도 꿈을 이어 가기','사랑한다는 말을 미루지 않기'],'선택한 문장을 마지막 편지에 담았습니다.']
}
function shuffled(list){
 const a=list.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function activity(key){
 const [title,kind,prompt,one,two]=games[key],box=card(title,prompt)
 const zone=el(box,'div','zone'),msg=el(box,'p','feedback'),row=el(box,'nav')
 const done=()=>win(key,games[key].at(-1))
 const tell=t=>{msg.textContent=t}
 const hint=fn=>button(row,'힌트',fn)
 function pick(text,fn,container=zone){
 const b=button(container,text,()=>fn(b))
 return b
 }
 button(row,'건너뛰기',next)
 if(kind==='imagine'){
 for(const word of one)pick(word,()=>{state.log[key]=word;done()})
 }else if(kind==='think'){
 for(const word of shuffled(one))pick(word,b=>{if(word===one[0])done();else{b.disabled=true;tell('바로 앞 장면을 떠올려 볼까요? 다른 답도 골라 보세요.')}})
 }else if(kind==='pick'||kind==='order'){
 const seq=kind==='order',selected=[]
 for(const word of shuffled(seq?one:[...one,...two])){
 const b=pick(word,b=>{
 if(seq?word!==one[selected.length]:!one.includes(word)){tell(seq?'그보다 앞서는 일이 있어요.':'앞 장면의 단서와 맞지 않아요. 다시 골라 보세요.');return}
 b.disabled=true;b.className='matched';selected.push(word)
 tell(selected.length+' / '+one.length+'　'+selected.join(' · '))
 if(selected.length===one.length)done()
 })
 }
 hint(()=>tell('다음 단서　'+one.find(v=>!selected.includes(v))))
 }else if(kind==='detect'){
 for(const entry of shuffled(one))pick(entry[0],b=>{
 b.disabled=true;tell(entry[1])
 if(entry===one[2])button(row,'단서 확인',done,'primary')
 })
 }else if(kind==='pairs'){
 const left=el(zone,'div','pairCol'),right=el(zone,'div','pairCol')
 let choice=null,count=0
 one.forEach((v,i)=>pick(v,b=>{choice?.b.classList.remove('primary');choice={i,b};b.classList.add('primary');tell('오른쪽에서 짝을 찾으세요.')},left))
 shuffled(two).forEach(v=>pick(v,b=>{
 if(!choice)return tell('왼쪽을 먼저 골라요.')
 if(two[choice.i]!==v)return tell('다시 생각해 봐요.')
 choice.b.disabled=b.disabled=true;choice.b.className=b.className='matched'
 choice=null;tell('이어졌어요!');if(++count===one.length)done()
 },right))
 hint(()=>tell(choice?two[choice.i]:'왼쪽부터 골라요.'))
 }else if(kind==='memory'){
 let open=null,busy=false,count=0
 for(const word of shuffled([...one,...one])){
 const b=pick('❀',b=>{
 if(busy||b===open)return
 b.textContent=word;b.classList.add('primary')
 if(!open){open=b;return}
 if(open.dataset.word===word){
 b.disabled=open.disabled=true;b.className=open.className='matched';open=null
 if(++count===one.length)done()
 }else{
 busy=true;timer=setTimeout(()=>{for(const n of [b,open]){n.textContent='❀';n.className=''}open=null;busy=false},880)
 }
 })
 b.dataset.word=word
 }
 zone.classList.add('memory')
 }else if(kind==='compose'){
 const fragments=[['잉크를 쏟은 시인이','말하는 고양이가','길을 잃은 아이가'],['우물가에서','기차역에서','장미 정원에서'],['내일 날짜의 편지를 받았다.','유리병 속 바다를 찾았다.','달빛으로 이름을 썼다.']]
 const words=[]
 function draw(){
 zone.replaceChildren();tell(words.join(' '))
 if(words.length===3){pick('원고 묶기',()=>{state.log[key]=words.join(' ');done()});pick('다시 쓰기',()=>{words.length=0;draw()});return}
 for(const v of fragments[words.length])pick(v,()=>{words.push(v);draw()})
 }
 draw()
 }else if(kind==='maze'){
 const map=['.##...','..#.#.','#.#.#.','#...#.','...##.']
 let x=0,y=0
 const grid=el(zone,'div','maze')
 function draw(){
 grid.replaceChildren()
 map.forEach((line,r)=>[...line].forEach((v,c)=>{
 const b=pick(c===x&&r===y?'♟':v==='#'?'♠':c===5&&r===4?'★':'·',()=>moveTo(c,r),grid)
 b.disabled=v==='#';if(Math.abs(c-x)+Math.abs(r-y)===1&&!b.disabled)b.className='trail'
 }))
 }
 function moveTo(c,r){
 if(Math.abs(c-x)+Math.abs(r-y)!==1||map[r]?.[c]!=='.')return tell('바로 옆의 밝은 칸으로 한 걸음씩 걸어요.')
 x=c;y=r;tell('');if(x===5&&y===4)done();else draw()
 }
 draw();tell('밝은 칸을 눌러 이동하세요.')
 hint(()=>tell('가운데에서 위로 올라가 맨 오른쪽 길로 내려가요.'))
 }else if(kind==='river'){
 const grid=el(zone,'div','river')
 let x=1,y=0
 const history=[]
 const routes=['.....','#..##','##..#','###..','##..#','..###','.#...']
 function draw(){
 grid.replaceChildren()
 routes.forEach((line,r)=>[...line].forEach((v,c)=>el(grid,'span',v==='#'?'rock':'',r===y&&c===x?'⛵':r===6&&c===0?'★':v==='#'?'●':'≈')))
 }
 function steer(dx){
 if(routes[y+1][x+dx]!=='.'||y===5&&x+dx!==0){tell('갈 수 없는 곳이에요. 물결을 따라 금빛 별로 가세요.');return}
 history.push(x);x+=dx;y++;tell('');if(y===6)done();else draw()
 }
 draw();tell('아래로 한 줄씩 이동해요. 바위를 피하세요.')
 for(const [i,s] of ['↙ 왼쪽','↓ 직진','↘ 오른쪽'].entries())pick(s,()=>steer(i-1))
 pick('한 칸 뒤로',()=>{if(history.length){x=history.pop();y--;draw();tell('')}})
 pick('처음 위치',()=>{history.length=0;x=1;y=0;draw();tell('')})
 hint(()=>tell('첫 두 번은 오른쪽, 한 번 직진한 뒤 왼쪽으로 가세요.'))
 }else if(kind==='rhythm'){
 const bar=el(zone,'div','meter'),dot=el(bar,'i')
 let t=0,last=performance.now(),hits=0,pace=1
 function frame(now){
 if(!bar.isConnected)return
 if(!modal.open&&!document.hidden)t+=Math.min(60,now-last)*pace
 last=now;dot.style.left=(50-47*Math.cos(t/520))+'%';requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 pick('낭송',()=>{
 if(Math.abs(47*Math.cos(t/520))<=16){if(++hits===3)return done();tell('잘했어요　'+hits+' / 3');t=0}
 else tell('가운데 금빛 구간을 기다려요.')
 })
 pick('천천히',()=>{pace=.45})
 }
}
