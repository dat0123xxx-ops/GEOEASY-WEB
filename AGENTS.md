# WEBSITE GEOEASY

## Ghi chú phiên bản và đồng bộ GitHub — 23/12/2026

- Đã xuất bản Sites v105/source974098a và đồng bộ mã lên GitHub main/ea89fc0; cây nguồn trùng5c8374c. CI51336738974 đạt621tests/typecheck/build/releasecheck. Biên nhận theo sau chỉ tài liệu. Cloudflare cũ trả404 cảtrangchủ và/cap-nhat; chưa xác nhận hosting. Hai fixture source-appendix mới lược bản sao metadata riêng bằng prefix đã kiểm hash, giữ toàn bộ guard và runtime.

- Theo yêu cầu mới, thêm `/cap-nhat` và liên kết ở chân trang, giữ bố cục trang học hiện có. Xem `handoff/RELEASE_NOTES_2026-12-23.md` và evidence; ghi biên nhận thật sau xuất bản.
- Người dùng đã yêu cầu rõ “đồng bộ với bản website đã công khai trên github”. Được đồng bộ các cập nhật nguồn hiện có tới `dat0123xxx-ops/GEOEASY-WEB/main`; không tiếp tục áp dụng trạng thái chờ xác nhận của v101–v104. Giữ quyền GitHub, Site ID/audience và Worker. Không coi push/CI là bằng chứng Cloudflare đã live; kiểm manifest/bản dựng thực tế riêng.

Làm việc bằng tiếng Việt. GEOEASY là website học Địa lí trực quan cho học sinh lớp 6–12, theo bộ Kết nối tri thức với cuộc sống. Lớp 6–9 dùng phần Địa lí của môn Lịch sử và Địa lí.

## Nguồn GitHub duy nhất — quyết định ngày 03/12/2026

- Người dùng đã chọn **dat0123xxx-ops/GEOEASY-WEB/main**. Đọc `SOURCE_OF_TRUTH.md` khi bắt đầu và trước thao tác Git/phát hành. Mọi cập nhật GitHub tiếp theo chỉ đẩy tới kho này; dừng cách cập nhật song song hai kho trong ghi chú sửa Cloudflare trước đó.
- `geoeasy-v01` trên GitHub giữ làm dự phòng trong thời gian chuyển kết nối, không tiếp tục ghi/đẩy các cập nhật mới vào bản sao. Không xóa/lưu trữ/đổi quyền repo trong đợt chốt nguồn này. Đã đối chiếu 412 file ứng dụng/tài nguyên và cấu hình Cloudflare/lockfile giống nhau, không có mã riêng ở bản sao cần hợp nhất.
- Worker Cloudflare vẫn tên `geoeasy-v01`; repository cần nối là `GEOEASY-WEB`, branch `main`. Đổi kết nối Git của Worker còn chờ thao tác trong tài khoản Cloudflare; không tự ghi đã chuyển hoặc đã live từ kho gốc khi chưa có bằng chứng.
- Remote `sites` là hạ tầng của Sites, không phải kho GitHub thứ hai. Giữ `.openai/hosting.json`, Site ID và quyền truy cập khi phát hành bằng Sites. Học liệu, dữ liệu học, UI, baseline/tiến độ nghiệm thu không thay trong việc chốt nguồn.

Mốc bàn giao ngày 13/11/2026 là mã nguồn Site phiên bản 10, commit `ffc0bb0546a0b3d872c18e8bad323f7624788b83`. Đối chiếu `handoff/SOURCE_SNAPSHOT.json`, `handoff/CURRENT_STATE.md` và mã nguồn trước khi cập nhật.

## Bắt đầu phiên

1. Đọc `START_HERE.md`, `handoff/CURRENT_STATE.md` và `handoff/ROADMAP.md`.
2. Khi sửa nội dung, đọc `handoff/CONTENT_RULES.md`. Khi sửa kỹ thuật hoặc triển khai, đọc `handoff/TECHNICAL.md`.
3. Chạy các kiểm tra phù hợp và xem `git status`. Giữ các thay đổi của người dùng, làm trên nhánh riêng khi dùng Git.
4. Tiếp tục trong phạm vi đã được giao. Tự giải quyết lựa chọn kỹ thuật có thể đảo ngược, hỏi khi thiếu dữ kiện thiết yếu.
5. Ghi kết quả thực tế sau mỗi đợt để phiên sau tiếp nối được.

## Nội dung cho học sinh

- Dùng đúng lớp, tên sách, bài, thứ tự đề mục và các nhánh của SGK đã đối chiếu. Mã danh mục hiện có 196 mục. Các tài liệu lịch sử ghi 194 mục thuộc mốc cũ.
- Viết kiến thức ngắn, rõ, giữ ý trọng tâm. Lời văn hướng đến học sinh tự học.
- Hai chế độ Học chi tiết và Ghi nhớ nhanh dùng chung kiến thức. Bản nhanh cần giữ quan hệ nguyên nhân, điều kiện và đơn vị.
- Gắn nguồn, thời điểm và phạm vi vào số liệu. Ghi rõ dữ kiện giả định và sơ đồ giản lược.
- Nguồn lập mục lục và nguồn kiểm chứng nội dung có vai trò riêng. Đối chiếu SGK học sinh để xác nhận cấu trúc.
- Nội dung văn bản, câu hỏi, minh họa và trạng thái xuất bản được kiểm tra riêng. `provisional` là tạm duyệt nội bộ.
- `src/content/lessonApprovalBaseline.json` lưu dấu phiên bản được tạm duyệt. Khi sửa bài, giữ cơ chế đưa bản mới về `in_review`. Cập nhật mốc duyệt khi có căn cứ duyệt cụ thể.
- Câu bốn lựa chọn có một đáp án đúng và lời giải. Cụm đúng–sai có dữ kiện, từng nhận định và giải thích.
- Khi có yêu cầu xuất Word có gạch chân đáp án, gạch chân riêng chữ A/B/C/D của đáp án đúng theo yêu cầu người dùng.

## Trải nghiệm và học liệu

- Giữ logo tại `public/assets/geoeasy/geoeasy-logo.png`. Theo yêu cầu mới ngày17/11/2026, dùng phong cách Mono Portfolio: giấy xám/lưới nghiêng, chữ mực, nhãn tối và poster2:3; giữ sáng/tối, điều hướng và màu mang ý nghĩa của dữ liệu/đúng–sai. Người dùng đã cho phép sao chép/tối ưu mẫu trước U56.
- Tương tác cần phản hồi khi chọn, kiểm tra, đổi mẫu và làm lại. Hỗ trợ bàn phím, tiêu điểm, nhãn đọc được và giảm chuyển động.
- Kiểm tra màn hình hẹp khoảng 375 px và cả máy tính khi có trình duyệt thử nghiệm.
- Atlat G01 dùng Leaflet. Các luồng lớp 7 Bài 1, 5, 9 mở châu Âu, châu Á, châu Phi và giữ đường quay lại bài.
- Dùng lại bốn mô-đun cấu tạo, các quyển, kiến tạo, khí áp và gió mùa qua liên kết đề mục đã có.
- Mô hình và sơ đồ cần ghi rõ quy ước kích thước, màu, thời gian và giới hạn khoa học.
- Earth Viewer có phần camera, trục và zoom được người dùng đưa vào đợt tinh chỉnh cuối. Giữ phạm vi này cho đợt đó hoặc khi có yêu cầu mới cụ thể. Mô hình gốc ở `public/assets/geoeasy/earth.glb`; trạng thái hiệu chuẩn vẫn `unverified`.

## Mã nguồn và kiểm tra

- Stack hiện tại là React, TypeScript, Vite, Tailwind, Three.js và Leaflet. Tái sử dụng cấu trúc và hàm đã có.
- Giữ mã bài, đường dẫn và định dạng dữ liệu tiến độ tương thích với dữ liệu trình duyệt đã lưu.
- Dùng `pnpm-lock.yaml` và pnpm 11.25.0 để cài đúng phụ thuộc.
- Lệnh kiểm tra là `npm run typecheck`, `npm test`, `npm run build`. Mốc bàn giao đạt 114 kiểm thử.
- Thêm kiểm thử khi cần bắt hồi quy cụ thể. Báo rõ phép kiểm tra đã chạy và phạm vi còn cần nghiệm thu.
- Kiểm tra nguồn, giấy phép và ghi công khi thay học liệu hoặc nhà cung cấp dữ liệu.
- Mỗi đợt ghi mục tiêu, file thay đổi, kết quả, hạn chế và bước tiếp theo. Cập nhật hồ sơ thay vì dựa vào trí nhớ của cuộc trò chuyện.

## Phát hành

- Người dùng ưu tiên duyệt qua bản dựng web. Tạo ZIP khi người dùng yêu cầu xuất hoặc bàn giao.
- Site hiện có quyền truy cập riêng cho chủ sở hữu. Giữ cùng `project_id` trong `.openai/hosting.json` khi cập nhật Site đó.
- Thực hiện thay đổi quyền truy cập hoặc chuyển nơi lưu trữ theo yêu cầu cụ thể của người dùng.
- Lấy quyền kết nối và thông tin xác thực mới qua công cụ của môi trường đang dùng khi cần. Quản lí chúng ngoài mã nguồn và tài liệu.
- Mốc 13/11 là bàn giao để tiếp tục phát triển. Đọc yêu cầu mới để xác định phạm vi của phiên Codex.

## Skill bổ sung ngày 17/11/2026

- Đã nạp cục bộ 8 skill trong `.agents/skills` và 2 mẫu tham khảo trong `.agents/reference-skills`. Đọc `handoff/SKILL_INTEGRATION_2026-11-17.md` và registry khi chọn; các thư mục này ngoài Git/gói web, có thể cần nạp lại trong môi trường mới.
- Skill được chọn theo tác vụ, không tự chạy toàn bộ workflow trong gói. UI UX Pro Max là đầu mối tra cứu UI; design-system/ui-styling/brand hỗ trợ đúng phần cần giải quyết. Giữ `src/styles/theme.css` là nguồn token chuẩn, logo, component và stack hiện có.
- Socratic hỗ trợ câu hỏi suy luận/luyện tập khi phù hợp; không tự mở phiên gia sư, đánh giá mastery hoặc đưa gợi ý vào chế độ thi. Kiến thức vẫn đối chiếu SGK/primary source, không dùng skill thay nguồn học thuật.
- Mono Portfolio đã được người dùng chọn để chuyển giao diện trước U56; đọc `handoff/MONO_INTERFACE_BEFORE_U56_2026-11-17.md`. Giữ controller/Router hiện có khi chuyển mẫu, không thay nội dung hoặc logic học tập. Ember vẫn tham khảo theo tác vụ; banner/slides khi có yêu cầu ấn phẩm. Đợt giao diện bổ sung không tăng tổng69đợt; U56 chỉ bắt đầu khi được giao tiếp.

## Skill Ponytail và kế hoạch bổ sung ngày 18/11/2026

- Đã nạp thêm6skill Ponytail5.3.3 vào `.agents/skills`, theo tác vụ; tổng16skill (14theo tác vụ,2mẫu tham khảo). Registry hiện hành: `handoff/skills/REGISTRY_2026-11-18.json`; đọc `handoff/PONYTAIL_INTEGRATION_2026-11-18.md` khi dùng. Không thay chỉ dẫn dự án bằng AGENTS.md trong ZIP.
- Khi gọi Ponytail cho code, ưu tiên mứcFull: hiểu luồng/caller, tái sử dụng component/helper và thư viện đã có, sửa đủ yêu cầu, có kiểm tra phù hợp. Review/audit/debt là bước đọc/báo cáo; không tự refactor ngoài phạm vi. Dùng tiếng Việt, giữ Mono, dữ liệu, validation, xử lí lỗi, accessibility, hiệu chuẩn và phê duyệt học thuật.
- Đây là thư viện cục bộ, chưa đăng ký plugin native hoặc hook/cấu hình toàn cục. Các bản benchmark của Ponytail không phải số đo GEOEASY; skill không thêm công cụ browser.
- Người dùng đã yêu cầu đề xuất các đợt tiếp theo. `handoff/NEXT_UPDATES_2026-11-18.md` chứa U69chia việc và đề xuấtU70–U86, chưa phải lệnh triển khai. Chuỗi gốc vẫn69đợt,đãchốt68/69=98,6%;U69v51chờ nghiệmthu. Không tự khởi động hoặc cộng các đề xuất vào tiến độ.

## Mốc bàn giao V1 ngày03/12/2026

- Người dùng đã chốt phạmvi V1ổn định với196mục hiện có,giao diện hoàn thiện vànghiệmthu kỹthuật/trải nghiệm trước03/12. Dùng `handoff/DELIVERY_PLAN_2026-12-03.md`/`.json` làmkếhoạch hiện hành;đềxuất mởrộng18/11làbacklog. U78–U85đểsauV1.
- Đóngbăng phạmvi30/11,nghiệmthu01–02/12,bàn giao03/12;33case ở `handoff/QA_CHECKLIST_V1_2026-12-03.csv`. Kiểmtratrựcquan quaCloudđược hỗtrợ hoặcngười thửtrênwebhiệntại,ghi rõngười thử/bằngchứng;không yêu cầuCodexDesktop. Giữhọc thuật/calibration riêng,không tựđánh dấuđãduyệt.
- Healthcheck16skill ngày23/11ở`handoff/skills/HEALTHCHECK_2026-11-23.json`;nạp theo tácvụ vàgiữtheme/component hiệncó. Sau mỗi phiên báođãxong/vướng/việctiếp;không suytiếnđộtừsốngày.

## Người dùng đã nghiệm thu U69 — 24/11/2026

- Người dùng xác nhận trực tiếp: “tôi đã nghiệm thu bước U69, hãy tiến hành tiếp tục”. Ghi nhận ở `handoff/ACCEPTANCE_U69_2026-11-24.json`, trên bản web v53 hiện có. Chuỗi gốc hoàn tất 69/69 = 100%; các ghi chú 68/69/chờ U69 phía trên là lịch sử.
- Tiếp tục phần V1 đã được giao trong kế hoạch 03/12, bắt đầu sửa hai P2 từ audit U70. Không yêu cầu nghiệm thu lại U69 để mở công việc tiếp theo. Phân biệt xác nhận chủ sở hữu với phép thử browser của agent và dữ liệu từng case chưa được cung cấp; giữ baseline học thuật và calibration `unverified`.

