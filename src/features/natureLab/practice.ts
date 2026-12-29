import type {Lab} from './navigation';

interface Check {
  prompt:string; choices:[string,string,string,string]; answer:number; hint:string; why:string;
}
export const checks:Record<Lab,Check[]>={
  zonality:[
    {prompt:'Từ Xích đạo về cực, em thấy nhiệt độ trung bình năm nhìn chung giảm. Đây là biểu hiện của quy luật nào?',
      choices:['Đai cao','Địa đới','Địa ô','Thống nhất và hoàn chỉnh'],answer:1,
      hint:'Tìm yếu tố thay đổi khi đi từ Xích đạo về cực.',why:'Sự phân hóa theo vĩ độ gắn với lượng bức xạ Mặt Trời nhận được.'},
    {prompt:'Hai đồng bằng cùng vĩ độ, cùng độ cao. Một nơi có gió ẩm từ biển, nơi kia ở sâu trong lục địa và khô hơn. Yếu tố nào giải thích rõ nhất?',
      choices:['Độ cao tăng','Vĩ độ giảm','Ảnh hưởng khác nhau của biển','Độ nghiêng của trục Trái Đất thay đổi'],answer:2,
      hint:'Hai nơi có cùng vĩ độ và độ cao. So sánh vị trí của từng nơi với biển.',why:'Ảnh hưởng khác nhau của biển và lục địa gây nên sự phân hóa địa ô.'},
    {prompt:'Cùng trên một sườn núi, tại sao lên cao lại gặp những đai thực vật khác nhau?',
      choices:['Nhiệt và ẩm thay đổi theo độ cao','Kinh độ luôn tăng','Đất càng cao càng dày','Mọi nơi càng cao càng mưa nhiều'],answer:0,
      hint:'Chú ý điều kiện sống của cây khi nhiệt độ giảm.',why:'Lên cao, nhiệt độ thường giảm và độ ẩm thay đổi, dẫn đến sự phân đai đất và sinh vật.'},
    {prompt:'Cặp nào gồm hai biểu hiện điển hình của quy luật phi địa đới?',
      choices:['Địa đới và địa ô','Các vòng đai nhiệt và các đai khí áp','Ngày đêm và mùa','Địa ô và đai cao'],answer:3,
      hint:'Hãy chọn hai hướng phân hóa có thể gặp ngay trên cùng một vĩ tuyến.',why:'Địa ô gắn với sự phân hóa theo kinh độ, đai cao gắn với sự thay đổi độ cao địa hình.'},
  ],
  lakes:[
    {prompt:'Ảnh chụp cho thấy một khúc sông cũ hình vòng cung có hai đầu bị phù sa bồi kín. Nước đọng ở đó tạo hồ gì?',
      choices:['Hồ kiến tạo','Hồ băng hà','Hồ móng ngựa','Hồ núi lửa'],answer:2,
      hint:'Dấu vết quan trọng là lòng sông cũ.',why:'Dòng chính đổi hướng và đoạn uốn bị tách ra còn chứa nước.'},
    {prompt:'Lòng hồ dài nằm giữa hai đứt gãy. Khối đá ở giữa đã hạ xuống. Tác nhân nào tạo lòng hồ?',
      choices:['Vận động kiến tạo','Bồi tụ phù sa','Băng tan','Xây đập'],answer:0,
      hint:'Chú ý sự dịch chuyển của khối đá.',why:'Sự hạ thấp tương đối của khối đá tạo vùng trũng có thể tích nước.'},
    {prompt:'Một hồ nằm trong lòng chảo do phần đỉnh núi sụt sau một vụ phun trào. Em xếp hồ này vào loại nào?',
      choices:['Hồ băng hà','Hồ móng ngựa','Hồ nhân tạo','Hồ núi lửa'],answer:3,
      hint:'Tìm sự kiện tạo ra lòng chảo.',why:'Lòng chảo do hoạt động núi lửa tạo nên, sau đó nước mới tích lại.'},
    {prompt:'Hồ A do sông băng bào lõm nền đá. Hồ B tích nước sau khi xây đập chắn sông. A và B lần lượt là gì?',
      choices:['Hồ nhân tạo và hồ băng hà','Hồ băng hà và hồ nhân tạo','Hồ kiến tạo và hồ núi lửa','Hồ móng ngựa và hồ kiến tạo'],answer:1,
      hint:'Đối chiếu tác nhân tạo chỗ trũng ở A với công trình giữ nước ở B.',why:'Băng bào mòn tạo lòng hồ A, con người xây đập tạo hồ chứa B.'},
  ],
  dryland:[
    {prompt:'Ở một vùng bán khô hạn, dấu hiệu nào cho thấy nguy cơ hoang mạc hóa rõ nhất?',
      choices:['Đất mặt mỏng đi, cỏ thưa và năng suất giảm qua nhiều năm','Một ngày nắng nóng','Một tháng ít mưa','Có cát ở lòng sông'],answer:0,
      hint:'Tìm dấu hiệu suy giảm lâu dài về chất lượng đất.',why:'Hoang mạc hóa gắn với suy thoái đất ở vùng khô và giảm khả năng sản xuất qua thời gian.'},
    {prompt:'Hai bãi chăn cùng gặp hạn. Vì sao nơi chăn thả quá mức dễ mất đất mặt hơn?',
      choices:['Cỏ mọc dày hơn','Gió luôn thổi mạnh hơn','Đất trống ít được thân và rễ cây bảo vệ','Lượng mưa tự tăng lên'],answer:2,
      hint:'So sánh lớp phủ trước khi quan sát bụi đất.',why:'Cỏ thưa làm tăng phần đất phơi trần trước gió và dòng nước.'},
    {prompt:'Muốn kiểm tra riêng tác dụng của luân phiên bãi chăn, em cần giữ điều kiện nào giống nhau?',
      choices:['Chỉ cần cùng diện tích','Loại đất, mưa, thời gian và mật độ đàn trung bình','Chọn hai vùng khí hậu đối lập','Chăn thả liên tục ở cả hai bãi'],answer:1,
      hint:'Nếu mưa khác nhau, em có biết kết quả chỉ do cách chăn thả không?',why:'Khi các điều kiện khác tương đương, có thể so sánh tác động của việc cho bãi chăn nghỉ.'},
    {prompt:'Sau đợt hạn ngắn, cỏ mọc trở lại khi có mưa. Em có thể kết luận gì?',
      choices:['Đất đã thành hoang mạc','Mọi vùng khô đều đang hoang mạc hóa','Từ nay không cần bảo vệ đất','Cần theo dõi đất và lớp phủ qua nhiều mùa'],answer:3,
      hint:'Phân biệt một đợt thiếu nước với sự thoái hóa kéo dài.',why:'Một đợt hạn ngắn chưa đủ để khẳng định có hoang mạc hóa.'},
  ],
};
