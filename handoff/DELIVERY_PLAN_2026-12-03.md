# Kế hoạch bàn giao GEOEASY V1 ngày 03/12/2026

## Cập nhật ưu tiên 25/11 — U88–U91 phát hành sớm theo yêu cầu

U88–U91 đã phát hành **v63**, source `51124d119af1028934e8550e23b65f917b13375f`: ba bài tóm tắt/sáu câu tự kiểm, mô hình Trái Đất–Mặt Trời 3D/2D ngày đêm–mùa và hoạt động dự đoán–thử–giải thích. **393 tests/typecheck/build/SSR đạt**; 196 mục/340 MCQ/56 cụm/196 minh họa và dữ liệu tiến độ giữ nguyên. Mới 6 mục thư viện/26 bài liên kết. Lộ trình mở rộng 5/24 bước =20,8% theo số bước (U87 chuẩn bị +4 đợt tính năng), chưa là nghiệm thu. Xem `U88_U91_SOLAR_LEARNING_2026-11-25.md` và `LATEST_RELEASE.json`.

Người dùng giao trực tiếp U88–U91 nên bốn đợt được đưa lên web ngay; ghi chú tính năng sau V1 bên dưới là lịch sử đối với nhóm này. U92 tiếp địa hình/đọc bản đồ khi được giao. Mốc 03/12 không đổi: Q28 Đang kiểm, 32 ca V1 khác chưa bắt đầu, 6 phép đo U72 chờ; S01–S08 của mô hình mới chưa chạy browser/GPU. Giữ bằng chứng người dùng v61, 196 in_review/baseline và calibration unverified; U69 vẫn đã nghiệm thu 69/69=100%. Các mục cũ bên dưới giữ lịch sử.

**U86 ngày24/11:** hoàn thành kiểm tự động và hồ sơ, web giữ v61.377tests/typecheck đạt; build đúng commit live khớp65hash, ngân hàng0lỗi/197cảnh báo cũ, ba tuyến JSđạt ngân sách.33case browser và6case thiết bị chưa chạy; không tự điền kết quả hoặc chốt V1. Đã có hướng dẫn vận hành/nghiệm thu. Tiếp bằng chứng thực, giữ28/11 đo thiết bị,30/11 đóng băng và03/12 bàn giao; U69 đã nghiệm thu, U78–U85 sau V1.

**U77 ngày24/11 đã phát hành v61:** hướng dẫn modal mọi breakpoint, fullscreen lỗi có phản hồi, đóng tọa độ trả focus và chú giải dễ đọc.377tests/typecheck/build/SSR đạt;5test trước1pass4fail/sau5pass. Chưa native browser/WebGL375px/touch/calibration. Tiếp U86 phần V1 hồi quy/chuẩn bị nghiệm thu/bàn giao; U78–U85 sau V1, U72thiết bị28/11 và mốc30/11–03/12 giữ nguyên.

**U76 ngày24/11 đã phát hành v60:** sửa chọn địa danh bằng pointer và focus khi đóng/đổi panel, tăng chữ ô nhập mobile.372tests/typecheck/build/SSR đạt;4test trước1pass3fail/sau4pass. Chưa browser375px/light-dark/tile/fullscreen thật. Tiếp U77 V1 công cụ/chú giải địa cầu; U72thiết bị28/11 và mốc30/11–03/12 giữ nguyên.

**U75 ngày24/11 đã phát hành v59:** sửa callback animation Reveal muộn/lặp và giữ nội dung hiện khi observer bị chặn.368tests/typecheck/build/SSR đạt,4hồi quy trước4fail/sau4pass. Chưa kiểm browser animation/375px/dark. Tiếp U76 V1 Atlat màn hình hẹp; U72thiết bị28/11 và mốc30/11–03/12 giữ nguyên.