## U71 — tải theo lớp, 24/11/2026

- Route trình duyệt dùng `gradeContentLoader.ts`, `lessonLoader.ts` và `lessonBuilder.ts`; `learningContent.ts`/`lessonData.ts` là facade đồng bộ cho kiểm toán/script/test. Không import lại facade gom bảy bank từ runtime hoặc followup 3D.
- Giữ session ôn mounted khi tải/đổi lớp, nạp cả bank lượt lưu nếu khác lớp URL, dùng validator/deadline/bankVersion cũ và bỏ response đã lỗi thời. Đọc `handoff/U71_GRADE_LOADING_2026-11-24.md` trước khi đổi luồng này. Khi đo lợi ích phải cộng bank chunk tải sau shell, không chỉ đo static route.

## GitHub và remote phát hành — 24/11/2026

- Theo yêu cầu người dùng, `origin` là `https://github.com/dat0123xxx-ops/GEOEASY-WEB.git`, nhánh chính `main`. Mã nguồn và lịch sử được đồng bộ sang GitHub; cấu hình Site và quyền truy cập website giữ nguyên.
- Remote managed của Site được giữ dưới tên `sites`. Khi phát hành bằng Sites, lấy credential mới cho đúng project, đối chiếu `credential.remote_url` và dùng remote tương ứng; nếu checkout mới chưa có `sites`, thêm từ URL do Sites trả về. Không đổi `origin` GitHub hoặc gửi credential Sites tới GitHub.
- Push GitHub qua `origin`; push nguồn phát hành Sites qua `sites` tới nhánh do credential trả về, rồi đóng gói/triển khai đúng SHA theo quy trình Sites. Hai remote không tự đồng bộ; luôn xác nhận đích trước khi push. Không tự thay địa chỉ website hoặc công bố quyền truy cập rộng hơn khi đồng bộ Git.

## U72 — trạng thái ngày 24/11/2026

- Phần kiểm kỹ thuật/cached progress và lifecycle đã có hồi quy CPU. `EarthRuntime.lifecycle.test.ts` dùng renderer/transport fixture, không phải browser/GPU. Mọi thay đổi cache phải giữ dedupe/retry và progress đúng cho người tham gia giữa lượt tải.
- Phần đo thiết bị thật vẫn chờ theo `handoff/U72_DEVICE_MEASUREMENTS_2026-11-24.csv`; không ghi U72 đã hoàn tất phần này từ kiểm CPU. Giữ GLB gốc, baseline học thuật và calibration `unverified`; không mở lại yêu cầu nghiệm thu U69 đã được người dùng chốt. Có thể tiếp phần V1 U73 độc lập.

## U73 — trạng thái ngày 24/11/2026

- Đã phát hành phần V1 U73 thành v57: chú thích lớp lớn hơn và chủ đề ngoài poster; nhãn tìm bài, wrap query dài và ba nút xóa dùng chung focus ref. Giữ tranh/type2:3, Mono/token và dữ liệu học.362tests/typecheck/build/SSR đạt. Đọc `handoff/U73_MONO_CLASS_SELECTION_2026-11-24.md`; hai test focus dùng mock, chưa thay browser375px/dark/keyboard thực. Tiếp U74 bài dài/mục lục/bảng/nguồn; U72 thiết bị vẫn chờ.

## U74 — trạng thái ngày 24/11/2026

- Phần sửa U74 đã phát hành v58: mục lục mobile đóng khi focus ra ngoài, giữ Esc/chọn mục; scroll-margin/padding, nguồn14px/summary44px, hint bảng14px.364tests/typecheck/build/SSR đạt; hai test dùng React/ref fixtures và bỏ CSS trong test, chưa chứng nhận browser375px/dark/focus/cuộn thật. Đọc `handoff/U74_READING_LAYOUT_2026-11-24.md`; giữ ID/học liệu/Storage/Mono và U72thiết bị chờ. Tiếp U75 phần V1 chuyển động có mục đích/giảm chuyển động theo lỗi có căn cứ.

## U75 — trạng thái ngày 24/11/2026

- Đã phát hành v59: Reveal bỏ callback muộn/lặp sau focus/cleanup/giảm chuyển động và hiện nội dung nếu observer bị thiếu/chặn.368tests/typecheck/build/SSR đạt; bốn test React observer fixture không chứng nhận cảm nhận animation/browser375px/dark. Đọc `handoff/U75_PURPOSEFUL_MOTION_2026-11-24.md`; giữ CSS/Mono/học liệu/Storage/U71–U74. Tiếp U76 V1 Atlat màn hình hẹp, U72thiết bị còn chờ.

## U76 — trạng thái ngày 24/11/2026

- Đã phát hành v60: search chọn xong không mở lại sau focus, panel đóng cho phép cuộn về nút gọi và bỏ frame cũ; input/select mobile1rem.372tests/typecheck/build/SSR đạt; bốn test React/ref/RAF không thay browser375px/light-dark/touch/fullscreen/tile/network thật. Đọc `handoff/U76_ATLAS_MOBILE_2026-11-24.md`; giữ MapPage/preset/tiles/query/link bài/Storage/Mono/U71–U75. Tiếp U77 V1 công cụ/chú giải địa cầu; U72thiết bị vẫn chờ và calibration unverified.

## U77 — trạng thái ngày 24/11/2026

- Đã phát hành v61: hướng dẫn ModalDialog theo yêu cầu/mọi breakpoint; fullscreen xử lý API thiếu/từ chối và đúng container; đóng tọa độ focuscanvas, card wrap/nút44px/chú giải14px.377tests/typecheck/build/SSR đạt;5test UI dùng EarthRuntime/DOM/ref/fullscreen/timer fixture, không chứng nhận native browser/WebGL375px/touch/calibration. Đọc `handoff/U77_GLOBE_TOOLS_2026-11-24.md`; giữ engine/math/GLB/Storage/Mono/học liệu/U71–U76. Tiếp U86 phần V1 hồi quy/nghiệm thu/bàn giao, U78–U85 sau V1; U72thiết bị vẫn chờ.

## U86 — trạng thái ngày 24/11/2026

- Phần kiểm tự động/hồ sơ U86 hoàn thành, không sửa ứng dụng và giữ webv61.377tests/typecheck/CSS guard/SSR đạt; build worktree đúng source live tái lập65hash; bank0lỗi/197cảnh báo cũ và ba ngân sáchJS đạt. Đọc `handoff/U86_V1_REGRESSION_2026-11-24.md`, `V1_OPERATIONS_2026-11-24.md`, `V1_ACCEPTANCE_GUIDE_2026-11-24.md`.
- U86/V1 chưa được chốt:33case browser và6case thiết bị còn Chưa chạy; calibrationunverified/196in_review giữ riêng. Tiếp kiểm thực tế, ghi người thử/bằng chứng và sửa lỗi quan sát được; không suy kết quả từ CPU/SSR hoặc tạo thay đổi mới chỉ để tăng số đợt. U69 vẫn đã nghiệm thu69/69=100%; U78–U85 sau V1. Khi chỉ cập nhật hồ sơ, giữ version/source native hiện tại và đồng bộ GitHub riêng.

- U86 tiếp tục:15/15kiểm HTTP dịch vụ Atlat đạt (3metadata/12tile256×256), không phải case browser. Cloud desktop khai báo enabled nhưng chat chưa cung cấp control/viewer tool; đọc `handoff/U86_NETWORK_AND_BROWSER_2026-11-24.md`. Không gọi desktop bị tắt hoặc browser setup failed; không tự bật plugin/rebuild/điều khiển thay thế. Giữ33case browser/6device pending; bước cần tiếp là bằng chứng người thử hoặc công cụ browser được cung cấp, không lặp377tests khi không có thay đổi mới.

## Phản hồi người dùng ngày 25/11/2026

- Đã nhận xác nhận cơ bản mở/đọc/đóng Hướng dẫn trên máy tính và điện thoại; Chú giải kinh vĩ tuyến và Thông tin mô hình cũng hoạt động được, chưa tách kết quả theo từng thiết bị. Ghi ba luồng đạt theo báo cáo người dùng, không phải toàn Q28/V1. Browser/phiên bản/viewport/theme/thời điểm thử chưa cung cấp; cột viewport/theme worksheet là mục tiêu, không phải môi trường đã quan sát. Q28 Đang kiểm; 32 case khác chưa chạy; 6 ca đo thiết bị chờ. Đã hỏi tiếp browser, Tab/Shift+Tab/Esc/trả focus và lưu hiệu chỉnh giữ nguyên thông số; chờ trả lời, không tự điền đạt. Xem `handoff/USER_ACCEPTANCE_2026-11-25.md` và receipt trong evidence. Không bắt thử lại ba luồng cơ bản vừa xác nhận. Giữ web v61 và nghiệm thu U69 cũ; không chạy lại 377 tests hoặc deploy nếu chỉ ghi kết quả.

## Mốc hiện hành U86 v62 — 25/11/2026

- Đã phát hành v62: thông báo địa cầu phân biệt success/warning/info, không dùng dấu tích xanh cho lưu/fullscreen thất bại. 381 tests/typecheck/build đạt; 4 test mới kiểm lưu/reopen, ghi bị từ chối, cancel/trả focus và thông tin giảm chuyển động. 303 file còn lại giữ nguyên; giữ engine/GLB/Storage/calibration/Mono/học liệu. Đọc `handoff/U86_GLOBE_FEEDBACK_2026-11-25.md` và `LATEST_RELEASE.json`. Mốc giữ v61 ở ghi chú phía trên là lịch sử trước bản sửa này.
- Không sửa worksheet hoặc gán phản hồi người dùng v61 thành phép thử v62. Q28 Đang kiểm, 32 ca chưa bắt đầu, 6 phép đo thiết bị chờ. Browser/Tab/Esc/lưu trên thiết bị vẫn chờ phản hồi; không hỏi lặp các câu đang chờ và không coi cancel callback fixture là bàn phím thực. Tiếp nghiệm thu V1, không mở lại U69 đã chốt hoặc đổi calibration unverified. Giữ lịch 28/11–03/12; U78–U85 sau V1.

## Đề xuất mở rộng học liệu ngày 25/11/2026

- Người dùng yêu cầu thêm lộ trình mô hình 3D, lý thuyết cô đọng và tư duy phản biện. Đã lập `handoff/LEARNING_EXPANSION_ROADMAP_2026-11-25.md` và JSON: U87–U110, 24 đợt đề xuất, bốn mô hình ưu tiên, 21 bài lý thuyết pilot đủ khối 6–12, bốn mẫu hoạt động lập luận. Các đề xuất chưa được triển khai; không cộng vào 69/69 hoặc đánh dấu V1 hoàn tất. Giữ deadline 03/12, web v62 và các case nghiệm thu đang chờ; mặc định tính năng mới sau V1. U78–U85 vẫn trong backlog.
- Chế độ Ghi nhớ nhanh, sơ đồ quay/quỹ đạo/lát cắt và năm mục thư viện 3D đã có. Khi triển khai theo yêu cầu tiếp theo, đọc kế hoạch và nâng đúng khoảng trống; không làm lại chức năng hiện có. Giữ đề mục/ID/nguồn và baseline duyệt, quy ước mô hình, Mono/Storage/khả năng tiếp cận. Mẫu câu hỏi Socratic chỉ là tham khảo thiết kế, không tự kích hoạt phiên gia sư/mastery hoặc thêm gợi ý vào thi. Hiệu quả học tập cần bằng chứng pilot; kiểm phần mềm không tự chứng minh cải thiện tư duy phản biện.

## U87 đã hoàn thành phần chuẩn bị — 25/11/2026

- Người dùng đã yêu cầu bắt đầu lộ trình mới: “v thì tiến hành thôi”. Đã làm U87 bằng bộ chuẩn và tài liệu ngoài runtime: `handoff/U87_LEARNING_STANDARD_2026-11-25.md`, `handoff/learning/U87_LEARNING_CONTRACT_2026-11-25.json`, CSV ma trận và validation. Có 21 brief/51 đề mục/79 nhánh/42 câu tự kiểm; bốn đặc tả mô hình với 12 ca khoa học được định nghĩa, chưa chạy renderer. Bốn mẫu suy luận và rubric tách điểm chất lượng với mức hỗ trợ. Không tự chấm NLP hoặc suy năng lực dài hạn.
- Lộ trình mới đã được bắt đầu, U87 completed_preparation; 1/24=4,2% theo số đợt, implemented features=0. U87 dùng phần U86 tự động/hồ sơ đã xong; không giả định U86/V1 đầy đủ đã nghiệm thu. U88 tiếp ba bài geo6-b07/geo6-b08/geo10-b05 theo hợp đồng, tính năng sau V1 như kế hoạch hiện tại trừ khi người dùng đổi ưu tiên. Giữ web v62, U69 đã nghiệm thu, Q28/32 browser/6 device đang chờ và mốc 03/12. Chỉ thay hồ sơ thì không chạy lại 381 tests hoặc tạo Site version.

## U88 — bản biên soạn đã sẵn, chưa tích hợp — 25/11/2026

- Người dùng yêu cầu tiếp tục. Đã soạn ba bài geo6-b07/geo6-b08/geo10-b05 ở `handoff/U88_CONTENT_PREVIEW_2026-11-25.md`, JSON nội dung và patch tại `handoff/learning/U88_*`. 15 summary/3 takeaways, giữ 6 topic/9 nhánh, thêm 6 câu tự kiểm ngoài bank và điểm dễ nhầm. Patch thử trong bộ nhớ, builder/component thật SSR 6 trạng thái đạt; dữ liệu/nguồn/body/question/scopes bất biến. Đọc `handoff/U88_EDITORIAL_2026-11-25.md` và validation.
- U88 editorial_ready_pending_integration, không tính hoàn tất hoặc đã phát hành. Giữ lịch tính năng sau nghiệm thu V1 đã thống nhất; chưa áp dụng vào src/bank/UI. Khi tích hợp cần kiểm hash bank trước nhóm đầu, áp dụng các nhóm patch theo thứ tự và kiểm giá trị cũ. Điểm dễ nhầm/câu tự kiểm còn cần tích hợp vào bài, không vào đề thi hoặc tự chấm mở. Không đổi app/web v62, không chạy lại 381 tests nếu chỉ ghi hồ sơ. Tiến độ mới vẫn 1/24 chốt và 1 đợt có bản biên soạn.
- Errata U87: guard geo10-b05 nhắc Mặt Trời lên thiên đỉnh nhưng cấu trúc/body hiện có chưa chứa phần đó. Chưa tự thêm kiến thức/đề mục; kiểm nguồn SGK trước mở rộng. Giữ hồ sơ U87 cũ để truy vết; dùng errata U88 khi soạn/tích hợp. Q28/32 browser/6 device pending, U69 accepted và deadline 03/12 không đổi.

