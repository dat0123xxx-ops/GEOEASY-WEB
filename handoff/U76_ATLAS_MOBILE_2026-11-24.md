# U76 — Atlat trên màn hình hẹp, 24/11/2026

## Phạm vi và kết quả

Phần sửa V1 tập trung luồng tìm/chọn địa danh và mở/đóng lớp/chú giải. Dùng component, token và React/Leaflet hiện có; giữ phong cách Mono.

- `G01Search.tsx`: khi chọn bằng con trỏ, đưa focus về input trước khi đặt trạng thái đóng. onFocus có thể bật lại danh sách; thứ tự mới bảo đảm chọn xong danh sách đóng, tên địa danh vẫn còn. Enter, Esc, phím mũi tên và nút xóa giữ hành vi cũ.
- `G01MapWorkspace.tsx`: đóng panel trả focus về đúng nút với preventScroll:false, cho phép browser đưa toolbar vào vùng nhìn. Frame cũ bị vô hiệu khi đổi panel hoặc unmount để không giành focus về panel trước.
- `g01.workspace.css`: panel và nút gọi có scroll-margin6rem/1rem để chừa header; fullscreen dùng1rem. Ô tìm và chọn khu vực dùng1rem trên màn hình<=639px nhằm tăng độ rõ và hạn chế zoom tự động khi nhập trên mobile. Chưa chứng nhận hành vi iOS bằng thiết bị thật; không thay viewport hoặc chặn pinch zoom.

Giữ một panel hoạt động, search/query/layer state, điều hướng preset và ngữ cảnh từ bài. `G01MapPage.tsx`, các preset/index/dữ liệu/tile source và link bài không đổi. Không thêm dependency hoặc thông báo tile/network mới trong phần sửa này.

## Căn cứ và kiểm tra

Đã đọc các caller G01MapPage → Workspace/Search/Toolbar/LayerControl/Legend và helper tìm kiếm/resize. Bốn kiểm thử React dùng DOM/ref/RAF fixture: chọn bằng con trỏ có phát onFocus; Esc→mũi tên→Enter/xóa; đóng bằng nút/Esc giữ query và layer đã chọn; đổi panel nhanh/unmount bỏ callback cũ. Trước sửa1pass/3fail, sau4pass. Fixture không chứng minh cuộn/focus/touch trong browser.

372/372kiểm thử toàn bộ, TypeScript và production CSS guard đạt. SSR392trạng thái bài/196phạmvi ôn/4.774đích/26liên kết3D/12queryG01/532URL không lỗi; tám thẻ/bảy danh mục/hai cấp học cũng đạt. Mọi nội dung học, Storage, GLB, baseline và các đợt U71–U75 được kiểm hash riêng.

UI UX Pro Max: query combobox/focus restoration không cho match chính xác; retry trả Keyboard Navigation/Focus States chung, không dùng như mẫu giải pháp combobox. Căn cứ sửa là chuỗi sự kiện và hồi quy trên component thật. Query font iOS không khớp; retry `input font size --domain ux` trả Readable Font Size16px là hướng dẫn chung, không phải phép chứng minh iOS auto-zoom. Ponytail Full giữ sửa gọn tại ba file dùng chung; Sites quản lý nguồn/phát hành cùng project và audience.

## Giới hạn và bước tiếp theo

Môi trường managed chưa có cua_repl được hỗ trợ, nên chưa có browser375px/light-dark, bàn phím ảo, cuộn thật, tap/layer/search/preset, fullscreen và tile/network failure. Không cài browser hoặc dùng đường điều khiển thay thế. Không tự điền33case QA hoặc kết luận các số đo thiết bị từ SSR/fixture. Ba luồng lớp7B1/B5/B9 chỉ được kiểm context/đích liên kết ở đây, chưa thao tác bản đồ thật.

Tiếp U77 phần V1 về công cụ/chú giải địa cầu theo lỗi có căn cứ. U72 sáu phép đo thiết bị thật vẫn chờ28/11; calibrationunverified và0provisional/196in_review giữ nguyên. U69 đã được chủ sở hữu nghiệm thu69/69=100%. Giữ đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12; V1 chưa bàn giao. Bằng chứng và checkpoint tại `evidence/u76-atlas-2026-11-24`.

## Phát hành

Site v60 đã phát hành thành công, source `4d92f14aed912030d53d3f982c578c9d600fb2e0`, deployment `appgdep_6b0510271468819188576c6dec5b08ef`; giữ website và owner-private. Archive66file/65hash build khớp bản dựng từ commit sạch;6tham chiếu index tồn tại. API version xác nhận source/deployment/filecount. Chưa tải lại archive native và chưa thao tác map trong browser. Mã và hồ sơ được đồng bộ GitHub main sau khi ghi receipt; giữ tách source commit ứng dụng với commit hồ sơ sau phát hành.
