# Hướng dẫn kỹ thuật GEOEASY

## Nguồn GitHub duy nhất — 03/12/2026

Người dùng đã chốt `dat0123xxx-ops/GEOEASY-WEB/main`; đọc [SOURCE_OF_TRUTH.md](../SOURCE_OF_TRUTH.md). Chỉ cập nhật GitHub vào kho gốc; bản sao `geoeasy-v01` giữ dự phòng trong khi chuyển Git connection của Worker Cloudflare. Worker giữ tên `geoeasy-v01`, cấu hình assets/SPA hiện có đã sẵn trong kho gốc. Việc đổi kết nối trong tài khoản Cloudflare chưa được xác nhận. Các mục áp dụng sửa ở cả hai kho bên dưới là lịch sử trước quyết định này.

## Cloudflare Workers — 03/12/2026

Đã bổ sung cấu hình assets-only `wrangler.jsonc` cho `geoeasy-v01` và cho phép script `workerd` trong pnpm. Đọc `CLOUDFLARE_DEPLOY_FIX_2026-12-03.md`. Build và dry-run Wrangler đạt ở kho gốc/bản sao; không suy dry-run thành xuất bản Cloudflare. Giao diện Sites v85 và học liệu giữ nguyên.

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

## 25/11 — U93–U95 đã phát hành v67

U93–U95 đã phát hành **v67**, source `74689bb70d0a963cfb9fc3862767119d12c78106`: địa hình3D/2D và đồng mức cùng lưới, chọn A–B/lát cắt/hai tuyến, bảng cự li–cao độ–độ dốc và phiếu lập luận có hai dữ kiện/phản biện. Ba mẫu giả định, phóng đại cao có nhãn; không là bản đồ tìm đường thực. **411 tests/typecheck/build đạt**, thêm11test. Thư viện có7mô hình/28bài liên kết. Xem `U93_U95_TERRAIN_MODEL_2026-11-25.md`, `LATEST_RELEASE.json` và checklist T01–T07.

Lộ trình mở rộng **9/24 bước =37,5% theo số bước**, gồm U87 chuẩn bị và8đợt tính năng; lý thuyết pilot vẫn6/21. Tiếp U96 nước/nguy cơ thiên tai. Giữ toàn bộ196bài/bank/Storage/Mono/GLB/solar65 và baseline duyệt; browser/GPU/touch/giáo viên/V1 chưa nghiệm thu, mốc03/12 không đổi. Các mục dưới giữ lịch sử.

## 25/11 — U92 đã phát hành v66

U92 đã phát hành **v66**, source `4f379521fc8ede815f63d6fd1bd170a895f76ffb`: L6 B14 đọc đồng mức/lát cắt, L7 B5 tự nhiên châu Á, L8 B2 địa hình Việt Nam. Viết lại21 summary/3 danh sách ghi nhớ, thêm6 câu tự giải thích, giữ7 đề mục/14 nhánh và nội dung chi tiết. Guide mở đúng minh họa/bản đồ châu Á, ba guide Mặt Trời cũ giữ liên kết. **400 tests/typecheck/build và6 trạng thái SSR đạt**. Xem `U92_TERRAIN_LEARNING_2026-11-25.md` và `LATEST_RELEASE.json`.

Lộ trình mở rộng **6/24 bước =25% theo số bước**, gồm U87 chuẩn bị và5 đợt tính năng;6/21 bài pilot đã tích hợp, vẫn chờ duyệt. Tiếp U93 mô hình địa hình–đồng mức, chưa dựng trong U92. Giữ solar playback/zoom v65,193 bài còn lại, bank/Storage/Mono/GLB; browser/giáo viên/V1 chưa nghiệm thu và mốc03/12 không đổi. Các mục dưới giữ lịch sử.

## 25/11 — tạm dừng/phát tiếp và tự quay, v65