## U88–U91 đã phát hành v63 — 25/11/2026

- Người dùng giao trực tiếp “tiến hành từ U88 đến U91”, cho phép tích hợp/phát hành bốn đợt ngay. Ghi chú cũ “U88+ sau V1/chưa tích hợp” phía trên là lịch sử đối với U88–U91; U92+ giữ kế hoạch sau V1 trừ khi được giao sớm. Giữ deadline03/12, U69accepted, U78–U85backlog và nghiệm thu V1 đang chờ.
- U88–U91 đã phát hành **v63**, source `51124d119af1028934e8550e23b65f917b13375f`: ba bài tóm tắt/sáu câu tự kiểm, mô hình Trái Đất–Mặt Trời 3D/2D ngày đêm–mùa và hoạt động dự đoán–thử–giải thích. **393 tests/typecheck/build/SSR đạt**; 196 mục/340 MCQ/56 cụm/196 minh họa và dữ liệu tiến độ giữ nguyên. Mới 6 mục thư viện/26 bài liên kết. Lộ trình mở rộng 5/24 bước =20,8% theo số bước (U87 chuẩn bị +4 đợt tính năng), chưa là nghiệm thu. Xem `U88_U91_SOLAR_LEARNING_2026-11-25.md` và `LATEST_RELEASE.json`.
- Ba bài có `studyGuide`, nguồn và sáu đáp án tự mở, không vào đề thi hoặc Storage. `solarGeometry.ts` dùng chung cho Three.js/SVG/bảng; trục cố định, quỹ đạo tròn, độ dài ngày hình học90°, không hiệu chỉnh90,833°/khúc xạ. Không gán lịch/mùa thực hay dự báo thời tiết. Snapshot A/B bất biến; không tự chấm câu mở. Giữ GLB/runtime/calibrationđịa cầu cũ.
- CPU/React/SSR và393tests không thay browser/WebGL. S01–S08 mới chưa chạy; Q28Đangkiểm/32caV1chưabắtđầu/6devicechờ giữ nguyên và không gán bằng chứngv61 sangv63. Giữ196in_review/baseline; fingerprintU71cũ giữ nguyên, chỉ3overrideU88 trong fixture riêng. TiếpU92địa hình/đọc bản đồ khi được giao, song songnghiệmthuV1.

## Quỹ đạo tự chạy và zoom — v64, 25/11/2026

- Người dùng yêu cầu Trái Đất tự chạy quanh quỹ đạo và tăng thu phóng. Đã phát hành v64; quy tắc v63 không tự chạy được thay cho riêng quỹ đạo. `orbitPlaying` khởi tạo theo reducedMotion, độc lập `playing` của giờ ngày–đêm. Nút dừng nằm ngay khung; thao tác thông số/mẫu thử/chế độ dừng cả hai; ẩn tab dừng, ngoài viewport tạm ngừng. Không bật lại chuyển động khi tắt giảm chuyển động nếu chưa được người dùng gọi chạy.
- Camera toàn quỹ đạo 2–48; cận Trái Đất0,95–24, preset2,3 thay3,2 đơn vị; nút/phím dùng cùng clamp và giữ offset khi theo quỹ đạo. Giữ kiểm rời trang/resize/khả năng tiếp cận. 396tests/typecheck/build đạt, ba test mới; renderer/OrbitControls là fixture CPU, chưa browser/GPU/touch. Đọc `handoff/SOLAR_AUTOORBIT_ZOOM_2026-11-25.md`.
- Không đổi hình học/196bài/bank/Storage/Mono/GLB/địa cầu cũ; 320file bảo vệ khớp v63. Q28/32caseV1/6device và S01–S08 vẫn chờ, không gán bằng chứng v61 thành bản mới. Tiến độ mở rộng giữ5/24=20,8%, U92 chưa bắt đầu, V1 chưa nghiệm thu và deadline03/12 không đổi.

## Nút tạm dừng/phát tiếp và tự quay — v65, 25/11/2026

- Người dùng yêu cầu cải thiện nút dừng/phát tiếp và tự quay đồng thời khi đi quanh Mặt Trời. Đã phát hành v65; ghi chú v64 về hai bộ phát riêng là lịch sử. Trang dùng một `playing` cho hai chuyển động, nút Tạm dừng/Phát tiếp giữ config và tạo lại mốc thời gian RAF khi tiếp tục, không cộng bù khoảng đã dừng. Giữ reduced-motion/visibility/offscreen/mẫu thử/fallback safeguards.
- Tốc độ hiển thị 15° quỹ đạo và4giờ Mặt Trời mỗi giây; không phải tỉ lệ ngày–năm thật, đã ghi ngay trên UI. Không đổi solarGeometry/sceneObjects/SolarScene/camera. Scoped CSS của thanh nút giữ Mono/token; icons và status giúp đọc trạng thái. 398tests/typecheck/build đạt, hai test mới kiểm pause/resume và wrap360°/24h;14ca đích đạt. Đọc `handoff/SOLAR_PAUSE_RESUME_SPIN_2026-11-25.md`.
- Giữ321file bảo vệ so v64, dữ liệu/Storage/GLB/địa cầu cũ; không đổi baseline hay hiệu chuẩn unverified. Browser/GPU/touch còn chờ, không gán fixture hoặc xác nhận v61 sang v65. Không mở U92 hoặc tăng tiến độ5/24, V1 chưa chốt và deadline03/12 không đổi.

## U92 — ba bài địa hình/đọc bản đồ, v66,25/11/2026

- Người dùng yêu cầu “Tiếp tục”; đã triển khai U92 kế tiếp trong lộ trình. U92 đã phát hành v66, không còn chờ sau V1; giữ mốc03/12 và nghiệm thu riêng. U87–U92 đạt6/24=25% theo số bước, năm đợt tính năng và6/21 bài pilot tích hợp; không cộng vào chuỗi69/69 đã nghiệm thu. TiếpU93 mô hình địa hình/đồng mức.
- L6B14/L7B5/L8B2 thay21summary/3takeaways và thêm6 câu tự kiểm, giữ7topic/14nhánh/body/application/nguồn. LessonStudyGuide chỉ mở Mặt Trời cho whitelist3bài cũ, dùng getLessonLink cho Atlat hoặc fragment native #section-visual-learning giữ query. Không thêm3D chưa có, câu hỏi không vào thi hoặc Storage.
- 400tests/typecheck/build và6SSR trạng thái thật đạt;318file bảo vệ/193bài khác khớp v65. Fixture U71/U88 giữ nguyên, thêm3fingerprint U92; baseline duyệt và196in_review/0provisional/calibrationunverified không đổi. Đọc `handoff/U92_TERRAIN_LEARNING_2026-11-25.md`; SGK structure kế thừa hồ sơ cũ, primary USGS/NOAA/WMO đọc lại. Browser/GPU/tiles/giáo viên vẫn chờ; không gán fixture hoặc phản hồi v61 thành nghiệm thu v66.

## U93–U95 — mô hình địa hình, v67,25/11/2026

- Người dùng giao “tiến hành U93,94,95”; đã phát hành v67. U87–U95 đạt9/24=37,5% theo số bước,8đợt tính năng và2mô hình ưu tiên; không cộng vào chuỗi69/69 đã nghiệm thu. TiếpU96 nước/nguy cơ thiên tai. Giữ deadline03/12 và nghiệm thu V1 đang chờ.
- Route `/mo-hinh-3d/dia-hinh`, context whitelist L6B14/L7B5/L8B2 và về #section-self-check. Guide giữ link minh họa và Atlat cũ; thư viện7mô hình/28bài, nhómlandforms. `terrainNavigation.ts` tách metadata nhẹ khỏi dữ liệu và Three.
- `terrainGeometry.ts` dùng tam giác tuyến tính cùng dữ liệu cho3D/2D/đồng mức/lát cắt; không thay bằng bilinear độc lập. Profile phải cắt tại lưới và đường chéo; độ dốc max dùng |rise|/horizontal×100, không từ nét vẽ. Phóng đại chỉ transform; contour/route marker được nhấc nhẹ để vẽ, không tham gia số đo. Mẫu giả định không là địa hình thực hoặc đánh giá an toàn.
- U95 chọn tiêu chí, tuyến, hai facts khác nhau có thật và tự viết giải thích/phản biện/thông tin thiếu trước rubric; không tự chấm NLP. Đổi mẫu/A–B bắt đầu lượt mới đã có thông báo; đổi view/exaggeration/interval giữ ghi chép. Không thêm Storage hoặc đưa gợi ý vào thi.
- 411tests/typecheck/build đạt,11test mới;322file cũ/196bài/bank/Mono/solar65/GLB/baseline/worksheet giữ nguyên. Xem `handoff/U93_U95_TERRAIN_MODEL_2026-11-25.md`. CPU/React/Three renderer-controls fixture và SSR không thay browser/GPU/touch; T01–T07 mới chưa chạy, các case cũ giữ trạng thái. 196in_review/0provisional và hiệu chuẩn địa cầu cũ unverified không đổi.


## U96–U99 — lưu vực và giữ nước,25/11/2026

- Đã phát hành v68/source`b7764301f0f62ef885b705df3fe834e6a7b20cee` theo yêu cầu trực tiếp “Tiếp tục thực hiện u96-u99”.422tests/typecheck/build và19ca đích cuối đạt;322file bảo vệ/192bài khác giữ nguyên. Lộ trình13/24=54,2% theo số bước,12đợt tính năng,10/21bài pilot,3/4mô hình ưu tiên; không là nghiệm thu V1. Đọc `handoff/U96_U99_WATER_LEARNING_2026-11-25.md`. TiếpU100; deadline03/12 không đổi.
- Route`/mo-hinh-3d/luu-vuc`, metadata nhẹ `waterNavigation.ts`:L6B19/L8B6/L9B15/L10B11 vềself-check;L12B31 vềvisual cũ, chưa thêm lý thuyết U108. Thư viện8mô hình/31bài;10guide/20câu tự kiểm;26association cũ, Các quyển và minh họa nội bài giữ.
- Địa hình600×600m/lưới13×13cách50m dùng nội suy tam giác Terrain; D8 trên36ô100×100m chia2lưu vực180.000m². Hướng chảy là đồ hình không định thời gian. Cân bằng là hộp mặt gộp8bước:6mưa+2sau mưa; đất ban đầu ngoài hộp. Mưa=thấm+trữ mặt+ra, không đếm thấm hai lần; m³ khác m³/s. Hệ số/chi phí tự đặt, không dự báo lũ/cửa sông hoặc thiết kế công trình.
- A/B dự đoán trước ghi, frozen cấu hình/kết quả, báo khi đổi biến giữ hoặc biến đích giống. Hội đồng3gói kiểm ngân sách/giữ3đơn vị,2facts thật/khác nhau và phần viết trước rubric nhiều hướng; không NLP. Chỉ state trong trang, không Storage; đổi display giữ notes, đổi điều kiện khởi tạo council mới có thông báo.
- Scene nước tái dùng TerrainScene với factory tùy chọn; mặc định địa hình giữ nguyên. Geometry/material thêm thuộc group và dispose hiện có; không thêm RAF tự chạy/dependency. Bản2D/bảng/fallback, nút/phím góc nhìn/zoom có sẵn.
- W01–W08chưa chạy browser/GPU/touch/layout375px/light-dark/keyboard thật;422CPU/React/SSR không thay chúng. Q28/32V1/6device và các caseSolar/Terrain giữ trạng thái;196in_review/0provisional, baseline và GLB/calibrationunverified không đổi. Không yêu cầu nghiệm thu lạiU69.


## U100–U107 — gió và lập luận,25/11/2026

- User giao “Tiến hành từ U100-107”, đã phát hành v69/source`4ab3b6a382a28c5127fb83f0b296f3388079ff8c`.435tests/typecheck/build đạt;13test mới;331file bảo vệ/188bài khác nguyên vẹn. Mở rộng21/24=87,5% theo số bước,20đợt tính năng;18/21bài pilot;4/4mô hình ưu tiên triển khai, chưa là nghiệmthu/duyệt. Xem `handoff/U100_U107_CLIMATE_REASONING_2026-11-25.md`. TiếpU108–U110;03/12 và69/69cũ không đổi.
- U100/U104 chỉ53summary/8takeaways/8guide+16checks,19topic/34branch; body/mục tiêu/vận dụng/source/bank giữ. Giữ source fingerprintfixtures U71/U88/U92/U96;8override mới trongu100u104fixture. Đối chiếuSGK cũ không là duyệtgiáoviên mới.
- Route`/mo-hinh-3d/gio-vuot-nui` whitelistL7B1/L8B4/L10B9/L12B3 vềself-check; Scene tái dùngTerrainScene factory, không sửaTerrainScene/môhìnhcũ. Gióđổiđón/khuất; lưới4.000m/đườngkhí+100m; ngưỡng800/4.000m làgiảđịnh; không°C/mm/suất giảmnhiệtcốđịnh. Nhánh hạ cloud/rain=null chưađánhgiá, khôngphảikhô; vị tríkhônglàthờigian. WMOsourceđọc trước hiệnthực, vẫnchờgiáoviên.
- Route`/thuc-hanh/lap-luan` tabdu-lieu/chuoi-cung-ung/kiem-nguon,whitelistL9B2/L11B1/B2/B3/L12B11. Gắnguide/côngcụbài/production_chaincũ;L11B3chưa cóguideU108. Bảnggốcluônmở; đồthịđườngkhácđộdàicột,khônggọimọitrụckhông0làsai. GNIbìnhquân/tỉtrọng/giátrị/tăngtrưởng/hệgiágiữriêng.
- Supplycostkếhoạch1.000/1.120 khác thựcchi; giao100/100bìnhthường,0/40khiMdừng,100/60khiNdừng. Không cóxácsuất/hoàntiền/tồnkho. Sourcecards2chỉtiêuWB thật cùngVNM2020/21 nhưnghiệnhành/cốđịnh2015; snapshotAPI/evidencetestkhớp,ghi côngCCBY. Đây cùng1publisher,khônglà2nguồnđộclập;xétmức sốngcầnphânphối/dữkiệnxãhội.
- FormchungReasoningResponse yêu cầu2facts thật/khácnhau vàtựviếttrướcrubric,ẩn lại khi sửa. ChỉRAMtrang;đổitrục/cameragiữnháp,đổidataset/scenario/tabbắtđầumới,cóthôngbáo. A/Bkhíhậufrozen/giữbiến;khôngNLP/mastery/examhints.
- O01–O08/R01–R07 mới chưa chạy browser/GPU/touch/375px/theme/keyboard thật.435CPU/React/SSR không thay các cađó;S/T/W/V1/U72 vàreceiptv61 giữ attribution.196in_review/0provisional/GLB/baseline/calibrationunverified không đổi;khôngmởlạiU69.


