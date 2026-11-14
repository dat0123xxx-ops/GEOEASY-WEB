# GEOEASY U16 — Trung và Nam Mỹ, lớp 7 Bài 16–17

Ngày 14/11/2026, Asia/Saigon. Nhánh `codex/u16-grade7-south-america`, tiếp nối U15 ở Site v24, nguồn `0782af5ed179b286ba11ab72c8a612393a6a3623` và commit hồ sơ `4df9109`. Đã phát hành U16 thành Site phiên bản 25, nguồn `73e63626b72a323960008867d6abcf052568141d`, giữ quyền riêng cho chủ sở hữu.

## Kết quả phát hành

Sites trả `succeeded`, deployment `appgdep_6af8469814608191957ab025bf49ef6d`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_d54902ea551c81918a4df63bcd3195ef`. Đã đọc lại saved version: số 25 và SHA nguồn `73e63626b72a323960008867d6abcf052568141d` khớp. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu.

Remote main trước đồng bộ khớp nguồn v24 và là tổ tiên của bản mới; sau đồng bộ HEAD khớp SHA nguồn, checkout sạch. Archive từ cùng bản dựng chỉ chứa manifest/static, raw SHA-256 `0a08b9519e80e2506277c675fcd6b166fa4a1b4351cfd98e3e63f7834ae0adbc`, hash Sites `sha256:69840607d31221679b6e39f8240514e29cdd65126d04d4bb8c99841f1783143c`. Helper Sites không có trong môi trường; dùng Git với credential mới của cùng Site qua stdin ẩn/bộ nhớ và kiểm tra SHA trước/sau. Không lưu credential vào mã hay hồ sơ. Commit hồ sơ sau phát hành chỉ có tài liệu, không thay SHA ứng dụng. Phát hành kỹ thuật chưa thay nghiệm thu trình duyệt hoặc giáo viên duyệt.

## Nội dung và phạm vi

Cập nhật `geo7-b16` và `geo7-b17` ở cả Học chi tiết và Ghi nhớ nhanh. Giữ ID, mục chính, thứ tự và số nhánh. Bài 16 khôi phục tên đầy đủ năm nhánh “Đới khí hậu…” theo các dòng SGK, vẫn giữ thứ tự xích đạo, cận xích đạo, nhiệt đới, cận nhiệt, ôn đới.

- Bài 16: đủ ba chiều phân hoá, bao gồm so sánh đông–tây ở Trung Mỹ còn thiếu. Nam Mỹ có sơn nguyên phía đông, đồng bằng ở giữa, An-đét phía tây; không gộp mọi đồng bằng vào cùng khí hậu/cảnh quan. Khô hạn A-ta-ca-ma xét cả núi, dòng biển lạnh và ngoại lệ thời tiết; không nói mọi nơi không bao giờ có mưa. Hình đai thực vật được diễn đạt riêng cho sườn đông qua Pê-ru, đủ thứ tự trong hình; không đặt mức giảm nhiệt cố định hoặc ngưỡng thực vật cho toàn An-đét.
- Bài 17: lịch sử bản địa, nhập cư và cưỡng bức di chuyển, sự đa dạng bên trong các cộng đồng; tránh dùng nguồn gốc/màu da suy năng lực hay tập quán. Đọc tỉ lệ đô thị khoảng 80% theo phạm vi SGK năm 2020, phân biệt màu nền quốc gia với điểm quy mô đô thị, mức ở một năm với tốc độ. Giữ các ví dụ văn hoá bản địa SGK, thêm Samba de Roda vùng Bahia là ví dụ mở rộng có nguồn, không đại diện toàn khu vực.
- Rừng A-ma-dôn: nhiều tầng/sinh cảnh, đa dạng sinh học, các-bon, đất và thoát hơi nước; không diễn giải thành tạo toàn bộ mưa hay chặn mọi hạn hán. Dùng hai mốc bảng SGK cho phần rừng ở Bra-xin: 4,0 triệu km² năm 1970 và 3,39 triệu km² năm 2019, giảm 0,61 triệu km² = 610 000 km² cả khoảng. Không đổi thành dữ liệu hiện tại, mất rừng mỗi năm hoặc toàn A-ma-dôn. Biện pháp bảo vệ/phục hồi giữ điều kiện địa phương, chất lượng sinh thái, tri thức và sinh kế cộng đồng.

Thêm `grade7SouthAmericaLearning.ts`, đăng kí trong `visualLearning.ts`, dùng giao diện bài luyện U12 hiện có:

1. Bài 16: ba điểm nhiệt độ giả định trên cùng sườn/vĩ độ/kì quan sát. Từ 500 m, 26°C lên 3 500 m, 8°C: cao thêm 3 000 m và nhiệt độ giảm 18°C. Không phải số trạm, số của hình SGK hoặc ngưỡng đai thật; muốn xác định thực vật cần thêm bằng chứng.
2. Bài 17: theo dõi cùng các khoảnh đất trong vùng 1 000 ha qua T1/T2. Bảng 2×2 có 100 ha chuyển rừng→không rừng, 50 ha chiều ngược lại, diện tích rừng từ 800 xuống 750 ha, giảm chung 50 ha. Các ô có cùng phạm vi/mùa/quy ước, không chồng lặp. Bảng chưa cho nguyên nhân, tuổi/loài hoặc chất lượng phục hồi; nhãn rừng không phải định nghĩa kiểm kê chính thức.

Rà soát lời giải 4 câu `g7-mcq-029`–`g7-mcq-032` và cụm `g7-case-06`; giữ đề, lựa chọn, nhận định, đáp án, dữ kiện, bảng và liên kết bài. Case06 là mô hình riêng 10 000 km², rừng 8 000→7 400 km²: giảm 600 km², che phủ 80%→74% là 6 điểm phần trăm, tương đối với rừng ban đầu là 7,5%. Thiếu số năm để tính tốc độ năm; bảng tổng hợp không chỉ đường chuyển đổi từng khoảnh hay tác nhân. 55 cụm còn lại giữ nguyên.

## Nguồn đã đối chiếu

Đã xem đủ 7 ảnh trang 149–155 của [SGK học sinh điện tử OLM](https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284): bản đồ khí hậu trang 150, hình đai Pê-ru trang 151, bản đồ đô thị 2020 trang 153, rừng trang 154 và bảng Bra-xin trang 155. Bản đồ châu Mỹ trang 140 và di cư trang 146 đã xem trong U15, không tải lại. Mã `G1HH7U001h26` kế thừa lần đối chiếu trang xuất bản trước; không nhận đã đọc lại trang xuất bản trong U16.

Đọc lại hai nguồn cũ NASA: bài An-đét năm 2023 ở đoạn vị trí, bóng mưa và sườn đông; bài nghiên cứu A-ma-dôn năm 2019 ở đoạn biến đổi ẩm, cháy/chuyển rừng và cơ chế nước/các-bon. Không lấy bài nghiên cứu cũ làm cân bằng rừng hiện tại hoặc đưa tỉ lệ mưa của một mô tả thành quy luật chung.

Thêm 5 hồ sơ nguồn đã đọc: NASA về núi/dòng biển và ngoại lệ mưa ở A-ta-ca-ma; World Bank Context về nhu cầu dịch vụ đô thị; mô tả văn bản UNESCO Multimedia về Samba de Roda; UNESCO World Heritage về sinh cảnh khu bảo tồn A-ma-dôn trung tâm; FAO Basic knowledge về phục hồi cảnh quan và cộng đồng. Lưu các phần đọc, URL và giới hạn trong `evidence/u16-source-review.json`. Nguồn NASA Biomes, NOAA currents, LOC lịch sử, UN FAQ định nghĩa đô thị và UNESCO đa dạng được dùng lại từ các đợt đã đọc, không nhận đã đọc lại đầy đủ trong U16.

UN-Habitat housing trả 403; trang UNESCO ICH Samba yêu cầu xác minh người dùng. Không vượt bước xác minh; dùng World Bank và mô tả văn bản UNESCO Archives truy cập được. Không xem/tải/nhúng phim Samba, không đưa ảnh, bản đồ, âm thanh hoặc toàn bộ bảng nguồn vào website; lời giải thích do GEOEASY viết riêng. Mô tả UNESCO WHC ghi CC-BY-SA IGO3.0, nguồn đa phương tiện có chủ thể giữ quyền riêng; đợt này chỉ liên kết, không phân phối tài nguyên đó. Không dùng thống kê, dự báo hoặc quy định hiện hành ngoài phạm vi đã kiểm tra.

## Kiểm tra thực tế

- TypeScript: đạt; `npm test`: **182 đạt**, 0 lỗi, 0 bỏ qua. Thêm 5 kiểm thử hồi quy về cấu trúc/đai, phép tính độ cao–nhiệt, bảo toàn diện tích và chuyển đổi hai chiều, mẫu số/phần trăm, điều kiện bản nhanh và năm/phạm vi.
- `npm run build`: đạt; vẫn có cảnh báo chunk lớn hơn 500 kB. Không thay phụ thuộc hoặc tối ưu 3D trong U16.
- Render React tĩnh **4 trạng thái bài** (2 bài × 2 chế độ), dùng provider phản hồi thật nhưng không có document/portal: đủ mục/nhánh, dữ kiện/bảng/lựa chọn, câu hỏi, nguồn, nhãn chờ duyệt, nút chế độ, ID duy nhất và đích mục lục.
- Render tĩnh **5 thẻ ôn tập** khi hiện lời giải: 4 trắc nghiệm, 1 cụm, đủ câu, lựa chọn/nhận định, lời giải và URL nguồn. Bốn tham chiếu file đầu vào của bản dựng đều tồn tại.
- Kiểm tra dữ liệu trước đợt và Git: 51 minh hoạ cũ, bài khác, đáp án, phạm vi đề, baseline, UI U12, route/schema, G01, 3D, Earth Viewer, logo/tài nguyên, manifest và phụ thuộc giữ nguyên.

Managed Linux không có `cua_repl.js` hoặc công cụ trình duyệt được hỗ trợ. Theo Sites, không mở preview, cài browser hoặc điều khiển bằng đường khác. SSR không thử bấm chọn/chấm/làm lại, tiêu điểm, bố cục 375 px/máy tính, khôi phục tiến độ, Atlat hoặc 3D. Nội dung, bài luyện và lời giải chờ giáo viên duyệt; hai bài tự trở về `in_review`, không cập nhật baseline để nhận duyệt.

Tổng sau U16: 196 mục, 340 câu trắc nghiệm, 56 cụm đúng–sai, 53 bài có minh hoạ; 164 provisional, 32 in_review. Bài luyện mới thuộc minh hoạ, không tăng số câu ngân hàng ôn tập.

## File và bước tiếp theo

Ứng dụng: `src/content/grades/grade7.json`, `grade7SouthAmericaLearning.ts`, `visualLearning.ts`. Kiểm thử: `grade7SouthAmericaLearning.test.ts`, `lessonData.test.ts`, `visualLearning.test.ts`. Log/bằng chứng: `handoff/evidence/geoeasy-u16-*` và `handoff/evidence/u16-*`.

Đã ghi Site v25, SHA và URL thực vào hồ sơ phát hành và lịch 69 đợt, giữ nguyên phân bổ bài của các đợt. Tiếp theo **U17: giao diện Atlat — thanh công cụ, chú giải, tìm kiếm và panel trên điện thoại**. Giữ camera/trục/zoom Earth Viewer ở giai đoạn tinh chỉnh cuối.