Đã phát hành **v65**, source `50aeb06522db155a9d210215df0f0c8696201a65`: một nút **Tạm dừng / Phát tiếp** giữ nguyên vị trí; Trái Đất vừa đi quanh Mặt Trời vừa tự quay. Nút có biểu tượng và trạng thái riêng ngay trên khung. Tốc độ hai chuyển động là quy ước hiển thị, không giữ tỉ lệ ngày–năm thực tế. **398 tests/typecheck/build đạt**, 14 ca đích đạt với fixture CPU; browser/GPU/chạm chưa kiểm trực tiếp. Xem `SOLAR_PAUSE_RESUME_SPIN_2026-11-25.md` và `LATEST_RELEASE.json`.

Giữ zoom v64, hình học, bài/câu hỏi, Storage, Mono và địa cầu cũ. Lộ trình vẫn 5/24 bước =20,8% theo số bước; U92 chưa bắt đầu. V1 chưa nghiệm thu, các ca thực tế đang chờ và mốc 03/12 không đổi. Các mục bên dưới giữ lịch sử.

## 25/11 — quỹ đạo tự chạy và zoom, Site v64

Đã phát hành **v64**, source `3e410bc0cae700b17a3e2f199ec61a5fac5d4dbd`: Trái Đất tự chạy quanh quỹ đạo khi mở mô hình, nút Dừng/Chạy ngay trên khung, điều khiển ngày–đêm riêng; giảm chuyển động không tự chạy. Thêm Phóng to/Thu nhỏ và góc Xem Trái Đất gần hơn, camera theo quỹ đạo giữ zoom. **396 tests/typecheck/build đạt**, sáu ca đích đạt với fixture CPU; chưa kiểm browser/GPU/chạm thật. Xem `SOLAR_AUTOORBIT_ZOOM_2026-11-25.md` và `LATEST_RELEASE.json`.

Đây là chỉnh sửa theo yêu cầu, không mở U92 hoặc tăng số đợt: lộ trình mở rộng vẫn5/24=20,8% theo số bước. Giữ dữ liệu học/Storage/Mono/GLB/địa cầu cũ và các ca nghiệm thu đang chờ; V1 chưa chốt, mốc03/12 không đổi. Các mục bên dưới giữ lịch sử từng bản.

## U88–U91 — mô hình Trái Đất–Mặt Trời, v63

`solarLearning/solarGeometry.ts` dùng chung hình học cho Three.js, SVG và bảng; `solarSceneObjects.ts` sở hữu/dọn resource. `SolarScene.tsx` lazy, vẽ theo thay đổi, OrbitControls/nút/phím; `SolarLearningPage` xử lý chạy/dừng/từng bước/giảm chuyển động/fallback. `SolarInvestigation` giữ dự đoán và snapshot trong RAM phiên trang, kiểm giữ biến trước mở đối chiếu. Không thêm dependency hoặc Storage. `StudyGuide` tùy chọn cho ba bài, builder/outline/lesson engine dùng cùng ID; không đưa câu tự kiểm vào thi.

U88–U91 đã phát hành **v63**, source `51124d119af1028934e8550e23b65f917b13375f`: ba bài tóm tắt/sáu câu tự kiểm, mô hình Trái Đất–Mặt Trời 3D/2D ngày đêm–mùa và hoạt động dự đoán–thử–giải thích. **393 tests/typecheck/build/SSR đạt**; 196 mục/340 MCQ/56 cụm/196 minh họa và dữ liệu tiến độ giữ nguyên. Mới 6 mục thư viện/26 bài liên kết. Lộ trình mở rộng 5/24 bước =20,8% theo số bước (U87 chuẩn bị +4 đợt tính năng), chưa là nghiệm thu. Xem `U88_U91_SOLAR_LEARNING_2026-11-25.md` và `LATEST_RELEASE.json`.

