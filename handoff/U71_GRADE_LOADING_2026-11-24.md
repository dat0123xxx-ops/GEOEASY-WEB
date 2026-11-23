# U71 — tải dữ liệu bài học và ôn tập theo lớp

Ngày thực hiện: **24/11/2026**, UTC+7. Phạm vi là phần V1 đã được giao trong kế hoạch bàn giao 03/12. U69 đã được chủ sở hữu nghiệm thu; chuỗi gốc vẫn **69/69 = 100%**, không tăng mẫu số theo các đề xuất mở rộng.

## Thay đổi và lý do

Trước sửa, trang bài học, trang ôn và form thiết lập kéo `learningContent.ts` với cả 7 bank. Bài đọc cũng gọi eager pilot của lớp 6 dù đang mở lớp khác. Liên kết tiếp tục bài sau mô hình có một đường import gián tiếp kéo toàn bộ bank sau mount.

`gradeContentLoader.ts` giờ tải đúng bank qua 7 dynamic import riêng, dùng chung promise và cho phép thử lại sau lỗi. Lesson builder nhận bank đã tải; facade đồng bộ `lessonData.ts`/`learningContent.ts` được giữ cho script/test. Các route trình duyệt và phần tiếp tục sau mô hình dùng loader mới, không import facade gom 7 lớp.

Ôn tập đọc snapshot đã lưu một lần rồi tải bank lớp đang chọn và bank của lượt cũ nếu khác lớp. Validator và bankVersion cũ vẫn được dùng; chỉ sau khi tải/kiểm xong mới khởi tạo session và ghi dữ liệu. Khi lỗi tải, trang có trạng thái thử lại và giữ dữ liệu đã lưu. Nếu lớp mới tải lỗi hoặc quá chậm, có thể quay lại nội dung đã mở bằng dữ liệu sẵn có. Đổi URL trong bootstrap cũng chuyển sang yêu cầu mới nhất. Đổi lớp không remount session: đáp án, lịch sử đang ở RAM, chế độ/số câu/thời gian vẫn giữ; response cũ không thay lựa chọn mới. Đồng hồ dùng deadline tuyệt đối và vẫn tự nộp khi đang chờ bank khác.

## Kết quả đo bản build

So với **Site v54**, source `afa8a7bedc4652e60ecdfcd3dd841941f0fa0788`:

| Luồng khởi tạo | Trước, JS gzip9 | Sau, đã cộng bank cần dùng | Giảm |
| --- | ---: | ---: | ---: |
| Bài học, một lớp | 884.403 byte | 312.153–400.040 byte | 54,77–64,70% |
| Ôn tập, một lớp | 744.084 byte | 172.237–260.124 byte | 65,04–76,85% |
| Ôn, lớp URL và lượt đã lưu khác nhau | 744.084 byte | Tối đa 385.380 byte | Ít nhất 48,21% |

Đo AST import graph của bản production, cộng closure của route và gói bank chính xác; gzip mức 9 riêng từng file. Đã xét 14 kịch bản cùng lớp và 49 cặp lớp URL/lượt lưu. Shell không chứa bank; mỗi kịch bản chỉ có đúng một hoặc hai bank cần thiết. Đây là số byte cần cho code/dữ liệu, **không phải thời gian tải đo trên thiết bị**. Công cụ trực quan tải tiếp, font, ảnh, tile và GLB được loại khỏi cả hai phía; không suy LCP/FPS từ kết quả này.

Giữ ngân sách cũ: trang lớp 131.551/135.000 byte, Atlat 180.524/200.000 byte, địa cầu 305.394/325.000 byte. Các chênh lệch vài byte ở route khác không được coi là tối ưu riêng. Chi tiết từng lớp/cặp lớp ở `evidence/u71-grade-loading-2026-11-24/performance.json`.

## Kiểm tra và tương thích

- **353/353 kiểm thử**, typecheck, production build và guard thứ tự layer CSS đạt; có 9 hồi quy mới. Cảnh báo chunk lớn trước đây vẫn được ghi nhận.
- So khớp SHA256 của **toàn bộ 196 mô hình bài học** với kết quả từ source v54 trước sửa: giữ nguyên kiến thức, nhánh/ID, câu hỏi, lời giải, nguồn và trạng thái. Bảy bank tải động khớp nguyên bản.
- React test renderer chạy session thật với promise trì hoãn/lỗi và Storage fixture: thử lại bootstrap không ghi đè dữ liệu; khôi phục lượt khác lớp; response đảo thứ tự; giữRAM khi Storage lỗi; tự nộp đúng deadline trong lúc tải; lịch sử không trùng; điều hướng nội bộ/thử lại giữ chế độ. Không có DOM/browser trong các phép kiểm này.
- SSR với bank được nạp sẵn cho **392 trạng thái bài/196 phạm vi ôn/4.774 đích mục lục/26 luồng mô-đun/12 query G01/532 URL** đạt. Đây là kiểm nội dung/đích với `ReviewSession` đã có dữ liệu; không gọi loader route trong SSR rồi coi màn chờ là bài đã render. Leaflet vẫn dùng stub.
- Giữ 196 mục/340 MCQ/56 cụm/196 minh họa, JSON bank và baseline học thuật, Mono/CSS/asset/GLB, package/lock, các bản vá Storage và điều khiển 3D. Key/schema lưu và `2026.11-sgk-student-2` không đổi. Hiệu chuẩn `unverified`, 0 provisional/196 in_review.

`FeedbackContext` chỉ được export để kiểm session với provider kiểm thử, không thay hành vi feedback hoặc thêm dependency. Thư viện skill vẫn dùng theo tác vụ: Ponytail Full/research và Sites cho đợt này; không chạy toàn bộ 16 workflow.

## Phần còn lại

Chưa chạy browser, mạng/thiết bị thật, layout/focus trong renderer, cold/warm timings hoặc nhiều tab ghi đồng thời. Giữ cơ chế lưu cục bộ hiện có; đợt này không bổ sung đồng bộ/khóa đa tab. Nghiệm thu U69 của chủ sở hữu vẫn có hiệu lực, bản thay đổi mới có kết quả tự động và giới hạn riêng.

Tiếp phần V1 của U72: rà tải/vòng đời 3D và khả năng đo trên thiết bị được hỗ trợ; không thay GLB gốc nếu chưa có bằng chứng chất lượng/ghi công. Các mốc đóng băng 30/11, hồi quy 01–02/12, bàn giao 03/12 giữ nguyên. Receipt/source phát hành ở `LATEST_RELEASE.json` và thư mục bằng chứng của đợt này.

## Phát hành đã xác minh

U71 đã phát hành thành công ở **Site v55**, source `502275bc0809b6ff82a3f929059aa118266e659b`, deployment `appgdep_6b047da3acdc8191a1414112a871e8fd`. Đã đối chiếu archive 66 file và 65 hash bản dựng từ commit sạch. Giữ cùng [GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site) và quyền riêng cho chủ sở hữu. Receipt ở `evidence/u71-grade-loading-2026-11-24/publication.json`, `artifact-receipt.json` và `exact-build.json`.
