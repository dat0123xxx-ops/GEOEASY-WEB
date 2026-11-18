# Nạp và phân công skill cho GEOEASY — 17/11/2026

**Cập nhật18/11/2026:** đã thêm6skill Ponytail5.3.3,thư viện hiện16skill (14theo tác vụ/2mẫu). Registry hiện hành `skills/REGISTRY_2026-11-18.json`; cách dùng vàphạmvi trong `PONYTAIL_INTEGRATION_2026-11-18.md`. Phần bên dưới giữ nguyên mốc nạp10skill ngày17/11.

**Cập nhật ưu tiên:** Người dùng đã cho phép sao chép và tối ưu Mono Portfolio cho GEOEASY trước U56. Mono hiện được chọn để chuyển giao diện; ghi chú “hai BS chỉ tham khảo” dưới đây là phương án ban đầu. Quy tắc mới và kết quả ở `MONO_INTERFACE_BEFORE_U56_2026-11-17.md`; theme.css vẫn là nguồn token chuẩn với palette giấy–mực. Ember giữ chế độ tham khảo.

Đã đọc bốn ZIP người dùng gửi, giải nén để kiểm tra và nạp **10 skill duy nhất** vào vùng làm việc của GEOEASY. Các bản sao phân phối CLI/Claude trong gói UI được gộp về một bản chuẩn; không đếm thành skill mới. Yêu cầu này là nạp, phân loại và đề xuất cách tích hợp, không phải lệnh áp tất cả workflow, template hay ví dụ trong tài liệu lên website.

## Trạng thái nạp

| Gói | Skill duy nhất | Vị trí và trạng thái |
| --- | --- | --- |
| `agent_skills-master.zip` | `socratic-tutor` | `.agents/skills/socratic-tutor`, dùng theo tác vụ |
| `ui-ux-pro-max-skill-main.zip` | `ui-ux-pro-max`, `design`, `design-system`, `brand`, `ui-styling`, `banner-design`, `slides` | Bảy thư mục tương ứng trong `.agents/skills`, dùng theo tác vụ |
| `bs-ember-ebike-store-1.0.3.zip` | `bs-ember-ebike-store` | `.agents/reference-skills`, tham khảo có chọn lọc |
| `bs-mono-designer-portfolio-1.0.3.zip` | `bs-mono-designer-portfolio` | `.agents/reference-skills`, tham khảo có chọn lọc |

Đây là bản nạp **cục bộ trong checkout**. Việc sao chép không đăng ký thêm plugin/tool vào danh sách công cụ của phiên ChatGPT và không cài AI vào website. Thư mục `.agents` được loại khỏi Git bằng cấu hình exclude cục bộ, ngoài gói web manifest/dist; có thể cần nạp lại khi chuyển sang môi trường mới. `handoff/skills/REGISTRY_2026-11-17.json` lưu nguồn ZIP/checksum/đường dẫn/chế độ sử dụng. Bản gốc SKILL.md được giữ; giấy phép kèm theo được sao chép.

Đã đọc script tìm kiếm Python cục bộ của UI UX Pro Max và chạy thử truy vấn **“focus not obscured” — domain ux**. Kết quả trả đúng nhóm accessibility/focus của Web; không cài dependency, sinh bộ màu/phông mới hay chạy generator. Kết quả trong `handoff/skills/ui-pro-focus-search.json` chỉ là hướng dẫn từ cơ sở dữ liệu skill, không phải chứng nhận tuân thủ hoặc kiểm thử trình duyệt.

## Phân loại và mức ưu tiên

