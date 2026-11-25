# U100 — nghiên cứu/biên soạn để parent tích hợp

25/11/2026, Asia/Saigon. Chỉ tạo file scratch, không sửa src/Git/hồ sơ trung tâm. Payload `u100-content.json` là object có `.lessons` gồm 4 bản,11topic/23branch=34summary,4takeaway lists/4studyGuide/8selfChecks. Mỗi bài có beforeAuthoredSha256 compact UTF8 đúng JSON.stringify, đã khớp cả4baseline trong U87.

Đã đọc full authored lessons và các nguồn đang gắn cho geo7-b01/geo8-b04/geo10-b09/geo12-b03; đối chiếu brief/đề mục/selfChecks U87. Chỉ thay summary/takeaways/guide khi tích hợp. Giữ toàn bộ body/objectives/overview/application/textbookAlignment/sourceIds cũ, không thay bank hoặc khẳng định duyệt học thuật. Đề mục/ID/thứ tự giữ đúng. Không khai đã xem lại SGK trong phiên này; đây là tóm tắt lại nội dung đã có.

Các điều kiện cần giữ: L7vị trí/bờ biển/2⁄3đồng bằng/địa hình/sông-đới thiên nhiên đủ nhánh; L8nhiệt20°C/Mưa1500–2000mm/ẩm80% là khái quát SGK và đúng đơn vị,11–4/5–10là mùa khái quát, Tín phong khác gió mùa Đông Bắc; đón/khuất gắn nguồn ẩm/mùa; L10khí khô/5tầng/khối khí-frông và gió ở hai bán cầu,0,6°C/100m là suất trung bình môi trường không áp cố định cho mọi khối khí; L12ngưỡng600–700mBắc/900–1000mNam/2600m,3miền tự nhiên khácvùngkinhtế,Phan-xi-păng3147m kèm2019.

Primary sources không mở mới vì không thêm khẳng định ngoài body và SGK đã đối chiếu; parent nghiên cứu WMO/NOAA cho phần mô hình. Guide sourceIds dùng nguồn có sẵn, không thêm nguồn/trích dẫn giả.

Guard literal đã rà: `grade8OpeningReview.test.ts` yêu cầu `Tín phong.*khác khối khí` và `không cố định đông luôn ẩm hơn tây` — payload giữ nguyên cụm; `grade12OpeningLearning.test.ts` yêu cầu `600–700 m.*900–1000 m` và `không áp cứng mọi sườn` — payload giữ. Các bài10 kiểm lapse có22°C nằm trong visual/bài cũ được giữ, không cần sửa. Hồi quy sau tích hợp cần thêm4override fingerprint U100 và mở danh sách pilot guides trong `solarLessonGuide.test.ts`; kiểm 8trạng thái SSR hai chế độ/11topic/23branch. Các phép kiểm này do parent chạy trên app cuối.

Nội dung 4 guide có điểm nhầm và2câu tự giải thích đáp án có điều kiện; không thêm thi/mastery/NLP. Thời tiết mô hình giả định không thay vị trí thực hoặc dự báo khí hậu.