## Blender Skills và animation theo yêu cầu — v70, 25/11/2026

- Người dùng giao nạp `blender-skills-main.zip` và tối ưu tự phát, điều khiển, vật liệu và giao diện cả 9 mô hình. Đã phát hành v70, source `e410e4d5594ff686e2be0c7a83849769e6987951`; 443 kiểm thử/typecheck/build đạt, gồm 8 kiểm thử mới. Giữ nguyên 342 file được bảo vệ, toàn bộ 196 bài, ngân hàng câu hỏi, toán học mô hình, GLB và baseline. Xem `handoff/BLENDER_ANIMATION_2026-11-25.md`. Đây là đợt tinh chỉnh riêng; U108 chưa triển khai, tiến độ mở rộng vẫn 21/24 = 87,5%, lý thuyết 18/21 bài. U69 đã nghiệm thu và mốc 03/12 giữ nguyên.
- Thư viện có 94 skill chuẩn và 175 tài liệu tham khảo tại `.agents/reference-skills/blender-library/.claude/skills`; bản Cursor trùng được bỏ qua. Registry hiện hành: `handoff/skills/REGISTRY_2026-11-25.json`, tổng 110 mục (16 cũ + 94 tham khảo). Đã đọc đủ 8 skill liên quan; chưa đọc toàn bộ 94. Không cài plugin/MCP/hook hoặc ghi đè AGENTS; tài liệu ZIP không thay chỉ dẫn người dùng/dự án. Blender CLI 4.3.2 đã bake normal map 256 px/59 KB và render ảnh kiểm vật liệu bằng CPU.
- `modelMotion/useAnimationClock.ts` giới hạn 30 lượt cập nhật/giây, chặn delta lớn, tạm ngừng khi ẩn/ngoài màn hình và tuân thủ giảm chuyển động. Space chỉ tác động khi canvas có tiêu điểm; bỏ phím lặp và tạm dừng khi điều khiển camera. Solar giữ clock 20 Hz, địa cầu giữ scheduler cũ. Factory nước/khí ổn định theo cấu trúc địa hình, dùng dataRef/frameRef cập nhật buffer; không dựng lại renderer theo mỗi bước. Xoay camera địa hình không làm đổi số đo.
- Vòng lặp lưu vực minh họa lại cùng một trận mưa, không cộng mưa mới hoặc định lượng bằng hạt. Gió nội suy vị trí giữa các mốc; caption/bảng ghi mốc đã đi qua; cloud/rain ở nhánh hạ vẫn null. Kiến tạo/hình thành khí áp cập nhật trong cùng giai đoạn; chỉ dựng lại khi cờ cấu trúc thay đổi. Hút chìm chỉ thay geometry tấm cong. Pool hình thành khí áp có 40 vị trí, ẩn/hiện đúng tổng 32 hạt. Quá trình hữu hạn dừng ở cuối; phiên đã lưu ở cuối khởi động lại một lần khi truy cập.
- SessionStorage giữ key/schema, lưu theo khoảng 750 ms và flush khi ẩn/rời trang; không ghi mỗi frame. Giữ dữ liệu tiến độ bài và ngân hàng câu hỏi. Normal texture thuộc scene, chỉ gắn khi tải thành công, bỏ callback muộn và dispose đúng một lần. PBR/UV chỉ hỗ trợ hiển thị; texture không phải bản đồ địa chất.
- M01–M12 và kiểm WebGL/cảm ứng/375 px/dark/Space/FPS/bộ nhớ trên thiết bị thật còn chờ. Kiểm thử CPU/React/SSR và ảnh Blender không thay nghiệm thu. Giữ worksheet V1/U72, bằng chứng người dùng v61 và trạng thái các ca cũ; 196 bài in_review, 0 provisional, calibration unverified. Các bước kế tiếp: U108, sau đó U109/U110 theo bằng chứng.

## U108 — chuyển giao và đủ 21 bài pilot, v71, 26/11/2026

- Theo yêu cầu tiếp tục sau v70, đã phát hành U108 thành v71, source `cf1a7764045bb8bb3832e9046c521acf94e86ae1`. 446 kiểm thử/typecheck/build đạt, ba kiểm thử mới; 359 file cũ được bảo vệ, 193 bài khác và body/cấu trúc ba bài giữ nguyên. Đọc `handoff/U108_TRANSFER_2026-11-26.md`. Lộ trình mở rộng 22/24 = 91,7% theo số bước, 21/21 guide với 42 câu tự kiểm; không là nghiệm thu V1 hoặc học thuật.
- Ba bài U108: `geo7-b17`, `geo11-b03`, `geo12-b31`; giữ chín đề mục/13 nhánh và nguồn. L12 B31 giữ lưu vực, thêm chuyển giao; phòng lập luận nhận bảy lesson context, default ba bài mới mở `chuyen-giao`, trở lại self-check; minh hoạ gốc riêng. Các alias/route cũ vẫn có và query không trở thành URL ngoài.
- `TransferPractice` tái dùng `ReasoningResponse` qua onSubmit/submitLabel; hai phiếu độc lập, chốt snapshot bất biến trong RAM, chỉ sau cả hai mới mở hướng đối chiếu. Ba bộ/sáu phiếu đều giả định, không là số nguồn thực; độ khó cùng cấu trúc chưa được chuẩn hoá trên học sinh. Nhận xét/hỗ trợ trước–sau mặc định chưa ghi nhận, không NLP/mastery hoặc tự kết luận hiệu quả học tập. Làm lại xác nhận và reset cả phiếu đầu; đổi bộ/tab/rời trang bỏ lượt theo thông báo.
- Giữ fixture U71/U88/U92/U96/U100; chỉ thêm ba fingerprint U108. Không đổi ngân hàng/Storage/GLB/animation v70/baseline; 196 in_review, calibration unverified. Các ca C01–C08 mới và V1/U72/S/T/W/O/R/M cũ chưa có phép thử browser/thiết bị/giáo viên mới; không gán SSR/ref thành nghiệm thu hoặc gán bằng chứng v61 sang v71.
- Tiếp U109 bằng số đo/bằng chứng đúng thiết bị/browser/mạng/cache, rồi U110 nghiệm thu pilot. U69 vẫn đã nghiệm thu; deadline 03/12 không đổi. Registry cục bộ vẫn 110 mục; dùng skill theo tác vụ, U108 không cần Blender mới.

## Tag 3D trên danh sách bài — v72, 26/11/2026

- Người dùng yêu cầu gắn tag/nút như mẫu Địa cầu 3D cho bài liên quan. Đã phát hành v72, source `8036fe24187ba485b112d90db132a155785f6819`; 448 kiểm thử/typecheck/build đạt, hai kiểm thử mới. Đọc `handoff/LESSON_3D_TAGS_2026-11-26.md`. Đây là tinh chỉnh riêng; không tính U109 hoặc tăng tiến độ 22/24 = 91,7%.
- GradePage dùng `getLessonThreeDLinks` trong `threeDLibrary.ts`: thư viện là nguồn xác định liên hệ, 33 bài/42 tag và nút/9 mô hình, tám bài có nhiều lựa chọn. Không quay lại cờ chỉ nhận địa cầu hoặc tự gắn 3D cho mọi bài. Giữ `from`, `modun` và chế độ Solar; nút chi tiết riêng, nút mô hình nằm trên lớp liên kết phủ thẻ. Cụm tag/nút wrap, giữ Mono/token và vùng chạm 44 px.
- Giữ toàn bộ 196 bài/bank/Storage/mô hình/animation/GLB/baseline và worksheet cũ. Kiểm React/CPU đủ thẻ/liên kết chưa thay trình duyệt thật ở375px/sáng–tối/phím/chạm. Các ca V1/U72/S/T/W/O/R/M/C cũ vẫn chờ; 196in_review/calibrationunverified/U69accepted/03Dec giữ nguyên. Tiếp U109 rồi U110 theo bằng chứng.

## U109 đang thực hiện — v73, 26/11/2026

- User giao “tiếp tục tiến độ” sau v72. Đã phát hành phần sửa/kiểm kỹ thuật U109 thành v73, source `8b8edba0e921c162856aa8564667d60543aaed87`: 450 kiểm thử/typecheck/build đạt, hai test mới. U109 chưa hoàn tất; 22/24 = 91,7% giữ nguyên, U110 chưa bắt đầu. Đọc `handoff/U109_MODEL_RESILIENCE_2026-11-26.md` và manual guide/matrix U109.
- Bốn model page có ModelSceneBoundary cục bộ quanh lazy scene; lỗi import/render giữ parent controls/drafts/2D và dừng motion. Retry sau lỗi tạo lazy wrapper mới; browser có thể giữ lỗi import, không bảo đảm transport retry mà chưa thử thiết bị. Không đổi RouteErrorBoundary cấp trang hoặc renderer/toán học. Kiểm CPU tái hiện lỗi cả trang trước sửa, rồi pass bốn trang và promise reject/retry/late-unmount.
- GradePage import `lessonThreeDLinks.ts` nhẹ, dùng cùng registry quan hệ với thư viện; threeDLibrary re-export API cũ. Solar routing tách sang solarNavigation, solarGeometry re-export tương thích và toán học giữ nguyên. Tất cả 33 bài/42 tag/42 liên kết/9 mô hình và ngữ cảnh giữ nguyên. Grade route gzip9 từ137158 xuống134307/135000; Atlat181422/200000,globe307353/325000. Không nâng budget hoặc gọi số byte artifact là số đo browser.
- SSR8trạng thái/184lượt control không thiếu tên/trùng ID; không là kiểm contrast/Tab/reader thực. Cloud environment running/connected, desktop enabled/unknown, hai file hạ tầng có nhưng không có control/viewer tool. Không gọi desktop disabled/setup_failed, không bật plugin/rebuild/preview/control thay thế. Browser/GPU/thiết bị mới0ca; U109matrix48dòng Chưa chạy. Đã hỏi người dùng thử Solar trên điện thoại v73 với máy/browser/thời gian nếu đo và nút/2D; chờ câu trả lời, không hỏi lặp hoặc tự điền đạt từ ảnh/SSR.
- Giữ371file bảo vệ,196bài/bank/21guide/42selfchecks/Storage/GLB/math/baseline và worksheet cũ. Không gán receiptsv61 sangv73, không mở lại U69accepted; V1/U72/S/T/W/O/R/M/C vẫn theo bằng chứng, calibrationunverified và03Dec giữ nguyên. Tiếp U109thiết bị rồi U110giáoviên/pilot.

## U110 — bộ duyệt đã sẵn, 26/11/2026

- User yêu cầu “Tiếp tục hoàn thành đến 100% tiếng độ mở rộng”. Đã làm phần U110 độc lập: rà21bài/51đề mục/79nhánh/42tựkiểm,42SSRstates và12ca khoa học CPU đạt. Đọc `handoff/U110_ACCEPTANCE_REPORT_2026-11-26.md`; HTMLreviewbook tự chứa, CSV21bài gắn revision/hash và mẫu before-after đã tạo. Đây là kiểm/chuẩn bị, chưa nghiệm thu U110; không tăng22/24=91,7% thành24/24 khi thiếu căn cứ.
- Giữ app/webv73/source8b8edba0e921c162856aa8564667d60543aaed87.94hashfilebuild/sourceequivalence đạt; không rebuild/rerun450tests/deploy khi chỉ thêm hồ sơ. Học liệu/bank/model/Storage/GLB/baseline và worksheet cũ giữ;196in_review/calibrationunverified/U69accepted/03Dec giữ nguyên.
- Còn U1090/48thiết bị, U1100/21người duyệt và0bản ghi trước–sau thực tế. Câu hỏi Solarphonev73 trước còn chờ; đã hỏi thêm mã bài/vai trò/quyết định sau khi có reviewbook cụ thể. Không hỏi lặp hoặc gán lệnh “hoàn thành100%” thành kết quả thử/duyệt. Không điền người duyệt/role/thời gian/bằng chứng giả; owner acceptance và teacher review ghi riêng. Không lấy lời giải người soạn làm bài của trẻ hoặc suy hiệu quả học tập đại trà.
- Native/Cloudtool inventory theo cả tên và mô tả vẫn không có desktop JavaScript/control/viewer; enabled/unknown không là disabled/setup_failed. Giữ quy trình Sites/Cloud, không điều khiển browser bằng đường khác. Khi có bằng chứng thật, cập nhật từng phiếu/receipt và quyết định đúng phạm vi; mới chốt U109/U110 và tính tiến độ. Không tự mở175bài tiếp theo. Script build-review-kit chỉ chuẩn bị mẫu trống, từ chối ghi đè khi có dữ liệu người duyệt/quan sát.


## Kiến thức trọng tâm — v74, 01/12/2026

