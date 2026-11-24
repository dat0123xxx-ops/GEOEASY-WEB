# Nghiệm thu thực tế — phản hồi ngày 25/11/2026

Người dùng đã xác nhận ba luồng cơ bản trên trang địa cầu: mở, đọc và đóng **Hướng dẫn**, **Chú giải kinh vĩ tuyến** và **Thông tin mô hình địa cầu**. Phản hồi đầu là “thực hiện được, hãy tiếp tục”; phản hồi bổ sung là “máy tính và cả điện thoại” cho Hướng dẫn và “Cả hai hoạt động được” cho Chú giải/Thông tin. Ghi ba luồng đạt theo báo cáo của người dùng, không nhân số kết quả theo thao tác hoặc thiết bị.

Hướng dẫn được báo đã thử trên máy tính và điện thoại. Kết quả Chú giải/Thông tin chưa được tách riêng theo từng thiết bị. Chưa có model, browser/phiên bản, viewport/theme hoặc thời điểm thử. Đường dẫn được giao là bản web v61 `/trai-dat-3d`; phiên bản thực tế trên browser chưa được xác nhận riêng. Ngày 25/11 là ngày nhận phản hồi theo UTC+7, không tự gán thành giờ thực hiện phép thử. Cột Viewport `375x812` và Theme `Cả hai` trong worksheet là yêu cầu thử, chưa phải môi trường đã quan sát.

`QA_CHECKLIST_V1_2026-12-03.csv`: Q28 **Đang kiểm**; 32 case khác giữ nguyên. Hiện 0 case được chốt toàn bộ, 1 case đang kiểm, 32 case chưa bắt đầu; sáu ca đo thiết bị U72 vẫn chờ. Phản hồi máy tính/điện thoại không thay các phép đo tải, FPS hoặc bộ nhớ. Không yêu cầu lặp lại ba luồng cơ bản vừa xác nhận.

Đã hỏi tiếp browser trên hai loại thiết bị; trên máy tính kiểm Tab/Shift+Tab trong Chú giải, Esc và trả focus về nút; mở Hiệu chỉnh, giữ nguyên thông số rồi “Lưu và đóng” để kiểm phản hồi lưu. Các câu hỏi này đang chờ trả lời, chưa được tính đạt. Fullscreen, khả năng cuộn khi nội dung dài, các modal còn lại và thao tác theo thiết bị tiếp tục theo checklist. Lưu hiệu chỉnh thành công không tự xác minh độ chính xác tọa độ.

Ứng dụng, nội dung, Storage, trạng thái hiệu chuẩn `unverified` và web v61 không đổi. Không chạy lại 377 kiểm thử vì không thay code; kết quả tự động ngày 24/11 vẫn ở hồ sơ U86. U69 tiếp tục đã nghiệm thu 69/69 = 100%; các bước hiện tại là hồi quy V1 sau đó. Giữ đo thiết bị 28/11, đóng băng 30/11, nghiệm thu 01–02/12 và bàn giao 03/12.

Bằng chứng gốc: `evidence/user-acceptance-2026-11-25/USER_Q28_GUIDE_2026-11-25.json`. Phản hồi bổ sung và giới hạn: `evidence/user-acceptance-2026-11-25/USER_Q28_DIALOGS_2026-11-25.json`. File `qa-before.csv` giữ worksheet trước thay đổi; `worksheet-change.json` ghi hash/trạng thái và xác nhận 32 case khác không bị thay. Đây là bằng chứng tự báo trong cuộc trò chuyện, không phải agent điều khiển browser hoặc ảnh xác minh.
