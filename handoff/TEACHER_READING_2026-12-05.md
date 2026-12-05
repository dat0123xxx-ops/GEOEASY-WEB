# C3.1 — Mạch đọc và phân cấp lý thuyết, 05/12/2026

Người dùng yêu cầu tinh chỉnh toàn bộ kiến thức theo cách tổ chức bài của một giáo viên Địa lí giàu kinh nghiệm: có phân cấp, lời văn mạch lạc và phù hợp học sinh tự học. Đây là biên tập học liệu dựa trên nguồn đã có; không tự nhận người biên tập là giáo viên có25 năm kinh nghiệm hoặc coi công việc này là nghiệm thu học thuật.

## Nội dung

Đã rà đủ **196 bài,543 đề mục,645 nhánh**. Trong 1188phần,903 thân phần được viết lại; các câu vốn rõ giữ. Nội dung được chuyển từ chuỗi danh từ,mũi tên hoặc nhãn rời sang câu đầy đủ, giải thích khái niệm rồi nối đặc điểm với nguyên nhân,hệ quả,điều kiện và ví dụ phù hợp.

Thêm **995 nhóm ý tại 471phần** đủ dày. Nhóm dùng tên đúng nội dung như“Vị trí và tiếp giáp”,“Ý nghĩa của vị trí”,“Hệ thống định vị GPS”,“Cách hiểu chỉ số HDI”; các phần ngắn trình bày trực tiếp. Nhóm không phải đề mục SGK mới. Tất cả 4273 ý lý thuyết giữ trọn mạch; dài nhất 40 từ theo đếm khoảng trắng (giới hạn kiểm tra 45,không cắt cứng 35 từ).

| Lớp | Bài đã rà | Thân phần chỉnh / tổng | Nhóm ý |
| --- | --- | --- | --- |
| 6 | 31 | 128/128 | 116 |
| 7 | 21 | 102/119 | 171 |
| 8 | 14 | 60/77 | 66 |
| 9 | 24 | 185/190 | 227 |
| 10 | 40 | 191/216 | 109 |
| 11 | 31 | 124/220 | 159 |
| 12 | 35 | 113/238 | 147 |

Viết lại 196 lời dẫn, mỗi lời 1–2 câu, 30–43 từ. Chỉ 10 lời mở bằng câu hỏi cụ thể; phần lớn là lời dẫn định hướng,có chủ thể,không giảng đáp án trước phần đang khóa. Đã chuyển một ý về tỉ lệ/số dân đô thị bị đặt nhầm trong Bài 13 lớp 7 sang nhánh đô thị hoá Bài 15; thêm kiểm thử chống lặp lại lỗi vị trí.

Văn bản thân bài từ 80.747 lên 93.940 từ: phần tăng chủ yếu là chủ thể,thuật ngữ được giải thích và quan hệ giữa các ý. Độ ngắn không được dùng để thay thế tính rõ nghĩa. Xem content-audit.json và before-after.json cho số liệu/mẫu nguyên văn.

## Giao diện và giọng đọc

`readingGroups` là dữ liệu biên tập của topic/subtopic. Mỗi nhóm có title và points; ghép các points phải đúng nguyên văn và thứ tự body. Builder chuyển cùng dữ liệu tới UI và giọng đọc. Đề mục SGK giữ h2,nhánh giữ h3;nhóm thuộc đề mục là h3,nhóm trong nhánh là h4. Phần học chính thống nhất,không đưa lại chế độ nhanh.

`LessonTheory` trình bày từng ý soạn sẵn; dấu chấm phẩy không còn tự cắt lý thuyết thành các mảnh. Mục tiêu,trọng tâm,khái niệm vàví dụ cũng giữ ý nguyên vẹn. Các bước vận dụng vẫn có cách chia phục vụ thao tác. Giọng Việt đọc theo cùng nhóm vàtrình tự; phần đang khóa không đọc nhãn nhóm,lý thuyết hayđáp án. Nhóm cũ bị lệch body sẽ tự dùng prose hiện tại để tránh giấu/mất kiến thức; kiểm thử nguồn vẫn báo lệch để sửa.

GiữURL/IDs/cấu trúcSGK,logo/Mono,Atlat/3D/mèo,các điều khiển vàdependencies. Không thay mọi câu hỏi,lựa chọn,đáp án,lời giải,hint/preparation,nguồn,ngân hàng thi hoặcphạmviđề. Bảo toàn so với snapshot **trước** biên tậpv89 / c740499,thêmfingerprint mới nhưng giữfixturelịch sử. Nội dung córevisionmới;địnhdạng lưu/lịch sử hoànthành/điểm cũ giữ,đápán mởkhóa theo phiênbản nộidungmới.

## Kiểm tra và nghiệm thu

**523/523 kiểm thử,typecheck đạt**. CóSSR đủ196bài/543mục/645 nhánh,kiểm h3/h4/IDs,thứtựnhóm,giữý,cơchếmởkhóa,Storage vàgiọngđọc. Các bộ kiểm khoa học giữcase/điềukiện/sốliệu khi cậpnhật cách diễn đạt;QA10–12thử21biếnthểsai đều bị loại. Kiểmtoánngânhàngthi0lỗi,197cảnhbáo được giữ trongbáocáo riêng.

Chưa có nghiệmthu giáo viên,học sinh hoặc thửbrowser/thiếtbị/âmthanhthật trongđợt này. Không suy kiểmCPU/SSR thành thửnghiệmđó,khôngtự ghiđãđốichiếulạitoànbộSGK. Giữ196in_review,baselinehọcthuật,calibrationunverified,V1 và22/24cũ. Phiếuteacher-review.csv là196dòngpendingmới,khôngghiđèphiếu cũ.

Phát hành dùngGEOEASY-WEB/main duy nhất vàSiteID/audiencehiệncó. Sourcecommit,build/hash/CI,version vàbiênnhận cuối được bổ sung saukhi phát hành; xemLATEST_RELEASE.json. BảnSite khôngtựlàbằngchứngđãchuyểnGitconnection/live củaWorkerCloudflare.