72 tệp gói khớp bản dựng từ commit sạch; native xác nhận version/source/deployment/file count. Kiểm CPU/React/SSR không thay browser/GPU. Người dùng giao trực tiếp U88–U91 nên bốn đợt được đưa lên web ngay; ghi chú tính năng sau V1 bên dưới là lịch sử đối với nhóm này. U92 tiếp địa hình/đọc bản đồ khi được giao. Mốc 03/12 không đổi: Q28 Đang kiểm, 32 ca V1 khác chưa bắt đầu, 6 phép đo U72 chờ; S01–S08 của mô hình mới chưa chạy browser/GPU. Giữ bằng chứng người dùng v61, 196 in_review/baseline và calibration unverified; U69 vẫn đã nghiệm thu 69/69=100%. Các mục cũ bên dưới giữ lịch sử.

## U86 phản hồi địa cầu — v62, 25/11/2026

EarthViewer lưu message và tone (success/warning/info); dùng token giao diện và icon tương ứng. Logic lưu/fullscreen không đổi. 381 tests/typecheck/build đạt; ba test mới chạy lưu/cancel của UI thật với Storage/DOM/runtime fixture, một test mới cho thông tin giảm chuyển động; không browser/WebGL. Source `eff7049da4a3154916ea15275b4aebd1ab2f1813`, artifact từ commit sạch 66 file/65 hash output. Xem `U86_GLOBE_FEEDBACK_2026-11-25.md` và `LATEST_RELEASE.json` cho metadata native. Hồ sơ nghiệm thu của người dùng v61 giữ riêng; các mục dưới là lịch sử.

## U86 — mốc tái lập v61, 24/11/2026

Không đổi ứng dụng. Build tại worktree tách biệt đúng source `093a3e33ea53af38b63cd073fb3c24bf7e4119e6`; dependency symlink tạm đã gỡ, worktree sạch.65hash build +hosting manifest khớp gói cục bộ đã dùng deploy v61; native xác nhận source/deployment/count, không hash archive tải lại.377tests/typecheck/SSR/bank0errors và JSbudgets đạt. Xem `evidence/u86-v1-2026-11-24/reproducibility.json`, validation và `V1_OPERATIONS_2026-11-24.md`. Tài liệu GitHub có thể đi trước source live mà ứng dụng vẫn khớp; không tạo Site version vì chỉ thay hồ sơ. Browser/thiết bị/calibration vẫn riêng.

## U77 — hướng dẫn và fullscreen địa cầu, 24/11/2026

`EarthViewer.tsx` dùng ModalDialog cho hướng dẫn theo yêu cầu; bỏ timer/hide mobile. Fullscreen try/catch, so sánh đúng container và xử lý API thiếu. Đóng tọa độ focus canvas; card cho chữ co và chú giải14px/nút44px. Năm test React với EarthRuntime/DOM/ref/fullscreen/timer fixture không là renderer/native modal. Giữ engine/GLB/calibration/Storage và nguồn CC BY. v61/377tests đạt; tiếp U86 V1 hồi quy/bàn giao, không chạy backlog U78–U85.

## U76 — Atlat search và focus panel, 24/11/2026

`G01Search.tsx` focus input trước khi commit trạng thái đóng vì onFocus có thể mở kết quả. `G01MapWorkspace.tsx` dùng cờ cancelled để bỏ frame cũ và focus nút gọi với preventScroll:false khi đóng panel. `g01.workspace.css` chừa scroll-margin cho header/fullscreen và input/select1rem ở<=639px. Không thay MapPage/preset/tile/index/backlink/Storage. Bốn test React/ref/RAF không là browser/Leaflet/375px thực. v60/372tests đạt; tiếp U77 V1.

## U75 — callback Reveal, 24/11/2026