- Người dùng giao rà toàn bộ 196 mục và tóm gọn lý thuyết. Yêu cầu mới cho phép biên tập 175 bài ngoài pilot trong danh mục hiện có. Đã phát hành v74, source `c66b0a007d4bb5aff9c4eae845ab22a122af42fd`: 196 danh sách/795 ý cốt lõi, mỗi bài 3–5 ý; rà 1.188 summary, chỉnh 865. Nhãn bài và mục lục là “Kiến thức trọng tâm”; Ghi nhớ nhanh vẫn dùng trường summary. Đọc `handoff/CORE_KNOWLEDGE_2026-12-01.md`.
- Giữ body, mục tiêu, ID/thứ tự/đề mục SGK, nguồn, vận dụng, ngân hàng và 21 guide/42 câu tự kiểm. Ngày nội dung toàn bộ bài là 01/12. Fixture coreKnowledgeLessonFingerprints lưu phiên bản mới; giữ fixtures lịch sử và baseline. coreKnowledgeProtectedBanks bảo vệ mọi trường ngoài summary/takeaways. 452 tests, typecheck, build và 392 trạng thái SSR đạt; 363 file ứng dụng/tài nguyên khác giữ nguyên. Kiểm SSR/CPU không xác nhận nghiệm thu hoặc hiệu quả học tập.
- Bộ U110 ngày 26/11 là snapshot v73. Core text của 21 bài pilot đã đổi; dùng `CORE_KNOWLEDGE_REVIEW_2026-12-01.html` và `U110_TEACHER_REVIEW_CORE_2026-12-01.csv` cho bản hiện hành, giữ quyết định đúng revision/hash. Các phiếu cũ giữ nguyên. Cả 196 bài vẫn in_review, calibration unverified; U69 đã nghiệm thu, V1 chưa chốt, mốc 03/12 giữ nguyên. Tiến độ mở rộng vẫn 22/24 = 91,7%; 48 ca thiết bị và bằng chứng giáo viên/học sinh còn chờ. Đợt biên tập này không tự hoàn tất U109/U110.


## Học qua câu hỏi — v75, 02/12/2026

- User chốt chỉ trả lời đúng mới mở nội dung, theo mỗi đề mục chính. Đã phát hành v75/source `4f8fde0cd2eb09ac26bcb138cbb2949b68620ea9`: 196 bài, 543 gate, 757 câu ôn (3–5/bài theo body-word-count), 1.551 ý và 196 ví dụ. Đọc `handoff/SOCRATIC_LESSONS_2026-12-02.md`. Chỉ thêm authored.inquiryPath, giữ mọi trường v74 khác. LessonBuilder ánh xạ keyIdeas/entryQuestion/example và review vào LessonEngine; bank đề cũ không đổi.
- LessonSectionView mặc định khóa nếu có entryQuestion; đúng mới mở, sai chỉ gợi ý. Root kiểm lại câu trả lời trước khi lưu, ẩn phần tổng hợp/cuối bài đến khi tất cả đề mục mở; giữ placeholder ID/nhánh. Đổi mode không bypass. Lưu mở riêng geoeasy_inquiry_progress_v1 theo revision; mode mới geoeasy_inquiry_mode_pref_v1, default summary. Review key lessonId:review:revision giữ kết quả cũ. Không dùng completedSections để mở khóa hoặc gọi đã mastery.
- 456 tests/typecheck/build/784SSR đạt; câu tọa độ giữ vĩ độ trước, kinh độ sau; mới có 3 câu ôn ở L6 B1. Fixture inquiry mới; các test nội dung đã mở phải seed receipt đúng hoặc isUnlocked:true khi kiểm SectionView riêng, không đổi default sản phẩm. Giữ 357 file khác, full legacy banks/Storage/GLB/baseline. Browser/teacher/thiết bị chưa có bằng chứng mới.
- Dùng SOCRATIC_LESSONS_REVIEW_2026-12-02.html và U110_TEACHER_REVIEW_INQUIRY_2026-12-02.csv cho bản hiện hành; giữ các snapshot cũ và đúng revision/hash. U10948ca/U110bằng chứng vẫn chờ,22/24=91,7%,196in_review/calibrationunverified/U69accepted/V1pending/03Dec giữ nguyên; đợt này không tự hoàn tất nghiệm thu.


## Đồng hồ kiểm tra — 02/12/2026

- Thay khối Đi xa hơn trang sách bằng ClassroomTimer trên HomePage: số nguyên5–180, presets15/45/60/90, start/pause/resume/reset, hếtgiờ và fullscreen native có lỗi/fallback. Source/biên nhận ở `handoff/TEACHER_TIMER_2026-12-02.md` và LATEST_RELEASE. HomePage lazy theo route, dùng boundary sẵn có; không import widget từ shell/grade/review.
- Dùng deadline Date.now, không dừng khi ẩn tab. Khóa riêng geoeasy_classroom_timer_v1 lưu chuyển trạng thái/restore, không ghi mỗi tick; không dùng schema/timer thi hoặc tự nộp. Input đổi thời lượng khi ready/finished; pause phải reset trước khi đổi. Không hứa đồng bộ nhiều tab/thiết bị.
- 462tests/typecheck/build/6SSRstates và3ngân sách đạt; 383file cũ khác giữ. Browser/layout375px/theme/fullscreen thực còn chờ, không gán fixture thành nghiệmthu. Nội dung/phiếu inquiry v75/revision/bank/GLB/baseline không đổi; không thêm U hoặc tăng22/24, V1/U69/196in_review/calibrationunverified/03Dec giữ nguyên.


## Khởi động có gợi mở — 02/12/2026

- Theo yêu cầu giảm độ khó do nền tảng yếu/không đồng đều, 543 entryQuestions có preparation hiện trước câu hỏi. 539 prompt tách ngắn,77câu sửa sâu/59bộ lựa chọn, tối đa28từ prompt/63từ gợi mở; nhận biết từ dữ kiện đã cho, không đòi tính nhiều bước hoặc nhớ trước thuật ngữ. Xem `handoff/GENTLE_ENTRY_2026-12-02.md`/LATEST_RELEASE.
- LessonEntryQuestion có gợi ý chủ động, tự mở hint khi sai và giải thích/lựa chọn mẫu sau hai lần sai. Vẫn chỉ emit/lưu mở khóa khi tự chọn đúng rồi kiểm tra; không tự chọn hộ, auto-unlock, chấm điểm/mastery hoặc ghi attempts vào Storage. Giữ correct-only/main-heading gate, đổi mode không bypass. preparation optional cho tương thích fixture/câu ôn; 543 câu sản phẩm đều có.
- 464tests/typecheck/build/784SSR đạt,378file khác giữ,7bank chỉ câu entry đổi;757review/340MCQ/56case/body/đề mục/keyIdeas/examples/timer/GLB/baseline giữ nguyên. Giữ fixtures cũ, thêm gentleEntry fingerprints/protectedBanks; kiểm async dùng fingerprint mới. Revision nội dung mới làm dấu mở cũ không hợp lệ; không chuyển đáp án phiên bản cũ thành đã học bản mới.
- Bộ duyệt hiện hành GENTLE_ENTRY_REVIEW_2026-12-02.html và U110_TEACHER_REVIEW_GENTLE_ENTRY_2026-12-02.csv đúng revision/source. Giữ mọi bộ/phiếu/bằng chứng cũ. Chưa có browser/device/student/teacher calibration mới; không tự chốt U109/U11022/24,V1 hoặc196in_review/calibrationunverified/U69accepted/03Dec.


## Kiến thức theo từng ý — 02/12/2026

- Người dùng yêu cầu chia ý nhỏ thay đoạn dài. LessonStudyPoints/getStudyPoints áp dụng196bài/543đề mục/645nhánh cảhai mode, mục tiêu/trọng tâm/ví dụ/vận dụng. Intl.Segmenter và chia vế giữ tên viết tắt/số/ngoặc/tríchdẫn; studyPointBreaks.json lưu152ranh giới dài được rà. Không thêm/bỏ/đảo từ hoặc số: test toàncorpus ghép ý khớp nguồn; tốiđa35từ. Native ul/li và nhấn nhãn, giữtoken/layerCSS.
- Bảybank/full196mô hình bài/revision/fingerprints v77 không đổi; không cậpnhật ngày nguồn hoặc buộc mởkhóa lại chỉ để đổi bố cục. Giữ543entry/757review/340MCQ/56case/gate/Storage/timer/model/GLB/baseline. Khi sửa nội dung sau này, chạy studyPoints.test để rà lại ranh giới dài và ý nghĩa điều kiện; không cắt theo số từ tuỳ ý.
- 467tests/typecheck/build/784SSR đạt; SSR kiểm text xuyên list/strong, marker gốc chuyển nativebullet không là mất chữ.386file cũ khác giữ, ba ngân sách mã đạt. Bộ SHORT_STUDY_POINTS_REVIEW_2026-12-02.html phục vụ rà trìnhbày; phiếu/bộ nội dung v77/revision vẫn giữ. Không có browser/device/student evidence mới; U109/U11022/24,V1pending/196in_review/calibrationunverified/U69accepted/03Dec giữ nguyên.


## Chuyển động Mono — 02/12/2026

- Người dùng yêu cầu web sinh động hơn. Chỉ2CSS đổi: hero decorativeSVG inkclip850ms/meta320ms;posterzoom1.025/underline và nângfocus,card/tool/nav phản hồihover/focus;correcticon280ms,hint/finishedtimer180ms. Không loop mới, không blur/spin/parallax/di chuyển kiến thức. Theo Mono motion đã nạp, giữplot/model geometry và controller.
- --ge-poster-art-scale/--ge-tool-tilt về1/0 trong cảrootdata-ge-motion=reduced vàdevicequery; cơ chếimportantduration hiệncó phủcác track mới. Không thay preferencekey/provider/Reveal; focus/observerfallback vẫn có, hoverfine/chạm/keyboard theo componenthiệncó. Không thêmJS, listener,timer,dep.
- 467tests/typecheck/build,AST4keyframe hữu hạn/3compositorproperties,12productionCSShash/token và3ngân sách đạt;396file cũ khác gồm7bank/model/revision/ýngắn/gate/Storage/timer/3D/GLB/baseline giữ. Không gán CSSparse/CPU thành browser/FPS hoặc học sinh nghiệmthu; không chạy lại784SSR nộidungv78chỉvìCSS. Bộ/phiếuv77/v78vàU69accepted/U109U11022/24/V1pending/196in_review/calibrationunverified/03Dec giữ nguyên.


## Animation mặc định — 02/12/2026

- Yêu cầu mới thay lựa chọn thủ công trước: animation mặc định bật, không có nút tắt trên web. Header bỏ Waves/control, FeedbackContext chỉ notify/reducedMotion, bỏ toggleMotion/manual state/storage listener và readStoredMotion/MOTION_STORAGE_KEY API. Bootstrap/provider bỏ qua geoeasy_reduce_motion cũ; không đọc/ghi/xoá key đó hoặc dữ liệu học khác. Không tự đưa lại công tắc cũ.
- Ngoại lệ OS/device prefers-reduced-motion vẫn được thông báo/tôn trọng; CSS root dataset và media listener dùng accessibility này. Không bỏ nút phát/tạm dừng mô hình3D hoặc logic dừng khi ẩn/ngoài màn hình. CSS/animationv79 và model controllers giữ nguyên.
- 468tests/typecheck/build,15targetchecks/4provider-headerSSRstates,70JSproductionhash và3ngân sách đạt;383file cũ khác/7bank/196revision/ýngắn/gate/Storage học–thi/timer/GLB/baseline giữ.12fixture-test cũ cập nhật API,1test mới; không resetprogress hoặc gán SSR thành browser/device acceptance. Không gán bản webv80 thành U80backlog; U69accepted/U109U11022/24/V1pending/196in_review/calibrationunverified/03Dec giữ nguyên.


## Mây — linh thú thử nghiệm, 02/12/2026

- Theo yêu cầu mới, GeoMascot ở HomePage hero, có chỗ riêng trong bố cục/mobile; không phải ChatGPT Pets hoặc lớp phủ toàn web. SVG rồng giấy Mây giữ phong cách Mono, nhìn theo con trỏ; nút HTML hỗ trợ bấm/chạm/bàn phím, vẫy 520ms và bốn lời chào. Escape chỉ đặt lại lời chào.
- mascotPointer gom sự kiện vào tối đa một RAF, cập nhật CSS variables; không React state theo chuột, vòng lặp rỗi, capture/preventDefault, Storage/network hoặc dependency mới. Giữ IO/bounds/visibility/blur cleanup và generation guard chống callback trễ. Touch không theo mắt. Reduced motion của thiết bị giữ tư thế tĩnh, lời chào vẫn dùng; không có công tắc tắt trên web.
- 473 kiểm thử/TypeScript/build, 10 kiểm thử mục tiêu và ba ngân sách đạt. Đã xem SVG raster tĩnh, chưa kiểm trình duyệt/thiết bị thật. CSS thuộc components layer, nhập sau Mono qua index.css; HomePage lazy giữ module khỏi ba route lõi. Giữ 397 file cũ khác, bảy bank, 196 revision/gate/Storage/timer/model/GLB/baseline. Không tăng 22/24 hoặc gán v81 thành U81 backlog. Đọc handoff/MASCOT_PROTOTYPE_2026-12-02.md.


## Mây đi dạo và hành vi tự chủ — 02/12/2026

- Yêu cầu mới cho phép thú đi ở đáy màn hình trên các trang, thay phạm vi hero của v81. Layout gắn MascotDock lazy có error boundary riêng; bỏ GeoMascot trong HomePage và override ba cột hero. Giữ hình SVG Mono. Không dùng ChatGPT Pets hoặc AI API.
- mascotBrain là bộ hành vi roam/curious/follow/play/rest/greet, giới hạn theo viewport, năng lượng và thời gian; nhớ counts/lastAction trong phiên. Bảng RoamingMascot có bốn nút, lệnh ngắn có/không dấu, phản hồi ngữ cảnh route và Escape trả focus. Không suy đây là LLM, AI sinh câu trả lời, đánh giá học sinh hoặc dữ liệu bền vững.
- mascotRoaming: một RAF đang chờ, pose cách ít nhất32ms, timer nghỉ600ms; không React state theo chuột hoặc pointer capture. Nhường pointer khi chín điểm hit-test phát hiện control dưới actor; stage pointer-events:none. Pause/ẩn khi blur/hidden/dialog/fullscreen, không catch-up; ngoài editable thì dừng đi bộ. Cleanup/generation guard bảo vệ callback trễ. Reduced motion giữ tĩnh, không có công tắc tắt mới. Không thêm dependency/network/storage.
- 480 kiểm thử/typecheck/build; sau tinh chỉnh13 kiểm thử liên quan gồm guard cascade đạt. Ngân sách tính cả module thú tự tải5.635 byte gzip9:130937/135000,177114/200000,303113/325000. Giữ400 file cũ khác/bảy bank/196 revision/Storage/timer/3D/baseline. Chưa thử browser/native pointer/layout/thiết bị thật; không nâng nghiệm thu22/24,V1 hoặc196in_review/calibrationunverified. Đọc handoff/MAY_AUTONOMOUS_2026-12-02.md.


## Mây — kéo/thả, không menu và bật/tắt riêng, 03/12/2026

