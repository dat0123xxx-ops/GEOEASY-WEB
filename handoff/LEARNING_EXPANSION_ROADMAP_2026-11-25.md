# GEOEASY — lộ trình mở rộng học liệu và tư duy phản biện

## 26/11 — bộ duyệt U110 đã sẵn sàng, chờ căn cứ chốt U109–U110

Theo yêu cầu hoàn thành mở rộng đến 100%, đã rà **21/21 bài, 51 đề mục, 79 nhánh, 42 câu tự kiểm**, render cả hai chế độ thành 42 trạng thái đạt và kiểm 12 ca khoa học trên CPU. Đã tạo **U110_PILOT_REVIEW_2026-11-26.html** chứa toàn bộ nội dung/nguồn/giới hạn, rubric và sáu phiếu chuyển giao; phiếu duyệt 21 bài gắn revision/hash và mẫu bằng chứng trước–sau. Xem `U110_ACCEPTANCE_REPORT_2026-11-26.md` và `evidence/u110-pilot-acceptance-2026-11-26/acceptance-gates.json`. Các biểu mẫu chưa có kết quả thực tế; script tạo gói không được ghi đè dữ liệu người duyệt/học sinh.

**Giữ web v73/source `8b8edba0e921c162856aa8564667d60543aaed87`**, không đổi app, không chạy lại build/450tests hoặc phát hành bản web chỉ cho hồ sơ. 94 hash bản dựng vẫn khớp; native v73/source/archive đã đối chiếu. U110 đã hoàn tất chuẩn bị độc lập, **chưa nghiệm thu**: 48 dòng thiết bị U109 và 21 phiếu duyệt bài còn trống; chưa có bài làm trước–sau thực tế. Câu hỏi Solar trên điện thoại trước vẫn chờ, đã hỏi thêm kết quả duyệt bộ 21 bài đúng vai trò. Tool desktop/control/viewer vẫn chưa được cung cấp; không suy browser từ SSR/CPU. Tiến độ đã chốt **22/24 = 91,7%**, chưa tự ghi 24/24; U69 accepted, V1/hiệu chuẩn/học thuật/mốc03Dec giữ nguyên, chưa mở thêm175bài. Các mục dưới giữ lịch sử.

[Mở bộ duyệt 21 bài](U110_PILOT_REVIEW_2026-11-26.html).

## 26/11 — U109 đang thực hiện, bản sửa kỹ thuật v73

Đã phát hành **v73**, mã nguồn `8b8edba0e921c162856aa8564667d60543aaed87`: lỗi import/render của khung 3D chuyển về bản 2D và giữ điều khiển/ghi chép của bốn mô hình; thử lại dùng lượt lazy mới. Tách metadata tag/Solar giúp trang lớp giảm từ 137.158 xuống 134.307 byte gzip9, trở lại ngân sách 135.000; đủ 33 bài/42 liên kết giữ nguyên. **450 kiểm thử, typecheck và build đạt**, hai kiểm thử mới; tám trạng thái SSR kiểm nhãn/ID đạt, ba ngân sách mã đạt. Đây là kiểm artifact/CPU, chưa là số đo tải/GPU hoặc bàn phím thật. Xem `U109_MODEL_RESILIENCE_2026-11-26.md` và `LATEST_RELEASE.json`.

**U109 chưa hoàn tất**, lộ trình giữ **22/24 = 91,7% theo số bước**, pilot 21 bài/42 câu tự kiểm. Đã chuẩn bị `U109_DEVICE_CHECKS_2026-11-26.csv` gồm 48 dòng chưa chạy và `U109_MANUAL_GUIDE_2026-11-26.md`; đã hỏi kết quả thử Solar trên điện thoại v73, đang chờ dữ kiện. Cloud desktop enabled/unknown nhưng phiên chat không cung cấp control/viewer tool; không tự điều khiển bằng đường khác hoặc gán SSR thành browser. Giữ 371 file cũ được bảo vệ, toàn bộ 196 bài/bank/Storage/GLB/science/baseline và worksheet cũ; U69 accepted, V1 chưa chốt, calibration unverified/196in_review và mốc 03/12 không đổi. Tiếp phép thử thực tế U109, rồi U110; các mục bên dưới là lịch sử.

## 26/11 — tag 3D trên bài học, v72

Đã phát hành **v72**, mã nguồn `8036fe24187ba485b112d90db132a155785f6819`, theo yêu cầu gắn tag giống mẫu Địa cầu 3D. Danh sách lớp 6–12 có **33 bài với 42 tag và 42 nút mở**, đủ 9 mô hình hiện có; tám bài có nhiều mô hình giữ đủ lựa chọn. Đọc liên kết từ thư viện, mở đúng mô hình/chế độ và giữ đường quay lại bài; không tự gắn nhãn cho bài chưa có mô hình. Cụm tag/nút xuống dòng, nút tối thiểu 44 px và giữ Mono/sáng–tối. **448 kiểm thử, typecheck và build đạt**, hai kiểm thử mới. Xem `LESSON_3D_TAGS_2026-11-26.md` và `LATEST_RELEASE.json`.

Đây là tinh chỉnh giao diện riêng, **giữ tiến độ 22/24 = 91,7% theo số bước**, pilot 21 bài/42 câu tự kiểm; U109/U110 chưa triển khai. 374 file cũ được bảo vệ và toàn bộ 196 bài, ngân hàng câu hỏi, mô hình/animation, Storage, GLB, baseline không đổi. Kiểm hiển thị 375 px/sáng–tối, chạm, bàn phím và vùng bấm trên trình duyệt thật còn chờ; các ca nghiệm thu cũ giữ trạng thái/bằng chứng. U69 đã nghiệm thu, V1 chưa chốt; 196 bài `in_review`, calibration `unverified`, mốc 03/12 giữ nguyên. Các mục bên dưới là lịch sử.

