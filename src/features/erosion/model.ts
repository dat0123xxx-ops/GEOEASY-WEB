export const stages = [
  {name:'Phong hóa',short:'Đá nứt tại chỗ',color:'#ffd391',at:.17,
    text:'Phong hóa phá hủy hoặc làm biến đổi đá tại chỗ. Ở đây, nhiệt độ thay đổi nhiều lần làm đá nứt vỡ. Hạt cát được đánh dấu vẫn ở chỗ cũ.',
    cue:'Nhìn khe nứt trên vách đá. Đây là phong hóa vật lí.'},
  {name:'Bóc mòn',short:'Hạt rời vách đá',color:'#ffac84',at:.344,
    text:'Nước chảy trên mặt cuốn các hạt ra khỏi vị trí ban đầu. Sườn dốc bị mất vật liệu. Đây là xâm thực do nước chảy.',
    cue:'Tìm hạt cát vừa rời khỏi khe nứt.'},
  {name:'Vận chuyển',short:'Hạt đi theo dòng',color:'#78e1ee',at:.586,
    text:'Dòng sông đưa vật liệu đi nơi khác. Hạt có thể lăn, nhảy cóc trên đáy hoặc lơ lửng trong nước.',
    cue:'Theo dõi vòng sáng dọc theo khúc sông uốn quanh núi.'},
  {name:'Bồi tụ',short:'Hạt lắng xuống',color:'#ffe679',at:.955,
    text:'Khi dòng chảy chậm lại, khả năng mang vật liệu giảm. Cát lắng xuống và tích tụ dần. Nhiều lần bồi tụ có thể tạo thành bãi cát.',
    cue:'Tìm bãi cát màu vàng. Đổi cỡ hạt để xem vị trí lắng thay đổi thế nào.'},
] as const;

export type Flow='moderate'|'strong';
export type Grain='coarse'|'fine';
export type Experiment={flow:Flow;grain:Grain};
export const initial:Experiment={flow:'moderate',grain:'fine'};
export const clamp=(x:number,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x));
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export const span=(t:number,start:number,end:number)=>clamp((t-start)/(end-start));
export const ease=(v:number)=>v*v*(3-2*v);
export const startErosion=.245, startTravel=.395, startSettling=.785;
export function stageAt(t:number){
  return t<startErosion?0:t<startTravel?1:t<startSettling?2:3;
}
// Four qualitative cases on the same idealised channel. No inferred real units.
export function outcome({flow,grain}:Experiment){
  if(grain==='coarse')return flow==='moderate'
    ?{u:.455,place:'ở khúc giữa sông'}
    :{u:.605,place:'ở hạ lưu'};
  return flow==='moderate'
    ?{u:.753,place:'gần cửa sông'}
    :{u:.937,place:'ngoài cửa sông'};
}
export function compare(current:Experiment,previous:Experiment|null){
  if(!previous)return 'Thử đổi riêng cỡ hạt hoặc dòng chảy rồi so sánh nơi cát lắng.';
  const farther=outcome(current).u>outcome(previous).u;
  if(previous.grain!==current.grain)return farther
    ?'Cùng dòng chảy, cát mịn đi xa hơn cát thô.'
    :'Cùng dòng chảy, cát thô lắng gần chân dốc hơn cát mịn.';
  return farther
    ?'Cùng cỡ hạt, dòng mạnh đưa cát đi xa hơn.'
    :'Cùng cỡ hạt, khi dòng chảy yếu đi, cát lắng gần chân dốc hơn.';
}
export function duration(flow:Flow){return flow==='strong'?18:23;}
// The same material first stays in place, joins the stream, travels and settles.
// Stagger the surrounding grains without wrapping settled sand back upstream.
export function progress(t:number,offset=0){
  const local=clamp(t-offset*ease(span(t,startErosion,.424)));
  const travel=span(local,startTravel,startSettling);
  return {
    fracture:ease(span(local,0,.233)),
    loss:Math.pow(span(local,startErosion,startTravel),1.6),
    travel:travel*(1.36-.36*travel),
    settled:ease(span(local,startSettling,.917)),
  };
}
export const kinds=[
  {name:'Vật lí',title:'Đá nứt thành mảnh',body:'Nước trong khe đá đóng băng và nở ra. Qua nhiều lần đóng băng và tan băng, khe có thể rộng thêm. Các mảnh đá vẫn giữ thành phần khoáng vật ban đầu.'},
  {name:'Hóa học',title:'Đá vôi bị hòa tan',body:'Nước có hòa tan khí CO₂ tạo thành dung dịch axit yếu, có thể hòa tan đá vôi. Theo thời gian, khe đá có thể mở rộng thành hang. Chất hòa tan có thể đi theo nước.'},
  {name:'Sinh học',title:'Rễ cây mở rộng khe đá',body:'Rễ cây len vào khe đá. Khi lớn lên, rễ gây sức ép làm khe rộng ra. Sinh vật cũng có thể tiết ra các chất làm biến đổi khoáng vật trong đá.'},
] as const;
export const questions=[
  {prompt:'Một tảng đá nứt vỡ sau nhiều lần nóng lên và lạnh đi. Các mảnh vẫn nằm tại chỗ. Em nhận ra quá trình nào?',
    choices:['Bóc mòn','Phong hóa vật lí','Vận chuyển','Bồi tụ'],answer:1,
    hint:'Các mảnh đã rời khỏi vị trí ban đầu chưa?',why:'Đá vỡ tại chỗ do thay đổi nhiệt độ, thành phần khoáng vật vẫn giữ nguyên.'},
  {prompt:'Sau mưa, nước cuốn các hạt cát khỏi sườn dốc và để lại một rãnh nhỏ. Dấu hiệu nào cho thấy sườn dốc bị bóc mòn?',
    choices:['Đá mới xuất hiện vết nứt','Cát lắng ở bãi sông','Cát lơ lửng ở hạ lưu','Sườn dốc mất vật liệu và có rãnh'],answer:3,
    hint:'Hãy quan sát nơi vật liệu bị lấy đi.',why:'Nước lấy đi một phần vật liệu trên sườn dốc. Rãnh là dấu vết của xâm thực.'},
  {prompt:'Một hạt cát đã rời sườn núi, đang nhảy cóc dọc đáy sông. Quá trình nào đang diễn ra với hạt này?',
    choices:['Vận chuyển','Phong hóa sinh học','Bồi tụ','Phong hóa hóa học'],answer:0,
    hint:'Hạt vẫn đang di chuyển theo dòng nước.',why:'Dòng nước tiếp tục đưa hạt đi. Lăn và nhảy cóc là hai cách vật liệu di chuyển gần đáy.'},
  {prompt:'Trong mô hình, dòng sông chảy chậm dần. Cát thô và cát mịn cùng loại khoáng đã được cuốn đi. Loại nào thường lắng trước?',
    choices:['Cát mịn vì nhẹ hơn','Cả hai luôn lắng cùng chỗ','Cát thô vì thường lắng nhanh hơn','Cát thô chỉ lắng khi nước ngừng chảy'],answer:2,
    hint:'Giữ nguyên dòng chảy và lần lượt chọn hai cỡ hạt.',why:'Khi sức vận chuyển giảm, hạt thô thường lắng trước. Hạt mịn có thể còn theo nước đi xa hơn.'},
] as const;