`Reveal.tsx` dùng cờ disposed của effect và revealed của component để bỏ callback đã xếp hàng sau focus/cleanup/giảm chuyển động. Callback đóng đúng observer của effect; cleanup không can thiệp observer mới. Nếu constructor/observe ném lỗi, hiện nội dung ngay và dọn observer. Bốn test React với observer fixture cố tình phát sau disconnect; chưa là browser/perceptual motion. Giữ CSS/duration/Mono/FeedbackContext/learning cues. v59/368tests đạt; tiếp U76 V1.

## U74 — mục lục và nguồn, 24/11/2026

`LessonEngine.tsx` dùng onBlur của native details để đóng mục lục mobile khi relatedTarget là Node ngoài disclosure; không trả focus khi Tab ra. Esc/chọn mục/đổi desktop giữ logic cũ. `lessonLayout.css` thêm scroll-margin cho control trong cột đọc, scroll-padding trong mục lục; nguồn dùng14px/summary44px và chevron theo open. Hai test React fixture/CSS-empty-loader kiểm handler và ref; không thay kiểm keyboard/layout browser. Giữ ID/hash, kiến thức và Storage. v58/364tests đạt; tiếp U75 V1 chuyển động có mục đích.

## U73 — lớp và tìm bài, 24/11/2026

`HomePage.tsx` dùng chủ đề từ `GRADE_POSTER_THEMES` cho chú thích ngoài poster và aria-describedby; tranh/type bên trong không đổi. `monoInterface.css` tăng chữ chức năng và cho hàng kết quả tìm kiếm wrap/ngắt token dài. `GradePage.tsx` dùng một `clearSearch` cho ba nút: xóa query và focus ref input với preventScroll; input có visible label và mô tả thông báo kết quả. Giữ thuật toán lọc và route. Hai hồi quy React node mock không thay thử layout/focus trong browser. Đã phát hành v57; tiếp U74.

## U72 — kiểm cache/vòng đời, 24/11/2026

`sharedResource.ts` lưu progress gần nhất của lượt đang chờ và replay cho subscriber mới; retry mới không dùng progress của lượt lỗi. Giữ ownership cache GLB và các khóa lưu. `EarthRuntime.lifecycle.test.ts` bundle runtime thật, thay renderer/transport/event/RAF bằng fixture CPU riêng; không import test harness từ ứng dụng hoặc dùng nó như số đo browser/GPU. Xem `U72_3D_LIFECYCLE_2026-11-24.md`; số đo thiết bị thật còn chờ.

## U71 — luồng dữ liệu theo lớp, 24/11/2026

`gradeContentLoader.ts` dùng dynamic import riêng cho bảy bank; không import `learningContent.ts` hoặc `lessonData.ts` từ route runtime. `lessonBuilder.ts` nhận bank; `lessonLoader.ts` dùng cho bài đọc/followup. Facade đồng bộ cũ phục vụ kiểm toán và test. `ReviewLoader` bootstrap snapshot một lần, còn `ReviewSession` giữ state/clock khi tải lớp mới; validator, bankVersion và Storage schema cũ giữ nguyên. Có thể thử lại hoặc quay về nội dung đã mở khi tải lớp khác thất bại. Đọc `U71_GRADE_LOADING_2026-11-24.md` và chạy các hồi quy async khi đổi luồng này.

## Mốc hiện hành 24/11/2026

U69 đã được chủ sở hữu nghiệm thu trên v53, ghi ở `ACCEPTANCE_U69_2026-11-24.json`;các ghi chú chờ U69 bên dưới là lịch sử. Bản sửa tiếp theo dùng `earthSceneInteractions.ts` cho momentum và gesture của EarthScene; đăng ký/dọn pointermove/cancel/lostcapture cùng runtime. GLB EarthRuntime giữ nguyên. Kiểm thử tương tác dùng OrbitControls thật trong CPU, không chứng nhận thao tác WebGL/cảm ứng mới.

Đây là ứng dụng React/Vite chạy ở trình duyệt, dùng TypeScript, Tailwind, Three.js, Leaflet và React Router. File `package.json` khai báo `pnpm@11.25.0`; dùng lockfile để lặp lại bộ phụ thuộc.