## 26/11 — U108 đã phát hành v71

Đã phát hành **v71**, mã nguồn `cf1a7764045bb8bb3832e9046c521acf94e86ae1`: ba bài L7 B17, L11 B3 và L12 B31 có tóm tắt/ghi nhớ và sáu câu tự kiểm; hoạt động **Tự làm và chuyển giao** có ba cặp phiếu dữ kiện giả định. Hai bài làm được chốt riêng trước khi mở hướng đối chiếu; mức hỗ trợ, nhận xét giáo viên và tự sửa ghi riêng, chưa có chấm điểm tự động. **446 kiểm thử, typecheck và build đạt**, gồm ba kiểm thử mới. Xem `U108_TRANSFER_2026-11-26.md`, `LATEST_RELEASE.json` và checklist `U108_MANUAL_QA_2026-11-26.csv`.

Lộ trình mở rộng đạt **22/24 bước = 91,7% theo số bước**, gồm một chuẩn bị và 21 đợt tính năng; pilot **21/21 bài, 42 câu tự kiểm**, 4/4 mô hình ưu tiên đã triển khai. Tiếp U109 kiểm thiết bị/khả năng tiếp cận/tải, rồi U110 nghiệm thu pilot có bằng chứng. Giữ 193 bài khác, body/cấu trúc ba bài, ngân hàng câu hỏi, mô hình/animation v70, Storage, Mono, GLB và baseline; 359 file cũ được bảo vệ không đổi. 196 bài vẫn `in_review`, calibration `unverified`. C01–C08 và các ca V1/thiết bị/giáo viên còn chờ; chưa xác nhận độ khó chuẩn hoá hoặc hiệu quả học tập. U69 đã nghiệm thu và mốc 03/12 giữ nguyên; các mục bên dưới là lịch sử.

## 25/11 — Blender và animation, v70

Đã phát hành **v70**, mã nguồn `e410e4d5594ff686e2be0c7a83849769e6987951`, theo yêu cầu nạp Blender Skills và tinh chỉnh chuyển động/giao diện của cả 9 mô hình. Mô hình tự phát theo thiết lập giảm chuyển động; có nút Phát tiếp/Tạm dừng và phím Space trong khung 3D, tạm dừng khi thao tác hoặc ẩn trang. Cảnh nước/gió cập nhật đối tượng sẵn có; cảnh kiến tạo/cột khí giảm dựng lại hình học; trạng thái phiên được lưu theo khoảng 750 ms. Blender CPU đã tạo normal map 59 KB và ảnh kiểm vật liệu. **443 kiểm thử, typecheck và build đạt**, gồm 8 kiểm thử mới. Đã nạp 94 skill tham khảo, tổng danh mục cục bộ 110 mục; xem báo cáo `BLENDER_ANIMATION_2026-11-25.md`, hồ sơ `BLENDER_SKILL_INTEGRATION_2026-11-25.md` và `LATEST_RELEASE.json`.

Đợt tinh chỉnh này **giữ tiến độ 21/24 bước = 87,5%**; lý thuyết pilot vẫn 18/21 bài, 4/4 mô hình ưu tiên đã triển khai. Các bước kế tiếp là U108–U110. Toàn bộ 196 bài và 342 file được bảo vệ giữ nguyên, gồm ngân hàng câu hỏi, toán học mô hình, GLB và baseline duyệt; 196 bài vẫn `in_review`, calibration vẫn `unverified`. M01–M12 cùng các ca V1/thiết bị/giáo viên còn chờ. Kiểm thử CPU và ảnh Blender chưa xác nhận WebGL/cảm ứng/hiệu năng trên thiết bị thật. Mốc 03/12 không đổi; các mục bên dưới giữ lịch sử.

## 25/11 — U100–U107 đã phát hành v69

U100–U107 đã phát hành **v69**, source`4ab3b6a382a28c5127fb83f0b296f3388079ff8c`:8bài khí hậu/dân cư–kinh tế được bổ sung53summary/8guide/16selfChecks; gió vượt núi3D/2D, A/B một biến và kiểm lời giải thích; phòng thực hành thám tử dữ liệu/chuỗi cung ứng/kiểm nguồn WB. **435tests/typecheck/build đạt**,13test mới. Thư viện9mô hình/33bài;18guide/36câu tự kiểm. Xem `U100_U107_CLIMATE_REASONING_2026-11-25.md`, `LATEST_RELEASE.json`, checklist O01–O08/R01–R07.

Lộ trình mở rộng **21/24bước=87,5% theo số bước**,20đợt tính năng+U87chuẩn bị; lý thuyết pilot18/21,4/4mô hình ưu tiên triển khai. TiếpU108ba bài cuối/chuyển giao, U109thiết bị/accessibility/tải, U110nghiệmthu pilot. Giữ188bài khác, mọi body/nguồn/bank/Storage/Mono/mô hình cũ/GLB/baseline;196in_review và calibrationunverified. Browser/GPU/touch/giáo viên/V1 chưa nghiệm thu,03/12 không đổi. Các mục dưới giữ lịch sử.

## 25/11 — U96–U99 đã phát hành v68

U96–U99 đã phát hành **v68**, source `b7764301f0f62ef885b705df3fe834e6a7b20cee`:4bài nước/nguy cơ thiên tai có tóm tắt và8câu tự kiểm; mô hình lưu vực3D/2D, cân bằng nước8bước, phép thử A/B một biến và hội đồng3giải pháp với ngân sách giả định. **422tests/typecheck/build đạt**, thêm11test;19ca đích cuối đạt. Thư viện8mô hình/31bài liên kết;10guide/20câu tự kiểm. Xem `U96_U99_WATER_LEARNING_2026-11-25.md`, `LATEST_RELEASE.json`, checklist W01–W08.

