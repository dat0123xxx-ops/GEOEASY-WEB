# Mở GEOEASY trong Codex

## 01/01/2027 · v118 · Khởi tạo 9 lớp trống

Xem README và `classroom/seed.mjs` để biết danh sách. Bản công khai kiểm tra dữ liệu cũ qua `classroom/upgrade.mjs`. Bộ hồ sơ và đề v117 chỉ còn trong dữ liệu kiểm thử. Giữ nguyên lớp đã tạo ở các lần mở tiếp theo. Không dùng lại tài khoản hay dữ liệu của máy chủ riêng.

## 30/12/2026 · v117 · Đồng bộ giao diện lớp học

Xem README để thử hai vai trên `/lop-cua-em`. Bản công khai tiếp tục dùng cấu hình web tĩnh. Lớp mẫu dùng `classroom/browser.mjs`, `classroom/local.mjs` và quy tắc lớp học dùng chung. Mọi dữ liệu mẫu ở trong trình duyệt. Giữ tách biệt dữ liệu và cấu hình máy chủ riêng khi đồng bộ các phiên bản sau.

Đã kiểm tra cục bộ 703 bài kiểm thử, kiểu dữ liệu và bản dựng. Đã thử tạo 9 lớp, đổi vai, xem đề PDF, lưu câu trả lời qua lần tải lại trang và mở danh sách chấm liên tiếp. Đối chiếu phiên bản thực tế bằng mã commit trong `/release.json` và lượt chạy GitHub Actions tương ứng.

## 23/12 — ghi chú phiên bản và đồng bộ GitHub

Sites v105 đã phát hành. GitHub main đã nhận đầy đủ mã; CI51336738974 đạt621tests/typecheck/build/releasecheck. Website Cloudflare cũ hiện404, chưa xác nhận đã triển khai; xem `handoff/evidence/release-notes-2026-12-23/github-sync.json`.

Thêm trang `/cap-nhat` cùng liên kết ghi chú ở chân trang; giữ bố cục các trang học. Người dùng đã giao đồng bộ nguồn hiện có lên `GEOEASY-WEB/main`, bao gồm các cập nhật v101–v105. Xem `handoff/RELEASE_NOTES_2026-12-23.md`, evidence và `handoff/LATEST_RELEASE.json` để phân biệt kết quả xuất bản Sites, push/CI GitHub và trạng thái website Cloudflare thực tế.

## 23/12 — câu hỏi và phản hồi học tập

Đã triển khai bước 2–3 theo yêu cầu, giữ bố cục trang. Biên tập 43 câu tại bảy bài mẫu lớp 6–12, thêm bảy cụm dữ kiện/28 nhận định; gợi ý theo lựa chọn, mở/ẩn lời giải, luyện lại câu sai và giữ kín đáp án khi thi. Đọc `handoff/QUESTION_FEEDBACK_2026-12-23.md` và `handoff/LATEST_RELEASE.json` để xem kiểm tra và biên nhận phát hành thực tế.

## 21/12 — Lý thuyết Edus cho lớp 6–12

Đã rà 196 mục, cập nhật 191 mục và gắn 190 nguồn Edus tương ứng; biên soạn/bổ sung 146 nút, thêm 168 câu Cách nhớ cho học sinh. Giữ cấu trúc SGK, câu hỏi/đáp án và học liệu. 611 kiểm thử và TypeScript đạt; đã thử tương tác trên Chrome preview. Đọc `handoff/EDUS_STUDENT_REVIEW_2026-12-21.md` và `handoff/LATEST_RELEASE.json` để xem phạm vi, giới hạn và biên nhận phát hành. CD3 lớp9 vẫn phân biệt với học liệu bổ trợ; nội dung chưa thay phê duyệt giáo viên.

## Lý thuyết ôn tập có cấu trúc, v100

Đã phát hành **Sites v100**, source `4778528ce71b8057368ebef41844fdbb80bebf97`, native succeeded; GitHub CI48532310630 đạt. Rà196bài, chỉnh/tổchức114bài;144phần thân bài và129nút nhóm đọc.4308→4465ý,max42từ; giữ543đềmục/645nhánh vàcácnhánhSGKsâu,refresh7signaturecùngindices. Làmrõkhíápchuẩn,cung–cầu,trữlượngcóthểkhaitrácvàFDItheonguồn; thêm4nguồnprimary vàchỉnh1noteOECD. Đốichiếu20mẫu nguồn cóscope, khôngcoilà nghiệmthu toànbộ.620tests/typecheck/build/releasecheck/CI/3ngânsáchđạt;588tệpngoàiphạmvi giữ. Gói222file/33.496.251byte, build sạch220file;HTTP22paths/7gradechunkskhớphash. Đọc `handoff/THEORY_REVIEW_2026-12-09.md` vàevidence. Giữcâu hỏi/đápántrắcnghiệm/sốliệu/nguồncũtrừdeltađượcgiao, địagiới/ảnh/3D/mèo/Storage; khôngtựchốtV1/U109U110/22of24/196in_review/calibration/Cloudflare/teacherDeviceQA.

## 09/12 — rà văn phong bài học, v99

Đã phát hành **Sites v99**, source `8b7867e390c6a05569a3bae04879f8284522e6d9`, native succeeded; GitHub CI48232067521 đạt. Rà đủ196bài, sửa188bài;340ý trong299phần lýthuyết được viết lại, đồng bộbody/keyIdeas/groups vàaudio. Giữ543đềmục/645nhánh/4308ý, max44từ; refresh12signaturephâncấp giữchỉsố/heading/source. Giữnguyênmọicâu hỏi/đápántrắcnghiệm/sốliệu/nguồn/địagiới, khôngđưa lại họcnhanh.617tests/typecheck/build/releasecheck và3ngânsách đạt;582tệp ngoài phạmvi giữ. Gói222file/33.490.866byte, build sạch220file; HTTP22paths gồm7bankJS khớphash. Đọc `handoff/PROSE_REVIEW_2026-12-09.md` và evidence. Chưa nghiệmthuGV/HS/thiếtbị; giữV1/U109U110/22of24/196in_review/hiệuchuẩn/Cloudflare.

## 08/12 — động tác nghỉ và chơi bóng của mèo, v98

Đã phát hành **Sites v98**, source `e399c4e9e6992132b18b66e91c983323b5836d5f`, native succeeded; GitHub CI48048756830 đạt. Thêm vươn vai, chải mặt, lăn chơi, ngáp và rũ lông. Nhấp đúp hoặc P khi mèo có tiêu điểm để chơi bóng len tối đa8,5s; giữ kéo/cào/4chân/phím/joy/toggle và khoảng nghỉ khi mèo khó chịu. Bản cuối sửa lời đáp sauresume để chỉ báo chơi khi game thực sự bắt đầu.615tests/typecheck/build/releasecheck và3ngânsách đạt;591tệp ngoài phạmvi giữ.170ảnh cũ RGBAkhớp,264ảnh tư thế hiện tại khôngclip; đây là kiểm raster. Gói222file/33.487.354byte, bản dựng sạch220file; HTTP15đường dẫn/tài nguyên đúnghash. Đọc `handoff/CAT_PLAY_2026-12-08.md` và evidence. Chưa thửCSSanimation/browser/thiếtbịthật; giữ V1/U109U110/22of24/196in_review/hiệuchuẩn/Cloudflare.