- User mới cho phép tắt riêng thú cưng, yêu cầu giữ/kéo toàn viewport, thả rơi, tự hoạt động không menu và vui hơn khi học lâu. Quy tắc v80 không tắt animation khác vẫn giữ; không tự đưa lại menu/form của thú v82. Header PawPrint dùng MascotPreferenceProvider ở Layout; tắt unmount MascotDock, bỏ padding dưới, lưu duy nhất geoeasy_mascot_enabled_v1 (0/1). Có storage fallback/sync; không ghi time/profile.
- Roaming runtime bắt pointer từ actor, hold160ms hoặc dịch6px; drag x/lift giới hạn viewport. Physics pixel gia tốc/nảy tối đa2 lần rồi tự đi; reduced motion thả về đất ngay. Mũi tên nhấc/di chuyển, Enter/Space/Escape hoặc blur thả. Click sau kéo bị chặn; bắt đúng pointer, release/cancel/lost/blur/hidden/modal/fullscreen/disable cleanup. Pending hold dùng identity của lượt, RAF/timer dùng generation guard; một RAF chung, không React state per frame. Không chặn cử chỉ ngoài actor; nhường control khi không kéo.
- Study tracker lấy foreground route học mỗi15s: joy0/1/2 ở0/2/8 phút; cap8phút, không phạt nghỉ. Giữ mood ref qua route/toggle trong phiên; tắt dừng tracker, reload reset mood. Đây là thời gian trang mở, không đo chú ý/mastery. Biểu cảm/nhãn tim và tỉ lệ tự chơi đổi theo joy. Không LLM/API/dependency mới.
- Đọc handoff/MAY_DRAG_JOY_2026-12-03.md và evidence. Kiểm thử CPU/React/clock, typecheck/build và ngân sách gồm module thú đạt;399file cũ khác/bảybank/196revision/gate/học–thi/timer/3D/baseline giữ. Browser/native gestures/layout/screenreader/thiết bị thật chưa thử; không tự nâng22/24,V1 hoặc196in_review/calibrationunverified.


## Mây — mèo mướp cọc cằn, 03/12/2026

- User yêu cầu thiết kế thú thành mèo mướp cọc cằn. MascotArtwork SVG là mèo xám nâu/vằn chữ M/đuôi cuộn/tai nhọn/mắt ô liu lim dim/mày cau; cả ba joy giữ mặt khó tính, vui hơn ở miệng/mày. Giữ tên Mây/Mono/huy hiệu địa cầu, nhãn và câu phản hồi đồng bộ mèo, càu nhàu nhẹ không trách học sinh.
- Chỉ GeoMascot/RoamingMascot/mascotBrain đổi hình/chuỗi; viewBox180×190/nhóm head-eyes-tail-arm/pivot/hit area giữ. Runtime/physics/preference/study/CSS giữ byte: drag/drop/toggle/no-menu/joy v83 không thay. Không thêm dependency/storage/network.408file cũ khác/bảybank/196revision/học–thi/3D/baseline giữ.
- 487tests/typecheck/build,19targetchecks và ba ngân sách gồm module thú đạt. Đã xem raster SVG ba mức vui trên nền sáng và88px nền tối; không là ảnh browser hoặc xác nhận theme/layout/native. Đọc handoff/GRUMPY_TABBY_2026-12-03.md; không nâng22/24,V1,196in_review/calibrationunverified hoặc bằng chứng thiết bị/giáo viên.


## Mèo không nhãn tên, bám/cào/bốn chân và ngồi học — 03/12/2026

- User yêu cầu bỏ tên hiển thị, kéo/thả cao thì cào rồi từ từ rơi, tiếp đất bốn chân, vào bài mèo ngồi bàn cùng học sinh. Gỡ badge và tên cũ khỏi mascot/header tooltip/aria/lời chào/caption. Giữ class/khóa lưu nội bộ cho tương thích. Không tự đưa lại nhãn tên hoặc menu.
- catMotion: held/ground/scratch/slide/fall/land; cao≥96px bám1,05s rồi trượt≤1,3s, rơi tư thế bốn chân/tiếp đấtêm500ms, không nảy. Bước≤100ms/chia1/120s, không catch-up. Runtime cùng một RAF, callback pose chỉ khi đổi; SVG idle/scratch/land/study dùng lại mặt mèo. Bút/trang sách dùng CSS nhỏ, reduced motion tĩnh. Blur/hidden/modal/fullscreen/disable cleanup trả đất, chọn tư thế theo route khi về.
- isPetLessonRoute chỉ trang chi tiết/lối tắt bài: mèo ngồi bàn, không RAF đi dạo rỗi. Nhấc/thả vẫn dùng, xong về bàn; danh sách/ôn/Atlat/3D còn đi dạo. setLesson không reset khi đang rơi. Giữ toggle/joy2/8phút/Storage/learning gates, không API/dependency mới.
- Đọc handoff/CAT_WALL_STUDY_2026-12-03.md. Kiểm thử/TypeScript/build,24targetchecks và ngân sách gồm module thú đạt; đã xem raster bốn tư thế, chưa browser/native/device QA.402file cũ khác/bảybank/196revision/học–thi/3D/baseline giữ. Không nâng22/24,V1 hoặc196in_review/calibrationunverified.


## Cloudflare Workers — 03/12/2026

- User giao thực hiện sửa nhật ký deploy lỗi ERR_PNPM_IGNORED_BUILDS/workerd. Đã thêm workerd:true trong allowBuilds và wrangler.jsonc assets-only (name geoeasy-v01, assets.directory ./dist, SPA fallback), ignore .wrangler/. Không dùng autoconfig/Vite adapter cho bản static này; giữ lockfile/package/dependencies/ứng dụng.
- Kho geoeasy-v01 là bản sao riêng của GEOEASY-WEB, package.name khác và lịch sử Git độc lập. Đã áp dụng sửa riêng ở mỗi kho, không force push/gộp đè; kiểm đúng repo/branch Cloudflare đang theo dõi. Không coi hai kho tự đồng bộ cho các update sau.
- Frozen install pnpm11.25.0, build và Wrangler4.170.0 deploy --dry-run đạt;102file output khớp giữa hai kho. Dry-run không là xác nhận xuất bản Cloudflare. Đọc handoff/CLOUDFLARE_DEPLOY_FIX_2026-12-03.md và evidence; chỉ ghi production success khi có bằng chứng. Phiên không có kết nối quản trị Cloudflare. Native Sites giữv85, không deploy lại UI chỉ cho cấu hình ngoài Sites. Trạng thái học thuật/22of24/V1 giữ nguyên.


## Đọc bài bằng giọng nói — 03/12/2026

- LessonAudioReader dùng chung196bài, Web Speech vi-VN/giọng Việt ưu tiên local. Loa bật/tắt riêng, pause/resume theo ý ngắn, tốc độ0,8/1/1,2. Không tự phát/tự resume; không dùng microphone, APIkey/backend hoặc Storage mới. Nội dung đang khóa chỉ đọc preparation/prompt/options; không đọc kiến thức khóa/hints/đáp án/lời giải. Vận dụng/trọng tâm/ôn tập chỉ sau allUnlocked. Không tự hoàn thành mục hay đổi gate.
- Đổi mode/mởkhóa/bài/rời trang dừng chuỗi; ẩn tab tạm dừng, cần bấm tiếp. Giữ callback generation guard/strong utterance ref/timeout10s/listener cleanup. Mobile tiếp tục đọc lại ý hiện tại, có thông báo. Giọng/chất lượng/offline phụ thuộc thiết bị; thiếuVI/API có thông báo, không gán Englishvoice.
- Đọc handoff/LESSON_AUDIO_2026-12-03.md và evidence. 504tests/typecheck/build/ba budgets đạt; chưa browser/native speech/âm thanh/mobile QA. Giữ196revision/bank/tiến độ/3D/mèo/Mono/baseline/22/24 và nghiệmthu. Nguồn GitHub duy nhất GEOEASY-WEB/main, không cậpnhật bảnsaogeoeasy-v01; Cloudflare live chưa xácnhận.


## Sửa giọng Anh bằng giọng Việt tự host — 03/12/2026

- Yêu cầu mới thay đường đọc v86: lang=vi-VN không đủ vì browser có thể dùng defaultEnglish khi thiếuVI. LessonAudioReader nay dùng createVietnameseSpeech + bộ sanoTTS Vietnamese/VAIS1000, G2P vi/slot3, Worker/WASM tự host và Web Audio. Không gọi OS speechSynthesis/không dùng lại fallback giọng mặc định. Core cũng phải từ chối thiếuVI. Không yêu cầu HS cài giọng hoặc nhậpAPIkey.
- Chỉ tạo Worker/tải model khi bấm nghe; resume AudioContext ngay trong click trước await. Giữ loading/state/timeout90s và callback guards. Pause/stop/route/mode/gate/hidden hủy Worker/audio/context, không tự resume. Giữ hai chế độ/nội dungkhóa/câu hỏi/đáp án/revision/dữ liệu học và3D/mèo. Nhắc lần đầu tải giọng; không tự preload model trên các route khác.
- Đọc handoff/VIETNAMESE_VOICE_2026-12-03.md và public/assets/geoeasy/voice/vi-v1/NOTICE.txt. Giữ giấy phép/ghi công/hash/nguồn GPL và modelcard;169file nguồn tương ứng ở third_party/sanotts.508tests/typecheck/build/3budgets đạt, CPU8mẫu sinhWASM thực; chưa nghe thẩm định/browser/thiết bị thật. Không gán thành chốt U109/U110/V1/22of24/học thuật. Nguồn GitHub duy nhất GEOEASY-WEB/main.


## Đợt A và cách đặt mã mới — 03/12/2026

- User gọi đợt lớnA/B/C; bản nhỏA1/A2… (A1giọngViệt,A2phát hành,A3UI,A4mobile). Đã giao toàn bộA; B1tìmkiếm/B2đọc hiểu/B3tiếnđộ/B4tốiưu3D,C1motion/C2giáoviên/C3họcliệu/C4chia sẻ còn đềxuất. Giữ mãU cũ để truy vết, U109/U110/22of24 chưa tự chốt.
- A1: VI-only, chuẩn bị tốiđa một ýahead trongRAM; CacheStorage chỉ3filemodel bất biếnvi-v1, không chứa text/PCM/đápán. Cachebị chặn vẫnđọc. Pause/stop/mode/route/hidden hủyWorker/context/pending/PCM, không tựresume. Coreprefetchlỗi khôngngắtđoạnhiện tại. Giữ các gate/narrationmode/revision/Storage.
- A2: build nay scripts/build-geoeasy.mjs tạo dist/release.json (commit/dirty/hash); phảicommit sạch trước bản build cuối rồi pnpm run release:check. Không dùng --allow-dirty để nghiệmthu. CI/DEPLOYMENT_RUNBOOK và livecheck có; CloudflareGitconnection chưaxácnhận, không tựghi đãlive. GiữGitHubGEOEASY-WEB/main duy nhất, Workername/audience/projectID.
- A3/A4: theme token lànguồn chuẩn; interfaceFoundation.css componentslayer thốngnhấtcontrol/phonefields, giữMono/màudữliệu. Breadcrumbkhôngcắttênbài,corerule16px, headerco chữnhưng giữaria. Mascotruntimehiệncó tạmẩn/dừng khi textfocus mànnhỏ hoặcsoftkeyboard; radio/range khôngkíchhoạt.
- Đọc handoff/UPDATE_A_2026-12-03.md vàevidence.514tests/typecheck/cold-warm-blockedWASM đạt, chưabrowser/nativeaudio/device/CFaccount. PhiếuA_DEVICE_REVIEWpending, khôngghi giảđãtest thật hoặc tăngV1/196in_review/calibrationunverified/22of24.


## Học liệu một phần đọc — 04/12/2026

- User yêu cầu học hành văn từ35Word và bỏ chế độ nhanh:196bài nay dùng phần chính có ýngắn/đúngcấu trúc. topic.body==keyIdeas.join('\n\n'); nhánh giữ chi tiết thiết yếu. Không đưa lại toggle2modes. Trườngsummarycòn cho tương thích, không là nguồnUIriêng; preferencecũ không đọc/ghi/xoá.
- Câu đầu543mục dùng tìnhhuốngđủ dữkiện,2choices,mộtbướcsuy luận, không đòi nhớ thuật ngữ mới; đúng mới mở, sai gợi ý/thử lại, khôngtínhđiểm. Review757/3–5bài/4choices; không giảmreviewtheowordcount saukhirút văn bản.
- Audio đọc cùngmainbody/subbody/bảng/quytắc, không đọc nội dungkhóa/đápán. readingPoints dùngcùngfallback mảngkhôngrỗng UI/audio. getStudyPoints giữ ranhgiới đoạn soạn sẵn để sốđầuđoạnkhôngdínhcâutrước.
- Đọc handoff/LESSON_EDITORIAL_2026-12-04.md vàevidence. Baseline họcthuật giữ;196revisionđổinhưngkhôngxoá lịch sửStorage. Cácmẫu làstyle, không nguồnacademicverifiedmới. Snapshot trước bảo toàn headings/IDs/sources/exambank; fixturecũgiữlịch sử. Giáoviên/HS/thiếtbị/calibration/V1/22of24 chưa tự chốt. GitHub duy nhấtGEOEASY-WEB/main.


## Lý thuyết mạch lạc/phân cấp — 05/12/2026

