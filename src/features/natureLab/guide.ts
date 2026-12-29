import type {CaseId,Lab} from './navigation';
type Stop=[name:string,observation:string,hint:string];
type Tour={name:string;title:string;stops:[Stop,Stop,Stop,Stop]};
export const heading:Record<Lab,{question:string;limit:string;sources:[string,string][]}>={
  zonality:{
    question:'Đi về phía cực, đi sâu vào lục địa và leo lên núi, em thấy thiên nhiên thay đổi theo những hướng nào?',
    limit:'Các tuyến minh họa sự phân hóa trong không gian. Địa đới và phi địa đới cùng tác động. Ranh giới thực tế còn phụ thuộc địa hình, hoàn lưu khí quyển và dòng biển. Vị trí Mặt Trời, kích thước, màu và tốc độ đều quy ước.',
    sources:[
      ['Địa lí 10 · Bài 18, tr. 53–55','https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sgk-dia-li-10-kntt-17627059007551086575955.pdf#page=53'],
      ['Edus · Địa đới và phi địa đới','https://edus.vn/bai-18-quy-luat-dia-doi-va-quy-luat-phi-dia-doi-ly-thuyet-dia-li-10/'],
      ['NASA · Góc chiếu sáng','https://assets.science.nasa.gov/content/dam/science/hpd/heat/heat-pdfs/hby-and-math-slide-decks/HBY%20and%20Math%203_%20The%20Sun%20Touches%20Everything.pdf#page=16'],
    ],
  },
  lakes:{
    question:'Dấu vết nào cho em biết lòng hồ do sông, vận động kiến tạo, núi lửa, băng hà hay con người tạo nên?',
    limit:'Mỗi cảnh minh họa một cách tạo hồ. Kích thước, độ sâu, tốc độ và thời gian được giản lược. Hồ chỉ tồn tại khi lòng trũng giữ được đủ nước. Hình dáng riêng lẻ chưa đủ để xác định nguồn gốc hồ.',
    sources:[
      ['Địa lí 10 · Bài 11, tr. 38','https://www.sgkvn.com/lop-10-13/ket-noi-tri-thuc-voi-cuoc-song-3/phan-hai-chuong-5-thuy-quyen-3242/bai-11-thuy-quyen-nuoc-tren-luc-dia-12029.html'],
      ['USGS · Hồ móng ngựa','https://eros.usgs.gov/earthshots/oxbow-lakes'],
      ['NPS · Hồ núi lửa','https://www.nps.gov/crla/learn/nature/crater-lake.htm'],
      ['NPS · Hồ băng hà','https://www.nps.gov/articles/tarns.htm'],
      ['USGS · Hồ chứa','https://www.usgs.gov/media/images/reservoir-human-impacts-water-cycle'],
    ],
  },
  dryland:{
    question:'Cùng gặp hạn, vì sao một khoảnh đất vẫn giữ được cỏ còn khoảnh kia dần mất lớp đất mặt?',
    limit:'Hoang mạc hóa là sự thoái hóa đất ở vùng khô hạn, bán khô hạn và cận ẩm khô do biến động khí hậu và hoạt động của con người. Màu, số cây, hạt đất và thời gian đều mang tính minh họa. Đây là hai kịch bản giả định trên cùng loại đất, không dùng để dự báo.',
    sources:[['UNCCD · Nguyên nhân và phòng chống','https://www.unccd.int/unccd-faq'],['FAO · Đất và rừng vùng khô','https://www.fao.org/dryland-forestry/background/']],
  },
};
export const tours:Record<CaseId,Tour>={
  latitude:{name:'Địa đới',title:'Từ Xích đạo về cực',stops:[
    ['Xích đạo','Trái Đất có dạng gần hình cầu. Vào ngày xuân phân hoặc thu phân, lúc giữa trưa Mặt Trời chiếu vuông góc tại Xích đạo.','So sánh hướng các tia sáng song song với bề mặt cong của Trái Đất.'],
    ['Vĩ độ thấp','Trung bình năm, vùng vĩ độ thấp nhận nhiều bức xạ Mặt Trời. Nơi nóng ẩm có thể có rừng rậm, nơi rất khô có thể có hoang mạc.','Theo dõi vòng sáng. Cùng nóng nhưng lượng mưa khác nhau thì cây cối có giống nhau?'],
    ['Vĩ độ trung bình','Càng xa Xích đạo, góc chiếu trong hình càng nhỏ. Cùng một chùm tia trải trên diện tích lớn hơn. Nhiệt độ trung bình năm nhìn chung giảm.','Quan sát chỗ tia sáng gặp mặt cầu. Thử chuyển bán cầu để so sánh.'],
    ['Gần cực','Vĩ độ cao nhận ít bức xạ hơn tính trung bình năm. Sự phân hóa có quy luật của khí hậu, đất, sinh vật và cảnh quan theo vĩ độ thể hiện quy luật địa đới.','Đổi sang địa ô để tìm nguyên nhân khiến hai nơi cùng vĩ độ vẫn khác nhau.'],
  ]},
  longitude:{name:'Địa ô',title:'Dọc một vĩ tuyến',stops:[
    ['Bờ tây','Địa ô là sự phân hóa tự nhiên theo kinh độ. Trên tuyến giả định này, gần bờ tây có nguồn ẩm từ đại dương, cây mọc dày.','Đường qua các điểm có cùng vĩ độ và độ cao gần bằng nhau.'],
    ['Xa biển dần','Ảnh hưởng của biển yếu dần trên tuyến đi vào đất liền. Độ ẩm giảm, rừng thưa dần và đồng cỏ xuất hiện.','So sánh mật độ cây hai bên điểm sáng.'],
    ['Sâu trong lục địa','Ở phần nội địa khô của lục địa này, cây gỗ ít hơn. Cỏ thưa và cây bụi chịu hạn chiếm ưu thế.','Yếu tố đang thay đổi là ảnh hưởng của biển, còn vĩ độ giữ nguyên.'],
    ['Ra bờ đông','Ở bờ đông có gió ẩm từ biển nên cây lại dày hơn. Không phải mọi bờ biển đều ẩm. Hướng gió, dòng biển và núi có thể làm thay đổi kết quả.','Địa ô là một biểu hiện của quy luật phi địa đới. So sánh tiếp với đai cao.'],
  ]},
  height:{name:'Đai cao',title:'Từ chân núi lên đỉnh',stops:[
    ['Chân núi','Trên sườn núi giả định, chân núi ấm và đủ ẩm nên rừng lá rộng phát triển. Cả tuyến nằm gần như cùng một vĩ độ.','Theo vệt sáng trên sườn núi.'],
    ['Sườn giữa','Lên cao, nhiệt độ thường giảm. Độ ẩm và lượng mưa cũng thay đổi. Ở đây rừng lá kim thay dần rừng lá rộng.','So sánh hình dạng tán cây trên hai đoạn sườn.'],
    ['Trên giới hạn rừng','Ở độ cao này, mùa sinh trưởng ngắn và lạnh. Đồng cỏ núi cao thay thế rừng, đất và lớp phủ cũng thay đổi.','Quan sát nơi cây gỗ ngừng xuất hiện.'],
    ['Đỉnh núi','Ở đỉnh đủ cao và lạnh có thể có băng tuyết. Sự thay đổi có quy luật của thiên nhiên theo độ cao gọi là quy luật đai cao, một biểu hiện của phi địa đới.','Độ cao và thứ tự các đai còn tùy vĩ độ, hướng sườn và độ ẩm.'],
  ]},
  oxbow:{name:'Móng ngựa',title:'Khi sông đổi dòng',stops:[
    ['Khúc uốn','Trên đồng bằng, nước thường chảy nhanh hơn ở phía bờ lõm làm bờ bị xói. Ở bờ lồi, dòng chảy chậm hơn nên vật liệu dễ bồi tụ.','Nhìn từ trên xuống để so sánh bờ ngoài và bãi bồi phía trong khúc uốn.'],
    ['Cổ khúc uốn hẹp','Xói lở và bồi tụ làm khúc uốn phát triển. Hai đoạn lòng sông tiến lại gần nhau, dải đất giữa chúng hẹp dần.','Tìm dải đất hẹp giữa hai nhánh gần nhau nhất.'],
    ['Dòng chảy cắt cổ','Khi nước lớn, dòng sông có thể cắt qua dải đất hẹp, tạo lối ngắn hơn. Nước chuyển dần sang dòng mới.','Quan sát hướng đi của các vệt trắng sau khi lối tắt mở ra.'],
    ['Hồ móng ngựa','Trầm tích bồi lấp hai đầu khúc uốn cũ. Đoạn cong tách khỏi dòng chính, còn nước đọng lại thành hồ móng ngựa.','Tìm hai dải trầm tích ngăn hồ với sông. Hồ có thể còn nhận nước khi lũ lớn.'],
  ]},
  tectonic:{name:'Kiến tạo',title:'Khi vỏ Trái Đất dịch chuyển',stops:[
    ['Vỏ bị kéo giãn','Trong ví dụ này, lực kiến tạo kéo giãn vỏ Trái Đất. Hai mũi tên chỉ hai phía tách ra.','Quan sát lớp đá ban đầu ở giữa hai sườn.'],
    ['Khối giữa hạ xuống','Đá bị đứt gãy. Khối ở giữa hạ thấp tương đối so với hai bên dọc theo các đứt gãy.','Theo dõi hai vách dốc mới xuất hiện.'],
    ['Nước tích lại','Địa hình trũng có thể giữ nước mưa, nước sông suối và nước ngầm. Mặt nước dâng dần trong lòng trũng.','Xác định yếu tố tạo chỗ trũng và yếu tố cung cấp nước.'],
    ['Hồ kiến tạo','Lòng hồ hình thành do vận động kiến tạo. Nhiều hồ trong đới tách giãn dài và sâu, chẳng hạn hồ Bai-can.','Nhìn từ trên để thấy hồ kéo dài theo vùng trũng.'],
  ]},
  volcano:{name:'Núi lửa',title:'Khi đỉnh núi sụt xuống',stops:[
    ['Núi lửa phun','Một đợt phun trào lớn đưa nhiều vật chất từ dưới sâu ra ngoài. Phần đỉnh núi có thể mất chỗ nâng đỡ.','Quan sát vật liệu phun lên từ đỉnh.'],
    ['Sụt đỉnh','Phần trung tâm sụt xuống, để lại một lòng chảo núi lửa có vành bao quanh.','Tìm phần vành còn cao bao quanh chỗ trũng.'],
    ['Tích nước','Sau khi hoạt động phun trào lắng xuống, nước mưa và nước từ sườn trong chảy vào lòng chảo.','So sánh mực nước với mép vành.'],
    ['Hồ núi lửa','Nước tích lại trong lòng chảo tạo hồ núi lửa. Một số hồ khác hình thành ngay trong miệng núi lửa nhỏ hơn.','Dấu hiệu quan trọng là nguồn gốc núi lửa của lòng trũng.'],
  ]},
  glacier:{name:'Băng hà',title:'Dấu vết của sông băng',stops:[
    ['Băng di chuyển','Khối băng dày trượt và biến dạng dưới tác động của trọng lực. Sông băng mang theo đá vụn.','Quan sát đầu lưỡi băng tiến vào thung lũng.'],
    ['Bào lõm nền đá','Đá vụn ở đáy băng cọ xát vào nền. Qua thời gian dài, sông băng khoét sâu một phần thung lũng.','Chỗ trũng hình thành khi băng còn phủ trên nền đá.'],
    ['Băng rút','Khi lượng băng mất đi lớn hơn lượng được bổ sung, đầu sông băng lùi lại, để lộ hố trũng.','Phân biệt sự lùi của mép băng với hướng chuyển động của băng.'],
    ['Hồ băng hà','Nước tan từ băng, nước mưa và dòng chảy tích trong hố do băng bào mòn. Đây là một cách hình thành hồ băng hà.','Hãy phân biệt tác nhân tạo lòng hồ với nguồn nước trong hồ.'],
  ]},
  dam:{name:'Nhân tạo',title:'Đắp đập tạo hồ chứa',stops:[
    ['Dòng sông','Dòng sông chảy qua thung lũng. Hai bên thung lũng có sườn cao.','Theo vệt nước để xác định thượng lưu và hạ lưu.'],
    ['Xây đập','Con người xây đập ngang thung lũng để điều tiết dòng chảy.','Tìm công trình nằm chắn ngang sông.'],
    ['Nước dâng','Khi lượng nước vào lớn hơn lượng ra và hao hụt, nước dâng ở phía thượng lưu, làm ngập vùng thấp ven sông.','Phía nào của đập có mặt nước mở rộng?'],
    ['Hồ chứa','Hồ nhân tạo có thể cấp nước, tưới tiêu, phát điện hoặc điều tiết lũ. Dòng nước vẫn có thể đi qua công trình xuống hạ lưu.','Ở đây chính đập giữ nước. So sánh với hồ do khối đá sụt xuống.'],
  ]},
  compare:{name:'So sánh',title:'Hai cách sử dụng đất',stops:[
    ['Cùng xuất phát','Hai khoảnh đất có cùng nền đất, thảm cỏ và lượng mưa. Một bên chăn thả quá mức, bên kia luân phiên bãi chăn và giữ cây bản địa.','Đối chiếu hai khoảnh ở cùng thời điểm.'],
    ['Lớp phủ thay đổi','Khi thiếu nước, cây cỏ chậm tái sinh. Cỏ liên tục bị ăn sát khó phục hồi. Luân phiên bãi chăn giúp cỏ kịp mọc lại. Các dải đá làm chậm nước chảy trên mặt đất.','Tìm nơi còn nhiều cỏ và cây bụi che mặt đất.'],
    ['Gió cuốn đất','Mặt đất trống dễ mất hạt mịn do gió. Khi mưa trở lại, dòng chảy mặt cũng có thể cuốn đất đi. Rễ và lớp phủ giúp giữ đất.','So sánh các vệt bụi và độ dày lớp đất sẫm màu ở mặt cắt.'],
    ['Sức sản xuất','Mất đất mặt và lớp phủ kéo dài làm đất khó nuôi cây hơn. Bảo vệ thảm thực vật và dùng nước hợp lí giúp giảm nguy cơ hoang mạc hóa.','Thử đổi chế độ hạn ở cùng thời điểm. Hạn ngắn chưa đủ để kết luận hoang mạc hóa.'],
  ]},
  get bare(){return {...this.compare,name:'Chăn thả quá mức',title:'Bãi chăn liên tục'};},
  get protect(){return {...this.compare,name:'Bảo vệ đất',title:'Bãi chăn có thời gian nghỉ'};},
};
export const stopTimes=[.07,.39,.675,1];
export const stageAt=(t:number)=>t<.23?0:t<.5?1:t<.795?2:3;
export function observation(id:CaseId,step:number,short:boolean):Stop{
  const stop=tours[id].stops[step];
  if(!['compare','bare','protect'].includes(id))return stop;
  const hint=id==='compare'?stop[2]:id==='bare'?'Chọn “So sánh” để tìm sự khác biệt với bãi chăn được nghỉ.':'Chọn “So sánh” để xem tác dụng của việc bảo vệ cây cỏ.';
  if(step===0&&id!=='compare')return [stop[0],id==='bare'?'Gia súc ăn cỏ liên tục ở cùng một nơi, cây ít có thời gian mọc lại.':'Bãi chăn được nghỉ luân phiên. Cây bản địa và các dải đá giúp giữ đất, giữ nước.',hint];
  if(short&&step>=2)return [step===2?'Mưa trở lại':stop[0],step===2?'Khi có mưa trở lại, cỏ có thể phục hồi, nhất là ở nơi còn rễ và đất mặt. Chăn thả quá mức vẫn để lại nhiều khoảng đất trống.':'Sau đợt hạn ngắn, thảm cỏ có thể xanh lại. Cần theo dõi đất, lớp phủ và sức sản xuất qua nhiều mùa để kết luận về hoang mạc hóa.',hint];
  return [stop[0],stop[1],hint];
}