## U69 — bản chờ nghiệm thu, ngày18/11/2026

Layout có `RouteErrorBoundary` quanh Outlet để giữ shell và phục hồi lỗi tải/render; không xóa dữ liệu. Skip link đứng đầu DOM. Header đóng menu khi focus rời vùng. `ModalDialog` dùng native dialog.showModal/cancel và trả focus; thông tin,hiệu chỉnh,chú giải địa cầu dùng chung. Toolbar địa cầu hai cột44px; canvas nhận phím xoay theo camera,+/− vàHome,chỉ khi focus đúngcanvas vàkhông Ctrl/Alt/Meta.

U69 đã có bản duyệt v51 nhưng chưa chốt nghiệmthu desktop/375px,bàn phím/dialog/tile/WebGL/thiết bị thật do thiếu cua_repl.js.331tests/typecheck/build/SSR/HTML/tính màu đạt;không thay những phép thử trực tiếp. Tiếp U69,xem `U69_SYSTEM_ACCEPTANCE_2026-11-18.md`;giữ68/69,unverified vàbaseline duyệt.

## Mốc U67–U68, ngày 18/11/2026

Earth Viewer tách vòng đời WebGL sang `EarthRuntime.ts`; các phép fit/zoom/điều hướng/pixel/frame nằm trong `earthViewerMath.ts`. Offset mặc định +90°, direction +1, root Bắc +Y; GLB/UV đã đối chiếu nhưng trạng thái vẫn `unverified` đến khi nghiệm thu renderer. Khóa mới `geoeasy_globe_calibration_v1` chỉ lưu hiệu chỉnh cá nhân; không thay khóa tiến độ/ôn tập hoặc cấp trạng thái verified.

`createSharedResource` dùng chung một lần tải/giải mã GLB và cho phép thử lại sau lỗi. Geometry/material/texture gốc do cache sở hữu; không dispose chúng theo mỗi viewer. Runtime dispose renderer, lưới/ghim, observer, listener và RAF; chặn gắn scene sau khi viewer đã đóng. DPR tối đa1,5/vùng đệm tối đa2triệu pixel; pause khi ẩn/ngoài viewport, tôn trọng giảm chuyển động.

Trang lớp dùng `visualLearningIndex.json` để tránh tải toàn bộ đặc tả chỉ cho badge. Khi thêm/bớt minh họa, chạy `node --import tsx scripts/refresh-visual-index.ts`; kiểm thử đối chiếu ID sẽ bắt chỉ mục cũ. Atlat/địa cầu dùng metadata danh mục cho backlink. Trang bài/ôn vẫn tải toàn bộ bank; GLB gốc22,67MB giữ nguyên. Báo cáo đo byte và giới hạn tại `U67_U68_EARTH_PERFORMANCE_2026-11-18.md`; chưa có số đo FPS/LCP/thiết bị yếu.

TypeScript loại `handoff` là snapshot nghiên cứu lịch sử khỏi phạm vi ứng dụng; vẫn kiểm `src`, script và test. U69 là bước tiếp theo, chưa thực hiện.

## Lệnh làm việc

```sh
npx --yes pnpm@11.25.0 install --frozen-lockfile
npm run typecheck
npm test
npm run build
npm run dev
```

Vite dev mặc định cổng 3000. Có thể xem thư mục build sau khi cài phụ thuộc và build.

```sh
npm run preview -- --host 127.0.0.1 --port 4173
```

`npm run lint` hiện cũng gọi TypeScript. Các phép kiểm tra bàn giao dùng `typecheck`, `test`, `build`.

## Bản đồ mã nguồn

