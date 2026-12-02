export type PetMode = 'roam' | 'curious' | 'follow' | 'play' | 'rest' | 'greet' | 'study';
export type PetAction = 'come' | 'play' | 'rest' | 'greet';
export interface PetState {
  x:number; target:number; direction:1|-1; mode:PetMode; until:number;
  energy:number; interactions:number; greetings:number; plays:number; lastAction:PetAction|null;
}
export const petLabels:Record<PetMode,string>={roam:'đi dạo',curious:'tò mò',follow:'theo bạn',play:'chơi bóng',rest:'nghỉ chân',greet:'chào bạn',study:'cùng học'};
const bounded=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,Number.isFinite(n)?n:min));
export const petLimit=(width:number,size=88)=>Math.max(0,(Number.isFinite(width)?width:0)-size);
export const keepPetInBounds=(state:PetState,width:number):PetState=>({...state,x:bounded(state.x,0,petLimit(width)),target:bounded(state.target,0,petLimit(width))});
export function newPet(width:number,now:number):PetState {
  const limit=petLimit(width);
  return {x:Math.min(24,limit),target:limit*.65,direction:1,mode:'roam',until:now+9000,energy:80,interactions:0,greetings:0,plays:0,lastAction:null};
}
/** Session-only behaviour model: no language model, network, grading or stored child profile. */
export function actOnPet(state:PetState,action:PetAction,width:number,now:number,random=.7):PetState {
  const s=keepPetInBounds(state,width),limit=petLimit(width);
  const base={...s,interactions:Math.min(999,s.interactions+1),lastAction:action};
  if(action==='rest')return {...base,mode:'rest',target:s.x,until:now+12000};
  if(action==='greet')return {...base,mode:'greet',target:s.x,until:now+2400,greetings:s.greetings+1};
  if(action==='come')return {...base,mode:'follow',until:now+14000};
  return {...base,mode:'play',target:limit*bounded(random,.1,.9),until:now+8500,plays:s.plays+1};
}
export function stepPet(state:PetState,width:number,now:number,elapsed:number,pointerX:number|null,random:number,joy:0|1|2=0):PetState {
  let s=keepPetInBounds(state,width);const limit=petLimit(width),dt=bounded(elapsed,0,100)/1000,r=bounded(random,0,1);
  s={...s,energy:bounded(s.energy+(s.mode==='rest'?5:-.45)*dt,0,100)};
  if(now>=s.until){
    const rest=s.energy<30||r<.18;
    const play=!rest&&r>(joy>0?.75:.92),greet=!rest&&!play&&joy===2&&r>.6;
    const curious=!rest&&!play&&!greet&&pointerX!==null&&r>.7;
    s={...s,mode:rest?'rest':play?'play':greet?'greet':curious?'curious':'roam',target:rest||greet?s.x:limit*(.08+.84*r),until:now+(rest?9000:play?6500:greet?1800:curious?3500:7000)};
  }
  if((s.mode==='follow'||s.mode==='curious')&&pointerX!==null){
    // Stop to one side of the cursor; never sit on the user's click target.
    s.target=bounded(pointerX-44+(pointerX>s.x+44?-104:104),0,limit);
  }
  if(s.mode==='rest'||s.mode==='greet')return {...s,target:s.x};
  const dx=s.target-s.x,speed=s.mode==='play'?92:s.mode==='follow'?65:34;
  const movement=Math.sign(dx)*Math.min(Math.abs(dx),speed*dt);
  return {...s,x:bounded(s.x+movement,0,limit),direction:Math.abs(dx)>.5?(dx<0?-1:1):s.direction};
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