## 08/12 — cảm xúc và hành vi mèo mướp, v96

Đã phát hành **Sites v96**, source `9785ee497a79811735df79090cb34249ae524c39`, native succeeded; GitHub CI47969359495 đạt. Mèo có8biểu cảm, tránh đi khi bị nựng nhiều hoặc con trỏ sát lâu, đôi lúc đuổi con trỏ, ngủ nằm và rình–đuổi–vồ bướm/chim. Giữ kéo/cào/tiếp đất4chân, phím, nút ẩn/hiện và joy2–8phút. Ngồi bàn mặc định, timer quyết định thưa, dừng khi nhập văn bản/hidden/modal/fullscreen; cuộn trang vẫn nhường control.607tests/typecheck/build/releasecheck và ba ngân sách đạt;589tệp ngoài phạmvi giữ nguyên. Gói221file/33.484.788byte; bản dựng sạch219file. HTTPmanifest/entry/companion/SVG đúng hash; chưa nghiệmthu browser/animation/thiếtbị thật. Đọc `handoff/CAT_EMOTIONS_2026-12-08.md` và evidence. Không thay học liệu/câu hỏi/Storage hoặc các mốc nghiệmthu V1/U109U110/22of24/hiệuchuẩn/Cloudflare.

## 07/12 — đủ hình cho196bài và video tham khảo, v95

Đã phát hành **Sites v95**, source`5875e96002b88a7431b883517460f1effb4bc767`, native succeeded; GitHub CI47865381695 thành công. Bổ sung52SVG/114vị trí, đủ196bài cóhình; tổng96hình/227vị trí. Tuyển13video NationalGeographic/CrashCourse/NASA/NOAA tại19vị trí/16bài, cóhướngdẫnVI,mứclớp,nguồn vàgiớihạn. Chỉtảitrìnhphátkhiclick, khôngtựphát; đóng/đổibài tháoiframe, gate/audio giữ. GeographyNow chưa bật vì chưađủcăn cứ duyệtđoạn.587tests/typecheck/build/releasecheck/3ngânsách đạt,522tệp ngoài phạmvi giữ. Gói220file/33.481.186byte, build sạch218file. Đọc `handoff/LESSON_MEDIA_2026-12-07.md`/evidence. TiếngAnh/phụđề vàphátvideo trênthiếtbịthật chưa nghiệmthu; khôngtựchốtgiáoviên/HS/V1/U109U110/22of24/hiệuchuẩn/Cloudflare.

## 06/12 — hành chính hiện hành, mạch kiến thức và bản đồ học tập

Đã phát hành **Sites v94**, source `fb763764a682d63d6e8260bd796a1a253c820e55`, native succeeded; GitHub CI47661007594 thành công. Rà196bài/543đề mục/645nhánh; sửa92bài,148câu dẫn,6câu ôn,26nhiễuMCQ vàlời giải6case; giữID/đápán đúng/SGK. Tên vàloạihình hànhchính đối chiếu06/12/2026:34=25tỉnh9thànhphố, phânbiệt sốliệu2024/địagiới2025; chưaápdụngNQ62hiệulực01/01/2027. Thêm15SVG/28vịtrí/25bài, bảngđốichiếu34tên; nguồn/giấyphép/giới hạn, gate/audio vàfallback.581tests/typecheck/build/releasecheck/3ngân sách đạt;493tệp nguồn/tàinguyên ngoài phạmvi giữ. Build sạch165file, gói167file/33.436.828byte. Đọc `handoff/ADMIN_CONTENT_MAPS_2026-12-06.md` vàevidence. Giáoviên/HS/thiếtbị/hiệuchuẩn/Cloudflare/V1/U109U110/22of24 giữtrạngthái thực tế, không tựchốt.

## 06/12 — rà và sửa 9 mô hình 3D

Đã rà đủ 9 mô hình, giữ 33 bài/42 liên kết. Sửa ánh sáng Solar, gesture/tween địa cầu, readiness và lỗi WebGL, giữ camera khi resize, visible picking, tái dùng geometry hút chìm và buffer hạt nước. Clock/bar dùng chung phản ánh trạng thái thật. 574 tests/typecheck đạt; 298 tệp học liệu/tài nguyên/toán học/Storage được bảo vệ giữ nguyên. Đọc `handoff/MODEL_3D_REVIEW_2026-12-06.md` cùng evidence. Đã phát hành Sites v93/source24b586e, native succeeded; CI47597976348 thành công. Build sạch149file, gói151file/33.123.404byte, ba ngân sách đạt. Kiểm thị giác/GPU/thiết bị và hiệu chuẩn địa cầu vẫn chưa nghiệm thu.

## 06/12 — ảnh và sơ đồ trong phần học chính

Đã rà 196 bài, thêm 21 ảnh thật và 8 SVG gốc tại 85 vị trí trong 68 bài; có alt, chú thích, quan sát, nguồn/giấy phép, xem ảnh lớn, lazy loading và fallback. Hình/audio nằm sau gate, giữ cấu trúc SGK và mọi kiến thức/câu hỏi/tiến độ. 544 tests/typecheck và 11 kiểm tra sau rà cuối đạt; đọc `handoff/LESSON_ILLUSTRATIONS_2026-12-06.md` cùng evidence. Đã phát hành Sites v92/source a2b1c36, native succeeded; CI47548759693 thành công. Build sạch149file/151filegói, gói33.122.073byte và cả ba ngân sách đạt. Giữ trạng thái chờ duyệt học thuật/thiết bị/Cloudflare và các mốc nghiệm thu.

## 05/12 — phân cấp bài theo SGK

Rà196bài/543đề mục/645nhánh; phục hồi89nhánh sâu ở17bài THPT, mẫu báo cáo lớp11B25 và cấp Phần→Chương/khu vực. Nhóm ý biên tập không còn giả đề mục SGK. Mục lục, trạng thái nhánh đang đọc và audio dùng cùng cây; giữ câu hỏi/nguồn/ID/ngân hàng thi.537tests/typecheck đạt; đọc `handoff/TEXTBOOK_HIERARCHY_2026-12-05.md` và evidence. Đã phát hành Sitesv91/sourcec2c5677, native succeeded; GitHubCI47519952100 đạt, build sạch117file/119filegói và ngân sách đạt. Nghiệmthu giáo viên/thiếtbị/Cloudflare/V1/22of24/hiệuchuẩn giữ trạng thái thực tế, không tự chốt.

## 05/12 — C3.1: lý thuyết mạch lạc và phân cấp đọc