| Phần | File hoặc thư mục |
| --- | --- |
| Route | `src/App.tsx` |
| Trang chủ | `src/features/home/HomePage.tsx`, `ExplorePreview.tsx` |
| Giao diện | `src/index.css`, `src/components/layout`, `src/components/ui` |
| Danh mục | `src/content/curriculumData.ts`, `src/utils/curriculum.ts` |
| Nội dung và ngân hàng | `src/content/grades/grade6.json` đến `grade12.json` |
| Chỉ mục số lượng | `src/content/contentIndex.json`, `contentIndex.ts` |
| Kết nối nội dung với trang | `src/content/lessonData.ts`, `learningContent.ts` |
| Duyệt phiên bản | `src/content/lessonApproval.ts`, `lessonApprovalBaseline.json` |
| Lesson Engine | `src/features/lessons/engine` |
| Minh họa | `src/content/visualLearning.ts`, `grade6VisualLearning.ts`, `grade6MapSkills.ts`, `src/features/lessons/visuals` |
| Atlat G01 | `src/features/atlas/maps/G01` |
| Earth Viewer | `src/features/earth3d` |
| Bốn mô-đun 3D | `src/features/earthSystems3d`, `src/content/earthSystems.ts` |
| Khí áp, gió mùa | `src/content/atmosphere.ts`, `src/utils/atmosphere.ts`, `weatherScenes.ts`, `WeatherLearning.tsx` |
| Kiến tạo | `src/content/tectonicProcesses.ts`, `src/utils/tectonicProcesses.ts`, `tectonicScenes.ts` |
| Ôn tập | `src/features/review`, `src/utils/review.ts` |
| Tiến độ | `src/utils/learningProgress.ts`, `sectionNavigation.ts` |
| Phiên 3D | `src/utils/earthLearningSession.ts`, `useEarthSession.ts` |
| Tài nguyên | `public/assets/geoeasy`, `public/data` nếu có theo kiểm kê |

## Các tuyến chính

| Tuyến | Chức năng |
| --- | --- |
| `/` | Trang chủ |
| `/cap-hoc/thcs`, `/cap-hoc/thpt` | Cấp học |
| `/lop/6` đến `/lop/12` | Danh mục |
| `/lop/:grade/:lessonId` | Bài học |
| `/bai-hoc/:lessonId` | Đường tắt vào bài |
| `/on-tap` | Ôn tập, tự kiểm tra |
| `/atlat`, `/atlat/g01` | Bản đồ G01 |
| `/atlat/lo-trinh` | Trang lộ trình Atlat |
| `/trai-dat-3d` | Earth Viewer |
| `/thu-vien-3d` | Thư viện 3D |
| `/mo-hinh-3d/trai-dat` | Mô-đun cấu tạo, các quyển, kiến tạo, khí quyển |

Một ví dụ mở bài là `/lop/6/geo6-b14`. Đọc query string trong từng tính năng để giữ preset hoặc đường quay lại.

## Dữ liệu và duyệt

Danh mục có mã ổn định. Bank của mỗi lớp gồm `sources`, `lessons`, `mcq`, `caseStudies` và `examScopes`. `lessonData.ts` xây dữ liệu cho Lesson Engine.

`lessonApproval.ts` so sánh phiên bản bài với dấu trong baseline. Dấu này phục vụ quản lí phiên bản tạm duyệt. Khi chỉnh bài, phép so sánh tự đưa văn bản mới sang chờ duyệt. Cập nhật baseline theo quyết định duyệt có ghi lại.

Khi thêm hoặc thay bài, kiểm tra cả `curriculumData.ts`, bank, chỉ mục số lượng, phạm vi đề, các liên kết đề mục, bài trước/sau và tiến độ. Hãy tái sử dụng hàm đọc dữ liệu của dự án.

## Thứ tự CSS khi khởi động

`src/main.tsx` phải import `src/index.css` trước `App` và mọi module có stylesheet. Tailwind cần đăng ký `theme → base → components → utilities` trước khi CSS tính năng mở layer `components`; nếu thứ tự đảo, reset `base` có thể xoá cỡ heading và padding của toàn giao diện. Giữ CSS của loading/error boundary; sửa thứ tự bootstrap thay vì dùng `!important` để bù từng chỗ.

