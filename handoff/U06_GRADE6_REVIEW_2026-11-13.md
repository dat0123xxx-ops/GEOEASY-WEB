# GEOEASY U06 — Rà soát lớp 6, Bài 12, 16, 17, 18

Ngày: 13/11/2026, Asia/Bangkok. Nhánh: `codex/u06-grade6-review-02`, tiếp nối U05 ở Site v14 và commit hồ sơ `a48ae82`. Đã phát hành U06 thành Site phiên bản 15, nguồn `57cf921fcb7d216ab725018f58c41059f37ef099`.

## Kết quả phát hành

Sites trả `succeeded`, deployment `appgdep_6af70f5bb7b08191be02944c7671dcd8`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_1afbfec9d9488191b3488fa6b55bfa5f`. Đã đọc lại saved version: số 15 và SHA nguồn khớp chính xác. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu; có thể cần Continue with ChatGPT.

Archive cục bộ từ cùng mã ứng dụng đã build có SHA-256 `a210f55fb2d4839f036e6d6fb5344ca69b538904e630d0bacf758d688db9e936`. Hash lưu trữ do Sites trả là `sha256:289a3271383e137ca935af67334b4b859aa97025b8b0d149868a2c78aebdb846`. Đã xác minh mốc main v14 là tổ tiên, Git sạch, và remote HEAD khớp SHA nguồn sau khi đẩy. Thông tin xác thực mới chỉ truyền stdin ẩn/bộ nhớ tiến trình, không lưu trong mã hoặc tài liệu.

Commit hồ sơ sau phát hành chỉ chứa tài liệu, không dùng thay SHA nguồn ứng dụng ở trên. Thành công triển khai không thay nghiệm thu trình duyệt hoặc giáo viên duyệt.

## Nội dung đã sửa

| Bài | Trọng tâm rà soát |
| --- | --- |
| 12 — Núi lửa và động đất | Phân biệt mác-ma/dung nham và vật chất phun; không đồng nhất rung lắc với phun trào hoặc chắc chắn có sóng thần. Trong lớp khi đang rung: hạ thấp, bảo vệ đầu/cổ, bám giữ, không chạy ra ngoài hay dùng thang máy; sau rung theo phương án nhà trường |
| 16 — Nhiệt độ, mây và mưa | Đúng dụng cụ/đơn vị °C, %, mm; điều kiện đo và phạm vi phép trung bình. Phân biệt hơi nước với giọt nước/tinh thể băng; độ ẩm tương đối phụ thuộc nhiệt độ, 100% không bảo đảm có mưa. Xu hướng vĩ độ có ngoại lệ theo điều kiện địa lí |
| 17 — Thời tiết, khí hậu, biến đổi khí hậu | Nêu nơi và thang thời gian; chuẩn 30 năm là ví dụ tổng hợp khí hậu. Giữ năm đới theo SGK, tránh coi mọi nơi trong một đới giống nhau. Phân biệt bằng chứng dài hạn, nguyên nhân nóng lên hiện nay, giảm nhẹ và thích ứng |
| 18 — Đọc biểu đồ | Chú giải, thang trục, thời kì, đơn vị; cực trị nhiệt độ trung bình tháng, tháng đồng hạng, số âm; trung bình nhiệt và tổng mưa đủ 12 tháng. Tháng thiếu không bằng 0, một năm không chứng minh xu hướng nhiều năm |

Cả Học chi tiết và Ghi nhớ nhanh được cập nhật, giữ các điều kiện khoa học ở bản nhanh. Không đổi tiêu đề, thứ tự đề mục/nhánh SGK, ID kiến thức/vận dụng hoặc các liên kết đề mục.

Đã rà soát 7 câu: `g6-mcq-022`, `023`, `029`–`033`. Làm rõ lời giải, bổ sung nhãn giả định và phạm vi ba ngày/cực trị tháng trong các câu tính toán, gắn nguồn cụ thể. Giữ nguyên ID, phương án và chữ đáp án đúng. Cụm `g6-case-04` phân biệt cực trị năm đã được xác nhận với lượng mưa thiếu tám tháng; tổng 440 mm chỉ thuộc bốn tháng. Cụm này dùng chung với Bài 19–20; không sửa văn bản hai bài đó. Các giá trị đúng–sai cũ, bảng và phạm vi đề giữ nguyên.

## Minh họa và phép tính

- Bài 12: nhật kí A/B là giả định để phân biệt hiện tượng, không là thông tin dự báo hoặc cảnh báo.
- Bài 16: ghi rõ bốn lần đo giả định cùng cách đo; trung bình nhiệt bằng (21 + 23 + 31 + 25) ÷ 4 = 25 °C, không cộng số % vào cột °C.
- Bài 17: ghi chép ngắn hạn khác quy luật của chuỗi 30 năm giả định; không dùng một năm để kết luận xu hướng dài hạn.
- Bài 18: hai Mẫu A/B là dãy 12 tháng giả định trong một năm; bảng vĩ độ P/Q/R là bài riêng, không gán vị trí cho A/B. Mẫu web không thay các biểu đồ trạm SGK. Bổ sung ví dụ nhiệt độ âm trong văn bản và vận dụng: 14 − (−8) = 22 °C. Giữ nguyên hai bộ số liệu, thuật toán và chức năng biểu đồ.

## Nguồn đối chiếu

Đã đọc các đoạn liên quan của [SGK điện tử h26](https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334), các vùng trang 133–134, 146–149, 150–154. Đọc trực tiếp ảnh trang 133, 134, 146, 148, 151, 153, 154 để kiểm tra đề mục, thao tác, đơn vị và biểu đồ có nhiệt độ âm. Không xác minh lại trang xuất bản; giữ metadata ấn bản từ bàn giao, tiếp tục đối chiếu bản in khi giáo viên duyệt.

Các phần khoa học được đối chiếu với [NPS Volcanic Eruptions](https://www.nps.gov/subjects/volcanoes/volcanic-eruptions.htm), [CDC During an Earthquake](https://www.cdc.gov/earthquakes/safety/stay-safe-during-an-earthquake.html), [USGS During an Earthquake](https://www.usgs.gov/faqs/what-should-i-do-during-earthquake/), [NOAA How Clouds Form](https://www.noaa.gov/jetstream/clouds/how-clouds-form), [NWS Discussion on Humidity](https://www.weather.gov/lmk/humidity), [NOAA Weather vs Climate](https://www.ncei.noaa.gov/news/weather-vs-climate), [NASA Evidence](https://science.nasa.gov/climate-change/evidence/) và [NASA Mitigation and Adaptation](https://science.nasa.gov/climate-change/adaptation-mitigation/). Thêm 5 định danh nguồn, giữ bản ghi nguồn cũ. USGS hướng dẫn trong động đất đã đọc được ở lượt này; không kế thừa giả định mọi trang USGS đều bị chặn từ lượt trước.

Đường dẫn NPS `/subjects/geology/earthquakes.htm` thử đọc nhưng không truy cập được qua công cụ, không dùng làm nguồn mới. Không đưa các dấu hiệu dân gian thành cách tự dự báo động đất. Đề mục SGK được đối chiếu riêng với hướng dẫn an toàn và kiến thức khoa học. Không thêm số liệu khí hậu thời sự chưa xác minh.

Viết lại bằng lời GEOEASY và dùng dữ kiện giả định đã gắn nhãn. Ảnh SGK chỉ nằm trong `work` để đọc, không đưa vào nguồn phát hành/tài nguyên web. `evidence/u06-source-review.json` ghi URL, vai trò nguồn, các trang ảnh đã xem và hash ảnh.

## Phạm vi và trạng thái

Chỉ sửa `src/content/grades/grade6.json`, `grade6VisualLearning.ts`; thêm `grade6ReviewSecond.test.ts`. Không sửa bài khác, mã danh mục, baseline duyệt, schema/khóa lưu, lựa chọn/đáp án, phạm vi đề, giao diện U02–U04, Atlat, mô-đun 3D, Earth Viewer, tài nguyên, phụ thuộc hoặc cấu hình Site.

Giữ 196 mục, 340 câu, 56 cụm đúng–sai, 40 bài có minh họa; 177 bài tạm duyệt và 19 chờ duyệt. Bốn bài này vốn `in_review` và vẫn chờ giáo viên duyệt. Kiểm tra của Codex không nâng trạng thái học thuật, câu hỏi hoặc minh họa.

## Kiểm tra đã chạy

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run typecheck` | Đạt |
| `npm test` | 134 đạt, 0 lỗi, 0 bỏ qua |
| `npm run build` | Đạt; còn cảnh báo chunk lớn đã biết |
| `git diff --check` | Đạt |
| 4 kiểm thử mới | ID/nhánh/trạng thái; trung bình nhiệt, tổng mưa ba ngày và phép trừ số âm; dữ kiện đủ/thiếu của cụm đúng–sai; điều kiện trong nhà khi rung, độ ẩm và hai nhóm ứng phó khí hậu ở bản nhanh |
| Render React/HTML tĩnh | 8 trạng thái (4 bài × 2 chế độ), đủ đoạn/ý, câu hỏi, ghi chú mô hình, nguồn chính; ID không trùng và hai mục lục trỏ đúng đích; giữ nhãn chờ duyệt |
| Phạm vi dữ liệu | Đúng 4 bài, 7 câu, 1 cụm thay đổi; thêm 5 nguồn. Giữ phương án/đáp án, bảng đúng–sai, phạm vi đề, baseline, bài khác và các đường dẫn nguồn cần giữ |
| Bản dựng | 4 tham chiếu tài nguyên cục bộ ở trang vào đều tồn tại |

Log và bằng chứng ở `evidence/u06-*`. Render dùng React server với feedback giả lập, không chạy effect/bộ nhớ trình duyệt. Không xem đây là kiểm tra bấm, cuộn, chọn/kiểm tra/làm lại, animation hoặc khôi phục tiến độ thực tế.

## Giới hạn và bước tiếp

Môi trường không cung cấp `cua_repl.js`. [Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md) quy định: “If `cua_repl.js` is unavailable, skip browser QA: do not start a preview server, install a browser, or improvise another browser-control path.” Vì vậy chưa nghiệm thu trực tiếp trên điện thoại/máy tính, sáng/tối và bàn phím. Khi có công cụ, thử bốn bài ở hai chế độ, đổi mẫu/tháng, phép tính, làm lại, đánh dấu và đường quay về từ 3D.

Phát hành cùng Site, giữ quyền riêng cho chủ sở hữu; không tải mã/tài liệu lên GitHub. Tiếp theo U07: phản hồi thao tác, hover/focus, mở/đóng bảng và chuyển cảnh nhẹ, hỗ trợ giảm chuyển động. Camera/trục/zoom Earth Viewer tiếp tục ở đợt tinh chỉnh cuối.