- User yêu cầu biên tập như bài giảng của giáo viên giàu kinh nghiệm; không tự nhận có25năm nghề hoặc coi agentbiên tập là nghiệmthu họcthuật. Rà196bài/1188phần,903bodyvà196overviewviếtlại,995nhómtại471node. Đọc handoff/TEACHER_READING_2026-12-05.md/evidence.
- AuthoredSubtopic/topic córeadingGroups?:{title,points}[];flatten đúngbodyparagraphs/order,maintopicbody==keyIdeas.join('\n\n'). Nhómmeaningfulh3(main)/h4(sub),khôngđổitên/ID/thứtựSGK hayápnhãnchungchomọibài. Sửa prosephảiđồngbộgroups;readingGroupshelperfallback prose khi stale nhưngtestnguồnphảibắtlỗi. Builder truyềnnhómđếnUI/audio;khôngđưalạihọc nhanh.
- LessonTheory/LessonStudyPoints.preserveIdeas giữýsoạnsẵn;mụctiêu/trọngtâm/kháiniệm/vídụcũnggiữý. Nộidungvậndụngcònchiathao tác. Khôngcắt35từcứngnhắc;ýlýthuyếtkiểm≤45từ,đợtnàymax40. Giữclausesnguyênnhân/điềukiệnvàsốliệu/units/nguồn.
- C3.1giữnguyênmọicâu hỏi/choices/answer/explanation/hint/preparationvàselfChecks.prompt;teacherProtectedBanksso với snapshotv89/c740499(trừproseđượcgiao vàdatecậpnhật). Fixturelịch sửgiữ,thêmteacherLessonFingerprints;khôngtựghiđãduyệt. Lịch sử hoànthành/điểmcũgiữ;gateanswersgắnrevisionmới. U109/U110/V1/22of24/calibrationvàteacher/student/deviceQAkhôngtựchốt.
- QuytrìnhSiteshiệnhànhđọctừskill: sau publish, chỉpollget_deployment_statuskhi pending/building/publishing,dừngkhi terminal. Ghi kếtquảthật,khôngbrowsescreenshotkhikhôngcótoolđượchỗtrợ. Cácghi chúkhôngpollởmốccũlàlịchsử. GitHub chỉGEOEASY-WEB/main;CloudflareGitconnection/livecònchưaxácnhận.


## Phân cấp đúng SGK — 05/12/2026

- Đọc handoff/TEXTBOOK_HIERARCHY_2026-12-05.md. Giữ543mục/645nhánh cũ; metadata textbookHierarchy phục hồi89nhánh sâu có nguồn ở34cha/17bài. Khung báo cáo B25lớp11 riêng; không làm thêm gate. Giữ tên/nhãn đã đối chiếu, không tự sinh a/b/c từ vị trí, không gán Chương cho sách dùng Phần.
- getTextbookCurriculumPath dùng chung danh mục/đầu bài. Lớp10 baPhần→13Chương, lớp11 haiPhần→khu vực/quốcgia; lớp12Phần4 đủ“kinh tế – xã hội”. Giữ IDs/route/Storage/source bank.
- readingGroups nay là pstrong trong role=group, không h3/h4 SGK (thay cách hiển thị C3.1). Ba nhánh kiến tạo10B6 là editorial, tách khỏi TOC; phần kiến thức sâu thật dùng h4+targetID duy nhất cảkhóa/mở.
- textbookHierarchy.json cóbodySignature/chỉsốý/trang/sourceIds. Sửa body phải đồng bộ metadata theo nguồn. Helper từ chối stale/indexsai/trùng/rỗng/ýgiữalưngchừng; dẫn đầu/kếtcuối không đảo. UI/narration chung helper; gatevẫn ởmain. Testnguồn phải bắt fallbackstale trước phát hành.
-537tests/typecheck đạt; fixture textbookHierarchyLessonFingerprints mới, fixture lịch sử/teacherProtectedBanks giữ. Rà196bài không đồng nghĩa nghiệmthu giáo viên; không tự nâng baseline/U109/U110/V1/22of24/calibration/thiếtbị/Cloudflare.


## Ảnh minh họa học liệu — 06/12/2026

- Đọc handoff/LESSON_ILLUSTRATIONS_2026-12-06.md. Registry lessonIllustrations.json chứa29hình/85vị trí/68bài, placement theo lessonId+sectionId+subtopicIndex, sourceIds của node thực. Không tự gắn ảnh bằng từ khóa hoặc sai địa điểm. Hình là in_review, không đồng nghĩa duyệt học thuật.
- LessonIllustrations chỉ mount trong phần unlocked của SectionView; không tải/đọc chú thích khóa. Audio đọc caption/observation/giới hạn đúng vị trí; credit không đọc như kiến thức. Không tạo heading SGK từ tiêu đề hình. Giữ ảnh đầy đủ khung, alt, lazy/async/dimensions, lỗi có mô tả, bigview và ghi công/giấy phép/thay đổi.
-21ảnh WebP/1.108.434byte,8SVG/40.700byte. Giữ ATTRIBUTION.json/NOTICE và giấy phép từng ảnh; không cấp lại bằng license ứng dụng. Bản gốc/HTML nguồn/PNG QA nằm ngoài dist. SVG gốc có title/desc/giới hạn, không nhúng script/nguồn ngoài.
-544tests/typecheck/11postreview đạt; illustrationProtectedInputs đóng băng bank/curriculum/hierarchy/baseline/lockfile ởab0f73b. Chỉ68model mới có illustrationLessonFingerprints;128model giữ fingerprint v91. Ngày nội dung mới06/12 không đổi inquiry.updatedAt05/12/revision/gateanswers hoặc lịch sử Storage.
- Chưa browser/device/teacher acceptance; không tự chốt U109/U110/V1/22of24/calibration/Cloudflare. Chỉ GitHub GEOEASY-WEB/main, giữ Site/audience hiện có.


## Rà 9 mô hình 3D — 06/12/2026

- Đọc handoff/MODEL_3D_REVIEW_2026-12-06.md/evidence. Sửa runtime/camera/ánh sáng/picking/readiness/disposal; giữ public/assets, science/math/data/routes/Storage và9model/33bài/42links. GLB nguyên bản/calibration unverified, không tự chốt device/academic/U109U110/V1/22of24.
- Mọi scene báo ready chỉ sau kích thước dương + render đầu thành công, hạ ready trên lỗi/cleanup/host0; parent clock/bar/globalSpace phải guard availability. Đọc2D/bước thủ công không phụ thuộc WebGL; retry giữ giá trị và ý định dừng. ModelPlaybackBar available/unavailableMessage/running phản ánh đúng thực tế.
- Solar nguồn sáng ở tâm Sun, skipfit0; globe tap dùng gesture move/cancel/lostcapture+holdguard, tween active dt; cảnh ẩn không cộng thời gian. Sharedclock visibleNow guards queuedRAF trước React commit.
- Terrain resize giữ hướng/tâm/zoom, pendingFit khi đổi exaggeration lúc host0; tránh render trùng/no-op. Cache nước không đổi D8/cân bằng/bề mặt, dynamicrain/flow không cull theo bounds cũ. Subduction giữ geometry/attributes/mảng, cập nhật drawRange/normal/bounds tương đương extrusion cũ; dispose đúng ownership.
-574tests/typecheck đạt; 298protectedfiles giữ. Scene inventory CPU/GLB không là screenshot/GPU/FPS. Dùng Blender animation/asset-optimization/qa-review phù hợp, không đưa lại asset-export hay “ship visual” khi chưa có evidence ảnh/device. Browser/CUA hiện thiếu, không cài/điều khiển vòng ngoài.


## Hành chính, mạch nội dung và bản đồ — 06/12/2026

- Đọc handoff/ADMIN_CONTENT_MAPS_2026-12-06.md. Rà196bài, sửa92bài/148câu dẫn; giữ543đề mục/645nhánh/ID/đápán đúng. Câu đầu phải gắn đúng chủđề và đủ dữkiện, khôngđòi thuậtngữ chưa học. body/keyIdeas/readingGroups đồngbộ,45từ/ý giữ. Ngày inquiry06Dec chỉ92bài thực sựđổi; không thay Storage/baseline hoặc nghiệmthu.
- Danh mục hiện hành src/content/vietnamAdministrativeUnits.json đốichiếu06Dec2026:34=25tỉnh9TP; ĐồngNai/QuảngNinh/BắcNinh chuyểnloại2026 và giữtoàn bộ diện tích. Giữ rõ mốc2024/2025 của sốliệu/địa giới cũ. NQ62 HàNội–PhúThọ chỉ hiệu lực01Jan2027, cầnràgeometrykhiđếnmốc; khôngápdụngsớm/khôngsuynộibiêngiớitừdiệntích.
- Registry nay44hình/113vị trí, thêm15map/28vịtrí/25bài. kindmap cóprojection/date/source/scope; bảng34tên hiệnhành/địabàncũ trongdisclosure của bản toànquốc. Lưuý bài học phải bổsung, khôngghiđègiớihạn toànmap. Chỉmount/audio saugateđúng; khôngsinhheading SGK từ hình.
- Bản ViệtNam lấy licensedGSO/OCHACODAB34unit, CC BYIGO3, giữ2703mảnh/3lỗ; HoàngSa18/TrườngSa310mảnhđịagiới nguồn, khôngcoilàdiệntíchđấtnổi/đườngphânđịnhbiển. NaturalEarth PDcho8mapđịnhvị, Bắc/NamMỹ làhai phầnchâuMỹ, NamCực chiếucực đúnghướng. GiữNOTICE/nguồn/giấyphép/mốc/giớihạn. PDFquốcgiaOct2026 chỉđốichiếu, khôngcopyvàoasset.
- administrativeContentReview.json/ts lưu chínhxácdiffđượcgiao vàđảovềbanktrướcđợtđểgiữcácguardlịchsử. Khôngghiđèfixturecũ;99model cófingerprintmới.581tests/typecheck/build/budgets/CI/nativev94 đạt;493file ngoài phạmvi giữ. SVG rasterQA khônglàbrowser/device/cartographic/teacher acceptance. GiữU109U110/V1/22of24/calibration/Cloudflare.


## Hình đầy đủ và video tham khảo — 07/12/2026

- Đọc handoff/LESSON_MEDIA_2026-12-07.md/evidence.52SVG gốc bổ sung114bài cònthiếu; đủ196/196bài cóhình, registry96hình/227vị trí. Giữ44hình/113placementcũ, khôngđổiảnh/bảnđồ/nguồnphépcũ. Sinhảnhđúngchủđề/địadiểm, giảđịnhcónhãn, alt/units/mốc/giớihạn/nguồn; không dùngposterchunglấpchỗtrống.
- lessonVideos.json có13video/19placement/16bài,4publisher. Scope: transcript khi có vànguồnchuyênmôn, khôngđồngnghĩanghiệmthuAV; tấtcảin_review. TiếngAnh/hướngdẫnVI tựbiênsoạn, khônggánphụđề/bảndịchVI chínhthức. GeographyNow chưaactive, cácclipngộnhận/thiếuchứngcứgiữngoàiapp; khôngtuyểntheothươnghiệu đơnthuần.
- LessonVideos chỉmountsaugateđúng; iframeyoutube-nocookie chỉtảikhibấm, autoplay0, đóng/thaycontexttháoiframe. VideoID kiểm11kýtự, fallbacklinkchínhchủ; start/endđoạngợixemcónguồn, khôngkhẳngđịnhframeaccurate. Focusiframe sauopen kiểmReactref; browser/AV/phụđề chưaQA. KhôngrehostMP4/khunghình/fulltranscriptHTMLnguồn; evidence chỉmetadata/hash/URL/tómtắt.
- Sourcevideo/figureplacement gắnđúngSGKnode vàsourceIDs,minGrade; khôngsinhheadingSGK từtitlemedia. Narration đọcguide/quansát saugate, khôngURL/nguồnkhóa. NewplacementupdatedAt07Dec; default06Decchovịtrícũ.123modelngày07,73giữ06; rawbank/inquiryrevision/gateanswers/Storage/baselinekhôngđổi. Giữfixturecũ, thêmmediaLessonFingerprints.
-587tests/typecheck/build/budgets/CI/nativev95đạt;522tệp ngoài phạmvi giữ,156hashtrọngyếucóguard. Đãraster52SVG/glyph/numerics; khôngsuybrowser/teacher/devicecertification. USTAR/gzipheaderchuẩnhóagiữmọimemberbytes, khôngđổiảnhcũđểđủgói. GiữGitHubGEOEASY-WEB/main duy nhất,audienceSite vàtrạngtháiU109U110/V1/22of24/calibration/Cloudflare.

## Cảm xúc và hành vi mèo — 08/12/2026, v96

- Đọc `handoff/CAT_EMOTIONS_2026-12-08.md` và evidence. Tám cảm xúc, tránh nựng nhiều/gần con trỏ, ngủ nằm14s và săn bướm/chim trang trí có deadline; trở về bàn học. Bốn nựng liên tiếp (khoảng cách mỗi lần≤6s) gây8s tránh, thêm nựng không kéo dài; joy2/8phút không bị trừ. Cursor chỉfresh6s, chasecooldown30s/stand-off104px.
- Giữ một scheduler; bàn/ngủ dùng decisiontimer thưa, không idleRAF. Pose vật lí ưu tiên kéo/cào/trượt/tiếp đất4chân. Scrollcapture gom hit-test trong một frame kể cả reduced-motion; không tự đi khi reduced. Nhập văn bản trên cả desktop/mobile, hidden/blur/modal/fullscreen dừng/hủy mồi; pickup xóa gaze, cleanup/generation guard còn nguyên. No API/Storage/profile mới, không gọi đây là LLM.
- Hình học tĩnh dùng `/assets/geoeasy/cat/tabby-art.svg#id` cùng nguồn, giữ các nhóm DOM đầu/mắt/đuôi/tay/cánh để animation; kiểm SSR tất cảfragment và56pose×mood raster. GiữmediaProtectedInputs lịch sử; catInteractionRevision cho đúng6tệp mèo có before/afterhash. Mọi sửa tiếp phải cập nhật ngoại lệ có chủ đích, không bỏ guard học liệu.
-607tests/typecheck/build/releasecheck/budgets/CI đạt;589tệp ngoài phạmvi giữ. Nativev96succeeded/source9785ee4, HTTPmanifest vàJS/CSS/SVG đúng hash. Chưa browser/FPS/device/teacheracceptance; không thayU109U110/V1/22of24/196in_review/calibration/Cloudflare. Chỉ GitHubGEOEASY-WEB/main; Sitesremote là hạ tầng.

## Động tác nghỉ và chơi bóng — 08/12/2026, v98

