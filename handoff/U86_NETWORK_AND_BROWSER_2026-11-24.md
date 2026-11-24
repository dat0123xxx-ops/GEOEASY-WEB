# U86 tiếp tục — dịch vụ Atlat và đường kiểm browser

Ngày24/11/2026, UTC+7. Website giữ v61, nguồn ứng dụng không đổi. Đây là bằng chứng dịch vụ mạng và chẩn đoán khả năng điều khiển Cloud, không phải nghiệm thu giao diện.

Đã thực hiện15HTTPS GET: metadata của ba dịch vụ Esri và12tile mẫu, mỗi dịch vụ lấy một tile tại tâm preset châu Âu/châu Á/châu Phi/toàn cầu. Tất cả trả HTTP200.12ảnh JPEG/PNG giải mã được thành256×256; cả15response có Access-Control-Allow-Origin:`*`. Dùng URL và tọa độ từ cấu hình ứng dụng, Origin là website GEOEASY; không gửi credential. Kết quả/thời điểm/URL/hash ở `evidence/u86-network-2026-11-24/tile-health.json`.

Đây là ảnh mẫu tại các tâm preset, không bảo đảm mọi tile/mức zoom/độ phủ hay độ chính xác bản đồ. Header CORS được quan sát bằng HTTP client, chưa phải kiểm CORS enforcement trong browser. Thời gian request thuộc máy Cloud, không dùng làm FPS/LCP/tốc độ mạng điện thoại. Không đánh dấu Q20–Q24 hoặc Q32 đã đạt từ phép kiểm này.

Cloud hiện running/connected, network unrestricted; remote desktop được khai báo enabled nhưng readiness unknown. Hai tệp runtime có sẵn, song cuộc chat không cung cấp desktop JavaScript control hoặc viewer tool. Vì vậy không thể bấm/gõ Chrome trong phiên này. Không kết luận desktop bị tắt hoặc browser setup failed. Theo skill cloud-desktop, khi runtime có nhưng tool không có thì không tự bật plugin hoặc đề nghị rebuild; Sites yêu cầu skip browser QA khi không có công cụ được hỗ trợ. Không cài browser hoặc dùng đường điều khiển khác.

Environment ID cho hỗ trợ: `ccarenv_b64_Y2NhcmVudl8xMTc4YWNmMGIwNzA4MTkxYjY3YTMzYTkyNDRlY2FiNw`. Trạng thái đã lọc ở `browser-control-status.json`; không lưu credential, secret binding hoặc URL ảnh ký.

33case browser và6case thiết bị vẫn Chưa chạy; hash hai worksheet giữ nguyên. Không chạy lại377unit tests vì không thay ứng dụng; bằng chứng U86 trước đó vẫn riêng. Không tạo Site version mới, không đổi calibrationunverified hoặc baseline học thuật.

Bước cụ thể tiếp theo: người thử mở `/trai-dat-3d` trên Chrome/Cốc Cốc hoặc điện thoại, bấm Hướng dẫn, kiểm hộp thoại đọc được và đóng được rồi thao tác tiếp. Ghi thiết bị/browser/viewport/theme/kết quả. Đây chỉ là một nhánh Q28; không đánh dấu cả Q28 đạt khi chưa thử các dialog, Tab/ShiftTab/Esc và trả focus còn lại. Hướng dẫn đầy đủ ở `V1_ACCEPTANCE_GUIDE_2026-11-24.md`.