**U74 ngày24/11 đã phát hành v58:** sửa mục lục mobile khi focus rời bảng, thêm khoảng cuộn cho focus và tăng độ rõ nguồn/hướng dẫn bảng.364tests/typecheck/build/SSR đạt. Browser375px/dark/focus/cuộn thật chưa chạy; U72 vẫn chờ6phép đo thiết bị28/11. Tiếp U75 V1 chuyển động có mục đích/giảm chuyển động. Giữ đóng băng30/11 và bàn giao03/12; U69 đã nghiệm thu không bị mở lại.

**U73 ngày24/11 đã phát hành v57:** chữ chú thích thẻ và nút chọn lớp dễ đọc hơn; chủ đề xuất hiện ngoài poster; tìm bài có nhãn, hỗ trợ query dài và trả focus khi xóa.362kiểm thử/typecheck/build/SSR đạt. Tiếp U74 bài dài/mục lục/bảng/nguồn. U72 vẫn chờ6phép đo thiết bị thật28/11; browser375px/dark/focus mới chưa chạy. Giữ đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12. Chi tiết ở `U73_MONO_CLASS_SELECTION_2026-11-24.md`.

**Cập nhật 24/11:** người dùng đã nghiệm thu U69, ghi ở `ACCEPTANCE_U69_2026-11-24.json`. Chuỗi gốc 69/69 = 100%; không còn yêu cầu chốt lại U69. Những đoạn 68/69/chờ U69 dưới đây là điểm xuất phát của bản kế hoạch23/11. Các mốc hoàn thiện V1/đóng băng 30/11/nghiệm thu hồi quy 01–02/12/bàn giao 03/12 giữ nguyên; 33 case không được tự điền kết quả khi chưa có chi tiết. Đã đưa sớm hai P2 điều khiển3D vào phiên 24/11; tiếp phần đo tải bank U71.

Ngày lập: **23/11/2026**, giờ Việt Nam UTC+7 (Asia/Bangkok). Phạm vi đã được người dùng xác nhận: **V1 ổn định với 196 mục hiện có, giao diện hoàn thiện và nghiệm thu kỹ thuật/trải nghiệm đầy đủ**. Mốc bàn giao nội bộ đề xuất: **18:00 ngày 03/12/2026**.

## Điểm xuất phát và phạm vi bàn giao

GEOEASY hiện có 196 mục học, 340 câu bốn lựa chọn, 56 cụm đúng–sai và 196 minh họa. Site v52 đã sửa việc đổi query làm khởi tạo lại trang ôn/Atlat; 333 kiểm thử, typecheck và build đạt. Đã kiểm 16 skill cục bộ: 366 tệp khớp bản nguồn đã lưu, 60 script qua kiểm cú pháp và 8 phép thử cục bộ đạt. Thư viện không tự cấp thêm công cụ browser.

Chuỗi kế hoạch gốc vẫn **68/69 đợt đã chốt = 98,6%**. U69 còn chờ nghiệm thu trực tiếp. Đây là tỷ lệ đợt đã chốt, không phải tỷ lệ hoàn tất thời gian, chất lượng học thuật hoặc khối lượng mười ngày tới.

V1 gồm toàn bộ luồng đang có: chọn lớp → đọc bài/hai chế độ → minh họa/thực hành → ôn tập/làm đề/lịch sử → Atlat và 3D → quay lại đúng bài. Giữ Mono Portfolio, logo, tám poster theo lớp/chủ đề, sáng/tối, giảm chuyển động, mã bài/route, dữ liệu đã lưu và địa chỉ/quyền truy cập hiện tại.

Các đợt bổ sung câu hỏi **U78–U84**, tính năng sao lưu **U85**, tài khoản/đồng bộ mới và thiết kế lại toàn bộ được để sau 03/12. U70–U77 chỉ lấy phần rà lỗi, hoàn thiện và tối ưu phục vụ V1. U86 là nhãn công việc hồi quy/bàn giao được đưa sớm vào mốc này; không giả định đã triển khai mọi đề xuất U70–U85. Tổng 69 đợt cũ giữ nguyên, không gộp cơ học 17 đề xuất vào mẫu số tiến độ.

