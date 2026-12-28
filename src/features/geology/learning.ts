import type {Geology} from './navigation';

export interface Phase {
  name:string;
  at:number;
  title:string;
  text:string;
  cue:string;
}
interface Lesson {
  prompt:string;
  setting:string;
  choices:[string,string];
  guide:string;
  limit:string;
  phases:Phase[];
  answers:[string,string];
  questions:{prompt:string;choices:[string,string,string,string];answer:number;hint:string;why:string}[];
  sources:[string,string][];
}
export const lessons:Record<Geology,Lesson>={
  feralit:{
    prompt:'Vì sao nhiều vùng đồi nóng ẩm có đất đỏ vàng và đất thường chua?',
    setting:'Nước thấm qua đất',
    choices:['Nhiều','Ít'],
    guide:'Từ đá mẹ đến đất',
    limit:'Phẫu diện là mặt cắt thẳng đứng qua các tầng đất. Mô hình giả định vùng đồi nóng ẩm, đất thoát nước tốt, cùng đá mẹ và thời gian. Màu, độ dày, số hạt và tốc độ là quy ước. Các quá trình có thể diễn ra đồng thời.',
    phases:[
      {name:'Phong hóa',at:.16,title:'Đá mẹ biến đổi tại chỗ',
        text:'Nhiệt độ cao và độ ẩm lớn thúc đẩy phong hóa hóa học. Một số khoáng vật trong đá biến đổi thành khoáng sét, đồng thời giải phóng các chất dễ tan.',
        cue:'Nhìn ranh giới gồ ghề giữa đá cứng và lớp vật liệu vụn phía trên.'},
      {name:'Rửa trôi',at:.39,title:'Nước mang chất hòa tan đi',
        text:'Nước thấm sâu cuốn theo các chất bazơ dễ tan, trong đó có các ion canxi và magiê, cùng một phần silic hòa tan. Mất nhiều chất bazơ khiến đất thường chua.',
        cue:'Các vòng sáng đi theo dòng nước là chất hòa tan. Hãy phân biệt rửa trôi với xói mòn làm mất cả lớp đất mặt.'},
      {name:'Tích lũy tương đối',at:.65,title:'Tỉ lệ các hợp chất sắt, nhôm tăng',
        text:'Các oxit và hiđroxit của sắt, nhôm ít bị cuốn đi hơn. Khi nhiều chất khác bị rửa trôi, chúng chiếm tỉ lệ lớn hơn trong phần đất còn lại.',
        cue:'So sánh số hạt màu hổ phách còn tại chỗ với các vòng sáng đi xuống.'},
      {name:'Đất đỏ vàng',at:1,title:'Màu đất và độ chua có nguyên nhân khác nhau',
        text:'Hợp chất sắt tạo sắc đỏ hoặc vàng. Đất thường chua do mất chất bazơ. Ở Việt Nam, quá trình feralit hóa diễn ra mạnh ở nhiều vùng đồi núi thấp nóng ẩm.',
        cue:'Đổi lượng nước thấm. Chỉ nhìn màu đất chưa thể kết luận đất tốt hay xấu.'},
    ],
    answers:[
      'Nhiều nước đi qua tầng đất nên nhiều chất dễ tan bị cuốn đi hơn. Hợp chất sắt, nhôm chiếm tỉ lệ lớn hơn trong phần còn lại.',
      'Khi ít nước thấm qua, nhiều chất dễ tan vẫn còn trong tầng đất. Ở cùng thời điểm, sự rửa trôi và tích lũy tương đối đều yếu hơn.',
    ],
    questions:[
      {prompt:'Ở một sườn đồi nóng ẩm, nhiều canxi và magiê bị nước cuốn khỏi tầng đất. Đất thường thay đổi thế nào?',
        choices:['Trở nên mặn hơn','Có xu hướng chua hơn','Trở thành đất phù sa','Giàu chất bazơ hơn'],answer:1,
        hint:'Hãy xem lại những chất đi theo dòng nước ở bước rửa trôi.',why:'Đất mất dần các chất bazơ nên thường chua hơn.'},
      {prompt:'Hai mẫu đất đều bị rửa trôi. Hợp chất nào trực tiếp tạo sắc đỏ vàng đặc trưng?',
        choices:['Muối tan','Chất mùn','Hợp chất sắt','Canxi cacbonat'],answer:2,
        hint:'Phân biệt chất bị nước cuốn đi và chất tạo màu cho hạt đất.',why:'Các oxit và hiđroxit của sắt tạo sắc đỏ hoặc vàng cho đất.'},
      {prompt:'Sau nhiều mùa mưa, lượng hợp chất sắt và nhôm trong một mẫu gần như giữ nguyên nhưng nhiều chất khác đã mất đi. “Tích lũy tương đối” nghĩa là gì?',
        choices:['Sắt và nhôm chiếm tỉ lệ lớn hơn trong phần còn lại','Nước mưa mang thêm sắt và nhôm đến','Tất cả khoáng vật đều tăng về lượng','Đá mẹ chưa hề bị phong hóa'],answer:0,
        hint:'Hãy so sánh phần còn lại với tổng lượng vật chất trước khi rửa trôi.',why:'Khi tổng lượng vật chất giảm mà một phần ít bị mất đi, tỉ lệ của phần đó tăng.'},
      {prompt:'Hai phẫu diện có cùng đá mẹ, khí hậu và thời gian. Nước thấm qua phẫu diện B ít hơn A. Mô hình dự đoán điều gì?',
        choices:['B bị rửa trôi mạnh hơn','B lập tức thành đất phù sa','B mất nhiều chất bazơ hơn','B giữ lại nhiều chất dễ tan hơn'],answer:3,
        hint:'Thử chuyển từ “Nhiều” sang “Ít” và quan sát các vòng tròn sáng.',why:'Trong thí nghiệm này, dòng thấm yếu hơn mang đi ít chất hòa tan hơn.'},
    ],
    sources:[
      ['Viện Thổ nhưỡng Nông hóa · Các quá trình thổ nhưỡng','https://sfri.org.vn/chi-tiet-bao-tang/13/cac-qua-trinh-tho-nhuong-chu-dao'],
      ['FAO · Đặc điểm của Ferralsols','https://www.fao.org/4/x5867e/x5867e03.htm'],
    ],
  },
  karst:{
    prompt:'Vì sao cùng là nước thấm qua đá vôi, có nơi nước khoét rộng hang, có nơi lại bồi đắp thạch nhũ?',
    setting:'CO₂ trong giọt nước ở trần hang',
    choices:['Thoát ra','Giữ nguyên'],
    guide:'Từ khe nứt đến cột đá',
    limit:'Karst (các-xtơ) có thể hình thành trên nhiều loại đá dễ hòa tan. Ở đây ta xét đá vôi và nước thấm giàu CO₂. Khi nước nhỏ giọt, mô hình chỉ thay đổi sự thoát CO₂, bỏ qua bay hơi và các yếu tố khác. Hình dạng và thời gian đã được giản lược.',
    phases:[
      {name:'Nước thấm',at:.13,title:'Nước mưa trở nên hơi axit',
        text:'Nước mưa hấp thụ CO₂ (khí cacbonic) từ không khí và nhất là từ đất, tạo axit cacbonic yếu. Nước theo các khe nứt đi sâu vào đá vôi.',
        cue:'Theo vệt xanh từ chỗ trũng trên mặt đất xuống khe nứt.'},
      {name:'Hòa tan đá vôi',at:.36,title:'Khe nứt mở rộng thành hang',
        text:'Nước hơi axit hòa tan dần canxi cacbonat (CaCO₃) trong đá vôi. Nước mang chất hòa tan đi, làm các khe và đường dẫn rộng thêm. Trên mặt đất có thể xuất hiện phễu hút nước.',
        cue:'Theo dõi dòng ngầm. Khi mực nước hạ, một phần hang có không khí.'},
      {name:'Nhũ và măng đá',at:.73,title:'Khoáng vật kết tủa trong hang',
        text:'Khi nước giàu chất hòa tan nhỏ vào khoảng hang có không khí, CO₂ thoát ra. Canxi cacbonat có thể kết tủa thành tinh thể canxit. Thạch nhũ dài xuống từ trần, măng đá lớn lên từ nền.',
        cue:'Chọn “Trong hang” và theo giọt nước từ đầu nhũ đến đỉnh măng đá.'},
      {name:'Cột đá',at:1,title:'Thạch nhũ và măng đá gặp nhau',
        text:'Sau rất nhiều lần kết tủa, một thạch nhũ có thể nối với măng đá phía dưới, tạo thành cột đá. Những cặp khác vẫn có thể còn cách nhau.',
        cue:'Tìm cột đá nối liền trần và nền. So sánh với cặp còn khe hở bên cạnh.'},
    ],
    answers:[
      'Khi CO₂ thoát ra đủ nhiều, canxit có thể kết tủa. Cùng một giọt nước có thể góp phần tạo nhũ ở trần và măng ở nền.',
      'Giữ lượng CO₂ hòa tan trong giọt nước như lúc vào hang. Trong điều kiện giả định này, nước vẫn nhỏ xuống nhưng không hình thành lớp canxit mới.',
    ],
    questions:[
      {prompt:'Vì sao nước thấm qua đất có thể hòa tan đá vôi dọc khe nứt?',
        choices:['Nước mất hết CO₂ trước khi vào đất','Nước hấp thụ CO₂ tạo axit yếu','Nước luôn nóng đến mức làm chảy đá','Nước chỉ mang theo cát cọ xát vào đá'],answer:1,
        hint:'Quan sát nước mưa đi qua lớp đất trước khi tới đá vôi.',why:'CO₂ hòa tan trong nước tạo axit cacbonic yếu, giúp hòa tan canxi cacbonat trong đá vôi.'},
      {prompt:'Ngay dưới một chỗ nhỏ giọt có khối đá mọc từ nền hang lên. Em đang nhìn thấy gì?',
        choices:['Phễu hút','Thạch nhũ','Khe nứt','Măng đá'],answer:3,
        hint:'Hãy xác định khối đá gắn với trần hay nền hang.',why:'Măng đá lớn dần từ nền. Thạch nhũ bám vào trần hang và phát triển xuống dưới.'},
      {prompt:'Trong mô hình, nếu CO₂ không thoát khỏi giọt nước và không có bay hơi, điều gì thay đổi?',
        choices:['Hang cũ vẫn còn, không có lớp canxit mới','Hang lập tức khép lại','Thạch nhũ phát triển nhanh hơn','Măng đá tự chuyển lên trần'],answer:0,
        hint:'Đổi sang “Giữ nguyên” rồi quan sát trong hang.',why:'Điều kiện vừa đổi chỉ tác động đến sự kết tủa ở giai đoạn nhỏ giọt. Khoang do hòa tan đã có từ trước.'},
      {prompt:'Khi nào cặp thạch nhũ và măng đá tạo thành một cột đá?',
        choices:['Khi khe nứt bắt đầu xuất hiện','Khi mực nước ngầm vừa hạ','Khi hai phần phát triển và nối liền nhau','Khi nước ngừng thấm ngay từ đầu'],answer:2,
        hint:'Tìm khối khoáng vật nối trần và nền hang.',why:'Sự kết tủa lâu dài có thể làm thạch nhũ và măng đá gặp nhau thành cột.'},
    ],
    sources:[
      ['NPS · Địa hình karst','https://www.nps.gov/subjects/caves/karst-landscapes.htm'],
      ['NPS · Sự hình thành thạch nhũ và măng đá','https://www.nps.gov/ozar/learn/education/speleothems.htm'],
      ['NPS · Cột đá trong hang','https://www.nps.gov/jeca/formations-of-jewel-cave.htm'],
    ],
  },
};

