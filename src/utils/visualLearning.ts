export const formatNumber=(value:number,digits=1)=>value.toLocaleString('vi-VN',{maximumFractionDigits:digits});
export const bounded=(value:number,min:number,max:number)=>Math.min(max,Math.max(min,Number.isFinite(value)?value:0));
export const COORDINATE_PLOT={left:48,right:512,top:32,bottom:256};
export function coordinatePoint(longitude:number,latitude:number){
  const p=COORDINATE_PLOT,lat=bounded(latitude,-90,90),lon=bounded(longitude,-180,180);
  return {x:Math.abs(lat)===90?(p.left+p.right)/2:p.left+(lon+180)/360*(p.right-p.left),y:p.bottom-(lat+90)/180*(p.bottom-p.top)};
}
export function pointCoordinate(x:number,y:number){const p=COORDINATE_PLOT;return {longitude:Math.round(bounded((x-p.left)/(p.right-p.left)*360-180,-180,180)),latitude:Math.round(bounded(90-(y-p.top)/(p.bottom-p.top)*180,-90,90))};}
export function coordinateLabel(longitude:number,latitude:number){
  const lat=bounded(latitude,-90,90),lon=bounded(longitude,-180,180);
  if(Math.abs(lat)===90)return `${Math.abs(lat)}°${lat>0?'B':'N'} · cực ${lat>0?'Bắc':'Nam'}`;
  return `${Math.abs(lon)}°${lon===0?'':lon>0?'Đ':'T'}, ${Math.abs(lat)}°${lat===0?'':lat>0?'B':'N'}`;
}
export function hemisphereLabel(longitude:number,latitude:number){
  const lat=bounded(latitude,-90,90),lon=bounded(longitude,-180,180);
  if(Math.abs(lat)===90)return `Cực ${lat>0?'Bắc':'Nam'}: các kinh tuyến gặp nhau, kinh độ không xác định duy nhất.`;
  const eastWest=lon===0?'Trên kinh tuyến gốc':Math.abs(lon)===180?'Trên kinh tuyến 180°':`Bán cầu ${lon>0?'Đông':'Tây'}`;
  return `${eastWest} · ${lat===0?'trên Xích đạo':`bán cầu ${lat>0?'Bắc':'Nam'}`}.`;
}
export const CLIMATE_SAMPLES=[
  {name:'Mẫu A',temperature:[17,18,21,25,28,30,29,28,26,24,21,18],rainfall:[20,25,40,70,150,210,250,230,180,100,50,25]},
  {name:'Mẫu B',temperature:[26,27,28,29,29,28,27,27,27,27,26,26],rainfall:[8,5,12,45,200,250,280,260,250,180,70,20]},
];
export function climateStatistics(temperature:number[],rainfall:number[]){
  if(temperature.length!==12||rainfall.length!==12||temperature.some(v=>!Number.isFinite(v))||rainfall.some(v=>!Number.isFinite(v)||v<0))throw new Error('Cần đủ 12 tháng hợp lệ.');
  const min=Math.min(...temperature),max=Math.max(...temperature);
  return {mean:temperature.reduce((sum,v)=>sum+v,0)/12,totalRain:rainfall.reduce((sum,v)=>sum+v,0),amplitude:max-min,min,max,coldMonths:temperature.flatMap((v,i)=>v===min?[i+1]:[]),hotMonths:temperature.flatMap((v,i)=>v===max?[i+1]:[])};
}
export function populationDensity(population:number,area:number){if(!Number.isFinite(population)||!Number.isFinite(area)||population<0||area<=0)throw new Error('Số dân phải không âm; diện tích phải lớn hơn 0.');return population/area;}
export function proportionalRadius(quantity:number,baseQuantity=400,baseRadius=18){if(!Number.isFinite(quantity)||quantity<0||!Number.isFinite(baseQuantity)||baseQuantity<=0||!Number.isFinite(baseRadius)||baseRadius<0)throw new Error('Quy mô kí hiệu không hợp lệ.');return baseRadius*Math.sqrt(quantity/baseQuantity);}
export const SECTOR_NAMES=['Nông, lâm nghiệp và thủy sản','Công nghiệp và xây dựng','Dịch vụ'];
export const SECTOR_A=[30,35,35],SECTOR_B=[15,40,45];
export function shareChanges(before:number[],after:number[]){
  if(before.length!==after.length||!before.length||[before,after].some(row=>row.some(v=>!Number.isFinite(v)||v<0||v>100)||Math.abs(row.reduce((sum,v)=>sum+v,0)-100)>0.000001))throw new Error('Cơ cấu phải có tổng 100%.');
  return after.map((value,i)=>value-before[i]);
}