| Skill | Vai trò | Cách dùng cho GEOEASY | Ưu tiên / mốc |
| --- | --- | --- | --- |
| [ui-ux-pro-max](../.agents/skills/ui-ux-pro-max/SKILL.md) | Tra cứu và rà soát UI/UX | Tìm hướng dẫn đúng vấn đề: đọc bài, focus, responsive, biểu đồ, motion; chọn stack React hoặc Three.js đúng tác vụ | **Cốt lõi**: U55, U65–U69; hỗ trợ trình bày U56–U63 |
| [design-system](../.agents/skills/design-system/SKILL.md) | Quy tắc giao diện và token | Ánh xạ màu/chữ/khoảng cách/trạng thái vào hệ token đang có; thống nhất button, card, table, nguồn | **Cốt lõi**: U55, U65–U69 |
| [ui-styling](../.agents/skills/ui-styling/SKILL.md) | Triển khai component | Responsive, trạng thái focus/disabled/error, bố cục và khả năng tiếp cận bằng React/Tailwind hiện có | **Cốt lõi**: U55, U65–U67, U69 |
| [brand](../.agents/skills/brand/SKILL.md) | Nhận diện và giọng văn | Giữ logo GEOEASY, kính xanh nhẹ, sáng/tối, cách đặt tên và lời hướng dẫn thống nhất | **Hỗ trợ**: U55–U63, U66, U69 |
| [socratic-tutor](../.agents/skills/socratic-tutor/SKILL.md) | Phương pháp dạy học | Tham khảo cách đặt câu hỏi dự đoán, giải thích nguyên nhân, tìm lỗi suy luận; rà chất lượng gợi ý/lời giải. Chỉ chạy phiên gia sư một câu mỗi lượt khi người học yêu cầu | **Sư phạm**: soạn U56–U63, kiểm toán U64; tính năng tutor cần đặc tả riêng |
| [design](../.agents/skills/design/SKILL.md) | Điều phối tài liệu thiết kế | Chọn đúng một nhánh cần dùng, tránh bật toàn bộ bộ công cụ; tham khảo học liệu hình ảnh khi có tác vụ cụ thể | **Chọn lọc**: U66, U69 hoặc yêu cầu thiết kế riêng |
| [banner-design](../.agents/skills/banner-design/SKILL.md) | Banner/ấn phẩm | Hình giới thiệu, thông báo hoặc ảnh chia sẻ nếu người dùng yêu cầu | **Tuỳ chọn**: gắn U69 nếu có yêu cầu ấn phẩm |
| [slides](../.agents/skills/slides/SKILL.md) | Trình chiếu | Dàn slide bài học hoặc hướng dẫn sử dụng; dùng nội dung đã đối chiếu, số liệu có năm/đơn vị | **Tuỳ chọn**: U56–U63 cho học liệu được yêu cầu; U69 cho hướng dẫn sử dụng |
| [bs-ember-ebike-store](../.agents/reference-skills/bs-ember-ebike-store/SKILL.md) | Skill kèm mẫu cửa hàng | Tham khảo thẻ danh mục, bộ lọc, trang chi tiết và cách tổ chức ảnh; triển khai lại bằng component GEOEASY khi cần | **Tham khảo**: U66, U68–U69 |
| [bs-mono-designer-portfolio](../.agents/reference-skills/bs-mono-designer-portfolio/SKILL.md) | Skill kèm mẫu portfolio | Tham khảo lưới thư viện, phân cấp chữ, trang chi tiết học liệu và khoảng trắng | **Tham khảo**: U66, U68–U69 |

Hai BS có HTML/CSS/JS, data, font/ảnh và script validator/inliner thật; không phải thư viện React chỉ cần cài npm. Ember là storefront xe đạp; Mono là portfolio nhà thiết kế. Các ràng buộc phong cách riêng, ReUI và hash-router của mẫu không phù hợp để áp nguyên bộ vào GEOEASY hiện có. Đề xuất lấy ý tưởng bố cục, không tuyên bố đã áp nguyên template khi đã bỏ những ràng buộc của nó.

## Phân công theo đúng lộ trình

| Đợt | Kết quả cần tạo | Skill phù hợp và ranh giới |
| --- | --- | --- |
| **U55** | Bài dài dễ tìm ý; bảng/nguồn dễ đọc; đích bàn phím rõ | UI UX Pro Max + design-system + ui-styling. U55 đã triển khai và phát hành trong v43 trước khi chốt hồ sơ nạp skill; tra cứu skill bổ sung hướng dẫn cho lần nghiệm thu tiếp theo, không được ghi là đã chạy browser QA |
| **U56–U63** | Hoàn thiện 35 mục lớp12 theo SGK | Socratic hỗ trợ biên soạn câu hỏi vận dụng; brand giữ thuật ngữ/lời hướng dẫn; UI UX hỗ trợ bảng và biểu đồ. Nguồn SGK/primary source và giáo viên vẫn xác nhận kiến thức. Slides chỉ khi được yêu cầu |
| **U64** | Kiểm toán bao phủ, đề/khóa/lời giải/phạm vi | Socratic hỗ trợ đánh giá câu hỏi có buộc suy luận hay chỉ đoán; kiểm số học và đối chiếu khóa vẫn dùng dữ liệu/kiểm thử. Thang năng lực0–5 của skill không tự trở thành kết quả học sinh |
| **U65** | Làm đề có giờ, khôi phục, nộp, kết quả, lịch sử | UI UX Pro Max + ui-styling + design-system kiểm trạng thái, lỗi, focus và điều hướng. Giữ ranh giới luyện tập/thi; không bật gợi ý gia sư hay mở đáp án sớm trong chế độ thi |
| **U66** | Liên kết bài–Atlat–biểu đồ–3D nhất quán | UI UX Pro Max + design-system; hai BS chỉ cung cấp pattern catalog/detail khi có nhu cầu. Giữ ID/route và đường quay về bài |
| **U67** | Hiệu chuẩn camera, trục, zoom, ghim Earth Viewer | UI UX Pro Max hướng dẫn control/Three.js UX, ui-styling hỗ trợ nhãn/focus; hiệu chuẩn hình học và độ đúng khoa học phải kiểm riêng. Giữ đúng đợt này |
| **U68** | Đo và tối ưu tải, JS, mô hình, chuyển động trên máy yếu | UI UX Pro Max hỗ trợ hướng đo, tải ảnh/phông, tránh CLS và giảm motion; xác nhận bằng số đo thực. Dùng Motion đang có, không thêm GSAP theo snippet chỉ để giống ví dụ |
| **U69** | Nghiệm thu desktop/375px, sáng/tối, bàn phím và phát hành tổng hợp | UI UX Pro Max + design-system + ui-styling + brand. Cần browser thật để kiểm focus/sticky/overflow/motion; skill không thay được môi trường thử. Banner/slides là đầu ra phụ nếu được yêu cầu |

