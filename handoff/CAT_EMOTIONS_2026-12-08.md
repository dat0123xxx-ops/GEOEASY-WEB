# Cảm xúc và hành vi mèo mướp — 08/12/2026

Đợt này thực hiện yêu cầu thêm cảm xúc, đuổi con trỏ, tránh đi khi bị nựng nhiều, nằm ngủ và rình đuổi bướm/chim. Tài liệu mô tả mã nguồn đã kiểm; biên nhận triển khai chính thức theo `LATEST_RELEASE.json` sau khi phát hành.

## Hành vi đã hiện thực

- Tám biểu cảm: cọc cằn, tò mò, vui, khó chịu, buồn ngủ, cảnh giác, tinh nghịch và giật mình. Tai, mắt, miệng, đuôi và tư thế thay đổi theo trạng thái; giữ phong cách mèo mướp của giao diện Mono.
- Một vài lần nựng khiến mèo chào và vui. Từ lần thứ4 trong chuỗi nựng có khoảng cách giữa các lần không quá6giây, mèo đi tìm chỗ yên tĩnh trong8giây. Nựng thêm khi đang tránh không kéo dài hoặc hủy thời gian nghỉ; lời đáp không chê trách học sinh và không trừ niềm vui đã tích lũy.
- Con trỏ ở sát mèo khoảng900ms gây phản ứng cảnh giác, khó chịu rồi tránh đi. Mèo thỉnh thoảng đuổi con trỏ ở dải dưới màn hình, tối đa khoảng4,2giây mỗi lượt; hai lượt cách ít nhất30giây. Khi đủ chỗ, mèo dừng cách tâm con trỏ104px. Hit-test vẫn nhường nút và liên kết nằm dưới mèo.
- Một giấc ngủ có tư thế nằm, mắt nhắm và nhịp thở nhẹ, kết thúc sau14giây. Con trỏ lại gần có thể làm mèo tỉnh giấc. Khi hết giấc, mèo chuyển sang nghỉ hoặc trở về bàn học, kể cả khi năng lượng thấp; không lặp giấc bắt buộc vì timer thưa.
- Bướm hoặc chim trang trí xuất hiện trong lượt chơi ngắn: rình khoảng1,5giây → đuổi tối đa3giây → vồ khoảng550ms, rồi biến mất. Không có cảnh làm hại động vật. Con mồi không nhận chuột, không có nút riêng và được ẩn với trình đọc màn hình.
- Vào trang bài học, mèo mặc định ngồi cùng bàn. Phần lớn thời gian mèo ở trạng thái học, với timer quyết định thưa khoảng32–44giây; đôi khi nghỉ/ngủ hoặc săn chơi ngắn rồi trở lại học. Bàn yên không duy trì vòng RAF rỗi.

## Những tương tác tiếp tục được giữ

Mèo không hiển thị tên cũ và không có menu điều chỉnh. Giữ ngưỡng nhấc160ms hoặc6px, kéo bằng chuột/chạm, pointer capture, chặn click sau kéo, phím mũi tên để nhấc/di chuyển và Enter/Space/Escape để thả. Thả cao vẫn bám/cào, trượt rồi tiếp đất bằng bốn chân; sau tiếp đất trong bài học trở về bàn. Nút dấu chân trên đầu trang tiếp tục ẩn/hiện mèo. Niềm vui tăng theo thời gian học foreground ở các mốc2/8phút như trước.

Thao tác kéo trực tiếp ưu tiên hơn hành vi tự động. Khi ẩn tab, mất tiêu điểm, mở hộp thoại, fullscreen hoặc nhập văn bản, runtime dừng lịch chạy, hủy con mồi và trả trạng thái an toàn; không bù chuyển động đã bỏ lỡ. Thiết bị yêu cầu giảm chuyển động giữ biểu cảm tĩnh và thao tác trực tiếp, không tự đi hoặc săn. Trạng thái chỉ đổi React khi đổi mode/pose/emotion/loại con mồi; vị trí và hướng nhìn cập nhật bằng CSS variables trong scheduler chung. Lời thông báo đọc màn hình chỉ phát sinh từ thao tác nựng, không liên tục đọc các hành vi tự động.

Đây là bộ trạng thái và lựa chọn xác suất chạy cục bộ, không phải LLM hoặc AI độc lập. Không thêm dependency, API, Storage, hồ sơ học sinh hoặc thu thập con trỏ. Phạm vi không sửa kiến thức, câu hỏi, bản đồ, mô hình học thuật hoặc dữ liệu tiến độ.

## Tệp và kiểm chứng

Các phần chính: `mascotBrain.ts` quản lí hành vi/cảm xúc, `mascotRoaming.ts` ghép scheduler và thao tác, `RoamingMascot.tsx` ghép UI; `GeoMascot.tsx`, `mascot.css`, `catMotion.ts` quản lí hình vẽ/tư thế. Guard riêng của đợt mèo giữ fixture bảo vệ học liệu lịch sử và giới hạn ngoại lệ vào đúng các tệp đã được giao sửa.

- Hình học tĩnh chuyển sang một SVG cùng nguồn10.627byte (2.392bytegzip9), giữ đầu/mắt/đuôi/tay và cánh trong các nhóm DOM có thể chuyển động. Đủ56tổ hợp tư thế/cảm xúc giữ RGBA giống bản vẽ trước tối ưu; đây là kiểm raster, không phải trình duyệt.
- Typecheck đạt;607kiểm thử toàn dự án đạt, gồm49kiểm thử mục tiêu về mèo, tham chiếu SVG và bảo vệ học liệu. Kiểm589tệp ngoài phạm vi khớp nguồn v95; giữ fixture lịch sử bảo vệ học liệu và chỉ thêm ngoại lệ hash chính xác cho6tệp mèo.
- Bản dựng đo toàn bộ closure JS tĩnh và companion tự tải: `/lop/6`134.414/135.000, `/atlat/g01`180.153/200.000, `/trai-dat-3d`304.915/325.000bytegzip9; không tăng ngưỡng.
- Bổ sung kiểm cuộn trang/panel để nhường nút bên dưới, con trỏ cũ hết hiệu lực sau6giây và nhấc mèo xóa hướng nhìn cũ. Bản dựng từ commit sạch và biên nhận archive/release/CI được đối chiếu ở dưới.
- Đã phát hành **Sites v96**, source `9785ee497a79811735df79090cb34249ae524c39`; native `succeeded`. GitHub CI47969359495 đạt đủ frozen install/typecheck/607tests/build/release check/WASM giọng Việt. Gói221member/33.484.788byte, SHA256 `821e0cc73abd1121c2d7ab0595c4499ee1359544511dfbb6c957b473594ed331`; bản dựng sạch219file. HTTP14đường dẫn/tài nguyên (manifest, SPA, JS/CSS, companion vàSVG) khớp hash. Biên nhận trong `evidence/cat-life-2026-12-08/`. GitHub chính thức vẫn `GEOEASY-WEB/main`, audience Site giữ owner-only.
- **Chưa có nghiệm thu trình duyệt/thiết bị thật:** kiểm thử CPU/React hoặc raster SVG không chứng minh FPS, GPU, cảm ứng, Tab hay trình đọc màn hình thực tế.

Không tăng tiến độ U109/U110, V1 hoặc22/24; giữ196bài `in_review`, hiệu chuẩn địa cầu `unverified` và trạng thái Cloudflare chưa xác nhận theo hồ sơ hiện hành.
