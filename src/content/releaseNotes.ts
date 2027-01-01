import {CURRENT_WEB_VERSION,CURRENT_WEB_RELEASE_DATE} from './versionInfo';

export interface ReleaseNote {
  version:number;
  date:string;
  title:string;
  changes:string[];
}

/** Public summaries only. Internal handoff, credentials and development logs stay out of the website. */
export const RELEASE_NOTES:readonly ReleaseNote[]=[
  {
    version:CURRENT_WEB_VERSION,date:CURRENT_WEB_RELEASE_DATE,title:'Danh sách lớp năm học 2026–2027',
    changes:[
      'Mở Lớp của em để quản lý 6A1, 6A2, 7A1, 7A2, 8A1, 8A2, 9A1, 9A2 và 10B.',
      'Mỗi lớp có mã vào lớp mới và sổ dạy trống. Chọn tên lớp để xem mã, mã QR và yêu cầu tham gia.',
      'Bộ học sinh, bài tập và điểm mẫu cũ đã được gỡ khỏi danh sách mặc định. Tiến độ tự học trên thiết bị được giữ nguyên.',
    ],
  },
  {
    version:117,date:'2026-12-30',title:'Giao đề và chấm bài theo lớp · Dùng thử',
    changes:[
      'Lớp mẫu lưu dữ liệu riêng trên từng trình duyệt. Hãy dùng tên, mật khẩu và bài làm giả để thử hai vai.',
      'Giáo viên lọc lớp theo khối và năm học, chọn nhiều lớp cùng khối, xem lại danh sách nhận và điểm trước khi giao.',
      'Nhập nhanh đáp án khi dùng đề PDF hoặc ảnh. Chấm liên tiếp các bài đang chờ và xem riêng từng lượt nộp.',
      'Học sinh mở lại bản nháp ngay từ đầu danh sách, kiểm tra các câu còn thiếu và quay lại từng câu trước khi nộp.',
    ],
  },
  {
    version:116,date:'2026-12-30',title:'Lớp của em · Tài khoản mẫu',
    changes:[
      'Thử vào lớp bằng mã, nhận bài, đọc đề cương và xem lại từng lần nộp bằng hồ sơ giả định.',
      'Giáo viên có thể ghi sổ dạy, giao đề, nhập đáp án, chấm bài và xuất báo cáo Excel.',
      'Khi làm kiểm tra, em có thể lưu nháp và tiếp tục trước giờ đóng đề chung của lớp.',
    ],
  },
  {
    version:115,date:'2026-12-29',title:'Ba mô hình mới về cảnh quan, hồ và đất vùng khô',
    changes:[
      'So sánh quy luật địa đới với hai biểu hiện của quy luật phi địa đới là địa ô và đai cao.',
      'Theo dõi khúc uốn tách khỏi sông và khám phá bốn cách hình thành hồ khác.',
      'Thử thay đổi điều kiện khô hạn và cách sử dụng đất để tìm biện pháp hạn chế hoang mạc hóa.',
    ],
  },
  {
    version:114,date:'2026-12-29',title:'Quan sát rõ hơn trong Thư viện 3D',
    changes:[
      'Các mô hình địa hình, đất đá và nước có thêm lớp màu, bóng đổ và chi tiết bề mặt. Cảnh thiên văn có nền sao và quầng sáng.',
      'Ở mô hình gió vượt núi, lưu vực, địa hình và Trái Đất – Mặt Trời, em có thể ẩn hoặc hiện nhãn khi xoay cảnh.',
      'Khi trình duyệt thiếu WebGL 2, máy có thể dùng Canvas để tiếp tục quan sát mô hình 3D.',
    ],
  },
  {
    version:113,date:'2026-12-28',title:'Đất đỏ vàng và hang động đá vôi',
    changes:[
      'Xoay phẫu diện đất để quan sát quá trình feralit hóa. So sánh hai lượng nước thấm qua đất và tìm chất bị rửa trôi.',
      'Theo nước từ phễu hút xuống hang karst. Nhìn gần để phân biệt thạch nhũ, măng đá và cột đá.',
      'Hai mô hình có thanh thời gian, bốn câu tự kiểm tra mỗi mô hình và đường quay lại đúng mục trong bài.',
    ],
  },
  {
    version:112,date:'2026-12-28',title:'Từ vách đá đến bãi bồi',
    changes:[
      'Theo dõi một hạt cát qua phong hóa, bóc mòn, vận chuyển và bồi tụ. Em có thể xoay địa hình hoặc dừng ở từng quá trình.',
      'Đổi cỡ hạt hoặc độ mạnh của dòng chảy để so sánh vị trí cát lắng xuống.',
      'Mở mô hình từ chín bài và chủ đề lớp 6, 8, 10 và 12. Có ba ví dụ về phong hóa và bốn câu tự kiểm tra.',
    ],
  },
  {
    version:111,date:'2026-12-27',title:'Thêm mô hình vòng tuần hoàn của nước',
    changes:[
      'Xoay cảnh núi, rừng và biển hoặc chuyển sang sơ đồ 2D để so sánh vòng tuần hoàn lớn và nhỏ.',
      'Chọn từng quá trình để xem nước đi đâu sau khi mưa rơi. Em có thể tạm dừng hoặc thay đổi tốc độ.',
      'Mở mô hình từ sáu bài học lớp 6, 8 và 10. Ba câu tự kiểm tra có giải thích sau khi trả lời.',
    ],
  },
  {
    version:110,date:'2026-12-26',title:'Theo dõi chuyển động trong 10 mô hình 3D',
    changes:[
      'Vệt sáng chỉ chiều gió, dòng nước và ánh nắng. Hãy thử đảo hướng gió hoặc đổi bán cầu rồi quan sát đường đi.',
      'Theo dõi hai tuyến A–B, hướng dịch chuyển của mảng và đoạn quỹ đạo Coriolis vừa đi qua. Tốc độ phát chỉ để minh họa.',
      'Gió vượt núi, lưu vực và địa hình có chuyển động cả trên sơ đồ 2D. Em có thể tạm dừng để đọc số liệu.',
    ],
  },
  {
    version:109,date:'2026-12-25',title:'Thêm mô hình lực Coriolis',
    changes:[
      'Mô hình Trái Đất tự quay và mặt phẳng địa phương 3D, so đường chuyển động với đường thẳng tham chiếu; điều chỉnh vĩ độ, hướng và vận tốc.',
      'Có chế độ 2D tương đương, phát/tạm dừng, tua thời gian, so sánh Bắc – Nam – Xích đạo và ba câu trắc nghiệm phản hồi tức thì.',
      'Liên kết tám bài học lớp 6, 8, 10, 12; công thức ngang có nguồn NOAA và Purdue, không dùng để dự báo thời tiết.',
    ],
  },
  {
    version:108,date:'2026-12-25',title:'Làm lại mô hình gió vượt núi',
    changes:[
      'Bỏ quả cầu biểu diễn gió; thay bằng nhiều luồng khí chuyển động liên tục, phân biệt xu hướng lạnh đi khi nâng và ấm lên khi hạ.',
      'Dãy núi có địa hình cong, sườn và sống núi; cụm mây và hạt mưa nằm tại vùng đón gió đủ điều kiện. Đảo hướng gió làm đổi vùng đón gió.',
      'Cập nhật mặt cắt 2D và chú giải; giữ 9 mốc số liệu, điều kiện thử nghiệm và câu hỏi. Dòng khí chỉ là minh họa định tính.',
    ],
  },
  {
    version:107,date:'2026-12-23',title:'Nâng cấp hình ảnh toàn bộ 9 mô hình 3D',
    changes:[
      'Nâng cấp bề mặt, vật liệu, ánh sáng và chiều sâu của Trái Đất, Mặt Trời, các lớp và các quyển Trái Đất, mảng kiến tạo, khí áp và gió mùa.',
      'Khối địa hình kín, chất liệu đất đá, rãnh thoát nước, mây và hạt mưa trực quan hơn ở mô hình địa hình, lưu vực và gió vượt núi.',
      'Giữ nguyên số liệu, công thức, các nút tương tác, sơ đồ thay thế 2D và liên kết bài học. Hiệu ứng chất liệu và ánh sáng chỉ để minh họa.',
    ],
  },
  {
    version:106,date:'2026-12-23',title:'Hình nền sống động theo từng bài học',
    changes:[
      'Thêm hình nền theo chủ đề cho 196 thẻ bài học từ lớp 6 đến lớp 12, sử dụng các hình minh họa sẵn có trong từng bài.',
      'Hình nền làm mờ, tự thích ứng với giao diện sáng và tối; giữ bố cục, nội dung và nút mở mô hình 3D.',
      'Hình chỉ tải khi cần; có hiệu ứng phóng nhẹ khi rê chuột và hỗ trợ chế độ giảm chuyển động.',
    ],
  },
  {
    version:105,date:'2026-12-23',title:'Theo dõi những thay đổi của GEOEASY',
    changes:[
      'Thêm trang ghi chú phiên bản với ngày cập nhật và các thay đổi gần đây.',
      'Mở ghi chú từ liên kết ở chân trang trên toàn bộ website.',
    ],
  },
  {
    version:104,date:'2026-12-23',title:'Câu hỏi rõ hơn, sửa sai từng bước',
    changes:[
      'Cải thiện 43 câu hỏi tại 7 bài mẫu thuộc lớp 6–12; bổ sung 7 cụm dữ kiện với 28 nhận định đúng – sai.',
      'Khi luyện tập, em có thể xem gợi ý, thử lại và chủ động mở hoặc ẩn lời giải. Các câu mẫu có phản hồi riêng theo lựa chọn.',
      'Thêm cách lọc câu cần ôn, trở lại kiến thức liên quan và luyện riêng câu sai hoặc chưa làm.',
      'Trong chế độ kiểm tra, đáp án và lời giải chỉ xuất hiện sau khi nộp bài.',
    ],
  },
  {
    version:103,date:'2026-12-21',title:'Lý thuyết dễ nhớ cho lớp 6–12',
    changes:[
      'Rà soát 196 mục, cập nhật 191 mục và bổ sung nguồn Edus phù hợp cho 190 mục.',
      'Giữ cấu trúc đề mục bài học; biên tập phần kiến thức theo cách học sinh dễ hiểu và thêm 168 gợi ý Cách nhớ.',
    ],
  },
  {
    version:102,date:'2026-12-19',title:'Cập nhật nội dung lớp 6',
    changes:[
      'Cập nhật Bài mở đầu và Bài 1–30 lớp 6 theo nguồn tham khảo được cung cấp.',
      'Viết kiến thức thành các ý ngắn, giữ đề mục SGK, điều kiện giải thích, năm và đơn vị của số liệu.',
    ],
  },
  {
    version:101,date:'2026-12-19',title:'Gỡ tính năng giọng nói',
    changes:['Gỡ tính năng đọc bài bằng giọng nói và các điều khiển nghe bài.'],
  },
  {
    version:100,date:'2026-12-09',title:'Sắp xếp kiến thức theo từng ý',
    changes:[
      'Tổ chức lại nội dung ở 114 bài theo khái niệm, điều kiện, quá trình và tác động.',
      'Làm rõ các mối liên hệ trong kiến thức, giữ cấu trúc SGK và các thông tin cần thiết khi ôn tập.',
    ],
  },
];

export const formatReleaseDate=(date:string)=>date.split('-').reverse().join('/');