Đã rà196bài/1188phần,viếtlại903thân phần và196lời dẫn;995nhóm tại471phần. Câu cóchủthể,giảithíchthuậtngữ/quan hệ thaychuỗitừkhóa;giữýsoạnsẵn ởmain/sub/mụctiêu/trọngtâm/vídụ. readingGroupsđồngbộ UI/audio,h3/h4vàfallbackchốngmấtnộidungnếunhómlệch. Giữtoànbộcâuhỏi/nguồn/SGKoutline/exambank/Storage/3D/mèo/Mono.523tests/typecheck/build/budgets và GitHubCIrun47495339644 đạt. Sitesv90/source1c92d0c đãsucceeded, nativeSHA/archiveđãđốichiếu. Đọc handoff/TEACHER_READING_2026-12-05.md vàevidence/teacher-reading-2026-12-05. Giáoviên/HS/thiếtbịchưanghiệmthu;baseline/calibration/22of24khôngtựđổi. Cácmốc35từvàcácthốngkêbiêntập04/12bêndướilàlịchsử.


## 04/12 — C3: biên tập học liệu và hợp nhất phần đọc

Theo yêu cầu mới, học cách hành văn từ35mẫu Word, sửa196bài/543đề mục/645nhánh thành ý ngắn trong phần học chính. Bỏ bộ chọn Học chi tiết/Ghi nhớ nhanh; audio đọc cùng phần chính. 543câu gợi mở có tình huống đủ dữ kiện,2lựa chọn,đúng mới mở; giữ757review(3–5bài/4choices),chỉnh74câu. Thân bài gọn49,9%; cấu trúc/nguồn/exambank/Storage/3D/mèo/Mono giữ. Đọc handoff/LESSON_EDITORIAL_2026-12-04.md vàevidence/lesson-editorial-2026-12-04. Nghiệm thu giáo viên/học sinh/thiết bị chưa chốt; giữ196in_review/calibrationunverified/22of24. 516tests/typecheck/build và GitHubCIrun47365342661 đạt. Sitesv89/source23bc24b, biên nhận pending/publishing. Mốc hai chế độ ở các ghi chú dưới là lịch sử.


## 03/12 — đợt A1–A4 đã phát hành, chờ nghiệm thu Cloudflare/thiết bị

Theo yêu cầu triển khai toàn bộA: A1chuẩn bị một ý đọc kế/cached model/VI-only; A2CI+release manifest/hash/kiểmSPA/voiceMIME+runbook; A3token/controls/readability; A4mobilewrap/form16px/header/breadcrumb/safearea/mèo nhường ô nhập.514tests/typecheck đạt; cache cold/warm/blocked sinh cùngPCM. Đọc handoff/UPDATE_A_2026-12-03.md, DEPLOYMENT_RUNBOOK.md và phiếu A_DEVICE_REVIEW. CI thật đã đạt run46970291287; Cloudflare connection và browser/thiết bị thật còn cần xác nhận. Từ đây dùng đợtA/B/C và bảnA1/A2…, không tiếp tục mãU mới; B/C còn là đề xuất. Giữ nguồn GitHub duy nhất,196revision/bank/Storage/3D/Mono/audience và22/24/V1/nghiệmthu. Đã phát hành Sitesv88, source`7c4f3c69d0bcff1482fc8c0430edf106a1a3a46a`, biên nhận pending/publishing; không thăm dò triển khai.

## 03/12 — sửa giọng Anh bằng bộ giọng Việt tích hợp

Người dùng báo v86 đọc bằng tiếng Anh; nguyên nhân lang=vi-VN vẫn để browser chọn giọng mặc định khi thiếuVI. Đã bỏ đường mặc địnhOS, dùng sanoTTS Vietnamese/VAIS1000 tự host, phonemizer vi/slot3 + Worker/WASM + WebAudio, tải khi bấm nghe. Giữ gate/controls/tốc độ, có trạng thái chuẩn bị và hủy worker/context khi pause/stop/rời bài.508tests/typecheck/build,8mẫu CPU/WASM và3ngân sách mã đạt; chưa browser/nghe/điện thoại thật. Đọc handoff/VIETNAMESE_VOICE_2026-12-03.md; nguồn/giấy phép/169file corresponding-source đã cung cấp. Đã phát hành Sitesv87, source`4525c35f8020610e4fd9bcb3fa7c7c43ba3f6ac9`, biên nhận pending/publishing; giữ196revision/bank/Storage/3D/mèo/Mono/quyền riêng/22of24 và nghiệmthu. GitHub chỉ GEOEASY-WEB/main.

## 03/12 — đọc bài bằng giọng nói

Theo yêu cầu mới, bộ điều khiển loa/tắt, tạm dừng/tiếp tục và ba tốc độ dùng chung cho196bài. Đọc theo chế độ đang chọn, tôn trọng gate: mục khóa chỉ đọc thông tin nền/câu hỏi/lựa chọn; không đọc đáp án/gợi ý ẩn/lời giải. Không tự phát; đổi bài/chế độ/mởkhóa/rời trang dừng, ẩn tab tạm dừng. Web Speech ưu tiên tiếng Việt của thiết bị, có hướng dẫn khi không hỗ trợ/thiếu giọng. 504tests/typecheck/build/ba ngân sách mã đạt; chưa thử giọng/thiết bị thật. Đọc `handoff/LESSON_AUDIO_2026-12-03.md`. Giữ196revision/bank/Storage/3D/mèo/Mono/quyền riêng,22/24 và trạng thái nghiệmthu. Đã phát hành Sitesv86, source`cd80cf9b367f1b2f926c1f683334a03606396461`, biên nhận pending/publishing; nguồn GitHub duy nhất GEOEASY-WEB/main.

## 03/12 — đã chốt một kho GitHub để cập nhật

Người dùng đã chọn **GEOEASY-WEB/main**. Đọc `SOURCE_OF_TRUTH.md`; mọi cập nhật GitHub tiếp theo chỉ đẩy vào kho gốc. Đối chiếu 412 file ứng dụng/tài nguyên, cấu hình Cloudflare và lockfile khớp; bản sao không có mã riêng cần chuyển về. Bản sao `geoeasy-v01` giữ làm dự phòng trong lúc chuyển Git connection của Worker, dừng cập nhật song song. Worker vẫn tên `geoeasy-v01`; đổi kết nối sang kho gốc chưa được xác nhận vì phiên không có quyền quản trị Cloudflare. Chỉ sửa hồ sơ, giữ web Sitesv85/ứng dụng/học liệu/trạng thái nghiệm thu. Các mục dưới là lịch sử.

## 03/12 — sửa cấu hình triển khai Cloudflare

Đã thêm `wrangler.jsonc` phục vụ `dist` với fallback SPA cho Worker `geoeasy-v01`, cho phép script `workerd` và bỏ qua trạng thái `.wrangler/`. Áp dụng riêng ở cả kho gốc và kho bản sao Cloudflare, giữ tên package/lịch sử mỗi kho. Build và Wrangler4.170.0 dry-run đạt ở cả hai; 102 file output khớp. Đọc `handoff/CLOUDFLARE_DEPLOY_FIX_2026-12-03.md` và evidence. Chưa suy dry-run thành đã xuất bản Cloudflare. Native Sites vẫn v85; ứng dụng/học liệu, dependencies/lockfile, dữ liệu học và trạng thái nghiệm thu giữ nguyên. Các mục dưới là lịch sử.

## 03/12 — mèo bám tường, bốn chân và bàn học, v85

