# GEOEASY U20 — Animation học liệu

Ngày 15/11/2026, Asia/Bangkok. Nhánh `codex/u20-learning-motion`, tiếp nối U19 ở Site v28, nguồn `2f232604fad80d396a2e934fe38ecf1e18a8fd11` và commit hồ sơ `1723421`.

## Phát hành

Đã phát hành U20 thành Site **v29**, nguồn `9fd8f3bcaa5644dfadaf3f970737aba5179fb438`. Sites trả `succeeded`, deployment `appgdep_6af9c6d4205881919143ac5152f19a7f`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_4e23c5ef98e48191ac398d6c15e51274`. Đã đọc lại saved version: số 29 và SHA nguồn khớp. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu; trước phát hành xác nhận owner/custom, một người dùng, không nhóm/editor/khách ngoài và backend private xác nhận triển khai.

Remote main trước push khớp nguồn U19 v28 và là tổ tiên của bản mới; sau push xác nhận HEAD bằng SHA nguồn, checkout sạch trước đồng bộ/đóng gói. Archive 23715799 byte, 46 file, chỉ manifest/static từ cùng bản dựng; raw SHA-256 `64c8b56a82669d9ac3727d9cb81ecbceb05d0cbb29af5895965e081117763265`, hash Sites `sha256:d19473cb474364b84515df2d9b3f1c06949905ada4bb6f448c42c2f2604e4704`. Helper Sites không có trong môi trường; dùng Git với credential mới cùng Site qua stdin ẩn/bộ nhớ và kiểm tra SHA trước/sau. Không lưu credential trong mã/hồ sơ. Commit hồ sơ sau phát hành chỉ có tài liệu, không thay SHA ứng dụng. Phát hành kỹ thuật chưa thay nghiệm thu bằng trình duyệt.

## Trải nghiệm

Thêm khung nhấn mờ dần **200 ms** khi học sinh đổi mẫu/tháng khí hậu, tham số mật độ, phương pháp biểu hiện bản đồ, công đoạn sản xuất, nhóm ngành hoặc kí hiệu/tuyến trên lược đồ. Khung là một span trang trí, không nhận chuột/tiêu điểm, `aria-hidden`; nội dung con giữ nguyên danh tính, không đặt key mới để dựng lại input hay khối thông tin. Không có hiệu ứng tự chạy lúc mở bài. Dữ kiện, giá trị và hình học hiển thị trạng thái mới ngay, không đếm số hoặc uốn hình qua các giá trị trung gian.

- Biểu đồ khí hậu: dải nhấn tháng nằm dưới lưới/cột/đường; hàng số liệu tương ứng có `aria-current` và dấu chọn bền vững, ô đọc tháng có status/atomic. Không đổi trục, mảng nhiệt/mưa, vị trí điểm, chiều cao cột, đơn vị, thống kê hay đáp án. Bỏ tween bán kính chấm chọn để đổi trạng thái tức thời.
- Mật độ: giữ cùng phép tính và độ dài cuối của hai cột; bỏ tween width cũ để cột và con số cùng phản ánh dữ kiện mới ngay. Cột B vẫn xanh; selector `last-of-type` giữ màu khi thêm span trang trí sau hai hàng.
- Cơ cấu: nhấn ô đọc và hàng của nhóm đang chọn; giữ cả hai cơ cấu 100%, độ rộng các phần, màu, chênh lệch điểm phần trăm. Phương pháp bản đồ và lược đồ chú giải chỉ được nhấn khung, không morph bán kính theo số lượng, chấm điểm, bề rộng/hướng mũi tên, vị trí hoặc khoanh vùng.
- Atlat: ghim giữ icon32×32, anchor16×16 và lõi24px ở đúng điểm. Vòng con mờ một lần 200ms thay ping hai lần; chỉ opacity, không scale/translate và không ghi đè transform định vị của Leaflet. Dấu check khi bật lớp mờ vào140ms. Khung trạng thái phản hồi đổi vùng/chế độ/lớp/địa danh; thêm danh sách tên lớp đang bật, kể cả trạng thái không có lớp. Lớp và chú giải cập nhật ngay, không pha trộn bản đồ qua hai trạng thái hoặc đặt lịch xoá/thêm lớp muộn.

G01 chỉ thay phần trình bày marker trong controller. Giữ một chỗ tạo map, hàm pan/zoom/flyTo, preset, URL/đường quay lại bài, resize/fullscreen U17, search và mọi thao tác lớp. Camera/trục/zoom Earth Viewer không thuộc U20 và vẫn để giai đoạn cuối.

## Giảm chuyển động và vòng đời

`LearningUpdate` dùng context giảm chuyển động hiện có và controller nhỏ trong `learningMotion.ts`. Lần đầu không nhấn; giá trị không đổi không lặp. Đổi nhanh huỷ hiệu ứng trước; đổi sang giảm chuyển động hoặc unmount huỷ hiệu ứng đang chạy. Ghi nhớ trạng thái mới khi giảm chuyển động, không phát lại hiệu ứng cũ khi bật trở lại.

Trước khi gọi Web Animations, kiểm tra ngay cài đặt thiết bị/root hiện tại, document ẩn, phần tử đã gắn và API. Không có API hoặc API báo lỗi vẫn đọc/chọn/kiểm tra được: nội dung luôn hiện, chỉ khung trang trí không chạy. Không dùng timer để trì hoãn dữ kiện. CSS ẩn khung trang trí và bỏ animation ghim/check theo cả cài đặt Site lẫn media query, kể cả trước khi effect React nhận thay đổi. Trạng thái, nhãn và hàng chọn vẫn có khi tắt chuyển động.

Không thêm cài đặt hoặc khoá lưu mới; tái sử dụng nút giảm chuyển động của U07. Không đổi luồng chấm/làm lại, focus hay giữ/xoá phiếu của U12. Không thêm phụ thuộc/tài nguyên hoặc thay dữ liệu/nguồn học thuật.

## Kiểm tra thực tế

- TypeScript và build đạt. **202 kiểm thử đạt**,0 lỗi,0 bỏ qua; thêm6 kiểm thử controller/driver với animation API giả: bỏ lần đầu/giá trị cũ, thay thế nhanh, giảm/khôi phục, huỷ một lần, khung chỉ opacity200ms và fallback khi ẩn/rời DOM/API thiếu hoặc lỗi. Không phải thử Web Animations của trình duyệt.
- So sánh **156 trạng thái mỗi phiên bản** với mã trước U20:48 khí hậu,81 mật độ,5 phương pháp bản đồ,3 cơ cấu,8 công đoạn,5 chú giải và6 tuyến. Render với initial useState được điều khiển riêng trong ba mô-đun, provider thật; không chạy sự kiện/effect. Toàn bộ văn bản, form values/ranges/options, SVG hình học/nhãn và độ rộng cột mật độ khớp. Chỉ loại dải tháng trang trí mới khỏi phép so SVG; kiểm tra vị trí dải và hàng tháng chọn. Bộ dựng kiểm tra ban đầu đã được sửa để shim dùng cùng React bên ngoài, tránh nạp hai bản React; không có lỗi ứng dụng từ việc đó.
- Render React tĩnh **253 trạng thái bài**:196 mục ở chi tiết,57 mục có minh hoạ ở cả hai chế độ. Đủ nội dung/nhánh/câu hỏi, phiếu, nhãn chờ duyệt, ID duy nhất và đích mục lục. Không thay nội dung hay trạng thái duyệt.
- Render **96 workspace Atlat**,8 route và6 nhóm kết quả tìm kiếm; Leaflet được thay import trơ, CSS bỏ. Đã đối chiếu các nút lớp/pressed/danh sách tên với toàn bộ16 tổ hợp, hai chế độ, ba trạng thái panel; nhãn địa danh và metadata icon/anchor. Không dựng map/tile hoặc thử chuyển động Leaflet thật.
- Kiểm tra CSS nguồn cho cue hữu hạn, chỉ opacity, cả hai đường giảm chuyển động; kiểm tra palette/selector cột B và không tween width/r. Đây là kiểm tra khai báo, không phải computed style, đo tương phản hoặc layout của trình duyệt.
- Build vẫn cảnh báo chunk lớn hơn500kB;4 tham chiếu đầu vào dist đều có file. Không đổi phụ thuộc.

Managed Linux thiếu `cua_repl.js` và công cụ browser/open_in_codex được hỗ trợ; Companion Page của lượt này cũng không có page/document. Theo Sites, không mở preview, cài browser hoặc điều khiển qua đường khác. **Chưa xem animation thực**, chưa thử 375px/máy tính, click/keyboard/focus, đọc màn hình, drag/slider nhanh, media query đổi giữa hiệu ứng, input/phiếu/tiến độ lưu thực tế, tiles/pan/zoom/fullscreen hoặc3D. Các tuyên bố kiểm tra phía trên giới hạn ở unit với stub, render HTML và CSS nguồn. Cần nghiệm thu bằng trình duyệt khi có công cụ.

## Phạm vi giữ nguyên và bước tiếp

Đối chiếu Git xác nhận chỉ12 file ứng dụng của cue, một test, các view/CSS nêu trên thay đổi. Bank bài/nguồn/câu hỏi/examScopes,57 đặc tả minh hoạ, baseline/trạng thái duyệt, dữ liệu/nguồn/preset/chỉ mục/palette G01, schema/route, logo/tài nguyên/phụ thuộc và các mô-đun3D/Earth Viewer giữ nguyên. Tổng vẫn **196 mục/340 câu/56 cụm/57 minh hoạ,160 provisional/36 in_review**;21 mục lớp7 vẫn chờ duyệt, không nhận thêm phê duyệt học thuật.

Bằng chứng: `handoff/evidence/geoeasy-u20-*`, `handoff/evidence/u20-geometry.json`, `u20-static-render.json`, `u20-scope-integrity.json`, `u20-content-totals.json`. Log bằng chứng chuẩn hoá khoảng trắng cuối dòng; log gốc/HTML/bản dựng kiểm tra giữ tại scratch, không phân phối vào Site.

Tiếp theo **U21 — nghiệm thu các mục còn lại lớp6**, theo lịch: `geo6-mo-dau`, `geo6-b01`, `geo6-b02`, `geo6-b03`. Giữ tên/phân bổ69 đợt, không bắt đầu U21 trong U20.
