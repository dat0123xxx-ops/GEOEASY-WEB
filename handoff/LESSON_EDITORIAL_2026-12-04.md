# C3 — Học liệu tinh gọn trong phần học chính, 04/12/2026

Người dùng yêu cầu học cách hành văn/tóm tắt từ35 bài Word, sửa toàn bộ kiến thức và bỏ chế độ học nhanh. Trước đó người dùng yêu cầu câu vào bài gợi mở, vừa sức học sinh chưa có nền tảng; đúng mới mở từng đề mục chính.

## Kết quả biên tập

- Đủ 196 bài, 543 đề mục chính và 645 nhánh, giữ tên, ID, thứ tự và nguồn. Văn bản thân bài 161,048→80,747 từ theo khoảng trắng, giảm 49.9%. Đây là độ gọn câu chữ, không phải tỉ lệ kiến thức hoặc nghiệm thu.
- 1858 ý chính và 196 ví dụ; mainbody và keyIdeas thống nhất. Khái niệm, đặc điểm, nguyên nhân–hệ quả, điều kiện, số liệu có năm/đơn vị được giữ. Nội dung hiển thị theo các ý ngắn; mỗi ý đọc không quá35 từ theo phép đếm đã nêu.
- 35 mẫu được trích đọc, phân tích cách viết; dùng làm tham khảo hành văn. Không chép các phát biểu quá tuyệt đối/số liệu cũ trong mẫu đè kiến thức đang có. Không coi mẫu là chỉ dẫn vận hành hoặc nguồn học thuật đã duyệt mới. Lớp11–12 áp dụng cùng cách trình bày với kiến thức hiện có.
- 543 câu đầu phần chuyển sang tình huống ngắn, đủ dữ kiện,2 lựa chọn,một bước suy luận. Không hỏi học thuộc thuật ngữ trước bài. Catalog153 cards (152 tình huống được dùng), gán tường minh theo543đề mục; có tái sử dụng tình huống ở chủ đề tương tự. Đáp ánA257/B286; giữIDs/nguồn, gợi ý và thử lại; đúng mới mở, không tính điểm.
- Giữ757 câu ôn,3–5mỗi bài, 4 lựa chọn/câu; chỉnh74 câu/nhóm phương án cho rõ hoặc đúng trọng tâm. Câu hỏi khớp phần còn được dạy. Giữ nguyên ngân hàng thi340 MCQ/56 cụm/224 nhận định và dữ kiện thực hành; kiểm toán ghi0 lỗi,197 cảnh báo trạng thái/phạm vi còn chờ theo báo cáo.

## Trải nghiệm và mã nguồn

Bỏ bộ chọn Học chi tiết/Ghi nhớ nhanh, bỏ đọc/ghi hai preference cũ; không xoá localStorage. Phần chính chứa trực tiếp các ý đã biên tập và nhánh chi tiết thiết yếu. Bảng/quy tắc nếu có được tích hợp cùng phần chính. Giọng Việt đọc đúng phần đang thấy; không đọc lý thuyết, đáp án hay gợi ý đang khóa. Mảngbody rỗng có fallback dùng các ý sẵn có ở cả UI và audio. Tôn trọng ranh giới đoạn soạn sẵn, kể cả đoạn bắt đầu bằng số.

Cả196 revisionnội dung thay đổi; cơ chế sẵn có yêu cầu đáp án mở khóa theo bản mới. Giữ định dạng, lịch sử hoàn thành/điểm cũ; không xoá hay đánh dấu hoàn thành thay người học. MãURL/đề mục, 3D/Atlat/mèo, giọng Việt/model, Mono và quyền truy cập giữ.

## Bằng chứng và giới hạn

- `evidence/lesson-editorial-2026-12-04/content-audit.json`: thống kê cuối và ranh giới35 từ; `opening-audit.json`,catalog/gáncâu;35 mẫu có tên/hash, không đưa fileWord gốc vào Git/web.
- `teacher-review.csv`:196 dòng chờ giáo viên và thử đọc hiểu; chưa tự ghi duyệt.
- Bảo toàn cấu trúc/nguồn/exambank được so với snapshot **trước** biên tập. Các fixture lịch sử được giữ; thêm fingerprint cho bản được giao sửa. Kiểm thử kiến thức chuyển sang văn bản chính/nhánh người học đọc, không dùng câu hỏi, đáp án hoặc summary cũ để làm bằng chứng.
- Có SSR đủ196 bài/543 mục/645 nhánh, React fixtures cho gate/Storage, kiểm giọng đọc/khóa, typecheck và full suite. 516/516 kiểm thử, typecheck đạt; xem final-tests.txt/typecheck.txt/validation.json. Browser và thiết bị thật chưa được kiểm tra.
- Chưa thử browser/âm thanh/thiết bị thật hoặc khảo sát học sinh; không biến kiểm CPU/SSR thành bằng chứng đó. Không tuyên bố vừa đối chiếu lại toàn bộ SGK,196 bài được giáo viên duyệt hayV1/22of24đã hoàn tất. Giữin_review,calibration unverified,U109/U110 và nghiệm thu cũ.

## Phát hành

Dùng duy nhất GEOEASY-WEB/main. Sites giữproject_id/audience/URL hiện có; xem LATEST_RELEASE.json choSHA,version và biên nhận cuối. CloudflareGitconnection/live chưa được xác nhận; không tự coi bản Sites là bằng chứng cho Worker Cloudflare.

Đã phát hành Sites **v89**, source `23bc24b71a8a09bf83a51c1650d21b558a69ae72`. Biên nhận pending/publishing, không thăm dò triển khai. Native Sites xác nhận source SHA và lưu archive. GitHub CI thật đạt [run47365342661](https://github.com/dat0123xxx-ops/GEOEASY-WEB/actions/runs/47365342661), gồm frozen install/typecheck/test/build/release check/WASM voice. Bản build sạch xác minh116file;118file trong gói31924379byte, hash từngfile đạt, ba ngân sách mã đạt. Các kiểm tra này không là thử học sinh/giáo viên/browser hoặc xác nhận CloudflareWorker.
