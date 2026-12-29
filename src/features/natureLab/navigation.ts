export const labs=['zonality','lakes','dryland'] as const;
export type Lab=typeof labs[number];
export const routes={
  zonality:'/mo-hinh-3d/dia-doi-va-phi-dia-doi',
  lakes:'/mo-hinh-3d/hinh-thanh-ho',
  dryland:'/mo-hinh-3d/hoang-mac-hoa',
};
export const titles={
  zonality:'Quy luật địa đới và phi địa đới',
  lakes:'Sự hình thành các loại hồ',
  dryland:'Hoang mạc hóa',
};
export const options={
  zonality:['latitude','longitude','height'],
  lakes:['oxbow','tectonic','volcano','glacier','dam'],
  dryland:['compare','bare','protect'],
} as const;
export type CaseId=typeof options[Lab][number];
export function choiceFor(kind:Lab,key:string|null):CaseId{
  return options[kind].find(id=>id===key)??options[kind][0];
}

// Only link to canonical textbook sections. Do not trust a return URL from a query string.
type Target=[id:string,suffix:string,task:string,scene?:CaseId];
export const targets:Record<Lab,Target[]>={
  zonality:[
    ['geo10-b18','sgk-1','So sánh địa đới với hai biểu hiện của phi địa đới.'],
    ['geo6-b25','sgk-1','Tìm các đới nóng, ôn hòa và lạnh từ Xích đạo về cực.'],
    ['geo7-b05','sgk-2','Liên hệ độ ẩm ven biển và sâu trong lục địa châu Á.','longitude'],
    ['geo7-b16','sgk-3','So sánh phân hóa bắc – nam, đông – tây và theo độ cao.','height'],
    ['geo10-b16','sgk-3','Theo dõi sự thay đổi thảm thực vật khi lên cao.','height'],
    ['geo12-b03','sgk2-t1','Phân biệt ba hướng phân hóa của thiên nhiên Việt Nam.','height'],
  ],
  lakes:[
    ['geo10-b11','sgk-2','Phân biệt năm loại hồ theo cách hình thành lòng hồ.'],
    ['geo6-b20','sgk-1','Tìm đoạn sông cũ sau khi dòng chính đổi hướng.'],
    ['geo7-b09','sgk-2','Liên hệ các hồ dài, hẹp với đứt gãy ở Đông Phi.','tectonic'],
    ['geo8-b06','sgk-2','Phân biệt hồ tự nhiên với hồ chứa do đắp đập.','dam'],
  ],
  dryland:[
    ['geo7-b09','sgk-3','Phân biệt đất bị hoang mạc hóa với hoang mạc tự nhiên.'],
    ['geo7-b11','sgk-3','Tìm giải pháp sử dụng nước và bảo vệ lớp phủ ở vùng khô.'],
    ['geo8-b09','sgk-3','Giải thích vì sao cần hạn chế mất đất mặt.'],
    ['geo9-b16','sgk-2','Liên hệ nguy cơ thoái hóa đất ở nơi khô hạn của Duyên hải Nam Trung Bộ.'],
    ['geo10-b17','sgk-2','Theo dõi mối liên hệ giữa nước, thảm thực vật và đất.'],
  ],
};
export function returnUrl(kind:Lab,id:string,scene?:CaseId){
  const match=targets[kind].find(([key])=>key===id);
  if(!match)return null;
  const suffix=id==='geo10-b18'&&scene&&scene!=='latitude'?'sgk-2':match[1];
  return '/lop/'+id.slice(3).split('-')[0]+'/'+id+'#section-'+id+'-'+suffix;
}
export function natureLinks(id:string){
  return labs.flatMap(kind=>{
    const entry=targets[kind].find(([key])=>key===id);
    if(!entry)return [];
    return [{id:kind,title:titles[kind],href:routes[kind]+'?from='+id+(entry[3]?'&canh='+entry[3]:'')}];
  });
}
