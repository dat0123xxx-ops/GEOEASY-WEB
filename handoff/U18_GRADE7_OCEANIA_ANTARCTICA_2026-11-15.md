# GEOEASY U18 — Châu Đại Dương và châu Nam Cực, lớp 7 Bài 18–19

Ngày 15/11/2026, Asia/Bangkok. Nhánh `codex/u18-grade7-oceania-antarctica`, tiếp nối U17 ở Site v26, nguồn `3b1329a2708f97fdae7a176fa5b2dd7a3541a644` và commit hồ sơ `e5bfc8bd311159a79ac0be4cd6299d5e3e3d75a0`.

## Phát hành

Đã phát hành U18 thành Site **v27**, nguồn `e8b9228d91002bb2d4f7589a7db63d37067c5949`. Sites trả `succeeded`, deployment `appgdep_6af9a741d66c8191ba24b5e0aba0f7b3`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_efde917843c88191a509807f760fa2ae`. Đã đọc lại saved version: số 27 và SHA nguồn khớp. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu (owner/custom, một người dùng, không nhóm/editor/khách ngoài trước phát hành); backend private xác nhận triển khai.

Remote main trước đồng bộ khớp nguồn U17 v26 và là tổ tiên của bản mới; sau push xác nhận HEAD bằng SHA nguồn. Checkout sạch trước push/đóng gói. Archive 23707801 byte, 45 file, chỉ manifest/static từ cùng bản dựng; raw SHA-256 `f62b3bd5e771f80d8c4481641079f5a31d45e5a32454e97eebb161b46d73f299`, hash Sites `sha256:e8c6f7abe9490ae30131872ce545ec0e6ac3593220be3318f9be49d52369d7a6`. Helper Sites không có trong môi trường, dùng Git với credential mới cùng Site qua stdin ẩn/bộ nhớ và kiểm tra SHA trước/sau; không lưu credential trong mã/hồ sơ. Log bằng chứng chỉ chuẩn hoá khoảng trắng cuối dòng, log gốc giữ ở scratch. Commit hồ sơ sau phát hành chỉ thay tài liệu, không thay SHA ứng dụng. Phát hành kỹ thuật chưa thay nghiệm thu trình duyệt hoặc giáo viên duyệt.

## Nội dung và phạm vi

Cập nhật `geo7-b18`, `geo7-b19` ở Học chi tiết và Ghi nhớ nhanh. Giữ ID, tên mục chính/nhánh, thứ tự và số nhánh đã đối chiếu SGK học sinh. Mỗi bài có bốn mục chính; Bài 18 giữ ba nhánh tự nhiên, hai nhánh dân cư/lịch sử; Bài 19 giữ hai nhánh tự nhiên/tài nguyên.

- Bài 18: phân biệt lục địa với vùng đảo, ba miền địa hình, khí hậu phân hoá và sinh vật đặc sắc. Dân cư tập trung ở các dải đông/đông nam/tây nam, Can-bê-ra ở nội địa đông nam. Số 25,5 triệu người, khoảng 3 người/km² và 86% thành thị ghi rõ là Ô-xtrây-li-a năm 2020 theo SGK, không phải thống kê hiện tại hoặc toàn châu. Cư dân Aboriginal và đảo eo biển Torres có lịch sử trước thực dân hoá, gồm nhiều cộng đồng; 1901 là hình thành Liên bang. Thú mỏ vịt đẻ trứng, khác thú có túi. Sản xuất gắn cân đối nước, đất, sinh cảnh và điều kiện từng nơi.
- Bài 19: mốc thám hiểm, nghiên cứu hợp tác và phân biệt Hiệp ước kí 1/12/1959 với hiệu lực 1961. Giải thích vị trí, băng phủ, lạnh–khô–gió; không lặp khẳng định mọi nơi/mọi lúc dưới 0°C hoặc hoàn toàn không có sự sống. Tài nguyên gắn Điều 7 Nghị định thư bảo vệ môi trường: cấm hoạt động liên quan khoáng sản, trừ nghiên cứu khoa học. Kịch bản có thời hạn/điều kiện/bất định, các vùng có thể thay đổi khác nhau; tuyết tăng một nơi chưa xác định cân bằng băng toàn châu.
- Phân biệt băng lục địa, thềm băng, núi băng và băng biển theo nguồn gốc. Mất băng trên đất liền góp phần dâng biển; tác động trực tiếp của băng biển nổi tan nhỏ hơn nhiều, không diễn đạt tuyệt đối bằng 0. Giữ riêng diện tích, phạm vi có băng, độ dày và thể tích. So nhiều năm cùng mùa/vùng/đại lượng/phương pháp trước khi nhận xét dài hạn.

Thêm `grade7OceaniaAntarcticaLearning.ts`, đăng kí trong `visualLearning.ts`; dùng giao diện bài luyện U12:

1. Cân đối nước cùng mùa giả định: nguồn 100 nghìn m³, sinh hoạt 40, hệ sinh thái 20, còn tối đa 40 cho tưới. Kế hoạch 50 vượt 10; mô hình đã gộp tổn thất, các khoản không chồng lặp và không có nguồn bổ sung. Không coi thiết bị tiết kiệm là tự chứng minh giảm tổng lượng lấy hoặc đủ nước khi diện tích thay đổi.
2. Băng biển giả định hai năm A/B, trung bình tháng 2 lần lượt 3/2 và tháng 9 là 15/14 triệu km². So cùng tháng 9 chênh 1; trong năm A giữa tháng 2–9 chênh 12. Hai năm chưa xác định xu thế dài hạn, nguyên nhân, thể tích hoặc mức dâng biển. Nhãn nêu rõ đây là diện tích, khác extent, không phải quan trắc NSIDC thật.

Sửa lời giải và nguồn của 4 câu `g7-mcq-033`–`g7-mcq-036`, cụm `g7-case-07` và `g7-case-08`. Giữ toàn bộ đề, lựa chọn, nhận định, đáp án, đoạn dẫn, bảng và liên kết bài. Case07 giữ hai miền giả định diện tích 10 000 km²: mật độ V = 60, I = 5 người/km²; mưa và mật độ cùng cao hơn chưa chứng minh nguyên nhân duy nhất. Case08 giữ tháng 2 = 3, tháng 9 = 15 triệu km²: tỉ số 5, chênh 12; không suy băng lục địa, khối lượng hoặc xu thế. Không bổ sung năm cụ thể hay giả định cùng năm vào đoạn dẫn cũ. 54 cụm khác giữ nguyên.

## Nguồn và đối chiếu

Đã xem trực tiếp đủ 10 ảnh trang 156–165 của [SGK học sinh điện tử OLM](https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284), gồm bản đồ tự nhiên châu Đại Dương trang 157, khí hậu trang 159, đô thị năm 2020 trang 160, bản đồ Nam Cực trang 163, tự nhiên/tài nguyên trang 164 và kịch bản trang 165. Mã ấn bản `G1HH7U001h26` kế thừa lần đọc trang xuất bản trước; không nhận đã đọc lại trang xuất bản trong U18. Không đưa ảnh trang sách, bản đồ hoặc bảng nguyên bản vào tài nguyên Site.

Đọc lại nguồn cũ Geoscience Australia về lịch sử địa hình, Bureau of Meteorology về vùng khí hậu và nhân tố biển/núi/áp cao, Australian Antarctic Division về tích tụ tuyết, địa hình dưới băng, băng chảy/núi băng so với nước biển đóng băng. Dùng lại NASA Biomes và World Bank density từ đợt trước; không nhận đã đọc lại toàn bộ trong U18.

Thêm 8 hồ sơ nguồn đã đọc: Australian Museum về ba nhóm thú, AIATSIS về First Peoples, Antarctic Treaty Secretariat về Hiệp ước và Nghị định thư, NSIDC Quick Facts về loại băng/area/extent, NSIDC về băng biển và mực nước, Australian Antarctic Division về đáp ứng băng và thời tiết. URL, phần đọc, thời điểm, hash ảnh SGK và giới hạn lưu ở `evidence/u18-source-review.json`. Lời văn do GEOEASY biên soạn; chỉ liên kết, không sao chép ảnh/âm thanh/phim/biểu đồ.

Trang AAD về đáp ứng băng dùng dữ liệu AR5 cũ: chỉ dùng cơ chế định tính/bất định, không đưa tốc độ, số dự báo hoặc cân bằng vùng đó thành quan trắc hiện tại. Trang Ice sheets có các phần trăm/thickness/record không dùng. Đường `/about-antarctica/environment/climate-change/` không truy cập được; theo điều hướng chính thức tới đường weather-and-climate. Nguồn IPCC châu Á cũ không dùng để chứng minh nội dung Nam Cực mới. Giữ đề mục SGK nhưng diễn đạt các kết luận tự nhiên với điều kiện khoa học, không lặp số kỉ lục hoặc dự báo thiếu kịch bản.

## Kiểm tra thực tế

- TypeScript đạt. `npm test`: **191 đạt**, 0 lỗi, 0 bỏ qua; thêm 5 kiểm thử về mốc đề mục/trạng thái duyệt, cân đối nước, so băng cùng tháng, lời giải mật độ/diện tích và điều kiện trong bản nhanh.
- Build đạt; còn cảnh báo chunk lớn hơn 500 kB. Bốn tham chiếu file đầu vào của `dist/index.html` đều tồn tại. Không cài/thay phụ thuộc.
- Render React tĩnh 4 trạng thái bài, hai bài × hai chế độ: đủ văn bản/nhánh, nguồn, trạng thái chờ duyệt, bài luyện/bảng/lựa chọn, câu hỏi, ID duy nhất và đích mục lục.
- Render 6 thẻ ôn tập khi hiện lời giải: 4 trắc nghiệm, 2 cụm; đủ đề, lựa chọn/nhận định, bảng, lời giải, URL nguồn. Kiểm tra định dạng số Việt trong bảng (600.000/50.000), không nhầm với giá trị dữ liệu thô.
- Đối chiếu JSON trước đợt và Git: giữ 53 minh hoạ cũ, bài khác, câu/đáp án/dữ kiện, examScopes, baseline, UI U12, giao diện Atlat U17, route/schema, logo/tài nguyên, manifest, phụ thuộc và 3D/Earth Viewer.

Môi trường thiếu `cua_repl.js` và công cụ trình duyệt được hỗ trợ. Theo Sites, bỏ QA trình duyệt; không mở preview hoặc cài browser/điều khiển qua cách khác. SSR không chạy tương tác/tiêu điểm, bố cục 375 px/máy tính, lưu/khôi phục, Atlat, fullscreen hoặc 3D. Nội dung, minh hoạ và lời giải mới chờ giáo viên duyệt; hai bài tự trở về `in_review`, baseline không đổi.

Tổng sau U18: 196 mục, 340 trắc nghiệm, 56 cụm đúng–sai, **55 minh hoạ**, **162 provisional / 34 in_review**. Bài luyện mới thuộc minh hoạ, không tăng số câu ngân hàng.

## File và bước tiếp

Ứng dụng: `src/content/grades/grade7.json`, `grade7OceaniaAntarcticaLearning.ts`, `visualLearning.ts`. Kiểm thử: `grade7OceaniaAntarcticaLearning.test.ts`, `lessonData.test.ts`, `visualLearning.test.ts`. Bằng chứng: `handoff/evidence/geoeasy-u18-*`, `handoff/evidence/u18-*`.

Tiếp theo **U19: hai chủ đề chung lớp 7** (`geo7-chude-51`, `geo7-chude-do-thi`), giữ phân bổ của lịch 69 đợt. Camera/trục/zoom Earth Viewer vẫn ở giai đoạn tinh chỉnh cuối.