Các gợi ý trên **không thêm U70, không tăng tổng69đợt** và không tự khởi động U56. Nạp skill không tăng phần trăm tiến độ xây web. Mốc đã phát hành: U54–U55/v43,55/69=79,7%; giai đoạn7 xong9/9, tiếp U56 lớp12B1–5.

## Quy tắc phối hợp

1. Chọn UI UX Pro Max làm đầu mối tra cứu cho tác vụ giao diện; dùng skill phụ đúng phần cần giải quyết. `design` là mục lục điều phối, không bật đồng loạt mọi workflow.
2. Giữ **`src/styles/theme.css` là nguồn token chuẩn duy nhất**, cùng các component và stylesheet hiện có. Đọc token cũ trước khi đề xuất đổi; không sinh bộ màu/phông hoặc token song song từ preset. Giữ logo, kính xanh nhẹ, sáng/tối và Bootstrap CSS v38.
3. Diễn giải gợi ý theo ngữ cảnh: trang không tràn ngang nhưng bảng dữ liệu được cuộn trong vùng có nhãn; giá trị bài tập cập nhật ngay theo U20, chuyển động trang trí ngắn và tôn trọng giảm chuyển động. Không áp quy tắc marketing lên kiến thức hoặc biến số liệu giả định thành dữ kiện thật.
4. Tận dụng React/Vite/Tailwind/Motion đang có. ReUI/shadcn/Radix, GSAP, Chart.js, provider tạo ảnh, font CDN hay AI backend trong tài liệu không tự thành phụ thuộc dự án.
5. Socratic là phương pháp hỗ trợ, không phải nguồn xác thực SGK hoặc bằng chứng học sinh đã đạt mastery. Một tính năng tutor trò chuyện thực cần luồng, dữ liệu, tiêu chí đánh giá và phạm vi riêng; việc nạp skill chưa tạo tính năng đó trong web tĩnh.
6. Thử bằng công cụ thực sự có. Checklist hoặc output tra cứu không đồng nghĩa đã thử bàn phím,375px,screen reader,WebGL hay được giáo viên duyệt. Phiên hiện tại thiếu công cụ điều khiển browser; U54–U55 có typecheck/283test/build và SSR392bài/396thẻ câu hỏi, còn nghiệm thu trực tiếp chờ.

## Giấy phép và phạm vi sử dụng tài nguyên

`agent_skills-master` có MIT của Jane Street; bộ UI có MIT ở thư mục gốc. Riêng `ui-styling` có `LICENSE.txt` Apache-2.0 trong khi metadata ghi MIT; bản nạp giữ cả giấy phép gốc và thông báo liên quan, không gộp thành một nhãn MIT cho mọi thành phần.

Hai BS không kèm LICENSE/NOTICE riêng trong ZIP đã gửi; chưa đủ thông tin để khẳng định quyền phân phối mọi ảnh/font/asset mẫu. Chúng được giữ làm tài liệu tham khảo cục bộ. Hình xe, chân dung, poster và dữ liệu giá mẫu chưa được đưa vào web hoặc gói phát hành.

Chi tiết rà soát phụ thuộc và nguồn gốc nằm trong `handoff/skills/REVIEW_2026-11-17.md`, registry và checksum. Không chạy bộ cài CLI, script branding/token/font/image, không thêm dependency hoặc thay website bằng mẫu khi nạp các gói này.