Phê duyệt học thuật được theo dõi riêng: hiện 0 provisional/196 in_review. Bàn giao kỹ thuật không tự đổi baseline hoặc tuyên bố giáo viên đã duyệt toàn bộ. Những lỗi nội dung được xác nhận trong quá trình nghiệm thu phải được sửa và ghi nguồn; việc tăng mật độ ngân hàng câu hỏi không thuộc phạm vi V1 này.

## Điều kiện hoàn tất V1

1. **Truy cập và điều hướng:** 196 mã bài vẫn hợp lệ, hai chế độ đọc và liên kết bài–Atlat–3D/ôn đúng ngữ cảnh; không có lỗi chặn sử dụng trên các luồng đã định.
2. **Giao diện:** desktop và 375 px, sáng/tối; header/menu/poster/bài dài/bảng/toolbar/dialog đọc được, không tràn ngang ngoài vùng bảng được cuộn, không che tiêu điểm hoặc nút quan trọng. Giữ phong cách nghệ thuật Mono.
3. **Bàn phím và phản hồi:** skip link, Tab/ShiftTab, Enter/Space/Esc, mục lục, lựa chọn/kiểm tra/làm lại, dialog và phím địa cầu hoạt động đúng. Giảm chuyển động theo cả hệ thống và lựa chọn cá nhân.
4. **Ôn tập và dữ liệu:** tạo đúng phạm vi, chấm đúng, giữ thứ tự/đáp án/deadline khi mở lại; tự nộp quá hạn, lịch sử không trùng; đổi bộ lọc không làm mất trạng thái cần giữ. Kiểm riêng bộ nhớ bị chặn/cross-tab trong môi trường thử tách biệt với dữ liệu thật.
5. **Atlat/3D:** ba luồng lớp 7 B1/B5/B9, tìm/lớp/chú giải/fullscreen và quay lại bài đạt. Địa cầu tải/fit/zoom/ghim/picking/phím và bốn mô-đun học được thử trong renderer thật. Trạng thái hiệu chuẩn chỉ thay đổi khi có bằng chứng phù hợp; nếu còn sai phải ghi nhận và xử lí trước khi ký nghiệm thu chức năng đó.
6. **Hiệu năng:** giữ ngân sách JS gzip9 hiện có cho trang lớp ≤135.000 byte, Atlat ≤200.000 byte, địa cầu ≤325.000 byte. Đo riêng cold/warm load, GLB, thiết bị, mạng và cache; không dùng số byte để thay FPS/LCP. Tối ưu mới chỉ gộp khi có lợi ích đo được và hồi quy đạt.
7. **Phát hành/bàn giao:** mọi lỗi P0/P1 đã đóng và được thử lại; source, build, archive và Site version đối chiếu đúng; có tài liệu vận hành, nguồn/giấy phép, kết quả nghiệm thu và danh sách giới hạn còn lại.

P0 là lỗi chặn website/làm mất dữ liệu/chấm sai nghiêm trọng. P1 là lỗi chặn một luồng học, ôn, Atlat/3D hoặc điều khiển bắt buộc. P2 là cải thiện trình bày nhỏ không cản trở sử dụng. P0/P1 được ưu tiên trước mọi hiệu ứng hoặc tối ưu tùy chọn.

## Lịch thực hiện

Lịch gồm 10 ngày từ 24/11 đến 03/12, tính cả cuối tuần 28–29/11. Công việc thực hiện qua các phiên làm việc tiếp theo; không có tác vụ tự động theo giờ được tạo bởi tài liệu này.

