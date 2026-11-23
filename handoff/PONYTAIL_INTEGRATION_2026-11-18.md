# Ponytail — nạp và phân công cho GEOEASY

Ngày 18/11/2026, Asia/Bangkok. Đáp ứng yêu cầu nạp gói mới, đọc và đề xuất cách dùng, báo cáo tiến độ và kế hoạch tiếp. Chưa được giao thực hiện các hạng mục mở rộng trong đề xuất.

## Đã nạp

Gói `ponytail-main.zip` người dùng gửi khai báo **Ponytail 5.3.3**, tác giả DietrichGebert, giấy phép **MIT**. SHA256 ZIP: `fb1e4285aaa30fa1667d7c644f8a28142392d27ec719bf11564627c6fdb63d83`. Có216 file/12.291.178byte sau giải nén. Metadata khai báo upstream GitHub `DietrichGebert/ponytail`; chưa xác thực bản ZIP bằng bản phát hành upstream.

Đã đọc README, sáu SKILL.md chuẩn, giấy phép, khai báo package/plugin, cách cài Codex, mô tả adapter và phần phương pháp benchmark. Đã sao chép sáu thư mục `skills/ponytail*` vào `.agents/skills/`, giữ nguyên từng SKILL.md và kèm LICENSE. Các bản `.openclaw/skills` là adapter cùng tên, không đếm thêm. Tài liệu tham khảo được giữ ở `.agents/skill-packages/ponytail-5.3.3/`, gồm README/INSTALL/LICENSE/package/agent-portability/benchmark và `UPSTREAM_AGENTS.md` chỉ làm tài liệu nguồn.

Thư viện hiện có **16 skill duy nhất:14dùng theo tác vụ và2 mẫu tham khảo**, tăng6so với10cũ. Đối chiếu SHA256 của6 skill mới và10 skill cũ đều đạt; MIT được giữ trong từng thư mục mới. Registry mới: `skills/REGISTRY_2026-11-18.json`; bằng chứng: `skills/PONYTAIL_INTAKE_CHECK_2026-11-18.json`. Registry17/11giữ làm lịch sử.

Đây là **nạp thư viện cục bộ**, theo cách đã dùng cho các skill trước. Không đăng ký plugin native trong tài khoản, không bật hook, không viết mode flag/global config, không nhập lịch sử Claude, không chạy script trong ZIP và không thêm dependency vào website. `.agents` vẫn ngoài Git/gói web; khi chuyển sang môi trường không giữ thư viện này cần nạp lại từ ZIP theo registry. Website giữ v51; nạp skill không tạo phiên bản web hoặc tăng tiến độ.

## Sáu skill dùng lúc nào

| Skill | Vai trò | Cách dùng trong GEOEASY | Mốc phù hợp |
| --- | --- | --- | --- |
| `ponytail` | Chọn thay đổi nhỏ nhưng giải quyết đủ yêu cầu | Trước khi viết/sửa mã: đọc luồng và mọi nơi gọi; tái sử dụng component/helper hiện có rồi mới xét native/dependency đã cài; kiểm thay đổi có ảnh hưởng dữ liệu không | Mỗi đợt có mã sau khi được giao;Full khi gọi,Lite cho chỉnh sửa đơn giản |
| `ponytail-review` | Review một diff/commit/nhánh cùng mã liên quan | Trước khi phát hành: kiểm đúng/sai, dữ liệu, hiệu năng, kiểm thử và phần trùng; tìm cả caller ngoài diff. Báo cáo bằng tiếng Việt theo mức phải sửa/nên sửa/có thể cải thiện | Sau mỗi đợt code; đặc biệt U69,U71,U72,U75–U77,U85 |
| `ponytail-audit` | Kiểm toán phạm vi lớn theo rủi ro | Lập bản đồ route→dữ liệu→storage, rồi đọc sâu chỗ dễ mất trạng thái/tải nhiều dữ liệu/3D. Mỗi phát hiện phải có tình huống gây lỗi và cách sửa nhỏ nhất | Đề xuất U70; lặp khi có thay đổi kiến trúc lớn hoặc trước mốc tổng hợp |
| `ponytail-debt` | Thu thập các quyết định tạm có dấu `shortcut:` | Dùng ở cuối giai đoạn để biết giới hạn nào phải xem lại và điều kiện kích hoạt. Bổ sung các tồn đọng đã xác nhận trong hồ sơ vì marker không bao phủ mọi vấn đề | Sau U70,U72,U77 và trước U86 |
| `ponytail-gain` | Tham khảo benchmark của tác giả | Chỉ dùng khi tìm hiểu số liệu phương pháp; không thay số đo thực của GEOEASY và không suy mức tiết kiệm token/chi phí từ kết quả benchmark | Tuỳ nhu cầu; không cần chạy mỗi đợt |
| `ponytail-help` | Tra cứu cách gọi/mức hoạt động | Dùng khi bắt đầu phiên hoặc chuyển cho người cộng tác; tài liệu nền giữ nguyên cú pháp của từng host | Khởi động/bàn giao dự án |

`ponytail-review`, `ponytail-audit` và `ponytail-debt` là bước đọc/báo cáo; việc sửa sau đó phải thuộc phạm vi được giao. Không tự biến một yêu cầu review thành một đợt refactor toàn website. Không coi danh sách nợ không có marker là “website không có nợ kỹ thuật”.

