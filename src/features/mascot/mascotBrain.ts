export type PetMode = 'roam' | 'curious' | 'follow' | 'play' | 'rest' | 'greet' | 'study' | 'avoid' | 'sleep' | 'stalk' | 'chase' | 'pounce' | 'watch' | 'stretch' | 'groom' | 'roll' | 'yawn' | 'shake';
export type PetEmotion = 'grumpy' | 'curious' | 'happy' | 'annoyed' | 'sleepy' | 'alert' | 'playful' | 'startled';
export type PetAction = 'come' | 'play' | 'rest' | 'greet';
export interface PetPrey {kind:'butterfly'|'bird';x:number;height:number;age:number;}
export interface PetState {
  x:number; target:number; direction:1|-1; mode:PetMode; until:number;
  energy:number; interactions:number; greetings:number; plays:number; lastAction:PetAction|null;
  emotion:PetEmotion;prey:PetPrey|null;petting:number;lastPetAt:number;avoidUntil:number;nearMs:number;nextChaseAt:number;
}
export const petLabels:Record<PetMode,string>={roam:'đi dạo',curious:'tò mò',follow:'theo bạn',play:'chơi bóng',rest:'nghỉ chân',greet:'chào bạn',study:'cùng học',avoid:'đi tìm chỗ yên tĩnh',sleep:'nằm ngủ',stalk:'rình bướm hoặc chim',chase:'đuổi theo',pounce:'vồ chơi',watch:'cảnh giác',stretch:'vươn vai',groom:'liếm lông',roll:'lăn chơi',yawn:'ngáp',shake:'rũ lông'};
const idleMoves={stretch:2600,groom:4200,roll:3200,yawn:2500,shake:1100};
type IdleMove=keyof typeof idleMoves;
const bounded=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,Number.isFinite(n)?n:min));
export const petLimit=(width:number,size=88)=>Math.max(0,(Number.isFinite(width)?width:0)-size);
export const keepPetInBounds=(state:PetState,width:number):PetState=>({...state,x:bounded(state.x,0,petLimit(width)),target:bounded(state.target,0,petLimit(width)),prey:state.prey?{...state.prey,x:bounded(state.prey.x,0,Math.max(0,Number.isFinite(width)?width:0)),height:bounded(state.prey.height,12,120),age:bounded(state.prey.age,0,60000)}:null});
export function newPet(width:number,now:number):PetState {
  const limit=petLimit(width),time=Number.isFinite(now)?now:0;
  return {x:Math.min(24,limit),target:limit*.65,direction:1,mode:'roam',until:time+9000,energy:80,interactions:0,greetings:0,plays:0,lastAction:null,emotion:'grumpy',prey:null,petting:0,lastPetAt:-1000000,avoidUntil:0,nearMs:0,nextChaseAt:time+14000};
}
function retreat(s:PetState,width:number,time:number,pointer:number|null):PetState {
  const limit=petLimit(width),side=pointer===null?(s.x<limit/2?1:-1):(pointer<s.x+44?1:-1);
  let target=bounded(s.x+side*280,0,limit);
  if(Math.abs(target-s.x)<60)target=bounded(s.x-side*280,0,limit);
  return {...s,mode:'avoid',emotion:'annoyed',target,until:time+8000,avoidUntil:time+8000,nearMs:0,prey:null,nextChaseAt:Math.max(s.nextChaseAt,time+12000)};
}
/** Session-only behaviour: no model/API, grading or stored child profile. */
export function actOnPet(state:PetState,action:PetAction,width:number,now:number,random=.7):PetState {
  const s=keepPetInBounds(state,width),limit=petLimit(width),time=Number.isFinite(now)?now:0;
  const base={...s,interactions:Math.min(999,s.interactions+1),lastAction:action};
  if(time<s.avoidUntil&&action!=='greet')return base;
  if(action==='greet'){
    const petting=time>=s.lastPetAt&&time-s.lastPetAt<=6000?Math.min(4,s.petting+1):1;
    const greeted={...base,greetings:Math.min(999,s.greetings+1),petting,lastPetAt:time};
    // More taps do not prolong an existing break or pull the cat back under the cursor.
    if(time<s.avoidUntil)return greeted;
    if(petting>=4)return retreat(greeted,width,time,null);
    return {...greeted,mode:'greet',emotion:'happy',target:s.x,until:time+2400,nearMs:0,prey:null};
  }
  if(action==='rest')return {...base,mode:'rest',emotion:'sleepy',target:s.x,until:time+12000,prey:null,nearMs:0};
  if(action==='come')return {...base,mode:'follow',emotion:'curious',until:time+14000,prey:null,nearMs:0};
  return {...base,mode:'play',emotion:'playful',prey:null,target:limit*bounded(random,.1,.9),until:time+8500,plays:Math.min(999,s.plays+1),nearMs:0};
}
export const petIsMoving=(s:PetState)=>!(s.mode in idleMoves)&&!['rest','greet','sleep','study','watch'].includes(s.mode)&&Math.abs(s.target-s.x)>1;
export const petAmbientPose=(s:PetState):'idle'|'sleep'|'crouch'|'pounce'|'stretch'|'groom'|'roll'|'yawn'=>s.mode in idleMoves?(s.mode==='shake'?'idle':s.mode as Exclude<IdleMove,'shake'>):s.mode==='sleep'?'sleep':s.mode==='stalk'?'crouch':s.mode==='pounce'?'pounce':'idle';
export function stepPet(state:PetState,width:number,now:number,elapsed:number,pointerX:number|null,random:number,joy:0|1|2=0,sense:{near?:boolean;lesson?:boolean}={}):PetState {
  let s=keepPetInBounds(state,width);const limit=petLimit(width),ms=bounded(elapsed,0,100),dt=ms/1000,r=bounded(random,0,1),time=Number.isFinite(now)?now:0;
  const pointer=pointerX!==null&&Number.isFinite(pointerX)?pointerX:null,baseEmotion:PetEmotion=joy===2?'happy':joy===1?'curious':'grumpy';
  s={...s,energy:bounded(s.energy+(['rest','sleep'].includes(s.mode)?5:s.mode==='study'?0:-.45)*dt,0,100)};
  const near=!!sense.near&&!s.prey&&!['avoid','greet','pounce','stalk'].includes(s.mode);
  s.nearMs=near?Math.min(900,s.nearMs+ms):0;
  if(near&&time>=s.avoidUntil){
    if(s.mode==='sleep')s={...s,mode:'watch',until:time+1500,emotion:'startled',target:s.x};
    else s.emotion=s.mode==='watch'&&time<s.until-900?'startled':s.nearMs>=300?'annoyed':'alert';
    if(s.nearMs>=900)s=retreat(s,width,time,pointer);
  }else if(!s.prey&&!(s.mode in idleMoves)&&!['avoid','sleep','greet','watch','play'].includes(s.mode))s.emotion=baseEmotion;
  if(time>=s.until){
    if(s.mode==='stalk'&&s.prey)s={...s,mode:'chase',emotion:'playful',until:time+3000};
    else if(s.mode==='chase'&&s.prey)s={...s,mode:'pounce',emotion:'playful',until:time+550};
    else if(s.mode==='pounce'||s.mode==='sleep'||s.mode in idleMoves||sense.lesson&&s.mode!=='study')s={...s,mode:sense.lesson?'study':'rest',emotion:baseEmotion,target:s.x,prey:null,nearMs:0,until:time+(sense.lesson?36000:3500)};
    else{
      const study=!!sense.lesson,sleep=s.energy<30&&s.mode!=='rest'||r<(study?.05:.12);
      const idle=!sleep&&r>=.2&&r<(study?.225:.4)?(Object.keys(idleMoves) as IdleMove[])[Math.min(4,Math.floor((r-.2)/(study?.005:.04)))]:null;
      const hunt=!sleep&&!idle&&limit>90&&r>(study?.94:joy>0?.79:.9);
      const follow=!sleep&&!idle&&!hunt&&!study&&pointer!==null&&time>=s.nextChaseAt&&r>.58;
      const rest=!study&&!sleep&&!idle&&!hunt&&!follow&&(s.energy<30||r<.18);
      const mode:PetMode=sleep?'sleep':idle??(hunt?'stalk':study?'study':rest?'rest':follow?'chase':'roam');
      const prey:PetPrey|null=hunt?{kind:r>.97?'bird':'butterfly',x:bounded(s.x+44+(s.x<limit/2?180:-180),20,limit+68),height:r>.97?90:50,age:0}:null;
      s={...s,mode,emotion:sleep||idle==='yawn'?'sleepy':idle==='groom'?'happy':idle==='roll'||follow?'playful':hunt?'alert':baseEmotion,prey,target:study||sleep||rest||idle?s.x:limit*(.08+.84*r),until:time+(sleep?14000:idle?idleMoves[idle]:hunt?1500:study?32000+12000*r:rest?9000:follow?4200:7000),nextChaseAt:follow?time+30000:s.nextChaseAt};
    }
  }
  if(s.prey&&limit<=90)s={...s,prey:null,mode:sense.lesson?'study':'rest',emotion:baseEmotion,target:s.x,until:time+5000};
  if(s.prey){
    const age=s.prey.age+ms,dx=Math.sin(age/550)*(s.prey.kind==='bird'?34:24)*dt;
    s.prey={...s.prey,age,x:bounded(s.prey.x+dx,20,limit+68),height:(s.prey.kind==='bird'?90:50)+Math.sin(age/240)*12};
    s.target=bounded(s.prey.x-44,0,limit);
    if(s.mode==='chase'&&Math.abs(s.target-s.x)<18)s={...s,mode:'pounce',until:time+550};
  }else if((s.mode==='follow'||s.mode==='curious'||s.mode==='chase')&&pointer!==null){
    // Keep a 104px centre-to-pointer gap; never deliberately occupy the click target.
    s.target=bounded(pointer-44+(pointer>s.x+44?-104:104),0,limit);
  }
  if(!petIsMoving(s))return {...s,target:s.x};
  const dx=s.target-s.x,speed=s.mode==='avoid'?100:s.mode==='chase'?115:s.mode==='pounce'?145:s.mode==='stalk'?18:s.mode==='play'?92:s.mode==='follow'?65:34;
  return {...s,x:bounded(s.x+Math.sign(dx)*Math.min(Math.abs(dx),speed*dt),0,limit),direction:Math.abs(dx)>.5?(dx<0?-1:1):s.direction};
}
export function parsePetCommand(text:string):PetAction|null {
  const words=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
  if(/\b(dung lai|dung|thoi|khong)\b/.test(words))return 'rest';
  if(/\b(nghi|ngu|ngoi|met|rest|sleep)\b/.test(words))return 'rest';
  if(/\b(choi|bong|play|ball)\b/.test(words))return 'play';
  if(/\b(lai day|den day|theo toi|theo minh|di theo|come|follow)\b/.test(words))return 'come';
  if(/\b(chao|hello|hi|vuot ve|yeu|gioi)\b/.test(words))return 'greet';
  return null;
}
export function petReply(action:PetAction,s:PetState):string {
  if(s.mode==='avoid')return 'Hừm… nựng thế đủ rồi. Mình sang bên kia nghỉ một lát nhé.';
  if(action==='come')return 'Mình đến đây! Rê chuột ở dải dưới màn hình, mình sẽ đi theo một lúc.';
  if(action==='play')return s.plays>1?'Thêm một lượt bóng địa cầu nhé!':'Cùng đuổi quả bóng địa cầu nào!';
  if(action==='rest')return 'Mình nghỉ chân một chút rồi sẽ tự đi dạo tiếp. Bạn cứ học nhé!';
  return s.greetings>1?'Mình nhớ bạn vừa chào mình rồi. Rất vui được đồng hành cùng bạn!':'Chào bạn! Mình là mèo mướp hơi khó tính, thích khám phá Trái Đất.';
}
export function petContext(path:string):string {
  const grade=path.match(/^\/lop\/(6|7|8|9|10|11|12)(?:\/|$)/)?.[1];
  if(grade)return `Bạn đang khám phá Địa lí lớp ${grade}. Mình chơi ở dải dưới để bạn tập trung đọc bài.`;
  if(path.startsWith('/on-tap'))return 'Bạn đang ôn tập. Mình sẽ nghỉ chân khi bạn nhập câu trả lời.';
  if(path.startsWith('/atlat'))return 'Bạn đang khám phá Atlat. Hãy thử tìm một nơi quen thuộc trên bản đồ nhé!';
  if(path.includes('3d'))return 'Bạn đang khám phá mô hình 3D. Kích thước và chuyển động trong mô hình có thể được giản lược.';
  return 'Mình thích đi dạo, chơi bóng và khám phá cùng bạn. Bấm vào mình để trò chuyện bằng vài lệnh ngắn nhé!';
}