Lộ trình mở rộng **13/24bước=54,2% theo số bước**, gồm U87chuẩn bị và12đợt tính năng; lý thuyết pilot10/21,3/4mô hình ưu tiên. TiếpU100 khí hậu/địa hình. Giữ192bài khác, toàn bộ body/nguồn/bank/Storage/Mono/solar/GLB/baseline;196in_review và calibrationunverified. Browser/GPU/touch/giáo viên/V1 chưa nghiệm thu; mốc03/12 không đổi. Các mục dưới giữ lịch sử.

## 25/11 — U93–U95 đã phát hành v67

U93–U95 đã phát hành **v67**, source `74689bb70d0a963cfb9fc3862767119d12c78106`: địa hình3D/2D và đồng mức cùng lưới, chọn A–B/lát cắt/hai tuyến, bảng cự li–cao độ–độ dốc và phiếu lập luận có hai dữ kiện/phản biện. Ba mẫu giả định, phóng đại cao có nhãn; không là bản đồ tìm đường thực. **411 tests/typecheck/build đạt**, thêm11test. Thư viện có7mô hình/28bài liên kết. Xem `U93_U95_TERRAIN_MODEL_2026-11-25.md`, `LATEST_RELEASE.json` và checklist T01–T07.

Lộ trình mở rộng **9/24 bước =37,5% theo số bước**, gồm U87 chuẩn bị và8đợt tính năng; lý thuyết pilot vẫn6/21. Tiếp U96 nước/nguy cơ thiên tai. Giữ toàn bộ196bài/bank/Storage/Mono/GLB/solar65 và baseline duyệt; browser/GPU/touch/giáo viên/V1 chưa nghiệm thu, mốc03/12 không đổi. Các mục dưới giữ lịch sử.

## 25/11 — U92 đã phát hành v66

U92 đã phát hành **v66**, source `4f379521fc8ede815f63d6fd1bd170a895f76ffb`: L6 B14 đọc đồng mức/lát cắt, L7 B5 tự nhiên châu Á, L8 B2 địa hình Việt Nam. Viết lại21 summary/3 danh sách ghi nhớ, thêm6 câu tự giải thích, giữ7 đề mục/14 nhánh và nội dung chi tiết. Guide mở đúng minh họa/bản đồ châu Á, ba guide Mặt Trời cũ giữ liên kết. **400 tests/typecheck/build và6 trạng thái SSR đạt**. Xem `U92_TERRAIN_LEARNING_2026-11-25.md` và `LATEST_RELEASE.json`.

Lộ trình mở rộng **6/24 bước =25% theo số bước**, gồm U87 chuẩn bị và5 đợt tính năng;6/21 bài pilot đã tích hợp, vẫn chờ duyệt. Tiếp U93 mô hình địa hình–đồng mức, chưa dựng trong U92. Giữ solar playback/zoom v65,193 bài còn lại, bank/Storage/Mono/GLB; browser/giáo viên/V1 chưa nghiệm thu và mốc03/12 không đổi. Các mục dưới giữ lịch sử.

## Chỉnh mô hình theo phản hồi — v64

Đã phát hành **v64**, source `3e410bc0cae700b17a3e2f199ec61a5fac5d4dbd`: Trái Đất tự chạy quanh quỹ đạo khi mở mô hình, nút Dừng/Chạy ngay trên khung, điều khiển ngày–đêm riêng; giảm chuyển động không tự chạy. Thêm Phóng to/Thu nhỏ và góc Xem Trái Đất gần hơn, camera theo quỹ đạo giữ zoom. **396 tests/typecheck/build đạt**, sáu ca đích đạt với fixture CPU; chưa kiểm browser/GPU/chạm thật. Xem `SOLAR_AUTOORBIT_ZOOM_2026-11-25.md` và `LATEST_RELEASE.json`.

Tiến độ giữ5/24 bước; U88–U91 phát hành lần đầu ởv63, phần còn lại của lộ trình không đổi.

**Ngày 25/11/2026 — U87 chuẩn bị và U88–U91 đã triển khai, phát hành Site v63.** Người dùng giao “tiến hành từ U88 đến U91”, thay ưu tiên tính năng sau V1 cho riêng bốn đợt. Giữ mốc bàn giao 03/12 và các ca nghiệm thu V1 đang chờ; U92+ vẫn theo lịch sau V1 trừ khi được giao sớm.

**5/24 bước = 20,8% theo số bước**: một bước chuẩn bị, bốn đợt tính năng đã phát hành; không phải tỷ lệ nghiệm thu hoặc khối lượng toàn dự án. Chuỗi gốc U01–U69 vẫn 69/69 =100% đã nghiệm thu.

U88 áp dụng 15 tóm tắt/3 danh sách ghi nhớ, điểm dễ nhầm và sáu câu tự kiểm cho L6 B7, L6 B8, L10 B5. U89–90 thêm cảnh Trái Đất–Mặt Trời dùng chung cho ngày đêm/mùa, sơ đồ 2D và bảng hai bán cầu. U91 có dự đoán, hai lượt dữ kiện bất biến, giữ biến và tự giải thích trước đối chiếu. Thư viện có 6 mục/26 bài liên kết. 393 tests/typecheck/build/SSR đạt; browser/GPU và học thuật chưa nghiệm thu. Xem [báo cáo U88–U91](U88_U91_SOLAR_LEARNING_2026-11-25.md).

U87 giữ 21 brief/51 đề mục/79 nhánh/42 câu tự kiểm và bốn đặc tả mô hình. Bước tiếp U92: tóm tắt địa hình và đọc bản đồ cho L6 B14, L7 B5, L8 B2. Q28 Đang kiểm, 32 ca V1 khác chưa bắt đầu, sáu phép đo thiết bị chờ; không suy hiệu quả tư duy phản biện từ kiểm phần mềm.

## 1. Căn cứ hiện tại và cách chọn việc