## Mức khuyến nghị và phối hợp

**Full** là mức mặc định khi chủ động gọi Ponytail để làm code: sửa đủ caller, giữ kiểm tra dữ liệu và xử lí lỗi, không thêm tầng/hạ tầng chưa cần. **Lite** phù hợp đổi nhãn hoặc chỉnh nhỏ. **Ultra** chỉ nên dùng khi người dùng giao xem lại kiến trúc/phạm vi; tránh tự tranh luận lại các yêu cầu nghệ thuật Mono hoặc nội dung đã được chọn.

Ponytail hỗ trợ quyết định kỹ thuật. UI UX Pro Max/design-system/ui-styling kiểm bố cục, tiêu điểm, sáng/tối và responsive; Mono giữ phong cách; brand giữ nhận diện/cách viết; nguồn SGK và quy trình duyệt kiểm học thuật. Ponytail không cấp khả năng điều khiển trình duyệt, không thay nghiệm thu WebGL và không tự xác nhận hiệu chuẩn.

Ví dụ phù hợp với GEOEASY:

- U71 tải bank theo lớp: trước hết dùng cấu trúc dữ liệu/helper đã có, giữ ID câu, `bankVersion`, thời hạn và lượt ôn cũ; review cả trường hợp URL lớp 6nhưng lượt đang lưu thuộc lớp 12. Tránh đạt bundle nhỏ bằng cách bỏ dữ liệu khôi phục.
- U73–U77 giao diện: dùng lại token `src/styles/theme.css`, component và Motion đang cài. Giữ tám poster và ngôn ngữ Mono. Cách dùng native dialog ở U69 hiện phù hợp định hướng tái sử dụng, nhưng không được nói Ponytail đã tham gia U69 trước lúc nạp.
- U72mô hình: giữ GLB gốc/ghi công và đo trước/sau. Không cắt hiệu chuẩn, lưới/ghim hay kiểm nghiệm bề mặt để giảm mã hoặc dung lượng.
- U78–U84nội dung: skill chỉ hỗ trợ tổ chức mã và review phạm vi; không dùng benchmark/ý kiến agent thay SGK, nguồn và người duyệt.

Mọi nhận xét phải có trường hợp cụ thể; không cắt phần kiểm dữ liệu, tương thích tiến độ, bảo mật, khả năng tiếp cận, hiệu chuẩn thực hoặc yêu cầu của người dùng. “Ít mã” không đồng nghĩa nén mã thành dòng khó đọc.

README/skill nguồn có hướng dẫn dùng tiếng Anh, tự kích hoạt theo phiên và cài plugin/hook. Đây là tài liệu của gói; phiên này người dùng yêu cầu nạp/đề xuất. Tại GEOEASY dùng tiếng Việt, nạp theo tác vụ và giữ chỉ dẫn dự án/phiên có ưu tiên. Không thay AGENTS.md gốc bằng bản compact của Ponytail.

## Cách yêu cầu trong môi trường hiện tại

- “Dùng Ponytail Full để thực hiện U71, giữ dữ liệu ôn cũ.”
- “Dùng ponytail-review rà diff U69, chỉ báo cáo lỗi có tình huống cụ thể.”
- “Dùng ponytail-audit rà luồng ôn và bộ nhớ, chưa sửa mã.”
- “Dùng ponytail-debt tổng hợp các điểm tạm và điều kiện cần nâng cấp.”

Cú pháp `$ponytail:ponytail-review` hoặc slash command trong tài liệu chỉ hoạt động khi host đã đăng ký plugin tương ứng. Bản nạp cục bộ không bảo đảm có menu/lệnh native đó. Dùng lời nhắc tự nhiên để đọc đúng `.agents/skills/<tên>/SKILL.md`.

## Số liệu và bước tiếp

Các mức giảm53% mã,41% thời gian,26% chi phí,45% token là số liệu benchmark do gói công bố trên39 tác vụ×5 lượt của Claude Code. Chưa tái lập và không phải kết quả của GEOEASY/Codex. Mức giảm JavaScript U68 đã có phép đo build riêng; không đổi nhãn thành thành quả Ponytail.

Nạp skill không giải quyết điểm đang chờ của U69: desktop/375 px,sáng/tối,keyboard/focus/dialog,storage/timer thật,tile/WebGL và hiệu năng thiết bị thật. Tiến độ giữ **68/69 = 98,6%**, Site v51 là bản U69 chờ nghiệm thu; hiệu chuẩn `unverified`,0 provisional / 196 in_review. Xem `NEXT_UPDATES_2026-11-18.md` để biết đề xuất sau U69, chưa khởi động.

## Kiểm lại ngày23/11/2026

Toàn bộ16skill/366tệp khớp nguồn đãlưu;60script qua kiểm cú pháp và8phép thửcục bộ đạt. Xem `skills/HEALTHCHECK_2026-11-23.json`. Ponytail review đã hỗtrợ rà lỗiU69queryreset;kiểm Reacttái hiện lỗi trước sửa vàgiữ trạngthái sau sửa. ScopeV1vàphânvai cácskill đượcchốt trong `DELIVERY_PLAN_2026-12-03.md`.