| Ngày | Công việc chính | Đầu ra để chốt ngày | Skill sử dụng |
| --- | --- | --- | --- |
| **23/11** | Kiểm lại 16 skill; sửa lỗi giữ trạng thái khi đổi query trong U69 | Đã có v52, 333 test/typecheck/build; hồ sơ skill và kiểm thử trước thất bại/sau đạt. Ảnh native trang chủ 1200×750 được xem riêng | Ponytail review, kiểm toàn vẹn thư viện |
| **24/11** | U70 rà rủi ro theo luồng route → dữ liệu → storage/3D; phân loại P0/P1/P2. Chốt người/công cụ thử trực quan | Backlog có tình huống tái hiện, cách sửa nhỏ nhất và thứ tự; có đường thực hiện QA trước 25/11 | Ponytail audit/review, UI UX Pro Max |
| **25/11** | U69.1 kiểm desktop/375 px × sáng/tối trên trang chủ, lớp, bài, ôn và các công cụ. Thử skip/menu/dialog | Ảnh/bằng chứng theo viewport và bảng kết quả; danh sách lỗi bố cục/focus. Không ghi “đạt” chỉ từ HTML/CSS | UI UX Pro Max, design-system, ui-styling, Mono |
| **26/11** | Sửa lỗi giao diện đã tìm được; phần V1 của U73/U74: header, poster, bài dài, mục lục, bảng/nguồn | Các lỗi đã sửa có thử lại; giữ artwork/token/route/tiến độ. Không mở một cuộc thiết kế lại | UI UX Pro Max, design-system, ui-styling, brand, Ponytail Full/review |
| **27/11** | U69.2 kiểm luồng ôn/làm đề/khôi phục/hết hạn/lịch sử và trường hợp bộ nhớ lỗi, đổi bộ lọc/cross-tab | Dữ liệu/lượt làm giữ đúng; kiểm hai chế độ và chấm điểm; lỗi logic có kiểm hồi quy phù hợp | Ponytail Full/review, UI UX cho trạng thái/lỗi |
| **28/11** | U69.3 kiểm Atlat và 3D thật; phần V1 của U71/U72: đo tải bank, GLB và vòng đời mô hình | Kết quả ba preset, ghim/camera/zoom/phím, bốn mô-đun; số đo có thiết bị/network/cache. Chỉ tối ưu nút thắt đã đo | UI UX Three.js, Ponytail Full/review |
| **29/11** | Phần V1 U75–U77: sửa thao tác mobile/toolbar/legend, hoàn thiện chuyển động và giảm chuyển động theo lỗi thực tế | Các luồng công cụ/keyboard/reduced motion thử lại; không trì hoãn giá trị học tập/đáp án để chạy animation | UI UX Pro Max, ui-styling, brand, Mono, Ponytail review |
| **30/11** | Đóng P0/P1, kiểm các sửa chéo và **đóng băng phạm vi tính năng**; tạo release candidate | Danh sách lỗi/giới hạn cập nhật, không thêm tính năng hoặc đổi kiến trúc lớn sau mốc này. Tối ưu chưa đủ bằng chứng giữ ngoài bản giao | Ponytail review/debt, design-system |
| **01/12** | Nghiệm thu toàn bộ ma trận V1 trên bản candidate; kiểm cấu trúc 196 mục/340 MCQ/56 case và đường đi thực | Checklist có người thử/ngày/browser/viewport/kết quả/bằng chứng. Phân biệt kiểm tự động với kiểm trực tiếp | UI UX, brand, Ponytail review; Socratic chỉ hỗ trợ câu chữ nếu cần |
| **02/12** | Sửa hồi quy, kiểm lại các luồng bị tác động và chạy kiểm bắt buộc; phát hành bản dự kiến bàn giao | P0/P1 = 0; test/typecheck/build và native deployment đối chiếu; giữ ngày này làm đệm sửa lỗi, không thêm tính năng | Ponytail Full/review, UI UX |
| **03/12** | Kiểm nhanh trên đúng bản web đã phát hành, hoàn tất hồ sơ và **bàn giao trước 18:00 UTC+7** | Web/commit/version, tài liệu chạy/bảo trì, skill registry, nguồn/giấy phép, checklist ký nhận và tồn đọng sau V1 | Ponytail review/debt/help, brand/design-system cho tính nhất quán |