- Mốc lập đề xuất v62 có 5 mục: Cấu tạo Trái Đất, Các quyển tự nhiên, Các mảng kiến tạo, Khí áp & gió mùa, Địa cầu & tọa độ; liên kết 23 bài khác nhau.
- 196 mục đã có minh họa. Tự quay (`earth_rotation`), quỹ đạo (`earth_orbit`), lát cắt (`relief_profile`), chuỗi sản xuất và cơ cấu ngành đã có bản tương tác; ưu tiên nâng đúng khoảng trống quan sát và suy luận.
- Học chi tiết và Ghi nhớ nhanh đã tồn tại, lấy từ cùng bank. Nâng chất lượng `takeaways`, `topic.summary`, `subtopic.summary`; giữ mã và đề mục.
- Chọn 21 bài pilot đủ cả 7 khối. Bốn mô hình ưu tiên chia thành hai đợt kỹ thuật mỗi mô hình. Nội dung dân cư–kinh tế dùng biểu đồ và mạng liên kết tương tác, có thể dùng sa bàn 2.5D khi giúp so sánh phương án.

## 2. Các mô hình nên làm

| Ưu tiên | Mô hình | Bài tiêu biểu | Phần cần bổ sung | Câu hỏi học sinh phải giải thích |
| --- | --- | --- | --- | --- |
| P1 | Trái Đất–Mặt Trời: ngày đêm và mùa | L6 B7, L6 B8, L10 B5 | Đổi thời gian, mốc quỹ đạo và độ nghiêng; theo dõi hai bán cầu và một điểm quan sát. | Trong cùng quỹ đạo mô phỏng, đổi độ nghiêng sẽ làm bằng chứng về mùa thay đổi thế nào? |
| P1 | Địa hình–đường đồng mức–lát cắt | L6 B14, L7 B5, L8 B2, L10 B3 | Xoay địa hình, bật đồng mức, chọn A–B và đọc hai tuyến theo mục tiêu cho trước. | Một tuyến ngắn hơn có đủ để kết luận là lựa chọn phù hợp hơn trong tình huống này? |
| P1 | Lưu vực sông, thấm và dòng chảy | L6 B19, L6 B20, L8 B6, L9 B15, L10 B11, L12 B31 | Giữ cùng trận mưa và địa hình, so hai mặt phủ/độ ẩm đất; đọc bảng và đường diễn biến. | Kết quả hai lượt thử đủ để kết luận điều gì và còn thiếu điều kiện nào? |
| P1 | Gió vượt núi, mưa địa hình và hiệu ứng phơn | L6 B16, L7 B1, L7 B5, L8 B4, L10 B9, L12 B2, L12 B3 | Đổi nguồn ẩm, hướng gió và địa hình; xem các bước đi lên/ngưng tụ/đi xuống theo giả định. | Thông tin về hướng gió đã đủ giải thích chênh lệch mưa giữa hai sườn chưa? |
| P2 | Karst, hang động và nước ngầm | L6 B11, L6 B13, L6 B20, L8 B2, L10 B7 | Mặt cắt đá vôi, nước thấm và hòa tan; quy ước thời gian địa chất. | Quan sát hang động có cho biết toàn bộ đường đi của nước ngầm không? |
| P2 | Xói mòn, vận chuyển và bồi tụ châu thổ | L6 B20, geo8-chude-64, L9 B19, L12 B31 | Đổi dòng nước và lượng vật liệu trong cảnh giả định, đối chiếu bồi/xói. | Bồi tụ ở một vị trí có chứng minh toàn vùng châu thổ đang mở rộng không? |

P1 là phạm vi pilot U87–U110. P2 là ứng viên sau pilot, chưa đặt mã hay ngày triển khai; phải tìm nguồn, xác định mức giản lược và được duyệt trước. Cảnh thiên tai, mặt phủ, ngân sách và đường đi dùng dữ kiện học tập; bản mô phỏng không hiển thị như dự báo địa phương.