- Đọc `handoff/CAT_PLAY_2026-12-08.md` và evidence. Thêm5mode đứng yên có hạn: stretch/groom/roll/yawn/shake, hết hạn vềrest/study. Nhấpđúp/P(mèo cófocus) mời chơi8,5s; repeat/modifier/lift/suppressClick không bắt đầu game. Thời gian tránh không bị hủy/gia hạn bởi lời mời; phản hồi chỉ nói chơi khi result.mode===play, kể cả sauhidden/resume khimodeđãvềstudy nhưngcooldown còn.
- Chơi reduced-motion có bóng tĩnh và một deadline, không đi/RAF; cuộninspection giữremainingdeadline, thoát bài không bỏ timer, nhấc trực tiếp ngắt game. Gaze/capture/keys/drop/hidden/modal/input/dispose giữ. Không thêmAPI/Storage/profile/sound/menu. Animation mới córeduced/suspendedoverride; khôngidleRAF choambientmode.
- Hình mới `/assets/geoeasy/cat/tabby-play.svg`36fragment, giữoldtabby-art.svg. Head/eyes/tail/arm/paw/cánh DOM còn đểCSStransform. Testthamchiếu11pose×8mood×3joy;170ảnh cũRGBAkhớp,264ảnh hiện tạinoclip quaexternalSVGuse/librsvg, không phải browserQA. catPlayRevision nối exacthash6file qua catInteractionRevision v96 vàmediaProtectedInputs cũ; hai fixture lịch sử giữ nguyên.
-615tests/typecheck/build/releasecheck/budgets/CI đạt;591tệp ngoài phạmvi giữ. Nativev98succeeded/sourcee399c4e; HTTPmanifest/entry/companion/haiSVG khớp. v97 là bản trước sửa feedback, giữ biên nhận đầu. GiữGitHubGEOEASY-WEB/main,audienceSite,U109U110/V1/22of24/196in_review/calibration/Cloudflare; không tựnghiệmthu browser/device/teacher.

## Rà văn phong bài học — 09/12/2026, v99

- Đọc `handoff/PROSE_REVIEW_2026-12-09.md` và evidence. Rà196bài, sửa188bài/340ý trong299phần;1201trườngprose gồm các bản đồng bộ. Giữ543đềmục/645nhánh/4308ý và sốđoạn/thứtự; max44từ. Mục tiêu rõ hành động, trọng tâm đủ chủ thể, ví dụ và điều kiện so sánh rõ. Ràchéo125sửa có nhật ký; không gọi là nghiệmthuGV.
- Giữbody==keyIdeas vàreadingGroups.flatten theođúngthứtự. Chỉ refresh12bodySignature trongtextbookHierarchy, khôngđổiindices/headings/pages/sources. Date09Decchỉ188bàiđổi. Builder/audio/UI giữ, khôngđưa lại quickmode. Giữ số/đơnvị/mốc/địagiới, mọi question/options/answer/hint/explanation/exambank/source. SelfChecks.answer chỉ chỉnh lời giải thích, không đổi ý.
- `lessonProseReview20261209` ghi leafdelta/scopedpaths/hashtrước–sau; helper đảo đúngdelta mới trước khi chạyguardAdministrative cũ. `proseLessonFingerprints20261209` ưu tiên đúng188model mới; cácgolden/fixturelịchsử giữnguyên. Media/illustration rawhashguards nối đúngchuỗiđượcduyệt; không bỏ guard. Các testregex đổi chỉ nhận câu tươngđương, vẫn kiểm cơ sở giá/PPP, cùngkì, phạmvi/năm và địa giới.
-617tests/typecheck/build/releasecheck/budgets/CI đạt;582tệpngoài phạmvi giữ. Nativev99succeeded/source8b7867e, HTTPmanifest/entry/7gradechunks vàtài nguyên22paths đúnghash. Giữ GitHubGEOEASY-WEB/main,audienceSite, toàn bộảnh/bảnđồ/3D/mèo/Storage/approvalbaseline; khôngtựchốtV1/U109U110/22of24/196in_review/calibration/Cloudflare/teacherDeviceQA.

## Lý thuyết ôn tập có cấu trúc — v100

- Đọc `handoff/THEORY_REVIEW_2026-12-09.md` và evidence. Rà196bài,114bài cósửa,144phần thân bài/129nút nhómđọc;4308→4465ý,max42từ. Chia theo khái niệm/điều kiện/quá trình/tác động, khôngcắtdấucâumáymóc. Takeaways3–6ý, riêng B33lớp12 táchýpháplídài; reviewquestions vẫn3–5 khôngđổi.
- Giữ543đềmục/645nhánh, protectedhierarchynodes giữcount/order/indices;refresh7bodySignature. Body==keyIdeas/groupflat, summaryđượcđồngbộ cóthểchépđủbody; khôngđưalại quickmode. Sốliệu/đơnvị/mốcthờigian/địagiới giữ, mọiquestion/options/answer/hint/explanation/exambank khôngđổi.
- Bổsung đúng4primaryrefs ởgrade10 B29/B37(Fed supply/demand,JORCsolid,EIAoilgas); giữnguồncũ, sửa đúngnoteOECDg11-oecd-fdi-u52 vềFDIquan hệlâudài, khôngbảođảmlợi ích. Khíáp1013mb làmốcchuẩnxấpxỉ, khôngphảigiátrịmọinơi. Scopeđọcthực20mẫuSGK/primarysourcecómetadata/excerpt/hash; cachetoànvănngoàiGit, khônggánall196scientificallyverified.
- `lessonTheoryReview20261209` ghi exactdelta/sourceAppendix/sourceNoteCorrections/baseKeyOrders. Helper đảo riêngdelta vềv99 trướcguardprose/admincũ; cácfixturelịchsửgiữ. `theoryLessonFingerprints20261209` ưu tiên đúng114models. Cho phépđổisốý/nhóm ngoài protectednodes; trườngnhóm/keyIdeas sốđượckiểmtrênwholebody,mảng, khôngtheoindexkhiđãtách. Legacy studyPointBreaks giữ cho v99text, không xoákhôngcầnthiết.
-620tests/typecheck/build/releasecheck/budgets/CIđạt;588tệpngoàiphạmvi giữ. Nativev100succeeded/source4778528,HTTPmanifest/entry/7gradechunks/tài nguyên22paths đúnghash. GiữGEOEASY-WEB/main,audienceSite,ảnh/bảnđồ/3D/mèo/Storage/approvalbaseline. KhôngtựchốtV1/U109U110/22of24/196in_review/calibration/Cloudflare/teacherDeviceQA.

## Gỡ tính năng giọng nói — 19/12/2026

- Người dùng yêu cầu loại bỏ tính năng giọng nói. Gỡ bảng Nghe bài và các điều khiển, bộ dựng narration, Web Speech/TTS, Worker/WASM/model và nguồn sanoTTS tương ứng. Những chỉ dẫn về giọng đọc ở các mốc trước là lịch sử; chỉ bổ sung lại khi người dùng yêu cầu.
- Giữ nội dung học, câu hỏi mở khóa, ôn tập, ảnh/video, Atlat, mô hình 3D, mèo và các khóa tiến độ hiện có. Giữ nhãn trợ năng và hỗ trợ trình đọc màn hình. Tính năng video tham khảo có âm thanh của video vẫn thuộc học liệu hiện có.
- CI bỏ phép thử bộ giọng đã gỡ; release tiếp tục kiểm manifest/hash/SPA/entry assets. Fixture media lịch sử giữ nguyên, ngoại lệ xóa đúng14tài nguyên giọng nằm trong `voiceRemoval20261219.json`; các hash học liệu khác vẫn được kiểm. Đọc `handoff/VOICE_REMOVAL_2026-12-19.md` để xem phạm vi và kết quả thực tế.

- Đợt gỡ giọng nói đã phát hành riêng thành Sites v101/source`39beea28adb8351fc301c2a7b7c1884d60e8ed1c`, native succeeded;603tests/typecheck/build/releasecheck đạt và preview mở khóa/ôn bài đã thử. GitHub main còn ở0affa5f do automatic approval review chặn gửi mã lên kho công khai; cần xác nhận người dùng trước bước đồng bộ. Biên nhận ở `handoff/evidence/voice-removal-2026-12-19/verification.json`.

## Nội dung lớp 6 theo nguồn người dùng — 19/12/2026

- Đọc `handoff/GRADE6_REFERENCE_UPDATE_2026-12-19.md` và evidence. Đã đọc đủ 31 trang VietJack, viết lại cho học sinh, giữ 75 đề mục chính/53 nhánh cùng thứ tự, tên và ID. Không đổi các khối khác, câu hỏi/đáp án, scope thi, học liệu, Storage hoặc baseline phê duyệt; giữ `in_review`.
- 128 nút có thân bài và summary đồng bộ, keyIdeas theo lời mới, mỗi đoạn tối đa 45 từ. Bỏ readingGroups cũ không còn khớp; giữ một chế độ đọc. Thêm 31 nguồn riêng từng bài với kind/type `learning_reference`, không gán nguồn tóm tắt thành SGK chính thức.
- Không chép lỗi mốc bình lưu 80 km, trung bình Tích-xi mâu thuẫn, hoặc số liệu mất rừng thiếu thời kì. Giữ khí khô/hơi nước, nguồn cấp sông, mẫu số nước ngọt, dữ liệu thiếu và năm 2018. Giữ cách ứng phó động đất và các giới hạn khoa học đã có.
- Fixture `grade6ReferenceReview20261219` đảo đúng delta về trước cập nhật để tiếp nối các guard lịch sử; fingerprint mới ưu tiên đúng 31 bài. Không sửa fixture gốc, nới hash chung hoặc tự duyệt học thuật. 607 tests/TypeScript đạt; SSR đủ 31 bài, Chrome preview B15/B18/B27 và danh mục đã thử. Chỉ ghi triển khai thành công khi native trả kết quả.
- Nguồn riêng Sites tiếp tục được dùng cho bản web này. Không gửi lại GitHub công khai cho tới khi người dùng xác nhận rõ việc đồng bộ; không làm mất phần gỡ giọng nói.

## Tóm lược Edus cho cả bảy khối — 21/12/2026

- Đọc `handoff/EDUS_STUDENT_REVIEW_2026-12-21.md` và evidence. Đã rà đủ 196 mục lớp 6–12, cập nhật 191 mục, gắn 190 nguồn Edus tương ứng, biên soạn/bổ sung 146 nút và 168 câu Cách nhớ. Giữ các đoạn đã tốt; hướng người đọc là học sinh. Nguồn `learning_reference` không thay SGK/chuyên môn; phân biệt truy xuất trang, indexed và partial trong hồ sơ.
- Giữ 543 đề mục/645 nhánh, 34 cấu trúc sâu, mọi câu hỏi/đáp án/gợi ý, mục tiêu, vận dụng, studyGuide, ngân hàng thi và Storage. Chỉ B28 lớp12 đổi một bodySignature, không đổi heading/pointIndices. 406 tệp ngoài phạm vi giữ nguyên hash, hình/3D/Atlat/mèo và phần gỡ giọng nói được giữ.
- `geo9-chude-88` vẫn là supplement, không tự nhận đã khớp CD3 SGK. Nguồn Edus khác dàn ý được lưu reference-only, không gán vào ba nút bổ trợ Luật Biển. Năm mục mở đầu/thực hành lớp6 thiếu link LT Edus riêng giữ bản v102; nguồn partial được ghi rõ. Giữ 196 in_review và calibration unverified.
- Fixture `edusStudentReview20261221` lưu delta trước và hash sau để đảo đúng về source0506642 trước các guard lịch sử; không sửa fixture cũ hoặc bỏ guard. Fingerprint mới chỉ ưu tiên 191 bài thay đổi. Kiểm 611 tests và TypeScript đạt; SSR toàn196bài/1188nút, Chrome preview B1lớp10/B28lớp12/B9lớp8 đã thử. Phân biệt kiểm tự động/preview với nghiệm thu giáo viên và thiết bị.
- GitHub công khai vẫn chờ xác nhận rõ trước đồng bộ do automatic approval review lần trước. Chỉ phát hành vào nguồn riêng Sites, giữ project_id/audience. Biên nhận native được ghi sau xuất bản; không tự coi đã cập nhật Worker công khai.

- Đợt Edus đã phát hành Sites v103, source `29d19a563a89a73f7108344ee738027b97564391`, native succeeded. 611 kiểm thử, TypeScript, build và releasecheck 206 tệp đạt; 208 tệp trong gói đúng hash. Hồ sơ ở `handoff/evidence/edus-student-review-2026-12-21/verification.json`. GitHub công khai vẫn chưa đồng bộ.


## Câu hỏi và phản hồi — 23/12/2026

- Người dùng chỉ giao bước2(câu hỏi), bước3(phản hồi); hạn chế đổi bố cục khi chưa có demo. Không tự triển khai bố cục mới, hai chế độ đọc hoặc bỏ gate đúng-mới-mở. Chỉ cập nhật nội dung/điều khiển trong vùng câu hỏi/kết quả hiện có.
- Đọc `handoff/QUESTION_FEEDBACK_2026-12-23.md` và evidence. Bảy bài6B20/7B14/8B9/9B12/10B11/11B9/12B1:29review+14MCQ được biên tập, giữIDs/answers; thêm7case/28ý giả định. Shared feedback cho tất cả lớp; câu cũ không có feedback riêng dùng hướng dẫn chung, không tự nhận đã rà sâu toàn bộ1097câu.
- Sai nhận hint/lí do theo lựa chọn, có retry và nút mở/ẩn solution giữfocus; đúng hiện explanation. Exam không hints/marks trước submit. Trộn MCQ phải remap optionExplanations theo originaloptionid; TFhint đi cùngstatement. Retry tạo practice riêng từ các câu sai/chưa làm, giữ history và score của lượt đã nộp, cảcase được luyện lại bốný.
- Giữkeys/schemaStorage, tăngREVIEW_BANK_VERSION vì câu mới; không tự chấm lại pendingoldbank. Giữ543entry/body/SGK/sources/examScopes; sevenlessonrevision đổi, 196in_review/calibrationunverified. Delta/fingerprint mới chỉ phạmvi7bài; historicalfixtures giữnguyên vàguard đảo đúngdelta.621tests/typecheck đạt;17targettests sau sửa dấu câu; Chrome preview practice/exam6B20 vàlesson8B9 đã thử, khôngdevice/teacheracceptance.
- GiữCSS/layout/shell/Atlat/3D/mèo/media/voice-removal. Chỉ đồng bộ nguồn riêng Sites và giữaudience; GitHub công khai vẫn chờxácnhận từ lần trước. Ghi biên nhận native thực sau phát hành.

- Đợt câu hỏi/phản hồi đã phát hành Sites v104, source `b2bfb50bbec7b333495e9bd51a8c7e22d3611186`, native succeeded. Hồ sơ tại `handoff/evidence/question-feedback-2026-12-23/verification.json`; build/releasecheck206tệp sạch và gói208tệp được kiểm. Giữ nguồn riêng Sites, chưa đồng bộ GitHub công khai.
