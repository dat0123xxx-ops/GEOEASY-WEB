# GEOEASY U15 — Châu Mỹ và Bắc Mỹ, lớp 7 Bài 13–15

Ngày 14/11/2026, Asia/Saigon. Nhánh `codex/u15-grade7-north-america`, tiếp nối U14 ở Site v23, nguồn `f395c9d2ca95a63c6c7a239231e66d854628751b` và commit hồ sơ `959d80a`. Đã phát hành U15 thành Site phiên bản 24, nguồn `0782af5ed179b286ba11ab72c8a612393a6a3623`, giữ quyền riêng cho chủ sở hữu.

## Kết quả phát hành

Sites trả `succeeded`, deployment `appgdep_6af82d2e4784819183bd8d0ef6af59a9`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_34538aba84e88191af4cab2e8621ef56`. Đã đọc lại saved version: số 24 và SHA nguồn `0782af5ed179b286ba11ab72c8a612393a6a3623` khớp. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu.

Remote main trước đồng bộ khớp nguồn v23 và là tổ tiên của bản mới; sau đồng bộ HEAD khớp SHA nguồn, checkout sạch. Archive từ cùng bản dựng chỉ chứa manifest/static, raw SHA-256 `7c202c87ffb5c475b55de196680218bb43dd0693e7a45ea3cb7204bbe0c72896`, hash Sites `sha256:f11067b8f750483a28f4e453545dcec6739e487f6f246ce0b96a6f290369d409`. Helper Sites không có trong môi trường; dùng Git với credential mới của cùng Site qua stdin ẩn/bộ nhớ, kiểm tra SHA trước/sau. Không lưu credential vào mã hay hồ sơ. Commit hồ sơ sau phát hành chỉ có tài liệu, không thay SHA nguồn ứng dụng. Phát hành kỹ thuật chưa thay cho nghiệm thu trình duyệt hoặc giáo viên duyệt.

## Nội dung đã sửa

Cập nhật `geo7-b13`, `geo7-b14`, `geo7-b15` ở cả Học chi tiết và Ghi nhớ nhanh. Giữ ID bài, ID đề mục, tên và thứ tự mục chính, số nhánh. Bài 15 khôi phục tên đầy đủ của bốn nhánh “Phương thức khai thác bền vững tài nguyên…” theo các dòng đề mục SGK, vẫn theo thứ tự đất, nước, rừng, khoáng sản; không thay đường dẫn hoặc định dạng tiến độ.

- Bài 13: đại dương tiếp giáp, hai lục địa, eo đất khác kênh đào; mốc đất liền gần đúng 72°B–54°N cho khoảng trải 126° vĩ độ, không phải km. Đặt chuyến đi 1492 trong bối cảnh cư dân bản địa đã hiện diện; nêu cả giao lưu, thuộc địa hoá, cưỡng bức di chuyển và tác động khác nhau giữa cộng đồng. Dấu tích Bắc Âu ở L’Anse aux Meadows là đối chiếu mở rộng có nguồn, tránh khẳng định Cô-lôm-bô là người châu Âu đầu tiên từng đến châu Mỹ.
- Bài 14: ba miền địa hình, La-bra-đô/A-pa-lát và sự đa dạng trong miền đồng bằng; thêm phần khí hậu nhiệt đới phía nam còn thiếu, giữ điều kiện luồng khí đủ ẩm và hướng gió khi giải thích mưa địa hình. Tách đài nguyên thuộc đới lạnh với rừng lá kim ở phần bắc đới ôn hoà theo cách khái quát SGK. Sông hồ đọc cùng nguồn cấp theo mùa/lưu vực và chất lượng nước; không nhập kỉ lục, thống kê cũ hoặc số trạm không kiểm chứng.
- Bài 15: phân biệt bản địa, nhập cư tự nguyện và người châu Phi bị bắt làm nô lệ. Giữ tên đề mục SGK nhưng không dùng phân loại nguồn gốc để suy năng lực/tính cách. Tỉ lệ đô thị 82,6% và bản đồ trung tâm kinh tế đều ghi mốc SGK năm 2020; tách tỉ lệ với số dân tuyệt đối, mức tại một năm với tốc độ qua thời gian và đô thị hành chính với vùng đô thị. Bốn tài nguyên có sức ép, biện pháp và giới hạn: bảo vệ đất theo điều kiện; nước cần lượng và chất; trồng lại chưa lập tức phục hồi rừng già; vật liệu và năng lượng mới vẫn có tác động vòng đời.

Thêm `grade7NorthAmericaLearning.ts`, đăng kí vào `visualLearning.ts`, dùng giao diện bài luyện U12 đang có:

1. Bài 13: đọc hai đầu đất liền khác bán cầu, cộng vĩ độ và giữ đơn vị. Hai mốc là dữ kiện địa lí gần đúng đã đối chiếu, không gắn nhãn giả định cho lịch sử hoặc địa lí thật.
2. Bài 14: bảng mưa hai điểm giả định cùng vĩ độ/độ cao, gió ẩm tây→đông; tính 1 800 − 400 = 1 400 mm. Một năm mô hình chưa chứng minh khí hậu dài hạn hoặc rừng thực tế; không biến hướng tây/đông thành quy tắc cố định.
3. Bài 15: hai địa bàn giả định có 8/10 và 2,4/3 triệu người đô thị, cùng 80% nhưng khác số tuyệt đối; thiếu mốc trước để tính tốc độ. Không phải số SGK 2020 hoặc quốc gia thật.

Rà soát 6 lời giải trắc nghiệm `g7-mcq-023`–`g7-mcq-028`, giữ nguyên đề, bốn lựa chọn, đáp án và liên kết bài. Cụm `g7-case-05` chỉ đổi lời giải và nguồn: so A với B, đất mất ít hơn 75%, nước tưới ít hơn 20%; giữ điều kiện giả định, bảng, nhận định và đáp án. Thiếu chi phí/doanh thu nên không chứng minh lợi nhuận; thiếu nhiều vụ và chất lượng nước nên không đánh giá toàn bộ bền vững. 55 cụm còn lại không đổi.

## Nguồn đã đọc

Đã xem trực tiếp đủ 10 ảnh SGK học sinh trang 139–148 qua [trình đọc OLM](https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284). Trang 140, 143, 146, 147 dùng để đối chiếu bản đồ, chú giải, phạm vi và mốc 2020. Mã `G1HH7U001h26` kế thừa lần kiểm tra trang xuất bản trước, không nhận đã đọc lại trang xuất bản trong U15. Lưu URL, hash, phần đã đọc và giới hạn trong `evidence/u15-source-review.json`; không đưa ảnh sách vào bản dựng.

Thêm 7 hồ sơ nguồn sơ cấp đã đọc: Parks Canada về L’Anse aux Meadows; USDA NRCS về sức khoẻ đất; EPA về chất lượng Ngũ Hồ; USDA Forest Service về quản lí/phục hồi rừng; EPA về vòng đời vật liệu; hai bài NASA về rừng lá kim và đài nguyên. Các nguồn cũ được đọc lại ở phần liên quan: Library of Congress về Taíno và tiếp xúc xuyên Đại Tây Dương; NRCan về địa hình Canada; NPS về đồng bằng Lớn; WMO về nâng khí ẩm và bóng mưa; UN DESA FAQ trang 1–2 về định nghĩa đô thị; UNESCO Điều 1–5 về đa dạng và phẩm giá. Chỉ lấy kiến thức phù hợp, không nhập hình, chép nguyên bài hoặc dùng thống kê/pháp luật hiện hành chưa kiểm tra.

Trang facts-and-figures Ngũ Hồ trả 503, hai URL quản lí rừng NRCan trả 403; không nhận đã đọc các trang đó. Dùng trang chất lượng nước EPA và nguyên tắc quản lí rừng USDA truy cập được. Trang NPS có số liệu/đơn vị và nhận định khai khoáng cũ không phù hợp để nhập lại; trang NASA có các con số mưa không nhất quán giữa mô tả và bảng, nên không dùng số khí hậu từ đó. Giữ nguyên các hồ sơ nguồn cũ; nguồn đề mục SGK và nguồn kiểm chứng bổ sung có vai trò riêng.

## Kiểm tra thực tế

- `npm run typecheck`: đạt.
- `npm test`: 177 đạt, 0 lỗi, 0 bỏ qua; thêm 6 kiểm thử hồi quy về cấu trúc, vĩ độ khác bán cầu, điều kiện mưa, mẫu số tỉ lệ đô thị, kiến thức bản nhanh và chiều/mẫu số so sánh A/B.
- `npm run build`: đạt; vẫn có cảnh báo chunk lớn hơn 500 kB. Không thay phụ thuộc hoặc tối ưu 3D trong đợt nội dung này.
- Render React tĩnh 6 trạng thái của 3 bài × 2 chế độ, dùng provider phản hồi thật nhưng không có document/portal: đủ nội dung mục và nhánh, dữ kiện/bảng/lựa chọn bài luyện, câu hỏi, nguồn, trạng thái chờ duyệt, nút chế độ, ID duy nhất và đích mục lục.
- Render tĩnh 7 thẻ ôn tập khi hiện lời giải: 6 trắc nghiệm và 1 cụm đúng–sai, đủ câu, lựa chọn/nhận định, lời giải và liên kết nguồn. Kiểm tra 4 tham chiếu file đầu vào trong bản dựng tồn tại.
- Kiểm tra phạm vi bằng dữ liệu trước đợt và Git: 48 minh hoạ cũ, các bài khác, đề/đáp án, phạm vi đề, baseline duyệt, UI U12, route, schema lưu trữ, G01, các mô-đun 3D, Earth Viewer, logo, tài nguyên, manifest và phụ thuộc không đổi.

Môi trường managed Linux không có `cua_repl.js` hoặc công cụ trình duyệt được hỗ trợ. Theo Sites, không mở preview, cài browser hoặc điều khiển bằng đường thay thế. SSR không chạy hiệu ứng trình duyệt: chưa nghiệm thu bấm chọn/kiểm tra/làm lại, tiêu điểm, màn hình 375 px/máy tính, khôi phục tiến độ, Atlat hoặc 3D. Nội dung mới và lời giải vẫn chờ giáo viên duyệt; ba phiên bản bài tự trở về `in_review`, không sửa baseline để nhận duyệt.

Tổng sau U15: 196 mục, 340 câu trắc nghiệm, 56 cụm đúng–sai, 51 bài có minh hoạ; 166 bài provisional, 30 bài in_review. Số lượng ngân hàng ôn tập không tăng khi thêm bài luyện minh hoạ.

## File và bước tiếp theo

Mã ứng dụng: `src/content/grades/grade7.json`, `grade7NorthAmericaLearning.ts`, `visualLearning.ts`. Kiểm thử: `grade7NorthAmericaLearning.test.ts`, `lessonData.test.ts`, `visualLearning.test.ts`. Log và bằng chứng JSON ở `handoff/evidence/geoeasy-u15-*` và `handoff/evidence/u15-*`.

Đã ghi Site v24, SHA và URL thực vào `LATEST_RELEASE.json`, `CURRENT_STATE.md` và lịch 69 đợt, giữ nguyên phân bổ bài của các đợt. Tiếp theo **U16: lớp 7 Bài 16–17, Trung và Nam Mỹ**. Giữ phạm vi camera, trục và zoom Earth Viewer cho giai đoạn cuối.