`npm test` có guard build production trong bộ nhớ, đọc stylesheet từ entry HTML và kiểm thứ tự đăng ký layer lần đầu. Khi đổi cách nhập CSS, kiểm build mới; SSR markup hoặc việc class tồn tại trong CSS không chứng minh cascade đúng. Xem `HOTFIX_CSS_LAYER_ORDER_2026-11-16.md` và `evidence/css-layer-fix`.

## Bộ nhớ trình duyệt

- Tiến độ dùng localStorage, khóa chính `geoeasy_learning_progress_v1`.
- Lượt ôn và lịch sử ôn dùng localStorage trong `review.ts`.
- Chế độ đọc dùng `geoeasy_learning_mode_pref`.
- Giao diện, giảm chuyển động và cấu hình G01 có khóa riêng.
- Phiên tương tác 3D dùng sessionStorage qua `earthLearningSession.ts`.
- Phiếu ghi nháp trong `Grade6StudyExercise.tsx` dùng state của trang.

Các định dạng lưu có kiểm thử về khôi phục và tương thích. Khi thay đổi schema, xử lí dữ liệu cũ và trường hợp dữ liệu hỏng hoặc bộ nhớ bị hạn chế.

## Tài nguyên và kết nối

Mô hình hiện dùng đường dẫn `/assets/geoeasy/earth.glb`. Logo cũng nằm trong thư mục này. Nguồn GLB Supabase từng được dùng trong lịch sử; cấu hình hiện tại trỏ vào tài nguyên đóng gói.

Tile G01 dùng các URL Esri trong `g01.sources.ts`. Dữ liệu địa lí và ranh giới mảng cùng metadata nguồn nằm trong mã và các tài nguyên đi kèm. Giữ ghi công nguồn và đối chiếu điều kiện sử dụng khi thay hoặc phân phối học liệu.

Mẫu môi trường AI Studio còn có tên GEMINI_API_KEY và APP_URL. Luồng GEOEASY đã kiểm tra chạy bằng dữ liệu tĩnh và tài nguyên hiện có. Nếu sau này bổ sung tính năng API, thiết kế việc cấp khóa ở môi trường chạy phù hợp.

## Cập nhật website đang dùng

`.openai/hosting.json` giữ Site `appgprj_6aeec6a1ed588191b4da481f7385b56e` và thư mục tĩnh `dist`.

Trong môi trường có công cụ Sites, đọc hướng dẫn hiện hành của Sites, xác nhận Site và quyền truy cập, lấy thông tin kết nối mới, đồng bộ đúng source commit và build, rồi lưu hoặc triển khai theo yêu cầu người dùng. Mã nguồn và bản dựng cần cùng một commit khi phát hành.

Lịch sử Git đi kèm hỗ trợ làm việc cục bộ. Khả năng cập nhật Site phụ thuộc các kết nối đã được cấp trong môi trường Codex mới. Định danh Site được ghi lại; quyền kết nối được lấy khi cần sử dụng.

## Những điều cần lưu ý khi tái lập

- Giữ `pnpm-lock.yaml` trong các lần cài. Chọn nâng phiên bản phụ thuộc trong một đợt có kiểm thử.
- Mốc này được kiểm tra trên Linux với Node v24.22.1. Windows cần được thử tại máy đích khi tiếp nhận.
- Vite báo một số chunk trên 500 kB và cảnh báo `__dirname` liên quan config loader. Các cảnh báo này được ghi trong log build.
- Script `clean` dùng lệnh shell `rm`; hướng dẫn bắt đầu dùng các lệnh cài, test, build và dev.
- Với môi trường kiểm tra web có công cụ trình duyệt được hỗ trợ, dùng công cụ đó và lưu bằng chứng của phạm vi đã thử.