Theo yêu cầu, bỏ tên hiển thị/tooltip/lời chào; thả cao≥96px thì bám/cào1,05s, trượt chậm≤1,3s rồi rơi, duỗi bốn chân và tiếp đất êm500ms, không nảy. Trang bài học tự có mèo ngồi bàn/sách/bút; nhấc được, thả xong trở lại bàn; rời bài đi dạo. Giữ toggle/no-menu/joy/reduced motion. Source `6b6af1d38e42399376a1de5d35afde9d5e55fc38`; đọc `handoff/CAT_WALL_STUDY_2026-12-03.md`.

492 kiểm thử/TypeScript/build,24ca mục tiêu và ba ngân sách gồm module thú đạt. Đã xem bốn SVG tư thế tĩnh, chưa browser/device QA. Gói103hash cục bộ khớp;402file cũ khác/bảybank/196revision/gate/học–thi/3D giữ. Không tăng22/24 hoặc nghiệm thu V1/học thuật/thiết bị. Các mục dưới là lịch sử.

## 03/12 — Mây thành mèo mướp khó tính, v84

Theo yêu cầu, thiết kế SVG mèo mướp xám nâu/vằn chữ M/mắt lim dim/mày cau/đuôi cuộn, ba mức vui vẫn giữ nét cọc cằn. Chỉnh lời chào và nhãn thành mèo. Giữ khối màu/nét mực Mono, cùng nhóm animation/viewBox/hit area; runtime/physics/preference/study/CSS không đổi. Source `babf74ca040f1cf34efa55b54f9bfc89818f882f`; đọc `handoff/GRUMPY_TABBY_2026-12-03.md`.

487 kiểm thử/TypeScript/build,19 ca mục tiêu và ba ngân sách gồm module thú đạt. Đã xem preview SVG tĩnh sáng/tối88px; không là browser QA. Gói103hash cục bộ khớp;408file cũ khác/bảybank/196revision/Storage/3D giữ. Không tăng22/24 hoặc nghiệm thu V1/học thuật/thiết bị. Các mục dưới là lịch sử.

## 03/12 — Mây kéo/thả và vui khi học, v83

Theo yêu cầu mới, giữ/kéo Mây khắp viewport, thả để rơi/nảy nhẹ rồi đi tiếp; tự chơi/nghỉ/chào, **bỏ menu/form điều khiển**. Header có nút dấu chân ẩn/hiện, nhớ lựa chọn; tắt unmount toàn bộ thú và dọn capture/timer/RAF. Yêu cầu này thay quy tắc không tắt riêng thú trước đây, giữ animation còn lại. Vui tăng sau2/8phút foreground ở route học, không cộng tabẩn hoặc phạt nghỉ; chỉ bộ nhớ phiên. Có thao tác phím tương đương, reduced motion và nhường control. Source `dbf5fa2a9331fde20e6af9c7509ccce1f18a955f`; đọc `handoff/MAY_DRAG_JOY_2026-12-03.md`.

487 kiểm thử/TypeScript/build và21ca mục tiêu đạt; ngân sách gồm module thú tự tải đều đạt. Gói103hash cục bộ khớp;399file cũ khác/bảybank/196revision/học–thi/3D giữ. Chưa thử browser/thiết bị thật. Giữ22/24/V1pending/196in_review/calibrationunverified/mốc03/12. Các mục dưới là lịch sử.

## 02/12 — Mây đi dạo dưới màn hình, v82

Theo yêu cầu, Mây chuyển từ hero sang dải đáy viewport trên các trang; tự đi dạo/tò mò/nghỉ, theo con trỏ và chơi bóng. Bảng có bốn nút, nhận lệnh ngắn, nhớ số lần chào/chơi trong phiên, gợi ý theo route; **bộ hành vi cục bộ, không phải LLM**. Giữ hình rồng giấy Mono, reduced motion và animation mặc định. Source `f044d4809981ea512d0b925de1f2effb7a9650f3`; đọc `handoff/MAY_AUTONOMOUS_2026-12-02.md`.

480 kiểm thử/TypeScript/build đạt; sau tinh chỉnh chạy lại 13 kiểm thử liên quan. Ba ngân sách **tính cả module thú tự tải 5.635 byte gzip9** đều đạt. Gói 103 file hash cục bộ khớp; 400 file cũ khác/bảy bank/196 revision/tiến độ/timer/3D giữ nguyên. Có nhường control, dừng khi nhập liệu hoặc mở dialog/ẩn tab/fullscreen và cleanup chống callback trễ; chưa thử browser/thiết bị thật. Không tăng tiến độ nghiệm thu, giữ22/24/V1pending/196in_review/calibrationunverified/mốc03/12. Các mục dưới là lịch sử.

## 02/12 — Mây, linh thú rồng giấy thử nghiệm, v81

