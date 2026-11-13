# GEOEASY — Đợt lớp 7, Bài 1–4 châu Âu

> Cập nhật sau U02: cụm bài này đã được phát hành trong Site phiên bản 11, deployment `appgdep_6af6b4e947888191ad585d988344a153`, nguồn `1a1096f4fb94dfb9283df85a5413b24e60225199`. Xem `LATEST_RELEASE.json`. Các ghi chú chưa phát hành/lỗi kết nối phía dưới ghi lại trạng thái lúc hoàn thành riêng đợt nội dung; lỗi kết nối nguồn đã được khắc phục. Vẫn còn nghiệm thu trình duyệt và duyệt học thuật.

Ngày: 13/11/2026, Asia/Bangkok. Trạng thái: mã nguồn đã sửa và build tại môi trường này; chưa đồng bộ/phát hành lên Sites, chưa nghiệm thu tương tác bằng trình duyệt và chưa duyệt học thuật.

## Nguồn và phạm vi

Khôi phục toàn bộ dự án từ `GEOEASY_HISTORY.bundle` trong gói handoff người dùng gửi. Nhánh gốc của bundle là `ab6084827d8a47b8267765cbc512cc746fe362f0`, có commit ứng dụng v10 `ffc0bb0546a0b3d872c18e8bad323f7624788b83` làm tổ tiên. 145 tệp trong `src.rar` khớp thư mục src khôi phục. Nhánh làm việc: `codex/grade7-europe-01`.

Chỉ sửa cụm `geo7-b01`–`geo7-b04` và kết nối minh họa cần thiết. Logo, tài nguyên gốc, mã bài, route và định dạng lưu tiến độ được giữ. Earth Viewer vẫn để đợt tinh chỉnh cuối. Không áp dụng hai diff v9 lên bản nguồn v10.

## Đã làm

| Bài | Nội dung | Học liệu |
| --- | --- | --- |
| 1 | Bổ sung vùng núi già ở phía đông; làm rõ hai khu vực địa hình, các kiểu khí hậu, hai đới thiên nhiên và nơi đổ nước của ba sông | Giữ sơ đồ khái niệm hiện có; thêm hai tình huống về ảnh hưởng biển và hướng thoát nước |
| 2 | Làm rõ cơ cấu già, ảnh hưởng xã hội; phân biệt tỉ lệ dân đô thị với diện tích và điểm phần trăm với số người | Ba tình huống về cơ cấu tuổi, đô thị hoá, di cư; biểu đồ thanh và bảng tuổi năm 1990, 2020 |
| 3 | Gắn nguồn ô nhiễm với biện pháp; làm rõ vai trò sinh cảnh và phân biệt giảm phát thải với thích ứng | Bốn tình huống giả định: không khí, nước, đa dạng sinh học, khí hậu |
| 4 | Phân biệt châu Âu/EU/khu vực euro; làm rõ mốc Hiệp ước Rô-ma và so sánh GDP với GDP/người cùng năm | Ba tình huống về thị trường chung, đồng euro và bảng kinh tế năm 2020; biểu đồ GDP |

12 tình huống nằm trong học liệu theo bài, không thêm vào ngân hàng 340 câu. Mỗi tình huống có bốn lựa chọn, một đáp án và lời giải. Đổi tình huống khởi tạo lại câu hỏi của tình huống đó; nút Làm lại của minh họa đặt lại cả lựa chọn tình huống và câu trả lời. Tái sử dụng thành phần kiểm tra đáp án đang có thay vì thêm cơ chế chấm riêng.

Hai chế độ Học chi tiết/Ghi nhớ nhanh cùng được cập nhật. Giữ nguyên số và mã đề mục SGK: 2, 3, 3, 2; Bài 1 vẫn có bốn nhánh tự nhiên. Không thay baseline duyệt: bốn bài mới trở về `in_review`.

## Nguồn thực tế đã đọc