export function phaseInfo(kind:Geology,index:number,alternate:boolean):Phase {
  const phase=lessons[kind].phases[index];
  if(!alternate||index<2)return phase;
  if(kind==='feralit')return index===2
    ?{...phase,title:'Ít chất bị rửa trôi hơn',text:'Khi ít nước thấm sâu, nhiều chất dễ tan còn ở tầng trên. Tỉ lệ hợp chất sắt và nhôm tăng ít hơn so với trường hợp nhiều nước thấm.',cue:'Quan sát các vòng tròn sáng còn nằm giữa các hạt đất.'}
    :{...phase,title:'Mức độ feralit hóa yếu hơn',text:'Trên cùng đá mẹ và sau cùng khoảng thời gian, tầng đất trong mẫu này có sắc đỏ vàng nhạt hơn. Màu đất thực tế còn phụ thuộc vào đá mẹ và điều kiện thoát nước.',cue:'Chọn “Nhiều” để đối chiếu ở cùng thời điểm.'};
  return index===2
    ?{...phase,title:'Giọt nước rơi, chưa tạo nhũ',text:'Trong thí nghiệm này, giọt nước giữ lượng CO₂ hòa tan như khi tới trần hang. Canxit chưa kết tủa nên chưa thấy thạch nhũ hay măng đá.',cue:'Nhìn đường đi của giọt nước. Hãy thử cho CO₂ thoát ra.'}
    :{...phase,title:'Hang vẫn còn, không có cột đá',text:'Khoang hang đã hình thành do đá vôi bị hòa tan. Nếu canxit không kết tủa, thạch nhũ và măng đá không phát triển để nối thành cột.',cue:'Chuyển sang “Thoát ra” để xem kết quả khác biệt.'};
}