Theo yêu cầu, thêm Mây tại đầu **trang chủ /**, có chỗ riêng trong bố cục và hàng riêng trên điện thoại. Rồng giấy SVG nhìn theo chuột, nghiêng đầu; bấm/chạm/kích hoạt nút để vẫy tay 520ms và luân phiên bốn lời chào. Escape đặt lại lời chào. Tối đa một frame theo con trỏ đang chờ; ngừng/reset/cleanup khi khuất hoặc rời trang. Giữ giảm chuyển động của thiết bị, không thêm công tắc tắt. Source `55fcb32e19b0e7298cea7f3178a1ace498c25236`; đọc `handoff/MASCOT_PROTOTYPE_2026-12-02.md`.

**473 kiểm thử, TypeScript, build, 10 kiểm thử mục tiêu và ba ngân sách mã đạt**; 102 hash gói build cục bộ khớp. Giữ 397 file cũ khác, bảy bank, 196 bản biên tập, tiến độ và mô hình. Đã xem preview SVG tĩnh; chưa thử trực tiếp trong trình duyệt/thiết bị thật. Giữ nguyên tiến độ nghiệm thu và mốc 03/12. Đây là bản thử riêng, không phải U81 backlog. Các mục dưới là lịch sử.

## 02/12 — animation mặc định, bỏ nút tắt trên web, v80

Theo yêu cầu mới, animation mặc định bật; header không còn nút Giảm chuyển động, provider bỏ API/lựa chọn thủ công và không đọc/lưu giá trị `geoeasy_reduce_motion` cũ. Giữ ngoại lệ accessibility của thiết bị và nút phát/tạm dừng3D đã thông báo. Source `c58c4e7095e6d3af78eb70eb7a628b2245450267`; đọc `handoff/DEFAULT_ANIMATION_2026-12-02.md`. Không phải U80 trong backlog.

**468tests/typecheck/build,15targetchecks/4header-providerSSRstates và3ngân sách đạt**;70JSproduction không còn legacykey/control,102archivehash khớp.3runtimefile đổi/12fixture-test cập nhật;383file cũ khác/bảybank/196revision/ýngắn/CSSv79/gate/Storage học–thi/timer/3D giữ, không resettiếnđộ. Chưa có browser/device mới; U69accepted/U109U11022/24/V1pending/196in_review/calibrationunverified/03Dec giữ nguyên. Các mục dưới là lịch sử.

## 02/12 — chuyển động giao diện Mono, v79

Theo yêu cầu, thêm hiệu ứng in địa cầu và thông tin trang chủ, tranh poster zoom nhẹ/gạch chân/nâng khi hover hoặcfocus, nhấc ô công cụ và thẻ bài học; biểu tượng trả lời đúng, gợi ý và trạng thái hết giờ có phản hồi ngắn. Bốn keyframe mới hữu hạn180–850ms; giữ chế độ giảm chuyển động thủ công/hệ thống, đọc bài tĩnh và phong cách Mono. Source `dd2db97f4a1656e23ed34e226428db71755f6e21`; đọc `handoff/MONO_MOTION_2026-12-02.md`.

**467tests/typecheck/build/3ngân sách đạt**,102hash archive và12CSSproduction đã kiểm. Chỉ2CSS đổi,396file cũ khác/bảybank/revision/ýngắn v78/gate/Storage/timer/3D giữ nguyên; không thêmJS/dependency hoặc mất tiếnđộ. Chưa có browser/device/FPS mới; không chạy lại784SSR chỉ vìCSS. U69accepted/U109U11022/24=91,7%/V1pending/196in_review/calibrationunverified/03Dec giữ nguyên. Các mục dưới là lịch sử.

## 02/12 — kiến thức theo từng ý ngắn, v78

Theo yêu cầu, **196bài/543đề mục/645nhánh** chuyển sang các ý ngắn ở cả Học chi tiết/Ghi nhớ nhanh, cả mục tiêu/trọng tâm/ví dụ/vận dụng. Mỗiý tối đa35từ;152câu dài có ranh giới chia riêng, giữ liền tên/số/đơn vị và điều kiện. SSR mở đủ đề mục ghi nhận5.488lượt ý nhanh/10.396lượt ý chi tiết (không thay số1.551keyIdeas biên soạn). Source `a47edf65ff65dd376e49bc9d9e8905d31e20a592`; đọc `handoff/SHORT_STUDY_POINTS_2026-12-02.md` và bộ đối chiếu `SHORT_STUDY_POINTS_REVIEW_2026-12-02.html`.

**467tests/typecheck/build/784SSRstates/3ngân sách đạt**,102hash archive khớp;386file cũ khác/bảybank giữ nguyênbyte. Mô hình bài/revision/câu hỏi/gate/757review/Storage/timer/mô hình không đổi: học sinh không phải mở khóa lại do thay cách trình bày. Giữ phiếu nội dung v77, chưa có browser/học sinh/thiết bị mới; U69accepted/U109U11022/24=91,7%/V1pending/196in_review/calibrationunverified/03Dec giữ nguyên. Các mục dưới là lịch sử.

## 02/12 — câu khởi động có gợi mở, v77

Theo phản hồi học sinh nền tảng yếu/không đồng đều, **543 câu ở 196 bài** có thông tin nền trước câu hỏi; 539 phần hỏi được tách ngắn, 77 câu viết lại sâu (59 bộ lựa chọn đổi), phần hỏi tối đa28từ/gợi mở63từ. Có gợi ý trước lần đầu; sau hai lần chưa đúng, hướng dẫn tìm ý phù hợp, vẫn phải tự chọn/kiểm tra đúng mới mở đề mục. Không tính điểm khởi động; không phân loại/mastery. Giữ toàn bộ kiến thức và757câu ôn/340MCQ/56cụm, timer v76 và mô hình. Source `5c7b8658e5199cb658ede16da58e4418e55a77a7`; đọc `handoff/GENTLE_ENTRY_2026-12-02.md`.

**464tests/typecheck/build/784SSRstates và3ngân sách mã đạt**, 378file cũ khác giữ nguyên,102hash archive khớp. Chưa thử browser/thiết bị/học sinh thật hoặc hiệu chuẩn độ khó. Revision bài đổi: dấu mở theo phiên bản mới, không chuyển câu trả lời cũ sang bài sửa. Bộ hiện hành là `GENTLE_ENTRY_REVIEW_2026-12-02.html`/`U110_TEACHER_REVIEW_GENTLE_ENTRY_2026-12-02.csv`; giữ bộ và bằng chứng cũ. U69accepted/U109U11022/24=91,7%/V1pending/196in_review/calibrationunverified/03Dec giữ nguyên. Các mục dưới là lịch sử.

## 02/12 — đồng hồ kiểm tra độc lập, v76

Theo yêu cầu, thay khối “Đi xa hơn trang sách” trên trang chủ bằng đồng hồ **5–180 phút**, chọn nhanh 15/45/60/90, bắt đầu/tạm dừng/tiếp tục/đặt lại và toàn màn hình. Chạy theo deadline, tiếp tục tính khi chuyển tab, khôi phục qua khóa riêng khi tải lại. Giữ Mono/sáng–tối; HomePage tải theo route để bảo vệ dung lượng trang lớp. Source `a68157206a97cf88a945292564254292e100cb97`; đọc `handoff/TEACHER_TIMER_2026-12-02.md` và biên nhận phát hành.

**462 tests, typecheck, build và 6 trạng thái SSR đạt**, ba ngân sách mã đạt; archive 102 hash/file đã kiểm. 383 file ứng dụng/tài nguyên cũ khác giữ nguyên, gồm nội dung và đồng hồ làm đề cũ. Chưa kiểm browser/thiết bị thật hoặc fullscreen native. Giữ phiếu duyệt inquiry v75 vì không đổi nội dung; U69 accepted, U109/U110 22/24=91,7% và bằng chứng còn chờ; V1/196in_review/calibrationunverified/mốc03Dec giữ nguyên. Các mục dưới là lịch sử.

## 02/12 — học qua câu hỏi, v75

Đã phát hành **v75**, source `4f8fde0cd2eb09ac26bcb138cbb2949b68620ea9`, theo ba tiêu chí mới của người dùng. Đủ **196 bài, 543 đề mục chính và 645 nhánh**, thêm **543 câu dẫn dắt**, **1.551 ý trọng tâm**, **196 ví dụ** và **757 câu ôn cuối bài** (3–5 câu/bài). Người dùng đã chốt: **chỉ trả lời đúng mới mở nội dung**, theo **mỗi đề mục chính**, không gate riêng nhánh nhỏ. Sai chỉ hiện gợi ý; đổi chế độ đọc không bỏ qua khóa. Các phần tổng hợp/cuối bài mở khi đã mở hết đề mục chính.

**456 kiểm thử, typecheck, build và 784 trạng thái SSR đạt**; ba ngân sách mã đạt. Giữ nguyên toàn bộ dữ liệu cũ trong bảy bank ngoài trường inquiryPath mới, 357 file ứng dụng/tài nguyên khác, ngân hàng đề 340 MCQ/56 cụm, GLB/hiệu chuẩn và baseline. Điểm mở khóa lưu riêng theo phiên bản bài; bài ôn mới dùng khóa phiên bản, giữ kết quả ôn cũ. Xem `SOCRATIC_LESSONS_2026-12-02.md` và `SOCRATIC_LESSONS_REVIEW_2026-12-02.html`.

Bộ phiếu cũ giữ đúng snapshot v73/v74; bản hiện hành dùng `U110_TEACHER_REVIEW_INQUIRY_2026-12-02.csv` cho 21 bài pilot. Chưa có giáo viên duyệt, kiểm thiết bị/browser thật hay bằng chứng hiệu quả học tập mới; 196 bài vẫn in_review, calibration unverified. U109/U110 vẫn **22/24 = 91,7%**, 48 ca thiết bị và bằng chứng giáo viên/học sinh còn chờ; U69 đã nghiệm thu, V1 chưa chốt, mốc 03/12 giữ nguyên. Các mục dưới là lịch sử.


## 01/12 — kiến thức trọng tâm toàn bộ 196 bài, v74

Theo yêu cầu mới, đã rà và biên tập **196/196 mục lớp 6–12**, thành **795 ý cốt lõi**, mỗi bài 3–5 ý. Rà 1188 summary đề mục/nhánh, chỉnh 865; đổi nhãn trong bài và mục lục thành **Kiến thức trọng tâm**. Giữ nội dung chi tiết, đề mục/ID/thứ tự SGK, nguồn, vận dụng, 340 MCQ, 56 cụm và 21 guide/42 câu tự kiểm. Xem `CORE_KNOWLEDGE_2026-12-01.md` và `CORE_KNOWLEDGE_REVIEW_2026-12-01.html`.

Đã phát hành **v74**, source `c66b0a007d4bb5aff9c4eae845ab22a122af42fd`. **452 kiểm thử, typecheck và build đạt**; 392 trạng thái SSR giữ đủ văn bản/đích mục lục, 363 file ứng dụng/tài nguyên ngoài phạm vi giữ nguyên, bảy bank chỉ đổi takeaway/summary. Đây là rà biên tập trên nội dung và nguồn đã gắn; chưa đối chiếu mới toàn bộ bản SGK bên ngoài hoặc thay cho giáo viên duyệt. Cả 196 bài vẫn `in_review`, calibration `unverified`.

Đợt này là tinh chỉnh nội dung theo yêu cầu. Tiến độ nghiệm thu U109/U110 vẫn **22/24 = 91,7%**; 48 dòng thiết bị và bằng chứng giáo viên/học sinh còn chờ. U69 đã nghiệm thu, V1 chưa chốt, mốc 03/12 giữ nguyên. Bộ U110 ngày 26/11 là snapshot v73; bản tóm tắt mới dùng sách đối chiếu 196 bài và `U110_TEACHER_REVIEW_CORE_2026-12-01.csv` cho 21 bài pilot. Giữ nguyên mọi phiếu/bằng chứng cũ; kết quả tới muộn phải gắn đúng revision đã thử. Các mục dưới là lịch sử.


## 26/11 — bộ duyệt U110 đã sẵn sàng, chờ căn cứ chốt U109–U110

Theo yêu cầu hoàn thành mở rộng đến 100%, đã rà **21/21 bài, 51 đề mục, 79 nhánh, 42 câu tự kiểm**, render cả hai chế độ thành 42 trạng thái đạt và kiểm 12 ca khoa học trên CPU. Đã tạo **U110_PILOT_REVIEW_2026-11-26.html** chứa toàn bộ nội dung/nguồn/giới hạn, rubric và sáu phiếu chuyển giao; phiếu duyệt 21 bài gắn revision/hash và mẫu bằng chứng trước–sau. Xem `U110_ACCEPTANCE_REPORT_2026-11-26.md` và `evidence/u110-pilot-acceptance-2026-11-26/acceptance-gates.json`. Các biểu mẫu chưa có kết quả thực tế; script tạo gói không được ghi đè dữ liệu người duyệt/học sinh.

**Giữ web v73/source `8b8edba0e921c162856aa8564667d60543aaed87`**, không đổi app, không chạy lại build/450tests hoặc phát hành bản web chỉ cho hồ sơ. 94 hash bản dựng vẫn khớp; native v73/source/archive đã đối chiếu. U110 đã hoàn tất chuẩn bị độc lập, **chưa nghiệm thu**: 48 dòng thiết bị U109 và 21 phiếu duyệt bài còn trống; chưa có bài làm trước–sau thực tế. Câu hỏi Solar trên điện thoại trước vẫn chờ, đã hỏi thêm kết quả duyệt bộ 21 bài đúng vai trò. Tool desktop/control/viewer vẫn chưa được cung cấp; không suy browser từ SSR/CPU. Tiến độ đã chốt **22/24 = 91,7%**, chưa tự ghi 24/24; U69 accepted, V1/hiệu chuẩn/học thuật/mốc03Dec giữ nguyên, chưa mở thêm175bài. Các mục dưới giữ lịch sử.

[Mở bộ duyệt 21 bài](handoff/U110_PILOT_REVIEW_2026-11-26.html) · [Báo cáo nghiệm thu](handoff/U110_ACCEPTANCE_REPORT_2026-11-26.md).

## 26/11 — U109 đang thực hiện, bản sửa kỹ thuật v73

Đã phát hành **v73**, mã nguồn `8b8edba0e921c162856aa8564667d60543aaed87`: lỗi import/render của khung 3D chuyển về bản 2D và giữ điều khiển/ghi chép của bốn mô hình; thử lại dùng lượt lazy mới. Tách metadata tag/Solar giúp trang lớp giảm từ 137.158 xuống 134.307 byte gzip9, trở lại ngân sách 135.000; đủ 33 bài/42 liên kết giữ nguyên. **450 kiểm thử, typecheck và build đạt**, hai kiểm thử mới; tám trạng thái SSR kiểm nhãn/ID đạt, ba ngân sách mã đạt. Đây là kiểm artifact/CPU, chưa là số đo tải/GPU hoặc bàn phím thật. Xem `U109_MODEL_RESILIENCE_2026-11-26.md` và `LATEST_RELEASE.json`.

**U109 chưa hoàn tất**, lộ trình giữ **22/24 = 91,7% theo số bước**, pilot 21 bài/42 câu tự kiểm. Đã chuẩn bị `U109_DEVICE_CHECKS_2026-11-26.csv` gồm 48 dòng chưa chạy và `U109_MANUAL_GUIDE_2026-11-26.md`; đã hỏi kết quả thử Solar trên điện thoại v73, đang chờ dữ kiện. Cloud desktop enabled/unknown nhưng phiên chat không cung cấp control/viewer tool; không tự điều khiển bằng đường khác hoặc gán SSR thành browser. Giữ 371 file cũ được bảo vệ, toàn bộ 196 bài/bank/Storage/GLB/science/baseline và worksheet cũ; U69 accepted, V1 chưa chốt, calibration unverified/196in_review và mốc 03/12 không đổi. Tiếp phép thử thực tế U109, rồi U110; các mục bên dưới là lịch sử.

## 26/11 — tag 3D trên bài học, v72

Đã phát hành **v72**, mã nguồn `8036fe24187ba485b112d90db132a155785f6819`, theo yêu cầu gắn tag giống mẫu Địa cầu 3D. Danh sách lớp 6–12 có **33 bài với 42 tag và 42 nút mở**, đủ 9 mô hình hiện có; tám bài có nhiều mô hình giữ đủ lựa chọn. Đọc liên kết từ thư viện, mở đúng mô hình/chế độ và giữ đường quay lại bài; không tự gắn nhãn cho bài chưa có mô hình. Cụm tag/nút xuống dòng, nút tối thiểu 44 px và giữ Mono/sáng–tối. **448 kiểm thử, typecheck và build đạt**, hai kiểm thử mới. Xem `LESSON_3D_TAGS_2026-11-26.md` và `LATEST_RELEASE.json`.

Đây là tinh chỉnh giao diện riêng, **giữ tiến độ 22/24 = 91,7% theo số bước**, pilot 21 bài/42 câu tự kiểm; U109/U110 chưa triển khai. 374 file cũ được bảo vệ và toàn bộ 196 bài, ngân hàng câu hỏi, mô hình/animation, Storage, GLB, baseline không đổi. Kiểm hiển thị 375 px/sáng–tối, chạm, bàn phím và vùng bấm trên trình duyệt thật còn chờ; các ca nghiệm thu cũ giữ trạng thái/bằng chứng. U69 đã nghiệm thu, V1 chưa chốt; 196 bài `in_review`, calibration `unverified`, mốc 03/12 giữ nguyên. Các mục bên dưới là lịch sử.

## 26/11 — U108 đã phát hành v71

Đã phát hành **v71**, mã nguồn `cf1a7764045bb8bb3832e9046c521acf94e86ae1`: ba bài L7 B17, L11 B3 và L12 B31 có tóm tắt/ghi nhớ và sáu câu tự kiểm; hoạt động **Tự làm và chuyển giao** có ba cặp phiếu dữ kiện giả định. Hai bài làm được chốt riêng trước khi mở hướng đối chiếu; mức hỗ trợ, nhận xét giáo viên và tự sửa ghi riêng, chưa có chấm điểm tự động. **446 kiểm thử, typecheck và build đạt**, gồm ba kiểm thử mới. Xem `U108_TRANSFER_2026-11-26.md`, `LATEST_RELEASE.json` và checklist `U108_MANUAL_QA_2026-11-26.csv`.

Lộ trình mở rộng đạt **22/24 bước = 91,7% theo số bước**, gồm một chuẩn bị và 21 đợt tính năng; pilot **21/21 bài, 42 câu tự kiểm**, 4/4 mô hình ưu tiên đã triển khai. Tiếp U109 kiểm thiết bị/khả năng tiếp cận/tải, rồi U110 nghiệm thu pilot có bằng chứng. Giữ 193 bài khác, body/cấu trúc ba bài, ngân hàng câu hỏi, mô hình/animation v70, Storage, Mono, GLB và baseline; 359 file cũ được bảo vệ không đổi. 196 bài vẫn `in_review`, calibration `unverified`. C01–C08 và các ca V1/thiết bị/giáo viên còn chờ; chưa xác nhận độ khó chuẩn hoá hoặc hiệu quả học tập. U69 đã nghiệm thu và mốc 03/12 giữ nguyên; các mục bên dưới là lịch sử.

Đọc [báo cáo U108](handoff/U108_TRANSFER_2026-11-26.md) và [trạng thái hiện hành](handoff/CURRENT_STATE.md).

Đã phát hành **v70**, mã nguồn `e410e4d5594ff686e2be0c7a83849769e6987951`, theo yêu cầu nạp Blender Skills và tinh chỉnh chuyển động/giao diện của cả 9 mô hình. Mô hình tự phát theo thiết lập giảm chuyển động; có nút Phát tiếp/Tạm dừng và phím Space trong khung 3D, tạm dừng khi thao tác hoặc ẩn trang. Cảnh nước/gió cập nhật đối tượng sẵn có; cảnh kiến tạo/cột khí giảm dựng lại hình học; trạng thái phiên được lưu theo khoảng 750 ms. Blender CPU đã tạo normal map 59 KB và ảnh kiểm vật liệu. **443 kiểm thử, typecheck và build đạt**, gồm 8 kiểm thử mới. Đã nạp 94 skill tham khảo, tổng danh mục cục bộ 110 mục; xem báo cáo `BLENDER_ANIMATION_2026-11-25.md`, hồ sơ `BLENDER_SKILL_INTEGRATION_2026-11-25.md` và `LATEST_RELEASE.json`.

Đợt tinh chỉnh này **giữ tiến độ 21/24 bước = 87,5%**; lý thuyết pilot vẫn 18/21 bài, 4/4 mô hình ưu tiên đã triển khai. Các bước kế tiếp là U108–U110. Toàn bộ 196 bài và 342 file được bảo vệ giữ nguyên, gồm ngân hàng câu hỏi, toán học mô hình, GLB và baseline duyệt; 196 bài vẫn `in_review`, calibration vẫn `unverified`. M01–M12 cùng các ca V1/thiết bị/giáo viên còn chờ. Kiểm thử CPU và ảnh Blender chưa xác nhận WebGL/cảm ứng/hiệu năng trên thiết bị thật. Mốc 03/12 không đổi; các mục bên dưới giữ lịch sử.

Đọc [báo cáo animation](handoff/BLENDER_ANIMATION_2026-11-25.md) và [trạng thái hiện hành](handoff/CURRENT_STATE.md).

U100–U107 đã phát hành **v69**, source`4ab3b6a382a28c5127fb83f0b296f3388079ff8c`:8bài khí hậu/dân cư–kinh tế được bổ sung53summary/8guide/16selfChecks; gió vượt núi3D/2D, A/B một biến và kiểm lời giải thích; phòng thực hành thám tử dữ liệu/chuỗi cung ứng/kiểm nguồn WB. **435tests/typecheck/build đạt**,13test mới. Thư viện9mô hình/33bài;18guide/36câu tự kiểm. Xem `U100_U107_CLIMATE_REASONING_2026-11-25.md`, `LATEST_RELEASE.json`, checklist O01–O08/R01–R07.

Lộ trình mở rộng **21/24bước=87,5% theo số bước**,20đợt tính năng+U87chuẩn bị; lý thuyết pilot18/21,4/4mô hình ưu tiên triển khai. TiếpU108ba bài cuối/chuyển giao, U109thiết bị/accessibility/tải, U110nghiệmthu pilot. Giữ188bài khác, mọi body/nguồn/bank/Storage/Mono/mô hình cũ/GLB/baseline;196in_review và calibrationunverified. Browser/GPU/touch/giáo viên/V1 chưa nghiệm thu,03/12 không đổi. Các mục dưới giữ lịch sử.

Đọc [báo cáo U100–U107](handoff/U100_U107_CLIMATE_REASONING_2026-11-25.md) và [trạng thái hiện hành](handoff/CURRENT_STATE.md).

U96–U99 đã phát hành **v68**, source `b7764301f0f62ef885b705df3fe834e6a7b20cee`:4bài nước/nguy cơ thiên tai có tóm tắt và8câu tự kiểm; mô hình lưu vực3D/2D, cân bằng nước8bước, phép thử A/B một biến và hội đồng3giải pháp với ngân sách giả định. **422tests/typecheck/build đạt**, thêm11test;19ca đích cuối đạt. Thư viện8mô hình/31bài liên kết;10guide/20câu tự kiểm. Xem `U96_U99_WATER_LEARNING_2026-11-25.md`, `LATEST_RELEASE.json`, checklist W01–W08.

Lộ trình mở rộng **13/24bước=54,2% theo số bước**, gồm U87chuẩn bị và12đợt tính năng; lý thuyết pilot10/21,3/4mô hình ưu tiên. TiếpU100 khí hậu/địa hình. Giữ192bài khác, toàn bộ body/nguồn/bank/Storage/Mono/solar/GLB/baseline;196in_review và calibrationunverified. Browser/GPU/touch/giáo viên/V1 chưa nghiệm thu; mốc03/12 không đổi. Các mục dưới giữ lịch sử.

Đọc [báo cáo U96–U99](handoff/U96_U99_WATER_LEARNING_2026-11-25.md) và [trạng thái hiện hành](handoff/CURRENT_STATE.md).

U93–U95 đã phát hành **v67**, source `74689bb70d0a963cfb9fc3862767119d12c78106`: địa hình3D/2D và đồng mức cùng lưới, chọn A–B/lát cắt/hai tuyến, bảng cự li–cao độ–độ dốc và phiếu lập luận có hai dữ kiện/phản biện. Ba mẫu giả định, phóng đại cao có nhãn; không là bản đồ tìm đường thực. **411 tests/typecheck/build đạt**, thêm11test. Thư viện có7mô hình/28bài liên kết. Xem `U93_U95_TERRAIN_MODEL_2026-11-25.md`, `LATEST_RELEASE.json` và checklist T01–T07. Đọc [báo cáo U93–U95](handoff/U93_U95_TERRAIN_MODEL_2026-11-25.md) và [trạng thái](handoff/CURRENT_STATE.md). Lộ trình mở rộng **9/24 bước =37,5% theo số bước**, gồm U87 chuẩn bị và8đợt tính năng; lý thuyết pilot vẫn6/21. Tiếp U96 nước/nguy cơ thiên tai. Giữ toàn bộ196bài/bank/Storage/Mono/GLB/solar65 và baseline duyệt; browser/GPU/touch/giáo viên/V1 chưa nghiệm thu, mốc03/12 không đổi. Các mục dưới giữ lịch sử.

Bộ bàn giao ngày 13/11/2026 gồm mã nguồn của website đang chạy, tài nguyên gốc, hồ sơ tiếp tục dự án và một bản lịch sử Git tự chứa.

Mở thư mục `GEOEASY` có `package.json` và `AGENTS.md`. Đây là thư mục dự án cần chọn trong Codex.

## Cách bắt đầu được chuẩn bị

1. Giải nén gói bàn giao vào máy.
2. Mở ứng dụng có Codex, chọn Codex và tạo dự án cục bộ từ thư mục `GEOEASY`.
3. Chọn môi trường làm việc trên máy, thường hiển thị This computer hoặc Local.
4. Gửi câu dưới đây. Codex sẽ đọc lời nhắc đầy đủ trong dự án.

> Đọc AGENTS.md và CODEX_START_PROMPT.md trong thư mục GEOEASY này, kiểm tra mốc bàn giao rồi tiếp tục theo nội dung trong file.

Cách chọn môi trường và thư mục được đối chiếu tài liệu chính thức của OpenAI ngày 13/11/2026. [Môi trường Codex](https://learn.chatgpt.com/docs/environments/modes) · [Dự án và thư mục](https://learn.chatgpt.com/docs/projects)

## Chuẩn bị máy và chạy dự án

Dùng Node.js 24.x. Bộ bàn giao được kiểm tra với Node.js v24.22.1 trên Linux. Vite đang cài khai báo dải Node `^20.19.0 || >=22.12.0`. Git cần thiết nếu muốn phục hồi lịch sử Git kèm theo.

Mở terminal trong thư mục `GEOEASY`. Có thể nhờ Codex thực hiện các lệnh.

```sh
npx --yes pnpm@11.25.0 install --frozen-lockfile
npm run typecheck
npm test
npm run build
npm run dev
```

Sau lệnh cuối, mở địa chỉ Vite thông báo, mặc định là `http://localhost:3000`. Lệnh `npm run build` tạo thư mục `dist`.

GEOEASY hiện chạy tĩnh ở trình duyệt. Các tính năng đang triển khai dùng dữ liệu trong dự án. File `.env.example` là mẫu còn lại từ starter AI Studio; các luồng đã kiểm tra chạy với môi trường mặc định.

Các file mô hình GLB và logo có sẵn trong `public/assets/geoeasy`. Bản đồ nền Atlat tải tile Esri qua Internet.

## Các tài liệu cần đọc

| File | Mục đích |
| --- | --- |
| `AGENTS.md` | Chỉ dẫn làm việc của Codex |
| `CODEX_START_PROMPT.md` | Lời nhắc tiếp nhận và bước phát triển tiếp |
| `handoff/CURRENT_STATE.md` | Tính năng, số lượng, trạng thái và tồn đọng hiện tại |
| `handoff/ROADMAP.md` | Thứ tự cập nhật và tiêu chí nghiệm thu |
| `handoff/CONTENT_RULES.md` | Chuẩn SGK, nguồn, câu hỏi và duyệt phiên bản |
| `handoff/TECHNICAL.md` | Cấu trúc mã, lệnh chạy, lưu dữ liệu và triển khai |
| `handoff/VERIFICATION.md` | Kết quả kiểm tra bộ bàn giao |
| `handoff/INVENTORY.json` | Kiểm kê 196 mục bài học từ mã nguồn |
| `handoff/SOURCE_SNAPSHOT.json` | Mã commit, Site và phiên bản nguồn |

## Lịch sử và tính toàn vẹn

`handoff/GEOEASY_HISTORY.bundle` chứa lịch sử Git và hồ sơ đã chuẩn bị. Có thể mở terminal tại thư mục `GEOEASY` rồi phục hồi sang một thư mục mới.

```sh
git clone handoff/GEOEASY_HISTORY.bundle ../GEOEASY_GIT
```

Thư mục `GEOEASY_GIT` có lịch sử để tạo nhánh phát triển. Nếu dùng cách này, chọn `GEOEASY_GIT` làm dự án trong Codex. Tệp `handoff/CHECKSUMS.json` dùng cho gói giải nén ban đầu.

Kiểm tra gói giải nén bằng lệnh sau.

```sh
node handoff/verify-package.mjs
```

## Khi chọn Codex Cloud

Chọn một môi trường Cloud có nguồn của GEOEASY. Có thể dùng repository riêng của bạn với kết nối đã cấp cho Codex, hoặc môi trường hỗ trợ đưa bộ nguồn này vào. Tài liệu chính thức mô tả tạo và chọn môi trường Cloud. [Môi trường Codex](https://learn.chatgpt.com/docs/environments/modes)

Mã nguồn và các kết nối cần được cung cấp cho môi trường Cloud được chọn. Hướng dẫn trong gói ưu tiên mở thư mục trên máy để bắt đầu nhanh.

## Website hiện có

Website đang dùng Site phiên bản 10, với quyền truy cập dành riêng cho chủ sở hữu. Khi mở đường dẫn, chọn Continue with ChatGPT và dùng tài khoản của bạn. [Mở GEOEASY]([private hosting metadata omitted])

Tiến độ học, lịch sử ôn tập và thiết lập giao diện được lưu theo trình duyệt và địa chỉ website. Bản chạy tại localhost có vùng lưu riêng.