- SGK Lịch sử và Địa lí 7, bản điện tử G1HH7U001h26: đã mở và xem ảnh tr. 96–108 từ [thư viện OLM của trường](https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284). Bài 1: 96–100; Bài 2: 101–103; Bài 3: 104–106; Bài 4: 107–108. Chỉ dùng ảnh để đối chiếu; không đưa ảnh SGK vào bản dựng.
- [About the EU](https://op.europa.eu/webpub/com/short-guide-eu/en/about-eu.html): bốn luồng lưu thông của thị trường chung; Hiệp ước Rô-ma kí năm 1957, hiệu lực 1958; EU ra đời 1/11/1993. Không đưa số thành viên hiện hành vào bài như một dữ kiện không có năm.
- [EU countries and the euro](https://economy-finance.ec.europa.eu/euro/eu-countries-and-euro_en): không đồng nhất thành viên EU với việc đã sử dụng euro.
- [EEA — Climate change impacts, risks and adaptation](https://www.eea.europa.eu/en/topics/in-depth/climate-change-impacts-risks-and-adaptation): tác động khí hậu và thích ứng ở châu Âu. Thay tham chiếu chương khí hậu châu Á trong phần tương ứng; không dùng các thống kê mới trên trang trong bài học.

Số liệu cơ cấu tuổi lấy từ bảng 1 tr. 101; tỉ lệ dân đô thị khoảng 75% của năm 2020 từ tr. 103; GDP và GDP/người năm 2020 từ bảng tr. 108. Đây là dữ liệu lịch sử của SGK, không phải thống kê hiện tại. Các tình huống tự biên soạn có nhãn giả định.

## File thay đổi

- `src/content/grades/grade7.json`: văn bản, tóm tắt và nguồn của bốn bài.
- `src/content/grade7EuropeLearning.ts`: dữ kiện lịch sử, 12 tình huống và ba khai báo minh họa mới.
- `src/content/visualLearning.ts`, `src/types/visualLearning.ts`: nối các minh họa với bài và đề mục.
- `src/features/lessons/visuals/EuropeStudyVisual.tsx`, `europeStudy.css`: chọn tình huống, biểu đồ thanh và kết nối bộ câu hỏi sẵn có.
- `src/features/lessons/visuals/LessonVisualLearning.tsx`: hiển thị học liệu mới trong trang bài.
- `src/content/grade7EuropeLearning.test.ts`, `lessonData.test.ts`, `visualLearning.test.ts`: kiểm tra dữ kiện, liên kết và trạng thái duyệt.
- Hồ sơ handoff và log kiểm tra của đợt này.

## Kết quả thực tế

| Kiểm tra | Nguồn khôi phục trước sửa | Sau sửa |
| --- | --- | --- |
| pnpm 11.25.0, install --frozen-lockfile | Đạt, giữ lockfile | Không đổi phụ thuộc |
| npm run typecheck | Đạt | Đạt |
| npm test | 114 đạt | 117 đạt, 0 lỗi, 0 bỏ qua |
| npm run build | Đạt | Đạt; kết quả ở dist |
| git diff --check | — | Đạt |

Kiểm kê sau sửa: 196 mục; ngân hàng 340 câu bốn lựa chọn, 56 cụm và 224 ý đúng–sai; 40 bài có minh họa; 177 phiên bản tạm duyệt nội bộ, 19 bài chờ duyệt (15 lớp 6 và 4 lớp 7). Không nâng trạng thái bài nào thành đã duyệt hoặc đã xuất bản.

Log nằm tại `handoff/evidence/grade7-europe-*.log`. Bản build vẫn có cảnh báo chunk lớn đã biết; chưa đo hiệu năng hoặc sửa cách chia chunk trong đợt nội dung này.

## Giới hạn và bước tiếp

Môi trường hiện không cung cấp công cụ `cua_repl.js` mà luồng Sites managed preview yêu cầu. Chưa thử thao tác giao diện, bàn phím, sáng/tối hoặc khung 375 px của bản sửa; không coi kiểm thử dữ liệu và build là nghiệm thu trình duyệt.

Đã lấy thông tin kết nối mới cho đúng Site `appgprj_6aeec6a1ed588191b4da481f7385b56e`; chế độ `codex_auth`. Lệnh kiểm tra đồng bộ `git push --dry-run ... HEAD:refs/heads/main` trả HTTP 400. Lần chẩn đoán trước trả mã `missing_account_user_id`. Không có helper Sites trong hệ thống tệp hiện tại. Không sửa header danh tính hoặc lưu thông tin xác thực vào dự án.

Do chưa đồng bộ được commit nguồn, chưa gọi lưu/phát hành bản mới với archive khác nguồn. Site trực tuyến tiếp tục là v10, quyền riêng cho chủ sở hữu được giữ nguyên. Khi kết nối nguồn Sites hoạt động: đồng bộ đúng commit của nhánh này, đóng gói từ cùng nguồn/build và phát hành qua luồng Sites chính thức; không cần biên soạn lại các thay đổi đã làm.

Sau đó nghiệm thu bốn bài ở `/lop/7/geo7-b01` đến `/lop/7/geo7-b04`: chọn sai/đúng, kiểm tra lời giải, đổi tình huống, quay lại tình huống, Làm lại, đổi chế độ đọc, điều hướng về đề mục và Atlat từ Bài 1. Kiểm tra cả máy tính và 375 px, sáng/tối, bàn phím. Hoàn tất nghiệm thu cụm này trước khi chuyển sang Bài 5–8 châu Á.
