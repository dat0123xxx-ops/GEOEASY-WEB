export type Loop = 'large' | 'small';
export const processes = {
  evaporation: {
    label:'Bốc hơi', color:'#ffdc87',
    text:'Nhờ năng lượng Mặt Trời, một phần nước ở bề mặt biển chuyển từ thể lỏng sang hơi nước. Hơi nước là chất khí mà mắt thường không nhìn thấy.',
    look:'Tìm các vệt màu vàng đi lên từ mặt biển.',
  },
  wind: {
    label:'Gió đưa hơi ẩm vào đất liền', color:'#baf3f0',
    text:'Gió đưa không khí ẩm từ biển vào đất liền. Khi không khí ẩm lên cao dọc sườn núi, nó thường lạnh đi.',
    look:'Lần theo đường cong phía trên rừng để tìm hướng gió.',
  },
  condensation: {
    label:'Ngưng tụ', color:'#f5f8ff',
    text:'Khi không khí ẩm lạnh đến mức bão hòa, hơi nước có thể ngưng tụ thành những giọt nước rất nhỏ. Mây gồm các giọt nước, tinh thể băng hoặc cả hai.',
    look:'Quan sát cụm mây. Các giọt nhỏ có thể lơ lửng trong không khí.',
  },
  rain: {
    label:'Mưa và tuyết', color:'#9ee3ff',
    text:'Khi đủ lớn, các hạt nước hoặc tinh thể băng rơi xuống dưới tác dụng của trọng lực. Nước có thể được giữ lại dưới dạng tuyết trên núi rồi tan, góp nước cho sông.',
    look:'So sánh các vệt mưa trên sườn núi với bông tuyết phía trên đỉnh lạnh.',
  },
  runoff: {
    label:'Dòng chảy mặt', color:'#52e3ff',
    text:'Dưới tác dụng của trọng lực, một phần nước mưa và nước do tuyết tan chảy từ cao xuống thấp, tập trung vào suối, sông rồi đổ ra biển. Nước cũng có thể được giữ lại trong hồ.',
    look:'Theo vệt màu xanh từ đỉnh núi có tuyết tới cửa sông.',
  },
  aquifer: {
    label:'Thấm và dòng chảy ngầm', color:'#89edda',
    text:'Một phần nước thấm vào đất. Nước có thể ở lại trong đất hoặc thấm sâu hơn, bổ sung cho nước ngầm. Nước ngầm di chuyển qua các khe nứt, lỗ rỗng và có thể cấp nước cho sông hoặc chảy ra biển.',
    look:'Nhìn mặt cắt dưới rừng. Mũi tên chỉ hướng nước đi qua đất đá.',
  },
  plants: {
    label:'Thoát hơi nước ở cây', color:'#c4f39b',
    text:'Rễ cây hút nước trong đất. Một phần nước trở lại khí quyển dưới dạng hơi qua khí khổng của lá. Hơi ẩm có thể tiếp tục tham gia quá trình tạo mây.',
    look:'Tìm các vệt xanh lá đi lên từ tán rừng.',
  },
  seaRain: {
    label:'Mưa trên biển', color:'#9ee3ff',
    text:'Các giọt nước trong mây có thể lớn dần rồi rơi xuống biển. Nước đã trở về biển mà chưa đi qua đất liền. Đây là một ví dụ về vòng tuần hoàn nhỏ.',
    look:'So sánh nơi mưa rơi khi chuyển sang vòng lớn.',
  },
} as const;
export type Process = keyof typeof processes;
export const routes:Record<Loop,readonly Process[]> = {
  large:['evaporation','wind','condensation','rain','runoff','aquifer','plants'],
  small:['evaporation','condensation','seaRain'],
};
export const scenarios = {
  large:{title:'Vòng tuần hoàn lớn', hint:'Gió đưa hơi ẩm từ biển vào đất liền. Sau mưa, nước có thể đi theo nhiều nhánh cùng lúc.'},
  small:{title:'Vòng tuần hoàn nhỏ', hint:'Trong ví dụ này, nước bốc hơi từ biển, ngưng tụ thành mây rồi rơi trở lại biển.'},
};
export const questions = [
  {prompt:'Nước bốc hơi từ biển, tạo mây rồi mưa ngay trên biển. Em vừa quan sát vòng nào?',
    choices:['Vòng lớn','Vòng nhỏ','Cả hai vòng cùng lúc','Nước đã rời khỏi vòng tuần hoàn'],answer:1,
    hint:'Hãy xem nước mưa có đi qua đất liền không.',
    why:'Đây là vòng nhỏ vì nước trở lại biển mà chưa qua đất liền.'},
  {prompt:'Sau một trận mưa, nước đã thấm vào đất. Điều gì có thể xảy ra tiếp theo?',
    choices:['Toàn bộ nước lập tức thành nước ngầm','Nước chỉ có thể chảy vào sông','Một phần được rễ cây hút, phần khác có thể thấm sâu','Nước không thể trở lại khí quyển'],answer:2,
    hint:'Hãy chọn hai nhánh dưới rừng và phía trên tán cây.',
    why:'Nước trong đất có thể được cây hấp thụ. Phần thấm sâu hơn có thể bổ sung cho nước ngầm.'},
  {prompt:'Vì sao ta nhìn thấy mây dù hơi nước là chất khí không nhìn thấy được?',
    choices:['Mây chứa các giọt nước nhỏ hoặc tinh thể băng','Gió làm hơi nước đổi màu','Hơi nước chỉ hiện ra trên núi','Mây luôn chứa những giọt mưa lớn'],answer:0,
    hint:'Xem lại trạng thái của nước sau khi ngưng tụ.',
    why:'Các giọt nước và tinh thể băng trong mây tán xạ ánh sáng nên mắt ta nhìn thấy mây.'},
] as const;