Mô hình ngày đêm/mùa cần giữ đúng hướng trục trong năm và phân biệt hai cách đo góc nghiêng. Nguồn khoa học: [NASA — What Causes the Seasons?](https://spaceplace.nasa.gov/seasons/en/). Địa hình 2D và 3D cần khớp đường đồng mức: [USGS — Topographic Mapping](https://www.usgs.gov/educational-resources/topographic-mapping). Lưu vực phải xét mưa, đất, mặt phủ và địa hình: [USGS — Surface Runoff](https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle). Mô hình gió vượt núi cần điều kiện độ ẩm và dòng khí, tham khảo [WMO International Cloud Atlas](https://cloudatlas.wmo.int/en/orographic-influences-on-the-windward-side.html). Các nguồn này hỗ trợ cơ chế; thông số mô hình cụ thể cần đối chiếu tiếp khi triển khai.

## 3. Mẫu lý thuyết cô đọng

Mỗi bài có khung đọc nhanh: **3–5 ý cốt lõi → một quan hệ cần hiểu → một điểm hay nhầm → hai câu tự kiểm → mở mô hình hoặc dữ liệu đúng bài**. Từng đề mục giữ 1–2 câu ngắn và mọi điều kiện, đơn vị, thời điểm cần thiết. Giữ phần mở rộng và nguồn trong cùng bài; nội dung dài được mở theo nhu cầu. Bài thực hành dùng nhiệm vụ, dữ kiện, bước làm và tiêu chí kiểm kết quả.

Các mẫu dưới ghi ý tưởng khi lập đề xuất; phần ba bài ngày đêm/mùa đã tích hợp U88, nội dung còn chờ duyệt học thuật.

### Mẫu lớp 6 Bài 8 — Trái Đất quanh Mặt Trời

- Trái Đất đi quanh Mặt Trời theo quỹ đạo elip gần tròn, một vòng khoảng 365 ngày 6 giờ.
- Trục giữ hướng gần như không đổi trong năm, nghiêng khoảng 66,5° với mặt phẳng quỹ đạo, tương đương 23,5° với phương vuông góc mặt phẳng đó.
- Chuyển động quanh Mặt Trời và trục nghiêng làm góc chiếu, thời gian chiếu sáng thay đổi; hai bán cầu có mùa trái ngược.
- Bốn mùa rõ ở đới ôn hòa; Xích đạo có độ dài ngày gần 12 giờ quanh năm, chênh lệch ngày đêm theo mùa tăng khi xa Xích đạo.

**Điểm cần tránh nhầm:** khoảng cách gần/xa Mặt Trời không giải thích nguyên nhân chính của mùa. **Tự kiểm:** Tháng 6, vùng ôn hòa ở hai bán cầu nhận điều kiện chiếu sáng khác nhau ra sao? Nếu trục không nghiêng trong quỹ đạo tròn giản lược, bằng chứng về mùa thay đổi thế nào? Dùng mô hình để kiểm câu trả lời, rồi ghi giới hạn của kết luận. Căn cứ: văn bản `geo6-b08` hiện có và NASA; giữ các nhánh đề mục đầy đủ khi đưa vào bài.

### Mẫu lớp 12 Bài 11 — Chuyển dịch cơ cấu kinh tế

- Xem cơ cấu theo ngành, thành phần kinh tế và lãnh thổ; ba mặt có quan hệ với nhau.
- Tỉ trọng = giá trị bộ phận / tổng cùng năm × 100%; chênh lệch hai tỉ trọng tính bằng điểm phần trăm.
- Muốn kết luận quy mô tăng hay giảm, cần đọc thêm giá trị tuyệt đối; muốn xét tăng trưởng thực, cần hệ giá phù hợp.
- Khi đọc cơ cấu GDP trong bài, giữ riêng thuế sản phẩm trừ trợ cấp sản phẩm và kiểm năm, đơn vị, địa giới.

**Tình huống giả định:** tổng tăng từ 100 lên 200 đơn vị, một ngành giảm tỉ trọng từ 30% xuống 20%. Giá trị ngành tăng từ 30 lên 40 đơn vị; chưa thể dùng hai tỉ trọng để nói ngành suy giảm hoặc kết luận tăng trưởng thực. **Tự kiểm:** tỉ trọng thay đổi bao nhiêu điểm phần trăm? Cần dữ kiện nào để nói về tăng trưởng thực? Đây là thẻ đọc chỉ tiêu của bài; các ý về vai trò, nguyên nhân, thành phần và lãnh thổ tiếp tục nằm ở những đề mục tương ứng.

## 4. Bốn mẫu hoạt động tư duy phản biện

| Mẫu hoạt động | Học sinh thực hiện | Hình thức phù hợp |
| --- | --- | --- |
| Dự đoán–thử–giải thích–sửa kết luận | Dự đoán mùa ở bán cầu Nam, kiểm bằng mô hình, rồi giải thích điều đã khiến em đổi hoặc giữ kết luận. | Mô hình 3D + bảng kết quả và phiếu ngắn |
| Thám tử dữ liệu | Một ngành giảm tỉ trọng nhưng tăng giá trị tuyệt đối: nhận định nào còn đứng vững khi xem bảng gốc? | Biểu đồ/bảng 2D hiện có, thêm câu hỏi kiểm chứng |
| Hội đồng lựa chọn phương án | Chọn giải pháp giữ nước trong ngân sách giả định, nêu hai bằng chứng và một hạn chế. | Lưu vực hoặc mạng chuỗi cung ứng/sa bàn 2.5D nếu có ích |
| Bàn kiểm chứng nguồn và lập luận | Hai bảng khác năm hoặc địa giới đưa ra kết luận khác nhau; em cần kiểm gì trước khi lựa chọn nhận định? | Hai thẻ nguồn + kết luận/bằng chứng/giải thích |

Luồng dùng chung: dự đoán hoặc nêu nhận định trước → chọn bằng chứng/thử nghiệm → giải thích → xem thông tin trái chiều → giữ hoặc sửa kết luận và nêu lý do. Gợi ý mở theo nhu cầu trong luyện tập; đề thi giữ quy tắc hiện có. Câu hỏi mở có mẫu tự kiểm và rubric, chưa thêm chatbot hoặc dịch vụ chấm tự động.

Thiết kế này tham khảo thực hành lập luận từ bằng chứng của [NGSS Appendix F](https://www.nationalacademies.org/read/18290/chapter/12) và việc gắn lập kế hoạch, tự theo dõi, tự đánh giá vào bài học của [EEF](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition). Đây là định hướng thiết kế; chưa có kết quả đánh giá hiệu quả của các tính năng mới trên học sinh GEOEASY.

| Khối | Mức hỗ trợ đề xuất |
| --- | --- |
| 6–7 | Một biến, hai tình huống, câu ngắn; nêu một bằng chứng và điền mẫu câu trước khi viết tự do. |
| 8–9 | Kiểm nhiều yếu tố qua từng phép thử có giữ biến; nêu hai bằng chứng, dữ kiện thiếu và nhóm chịu ảnh hưởng. |
| 10–12 | So nguồn và giả thuyết; kiểm chỉ tiêu, năm, phạm vi; bàn về nhân quả, bất định và đánh đổi; làm bài chuyển giao. |

## 5. Lộ trình chi tiết 24 đợt

Mỗi đợt có bản web để xem khi đã thay ứng dụng, kiểm đúng phần ảnh hưởng và ghi giới hạn. Kế hoạch hiện chưa gắn lịch hoàn tất mới; bắt đầu tính năng sau khi V1 được nghiệm thu. Có thể chia nhỏ tiếp một đợt có nhiều lỗi hoặc thiếu nguồn; không dùng số đợt để suy phần trăm khối lượng.

### Chặng A — Chuẩn bị

| Đợt | Kết quả nhỏ cần giao | Điều kiện chốt |
| --- | --- | --- |
| **U87 — Chuẩn bài học ngắn và ma trận mô hình** | Chốt mẫu Ghi nhớ nhanh, ánh xạ mục tiêu–mô hình–câu hỏi, kịch bản quan sát và rubric; chọn 21 bài mẫu. | Giữ đủ đề mục SGK; mỗi mô hình có câu hỏi cần giải quyết, nguồn, giới hạn và bản 2D tương đương; không đổi baseline duyệt. |

### Chặng B — Ngày đêm và mùa

| Đợt | Kết quả nhỏ cần giao | Điều kiện chốt |
| --- | --- | --- |
| **U88 — Lý thuyết ngắn: ngày đêm và mùa** | Ba bản tóm tắt theo cùng mẫu, có liên kết dữ liệu với Học chi tiết; một bản ngắn lớp 6 và mức mở rộng lớp 10. | Giữ các điều kiện trục nghiêng, góc tham chiếu, hướng nhìn và vĩ độ; lịch, giờ Mặt Trời và giờ khu vực phân biệt rõ. |
| **U89 — 3D Trái Đất–Mặt Trời: tự quay** | Điểm quan sát, vùng sáng/tối, nút từng bước và thanh thời gian; đồng bộ mô tả văn bản/2D. | Chiếu sáng, hướng quay và vị trí điểm nhất quán; không gộp giờ Mặt Trời với múi giờ pháp định; điều khiển bằng phím/chạm. |
| **U90 — 3D Trái Đất–Mặt Trời: mùa** | Thêm quỹ đạo, trục giữ hướng, hai bán cầu và so sánh góc chiếu/độ dài ngày; một cảnh dùng chung với U89. | Góc 23,5° đo với phương vuông góc mặt phẳng quỹ đạo, tương đương 66,5° với mặt phẳng; ghi thời gian/kích thước quy ước và phạm vi giản lược. |
| **U91 — Dự đoán–thử–giải thích: mùa** | Phiếu dự đoán trước khi chạy, hai tình huống đối chiếu, bằng chứng và sửa kết luận; mẫu hoạt động điều tra dùng lại. | Giữ biến khác khi thử độ nghiêng; có câu hỏi chuyển sang bán cầu khác; gợi ý theo yêu cầu và lời giải sau bước tự giải thích. |

### Chặng C — Địa hình và tư duy không gian

| Đợt | Kết quả nhỏ cần giao | Điều kiện chốt |
| --- | --- | --- |
| **U92 — Lý thuyết ngắn: địa hình và đọc bản đồ** | Ba bản tóm tắt, quy tắc đọc đồng mức/lát cắt và ví dụ địa hình đúng lớp. | Giữ chú giải, đơn vị, khoảng cao đều và giới hạn của mô hình giả định; nội dung tự nhiên châu Á/Việt Nam đúng phạm vi. |
| **U93 — 3D địa hình và đường đồng mức** | Địa hình sinh từ cùng dữ liệu độ cao; chế độ nhìn đứng, xoay và lớp đường đồng mức. | Đường đồng mức khớp bề mặt; đơn vị và mức phóng đại cao ghi rõ; bản 2D đọc được khi không có WebGL. |
| **U94 — Lát cắt và so sánh tuyến đường** | Chọn lát cắt A–B, đọc cao độ và so sánh hai tuyến theo tiêu chí cho trước. | Bề mặt, lát cắt và bảng cao độ khớp cùng dữ liệu; chiều dài/độ dốc không suy từ nét vẽ trên màn hình. |
| **U95 — Lập luận bằng bằng chứng địa hình** | Hoạt động chọn tuyến, viện dẫn hai điểm dữ liệu và phản biện một lựa chọn; mở rộng mẫu U91. | Nêu mục tiêu rõ: ngắn nhất hay ít dốc; chấp nhận lựa chọn có lập luận phù hợp mục tiêu, chỉ ra dữ kiện còn thiếu. |

### Chặng D — Nước và lựa chọn giải pháp

| Đợt | Kết quả nhỏ cần giao | Điều kiện chốt |
| --- | --- | --- |
| **U96 — Lý thuyết ngắn: nước và nguy cơ thiên tai** | Bốn bản tóm tắt; liên kết vòng tuần hoàn, lưu vực và chế độ nước theo đúng mức lớp. | Giữ yếu tố mưa, lưu vực, thấm, địa hình và bối cảnh mùa; không suy một lịch lũ cho mọi hệ thống sông. |
| **U97 — 3D lưu vực sông và hướng dòng chảy** | Lưu vực giả định, đường phân thủy, mưa và luồng nước; nối lại mô-đun Các quyển đang có. | Hướng chảy phù hợp độ cao; ghi mô hình học tập/đơn vị/thời gian; không dựng lại toàn bộ mô-đun Các quyển. |
| **U98 — Thử nghiệm thấm và dòng chảy** | So sánh mặt phủ, độ ẩm ban đầu và giữ nước; mỗi lượt đối chiếu thay một biến, hiện bảng kết quả. | Có cân bằng lượng nước theo giả định đã công bố; không dùng một hệ số cho mọi điều kiện; kết quả giả định không hiển thị như dự báo lũ thực tế. |
| **U99 — Hội đồng lựa chọn giải pháp giữ nước** | Ba phương án với ngân sách giả định, lợi ích và hạn chế; học sinh chọn, dẫn bằng chứng và cân nhắc nhóm chịu tác động. | Chi phí và tiêu chí được công bố; chấm chất lượng lập luận, không khóa một lựa chọn đúng cho mọi mục tiêu; có lời giải mẫu nhiều hướng. |

### Chặng E — Khí hậu và kiểm chứng nguyên nhân

| Đợt | Kết quả nhỏ cần giao | Điều kiện chốt |
| --- | --- | --- |
| **U100 — Lý thuyết ngắn: gió và địa hình** | Bốn bản tóm tắt, giữ quan hệ hướng gió–sườn–độ ẩm và phân hóa khí hậu. | Đọc cùng gió theo mùa, nguồn ẩm và vị trí; ví dụ khác lớp dùng cùng cơ chế nhưng không tráo phạm vi bài. |
| **U101 — 3D không khí vượt núi** | Mặt cắt núi, luồng khí và các bước đi lên/đi xuống, nối mô-đun Khí áp & gió mùa. | Đánh dấu sườn theo hướng gió; phân biệt chuyển động khí với cảnh mây; mô tả định tính và giả định khoa học được duyệt trước. |
| **U102 — Đối chiếu nguồn ẩm và đổi hướng gió** | Hai tình huống nguồn ẩm/độ cao/hướng gió và số đọc theo thời điểm; THPT có phần mở rộng có nguồn. | Không mặc định mọi sườn đón gió đều mưa hoặc sườn khuất luôn khô; số liệu mô hình ghi là giả định; không gán suất giảm nhiệt cố định cho mọi khối khí. |
| **U103 — Kiểm chứng hai lời giải thích khí hậu** | So sánh hai nhận định, chọn phép thử và thông tin bổ sung; dùng lại phiếu dự đoán/bằng chứng. | Đổi tình huống mà vẫn kiểm đúng cơ chế; có đáp án chưa đủ dữ kiện khi phù hợp; nguồn thực địa và dữ liệu do mô hình sinh được phân biệt. |

### Chặng F — Dữ liệu, kinh tế và phản biện

| Đợt | Kết quả nhỏ cần giao | Điều kiện chốt |
| --- | --- | --- |
| **U104 — Lý thuyết ngắn: dân cư và kinh tế** | Bốn bản tóm tắt và công cụ đọc chỉ tiêu, năm, phạm vi, mẫu số; nối minh họa mật độ/chuỗi sản xuất/cơ cấu hiện có. | Giữ phân biệt quy mô, bình quân, tỉ trọng, tăng trưởng, hệ giá; không coi một chỉ tiêu là đủ kết luận mức sống. |
| **U105 — Thám tử dữ liệu** | Hoạt động 2D nhận xét biểu đồ, kiểm mẫu số/trục/đơn vị và so giá trị tuyệt đối với tỉ trọng. | Bảng gốc luôn xem được; mỗi nhận định có bằng chứng; không mặc định mọi trục không bắt đầu từ 0 đều sai; gắn bài gốc. |
| **U106 — Phương án chuỗi cung ứng** | Mở rộng production_chain hiện có bằng hai kịch bản gián đoạn/đa dạng nguồn và tiêu chí chi phí–ổn định. | Giữ dữ kiện cùng phạm vi/đơn vị; học sinh nêu điều kiện đánh đổi; sơ đồ mạng không buộc tải 3D. |
| **U107 — Bàn kiểm chứng nguồn và lập luận** | Hai thẻ nguồn có xuất xứ/năm/phạm vi; học sinh viết kết luận–bằng chứng–giải thích và dữ kiện cần kiểm tiếp. | Nguồn được đối chiếu; không tạo trích dẫn giả; câu trả lời mở dùng rubric tự kiểm/giáo viên, chưa tự chấm NLP hoặc gán năng lực lâu dài. |

### Chặng G — Chuyển giao và nghiệm thu pilot

| Đợt | Kết quả nhỏ cần giao | Điều kiện chốt |
| --- | --- | --- |
| **U108 — Bài chuyển giao và ba bản tóm tắt cuối pilot** | Hoàn tất 21 bài mẫu; thêm bài lập luận ở bối cảnh mới và phiếu trước/sau có độ khó tương đương. | Không chấm thuộc lời giải cũ; có lượt tự làm và phản hồi giáo viên; phân biệt chất lượng phần mềm với kết quả học tập. |
| **U109 — Thiết bị, khả năng tiếp cận và tải mô hình** | Đo tải lạnh/mở lại/ẩn tab/rời trang, kiểm sáng/tối/375 px/phím/chạm và bản 2D của cả bốn mô hình. | Số đo gắn thiết bị/browser/mạng/cache; không hồi quy tuyến cũ/Storage/GLB; không dùng CPU/SSR thay phép thử GPU. |
| **U110 — Nghiệm thu pilot và quyết định mở rộng** | Báo cáo bốn mô hình, 21 bài và bốn mẫu hoạt động tư duy; sửa lỗi, giáo viên duyệt và công bố phần được nghiệm thu. | Giữ bằng chứng trước/sau, nội dung/nguồn/giới hạn/khả năng dùng; chỉ lập tiếp nhóm bài mới khi pilot đủ điều kiện, chưa tuyên bố hiệu quả học tập đại trà. |

## 6. Danh sách bài lý thuyết pilot

| Đợt | Bài hiện có |
| --- | --- |
| U88 | `geo6-b07` — Chuyển động tự quay quanh trục của Trái Đất và hệ quả<br>`geo6-b08` — Chuyển động của Trái Đất quanh Mặt Trời và hệ quả<br>`geo10-b05` — Hệ quả địa lí các chuyển động của Trái Đất |
| U92 | `geo6-b14` — Thực hành: Đọc lược đồ địa hình tỉ lệ lớn và lát cắt địa hình đơn giản<br>`geo7-b05` — Vị trí địa lí, đặc điểm tự nhiên Châu Á<br>`geo8-b02` — Địa hình Việt Nam |
| U96 | `geo6-b19` — Thủy quyển và vòng tuần hoàn lớn của nước<br>`geo8-b06` — Thủy văn Việt Nam<br>`geo9-b15` — Thực hành: Tìm hiểu vấn đề phòng chống thiên tai và ứng phó với biến đổi khí hậu ở vùng Bắc Trung Bộ<br>`geo10-b11` — Thủy quyển, nước trên lục địa |
| U100 | `geo7-b01` — Vị trí địa lí, đặc điểm tự nhiên châu Âu<br>`geo8-b04` — Khí hậu Việt Nam<br>`geo10-b09` — Khí quyển, các yếu tố khí hậu<br>`geo12-b03` — Sự phân hoá đa dạng của thiên nhiên |
| U104 | `geo9-b02` — Phân bố dân cư và các loại hình quần cư<br>`geo11-b01` — Sự khác biệt về trình độ phát triển kinh tế – xã hội của các nhóm nước<br>`geo11-b02` — Toàn cầu hoá và khu vực hoá kinh tế<br>`geo12-b11` — Chuyển dịch cơ cấu kinh tế |
| U108 | `geo7-b17` — Đặc điểm dân cư, xã hội Trung và Nam Mĩ, khai thác, sử dụng và bảo vệ rừng A-ma-dôn<br>`geo11-b03` — Thực hành: Tìm hiểu về cơ hội và thách thức của toàn cầu hoá và khu vực hoá kinh tế<br>`geo12-b31` — Sử dụng hợp lí tự nhiên để phát triển kinh tế ở Đồng bằng sông Cửu Long |

**21 mục pilot / 196 mục**; còn 175 mục mở rộng sau khi mẫu được đánh giá. Chia tiếp thành cụm 3–5 bài và ưu tiên ngộ nhận/lỗi học tập quan sát được; đặt mã đợt theo phạm vi được giao. 24 đợt này chưa bao phủ việc biên soạn lại toàn bộ lý thuyết 196 mục. U78–U84 vẫn là đề xuất tăng câu hỏi theo khối, có thể ghép phiên duyệt với các bài liên quan mà giữ riêng đầu ra; U85 sao lưu vẫn giữ trong backlog.

## 7. Tiêu chí nghiệm thu và đánh giá học tập

- **Nội dung:** mỗi hoạt động có mục tiêu gắn bài/đề mục, nguồn và giới hạn; tóm tắt khớp bản chi tiết; các nội dung mới chờ duyệt và không tự thay baseline học thuật hoặc hiệu chuẩn địa cầu.
- **Tương tác:** biến thay đổi có đơn vị/phạm vi, hai lần thử so sánh được, dữ liệu và hình khớp nhau; có đặt lại, bước đơn, bàn phím và bản 2D/văn bản.
- **Hiệu năng:** tải riêng từng mô hình, ưu tiên hình học gọn và thư viện sẵn; đo bằng thiết bị/browser/mạng/cache cụ thể, kiểm rời trang/ẩn tab/mở lại. Giữ các luồng cũ và phong cách Mono.
- **Học tập:** rubric gồm kết luận đúng phạm vi, bằng chứng phù hợp, giải thích/giới hạn và khả năng xử lí phản chứng/sửa kết luận. Mỗi tiêu chí 0 chưa thể hiện/sai / 1 một phần / 2 đầy đủ, phù hợp; mức hỗ trợ ghi riêng theo quan sát. Áp dụng cho bài làm cụ thể.
- **Đánh giá pilot:** có bài trước/sau tương đương và bài chuyển giao khác bối cảnh, ghi mức dùng gợi ý và phản hồi giáo viên/học sinh. Số lần mở mô hình hoặc tỉ lệ chọn đúng một câu không đủ để chốt hiệu quả học tập đại trà.

## 8. Dùng skill vào đúng chặng

- **Ponytail Full / review:** U87–U110 khi có công việc kỹ thuật; đọc caller, dùng lại cấu trúc hiện có, sửa đủ phạm vi và kiểm hồi quy. Audit/debt dùng cho vấn đề cụ thể.
- **UI UX Pro Max + design-system + ui-styling + brand + Mono reference:** công cụ điều khiển mô hình, nhịp đọc ngắn, biểu đồ và phiếu lập luận; giữ token, logo, phông, màu ý nghĩa và giảm chuyển động.
- **Socratic tutor:** chỉ tham khảo mẫu câu dự đoán/giải thích/phản ví dụ khi soạn hoạt động; không kích hoạt một phiên gia sư, diagnostic hoặc hệ mastery cho người dùng hay học sinh từ yêu cầu lập kế hoạch này.
- **Sites:** khi thực hiện và phát hành thay đổi ứng dụng; giữ cùng Site/audience, kiểm source–build–phiên bản. U88–U91 đã dùng để phát hành v63; những phiên chỉ đổi hồ sơ không tạo bản web mới.

## 9. Thứ tự tiếp sau v63

U87 đã chuẩn bị xong; U88–U91 đã triển khai và phát hành v63 theo yêu cầu mới. U92 phát hành v66; U93–U95 cũng đã phát hành v67. Tiếp U96–U99 về nước và lựa chọn giải pháp; mặc định giữ lịch sau V1 cho phần còn lại. Hai mô hình đầu cho phép kiểm cách hỏi trước khi làm mô hình nước/khí hậu phức tạp hơn. Sau phản hồi pilot đầu mới tiếp U96–U107; U108–U110 chốt chất lượng và quyết định mở rộng. Mốc 03/12 và nghiệm thu V1 theo dõi độc lập, chưa được tự chốt từ việc phát hành tính năng.

Bản cấu trúc máy đọc: `LEARNING_EXPANSION_ROADMAP_2026-11-25.json`. Danh mục, ID và nguồn đầu vào được lập từ v62; bản thực hiện v63 chỉ đổi nội dung của ba bài trong phạm vi U88. Worksheet nghiệm thu V1 và dữ liệu người dùng giữ nguyên.
