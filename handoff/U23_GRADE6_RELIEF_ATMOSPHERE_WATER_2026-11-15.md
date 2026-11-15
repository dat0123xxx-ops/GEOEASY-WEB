# GEOEASY U23 — Địa hình, khí quyển và thuỷ quyển lớp 6

Ngày15/11/2026, Asia/Bangkok. Nhánh `codex/u23-grade6-relief-atmosphere-water`; tiếp nối U22 Site v31, nguồn `9a4daa80887539369c98da340593f4fa3b6ec98b`, hồ sơ `26ec9a74b19cf8eb182d32de378d42554af3d03c`.

## Phát hành

Đã phát hành U23 thành Site **v32**, nguồn `c154011e19424cbd6368599d59483e88c275a07c`. Sites trả `succeeded`, deployment `appgdep_6af9d36d821c819189738fada0ac98ff`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_e2df759af18c81919be5dda65fde49f0`. Đọc lại saved version xác nhận số32, SHA nguồn và hash archive khớp hồ sơ. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu; trước đợt xác nhận owner/custom, một người dùng, không nhóm/editor/khách ngoài; backend private xác nhận triển khai.

Remote main trước push khớp U22 v31 và là tổ tiên của bản mới; sau push xác nhận HEAD bằng SHA nguồn, checkout sạch trước push/đóng gói. Archive 23731037 byte, 46 file, chỉ manifest/dist từ cùng bản dựng; raw SHA-256 `cf802a53d62860ba731cb49fcf068fb7c5c95295d7d815b8fb2472bbc0dc3783`, hash Sites `sha256:6861398b6454e7f157caeb5700d4c35d1d0a338388202ec6aa18e1299cc524a3`. Helper Sites không có; dùng Git với credential mới cùng Site qua stdin ẩn/bộ nhớ, không lưu token trong mã/hồ sơ/argv. Commit hồ sơ sau phát hành chỉ sửa tài liệu; SHA ứng dụng trên Site vẫn là bản đã kiểm tra. Phát hành kỹ thuật chưa thay nghiệm thu trình duyệt và học thuật.

## Nội dung

Sửa Bài13,14,15,19 lớp6 ở cả Học chi tiết và Ghi nhớ nhanh, mục tiêu/ghi nhớ/vận dụng nhất quán. Giữ toàn bộ ID, tên, headingLabel, thứ tự, số mục chính2/2/5/2 và bốn nhánh a/b/c/d địa hình của Bài13. Không thêm nhánh tự đặt; `verified_outline` chỉ xác nhận cấu trúc.

Bài13 làm rõ mốc đo độ cao tuyệt đối/tương đối; ngưỡng núi/cao nguyên gắn mực biển và đồi gắn vùng xung quanh, không so trực tiếp hai loại. Kết hợp độ cao, đỉnh, sườn, bề mặt để phân loại. Khoáng sản có thể rắn/lỏng/khí, phân nhóm theo công dụng trong SGK; mỏ gắn trữ lượng/chất lượng có thể khai thác. Phân biệt khoáng sản tự nhiên với xi măng/thép đã chế biến; không nhập số liệu khai thác, trữ lượng hay xếp hạng hiện tại.

Bài14 giữ cùng mặt chuẩn, tỉ lệ và khoảng cao đều khi so dốc; điểm giữa hai đường chỉ xác định khoảng nếu thiếu dữ kiện. Đường khép kín cần trị số/kí hiệu để biết đỉnh/trũng. Đọc hai đầu, hướng và cả thang ngang/đứng của lát cắt, không coi sườn trên hình là góc thật hoặc toàn vùng. Trong mô hình sẵn có, đỉnh360m là dữ kiện cho thêm, không suy chính xác từ ba đường100/200/300m; thiếu thang ngang m/km nên không tính dốc% từ SVG. Case03 lại có chiều dài ngang thật giả định300/600m và chênh60m, tính được20%/10%; phần trăm dốc khác độ góc và chiều dài tuyến trên sườn.

Bài15 diễn đạt78/21/1% là tỉ lệ làm tròn theo thể tích của không khí khô, hơi nước biến đổi, không luôn1%. Giữ vai trò ô-xy/hơi nước/CO₂; tầng đối lưu8–16km, gradient0,6°C/100m là mốc/trung bình trong SGK, không cố định mọi nơi/ngày. Bình lưu có ô-dôn/nhiệt tăng, các tầng trên loãng. Phân biệt hai tiêu chí nóng/lạnh và lục địa/đại dương có thể kết hợp; ẩm chưa đủ bảo đảm mưa. Khí áp theo cột khí/diện tích, đọc khí áp kế/đơn vị,1hPa=1mb, so cùng độ cao hoặc cách quy đổi. Đai0°/30°/60°/90° khái quát, thực tế chia cắt/dịch theo mùa, đất–biển. Nêu ba hệ gió và hướng theo từng bán cầu, tên hướng chỉ phía xuất phát. Bảng1020/1004hPa chỉ cho xu hướng A→B nếu xét chênh áp; chưa có vị trí/khoảng cách để suy gió Đông/Tây hoặc tốc độ; không sửa mô-đun khí áp/gió.

Bài19 phân biệt kho chứa/thể nước/quá trình trao đổi. Hình SGK156:97,5% mặn và2,5% ngọt trên tổng nước;68,7% băng/30,1% dưới đất/1,2% mặt và khác là chia riêng phần nước ngọt. Không coi nước ngọt là uống/khai thác được ngay. Vòng lớn nối biển–khí quyển–lục địa bằng nhiều nhánh; Mặt Trời thúc bốc/thoát hơi, trọng lực đưa rơi/chảy. Hơi nước vô hình khác giọt/tinh thể băng trong mây. Thấm chưa có nghĩa mọi nước nạp ngay tầng chứa, thời gian lưu khác nhau và tuần hoàn không tự loại mọi ô nhiễm.

Rà soát7 MCQ024–028/034–035 và case03: chỉ lời giải/nguồn, giữ đề/phương án/bảng/nhận định/đáp án/liên kết/phạm vi thi. Case03 vẫn dùng chung với Bài11, không sửa bài11. Case04 liên quan Bài19 đã đọc lại và giữ nguyên, đúng với điều kiện bổ sung cực trị/còn thiếu tám tháng.55 case khác giữ nguyên hoàn toàn. Bốn minh hoạ chỉ đổi ngày/nhãn giới hạn/lời giải, Bài13 làm rõ tên cột độ cao so mực biển; dữ kiện bảng/hình, câu hỏi/lựa chọn/đáp án,53 minh hoạ khác, thao tác/chấm/reset và mô hình không đổi. Không thêm phiếu hay minh hoạ mới.

## Nguồn

Đã xem trực tiếp12 ảnh SGK135–140,142–145,156–157 của bản đọc OLM mãG1HH6U001h26; mã bản giữ từ hồ sơ trước, trang xuất bản200 không đọc lại. Thêm5 bản ghi nguồn: USGS contour FAQ, NOAA composition/layers/pressure/global circulation. Đọc lại USGS Topographic Mapping, NOAA Origin of Wind, USGS Water Cycle; nguồn groundwater tái sử dụng từ đợt trước, không tuyên bố đọc lại. URL/phạm vi/hàm băm ảnh trong `evidence/u23/source-review.json`.

NOAA air-masses đường ngắn không truy cập, đường synoptic timeout; nội dung khối khí đối chiếu SGK143, không coi trang lỗi là đã đọc. USGS Water Cycle có các số làm tròn phạm vi khác, không dùng96% đại dương để thay97,5% nước mặn trong SGK; không nhập75% che phủ nước vào bài. Không lấy cách diễn đạt Coriolis/easterlies sơ lược trên một nguồn làm chiều lệch chung cho mọi bán cầu; hướng theo hình SGK và Origin of Wind. Không phân phối ảnh/trang/biểu đồ hoặc sao nguyên đoạn;55 bản ghi nguồn cũ giữ nguyên, thêm5 thành60 nguồn bank lớp6.

## Kiểm tra và trạng thái

Typecheck,214 kiểm thử (0 lỗi/skip),build đạt.4 hồi quy mới về anchor/nhánh/trạng thái, dốc theo khoảng ngang và mốc đo, không khí khô/áp suất/hướng, mẫu số tỉ lệ nước và giới hạn nhánh tuần hoàn.8 trạng thái LessonEngine thật (4 bài×2 chế độ) có đoạn/nhánh/tóm tắt/giới hạn/nguồn/bài tập, hai mục lục hợp lệ, ID không trùng và nhãn chờ duyệt.9 thẻ ôn tập (7 MCQ+case03/04) hiện đủ đề/lựa chọn/bảng/lời giải/nguồn. So sánh57 đặc tả minh hoạ xuất thực từ source trước/sau xác nhận4 thay đổi đã nêu,53 khác giữ nguyên;4 tham chiếu entry build có file.

Môi trường thiếu cua_repl.js và công cụ browser được hỗ trợ; không mở preview/cài browser. SSR không chạy DOM/effect/sự kiện/CSS: chưa nghiệm thu375px/máy tính, click/chấm/reset, focus/bàn phím, lưu/khôi phục, Leaflet/tile/3D hoặc animation thực. Cảnh báo config loader/chunk lớn có trong log; không nâng phụ thuộc.

Baseline giữ nguyên;4 phiên bản tự chuyển sang in_review. Tổng196 mục/340 MCQ/56 case/57 minh hoạ,148 provisional/48 in_review. Sau U23,27/31 mục lớp6 và21/21 mục lớp7 qua chuỗi rà soát cập nhật; chưa là giáo viên phê duyệt. Các bài khác,đề/phương án/đáp án/dữ kiện/phạm vi,UI U12,G01 U17,U20 animation,route/schema,tài nguyên/phụ thuộc/Earth Viewer giữ nguyên. Camera/trục/zoom Earth Viewer vẫn ở giai đoạn cuối.

## Tiến độ và bước tiếp

Sites xác nhận phát hành:23/69 đợt=33,3%, giai đoạn4/10 với3/9 đợt đã phát hành; xong U23, tiếp theo U24. Nội dung qua chuỗi rà soát48/196=24,5%, lớp6 là27/31=87,1%, lớp7 là21/21=100%; chưa là giáo viên/trình duyệt nghiệm thu. Xem `PROGRESS_2026-11-15.md`. Phần trăm theo số đợt đã phát hành/69 và số mã bài duy nhất qua chuỗi rà soát; không là tỉ lệ thời gian, khối lượng hoặc nghiệm thu học thuật/trình duyệt.

Tiếp theo U24: Bài22,25,27,29 lớp6 — nhóm rà soát cuối lớp6. Sau đó U25–U28 lớp8 và U29 bố cục ôn tập; chưa bắt đầu U24 trong đợt này. Giữ toàn bộ lịch69 đợt.