Nếu U71 cần thay đổi lớn vào tải dữ liệu nhưng không chứng minh được tương thích lượt ôn cũ trước khi đóng băng, giữ cách tải hiện tại đã kiểm được và ghi tối ưu này sau V1. Nếu tối ưu tài nguyên 3D cần bản dẫn xuất, giữ GLB gốc và chỉ đưa bản dẫn xuất vào khi chất lượng/UV/ghi công được đối chiếu. Các điều kiện này bảo vệ lịch bàn giao và dữ liệu người học.

## Cách tích hợp 16 skill để tối ưu quy trình

| Nhóm | Vai trò thực tế trong V1 |
| --- | --- |
| **Ponytail Full** | Mỗi thay đổi code: đọc caller, dùng lại cấu trúc/helper/components hiện có, sửa đủ yêu cầu và giữ validation/error/accessibility. Không tối ưu theo số dòng mã đơn thuần |
| **Ponytail review** | Trước mỗi bản phát hành: kiểm diff và mã liên quan. Mỗi phát hiện cần tình huống cụ thể; lỗi logic có kiểm hồi quy tái hiện được |
| **Ponytail audit/debt** | Audit có phạm vi ngày 24/11; ledger giới hạn ở 30/11 và 03/12. Marker không đại diện mọi nợ kỹ thuật |
| **UI UX Pro Max** | Tra cứu đúng vấn đề về keyboard, responsive, motion, trạng thái. Kết hợp với quan sát browser, không dùng kết quả tra cứu làm chứng nhận |
| **design-system/ui-styling/brand** | Giữ `src/styles/theme.css`, component/React/Tailwind và phông/logo/cách viết đang có. Dùng cùng một chuẩn cho các trang |
| **Mono Portfolio** | Giữ giấy/lưới, chữ mực, nhãn và poster; màu đúng–sai/dữ liệu học tập tiếp tục có ý nghĩa riêng |
| **design** | Điều phối đúng nhánh thiết kế đang làm, tránh bật toàn bộ workflow tạo asset |
| **socratic-tutor** | Tham khảo câu hướng dẫn buộc người học suy luận khi cần chỉnh nhỏ; không tự bật gia sư/đánh giá mastery hoặc thêm gợi ý trong chế độ thi |
| **banner-design/slides** | Dùng khi thực sự cần ấn phẩm/hướng dẫn được yêu cầu; không là hạng mục bắt buộc của deadline V1 |
| **Ember/Ponytail gain/help** | Ember tham khảo pattern khi phù hợp; help phục vụ bàn giao; gain chỉ là benchmark tác giả, không tính thành hiệu suất GEOEASY |

Một vòng làm việc: **đọc phạm vi → tái hiện lỗi → thay đổi nhỏ → kiểm phần tác động → review → kiểm bắt buộc/build → thử trực quan → phát hành đúng source → ghi bằng chứng**. Chạy các kiểm độc lập cùng đợt; chỉ lặp khi có thay đổi, lỗi mới hoặc phần chưa được xác minh. Không thêm dependency/provider chỉ để áp ví dụ trong skill. Tài liệu bổ sung: `skills/HEALTHCHECK_2026-11-23.json` và `PONYTAIL_INTEGRATION_2026-11-18.md`.

## Đường nghiệm thu và các mốc chặn

Hiện chưa có công cụ `cua_repl.js` trong phiên managed; trạng thái hỗ trợ Desktop được khai báo không đồng nghĩa có thể điều khiển browser. Không yêu cầu người dùng cài Codex Desktop để sử dụng GEOEASY.

**Đường A:** khi Cloud cung cấp công cụ browser được hỗ trợ, thử trực tiếp theo quy trình Sites. **Đường B:** người dùng/người thử duyệt trên Chrome/Cốc Cốc đang có, điền `QA_CHECKLIST_V1_2026-12-03.csv`. Mỗi dòng ghi người thử, browser, viewport/theme, ngày giờ, kết quả và bằng chứng. Kết quả người thử và kết quả agent được ghi riêng; không tự nhận đã thử thao tác thay người dùng. Bản native screenshot v52 chỉ hỗ trợ đánh giá phần đầu trang chủ sáng 1200×750.

