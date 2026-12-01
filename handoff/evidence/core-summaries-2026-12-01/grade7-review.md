> Hồ sơ đề xuất trước tích hợp. Nội dung cuối đã được áp dụng trong `src/content/grades/grade7.json`; kết quả hồi quy chung nằm tại `tests.txt` và `core-audit.json` cùng thư mục.

# Rà soát đề xuất kiến thức cốt lõi lớp 7 — 26/11/2026

Đã đọc toàn bộ 21 bài trong `src/content/grades/grade7.json`, gồm 58 topic, 61 subtopic, cùng 9 bộ kiểm thử nội dung lớp 7 và phần liên quan trong `lessonData.test.ts`. Đối chiếu với body, hệ nguồn hiện có và chuẩn `AGENTS.md`/`handoff/CONTENT_RULES.md`; không bổ sung kiến thức hay số liệu từ bên ngoài.

- Đề xuất đủ 21/21 bài, 97 takeaway; mỗi bài có 4–5 ý về kiến thức, quan hệ nguyên nhân hoặc phương pháp riêng của bài. Bao gồm cả hai bài thực hành và hai chủ đề chung.
- Đề xuất đủ 58 topic và 61 subtopic, đúng ID, tên nhánh và thứ tự gốc. Viết lại 20 topic summary thành 1–2 câu, thay các câu nhắc đọc chung bằng thông tin cụ thể hoặc quy trình báo cáo ngắn. Giữ nguyên 99/119 summary, trong đó toàn bộ 61 subtopic summary.
- Những đoạn dài hơn được giữ khi cần bảo toàn năm/phạm vi/đơn vị, điều kiện khoa học, công thức, nguồn gốc văn hoá, cưỡng bức di chuyển hoặc ví dụ SGK riêng. Đặc biệt giữ quy ước SGK h26 về I-ran, phạm vi không tính Liên bang Nga, lát cắt Pê-ru, phần rừng A-ma-dôn ở Bra-xin và các loại băng Nam Cực.
- Tự đọc lại toàn bộ 97 takeaway và 119 summary đối chiếu với body; kiểm cấu trúc đạt, nguồn tham chiếu hợp lệ, 67 điều kiện regex của các test summary hiện hành đạt. Đây là kiểm tra bản đề xuất; chưa phải chạy bộ kiểm thử ứng dụng sau khi tích hợp.

Không phát hiện lỗi sự kiện đủ chắc chắn để yêu cầu sửa body trong phạm vi tư liệu hiện có; `issues` để trống. Việc đối chiếu này không thay phê duyệt học thuật. Giữ trạng thái chờ duyệt của bộ studyGuide pilot; không xác nhận nghiệm thu.

Bản đề xuất: `/workspace/work/core-summaries-20261126/grade7-proposal.json`. Chỉ ghi hai file trong thư mục công việc này, không sửa mã nguồn/tài liệu dự án, body, studyGuide, application, objectives, nguồn, ngân hàng câu hỏi hoặc baseline; không phát hành website.