- **Trước hết ngày 24/11:** xác định đường QA và người thử. Nếu không có cách thử trực tiếp trước 25/11, báo ngay rủi ro deadline; lập trình/SSR tiếp tục nhưng không được ký U69 bằng các phép kiểm đó.
- **30/11:** chốt phạm vi và release candidate; không có P0/P1 chưa có hướng xử lí và người phụ trách.
- **02/12:** mọi P0/P1 phải có kết quả sửa/thử lại; nếu còn lỗi chặn, báo phạm vi bị ảnh hưởng để ra quyết định, không tuyên bố “hoàn tất” vì đã đến hạn.
- **03/12:** bàn giao có bằng chứng và giới hạn rõ. Mở quyền truy cập rộng hơn chỉ thực hiện theo yêu cầu chia sẻ riêng của chủ sở hữu.

Không đổi hiệu chuẩn thành `verified` hoặc baseline học thuật chỉ để đạt deadline. Rủi ro quan trọng nhất hiện tại là khả năng thử browser/thiết bị thật; tiếp theo là hồi quy dữ liệu ôn khi đổi tải bank và tài nguyên GLB22,7MB. Ngày 02/12 được giữ cho sửa phát sinh thay vì xếp thêm chức năng.

## Cách báo cáo tiến độ

Sau mỗi phiên ghi ba phần: **đã xong có bằng chứng; đang vướng; việc tiếp theo và mốc ngày**. Theo dõi riêng: mã nguồn/kiểm tự động, ma trận browser đã chạy, P0/P1/P2, phát hành, duyệt học thuật. Giữ 98,6% của chuỗi cũ cho đến khi U69 đạt điều kiện; sau đó báo 69/69 đợt kỹ thuật đã chốt và trạng thái duyệt học thuật riêng. Không suy phần trăm từ số ngày đã trôi qua.

## Phiên tiếp tục U70 ngày 23/11

Đã hoàn thành audit có giới hạn ở route, tiến độ/lượt ôn và vòng đời 3D. Hai lỗi P1 lưu/khôi phục tiến độ đã vá, có hồi quy và phát hành ở Site v53; 339 kiểm thử, typecheck, build và SSR đạt. Hai P2 điều khiển mô hình có proof CPU/source, xếp sửa/thử lại 28–29/11. Chi tiết ở `U70_V1_RISK_AUDIT_2026-11-23.md` và `evidence/u70-risk-2026-11-23/findings.json`. Các mốc 25/11, 30/11, 03/12 giữ nguyên; chưa có kết quả browser, chưa chốt U69.

## U71 hoàn thiện trong phiên 24/11

Đã tách tải bank theo lớp và kiểm khôi phục/đổi lớp/tải lỗi/deadline. 353 kiểm thử, typecheck/build/SSR đạt; giảm JS theo lớp đã đo cả bank tải sau shell, không coi là thời gian thiết bị. Chi tiết ở `U71_GRADE_LOADING_2026-11-24.md`. Tiếp phần V1 của U72; mốc đóng băng và bàn giao giữ nguyên.

## U72 phần kỹ thuật trong phiên 24/11

Đã sửa progress khi mở lại lượt tải dùng chung, kiểm lifecycle/retry/ẩn tab/dispose bằng runtime và fixture CPU; 360 kiểm thử, typecheck/build/SSR đạt. U72 chưa hoàn tất phần đo thiết bị thật: `U72_DEVICE_MEASUREMENTS_2026-11-24.csv` có sáu dòng chưa chạy, giữ lịch 28/11. Tiếp U73 độc lập, không thay mốc đóng băng 30/11 và bàn giao 03/12.
