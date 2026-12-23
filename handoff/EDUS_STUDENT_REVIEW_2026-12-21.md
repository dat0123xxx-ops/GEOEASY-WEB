# Lý thuyết Edus cho học sinh lớp 6–12 — 21/12/2026

Người dùng yêu cầu lấy lý thuyết từ Edus, viết gọn để học sinh dễ nhớ, giữ cấu trúc bài học và nội dung kiến thức. Phạm vi đã được xác nhận là toàn bộ khối 6–12. Bản cập nhật tiếp nối source riêng Sites `0506642bd2368ba6bf8d2f288693b3b94c464b6a`.

## Kết quả nội dung

Đã rà đủ 196 mục. Có 191 mục nhận cập nhật, 190 mục có nguồn Edus tương ứng; một nguồn Chủ đề chung 3 lớp 9 chỉ được lưu để đối chiếu, không được gán làm chứng minh cho bài bổ trợ khác cấu trúc.

| Khối | Mục đã rà | Mục cập nhật | Nguồn Edus tương ứng | Nút kiến thức biên soạn lại hoặc bổ sung |
| --- | ---: | ---: | ---: | ---: |
| 6 | 31 | 26 | 26 | 21 |
| 7 | 21 | 21 | 21 | 28 |
| 8 | 14 | 14 | 14 | 20 |
| 9 | 24 | 24 | 23 | 16 |
| 10 | 40 | 40 | 40 | 58 |
| 11 | 31 | 31 | 31 | 1 |
| 12 | 35 | 35 | 35 | 2 |
| Tổng | 196 | 191 | 190 | 146 |

Giữ những đoạn đã ngắn, rõ; sửa các phần cần làm rõ và bổ sung ý còn thiếu. Thêm 168 câu “Cách nhớ” trong phần Kiến thức trọng tâm, vẫn giữ các ý đã có. Các câu mới hướng trực tiếp đến học sinh, không chuyển thành kịch bản giao việc cho giáo viên.

Các đoạn thân bài tối đa 45 từ, nhóm đọc đồng bộ với lời bài. Giữ nguyên 543 đề mục chính, 645 nhánh và 34 cấu trúc SGK sâu. Chỉ một chữ ký nội dung của nhánh B28 lớp 12 được cập nhật, giữ nguyên tên, thứ tự, nguồn và chỉ số đoạn của từng phần.

Tổng thân bài từ 96.407 thành 100.296 từ tách theo khoảng trắng do bổ sung kiến thức còn thiếu. Không coi giảm số từ bằng mọi giá là mục tiêu: phần tóm lược vẫn phải giữ khái niệm, điều kiện, nguyên nhân–kết quả, năm và đơn vị. Các đoạn đã phù hợp được giữ nguyên thay vì viết lại cho khác lời.

## Nguồn và tính chính xác

- Nguồn Edus được phân loại `learning_reference`, có tên trang, URL, đơn vị biên soạn và thời điểm đối chiếu. Các nguồn SGK và chuyên môn cũ được giữ nguyên.
- Hồ sơ phân biệt văn bản trang đã truy xuất, văn bản được lập chỉ mục và phần chỉ đối chiếu được một phần. Cache nghiên cứu đầy đủ ở ngoài repository; source register chỉ có metadata, hash và trích đoạn ngắn.
- Bổ sung ba nguồn chuyên môn: USGS về dự báo động đất, CBD Điều 2 về đa dạng sinh học và FAO về bảo vệ đất. Các số liệu trong tài liệu FAO 2015 không được gán thành hiện trạng Việt Nam.
- Không đưa các suy rộng hoặc mâu thuẫn của nguồn vào bài: dự báo động đất từ nước giếng/động vật; mọi nước ngầm đều sạch; mọi sườn đông đều ẩm; số cá thể đồng nghĩa đa dạng gen; điện tuyệt đối không thể lưu trữ; GNI theo quốc tịch; nhập nhằng thu nhập/GDP và phần trăm/điểm phần trăm. Giữ các điều kiện, mốc và nguồn đã kiểm trong bank.
- Giữ rõ năm 2018 của dân số/thành phố lớp 6 và các năm số liệu khác; phân biệt phạm vi SGK, địa giới, dữ liệu lịch sử và trạng thái pháp lí. Không suy một URL tham khảo thành căn cứ cho mọi thông tin hiện hành.

## Những phần chưa gán thành lý thuyết Edus đầy đủ

Bài mở đầu và các B14, B18, B26, B30 lớp 6 không có liên kết lý thuyết riêng trong danh mục đã đọc; giữ nguyên nội dung SGK/VietJack đã biên soạn ở v102. B10 lớp 6 có bản trích chưa đủ marker cuối nguồn; B5 lớp 8 dùng hướng dẫn thực hành và được ghi `partial`.

`geo9-chude-88` vẫn là học liệu bổ trợ Luật Biển với ba mục hiện có, không tự nhận là Chủ đề chung 3 SGK. Trang Edus CD3 có các nhánh chứng cứ lịch sử, cơ sở pháp lí và vai trò chiến lược; cấu trúc khác phần bổ trợ. Hai đường đọc SGK gốc không truy xuất được trong đợt này. Giữ nhãn `supplement`, câu hỏi và nguồn pháp lí của bài; lưu nguồn Edus để đối chiếu riêng, không gắn URL đó vào ba nút kiến thức như bằng chứng đầy đủ.

Các giới hạn này được giữ trong coverage và source audit. Không coi toàn bộ 196 mục là đã được giáo viên phê duyệt; trạng thái học thuật vẫn `in_review`.

## Kiểm tra và bảo toàn

TypeScript và 611 kiểm thử đạt, không bỏ qua. Bốn kiểm thử mới kiểm delta có thể đảo chính xác, cấu trúc/câu hỏi/đáp án, nguồn từng bài, nhóm đọc và render component thực của cả 196 bài. Các fixture lịch sử được giữ; lớp kiểm tra mới đảo đúng thay đổi trước khi áp dụng guard cũ.

Giữ nguyên mọi mục tiêu, vận dụng, studyGuide, câu mở khóa, đáp án/gợi ý/lời giải, câu tự luyện, ngân hàng thi, phạm vi thi và khóa lưu tiến độ. Giữ hình/video, Atlat, 3D, mèo, package/lockfile, baseline phê duyệt và trạng thái hiệu chuẩn. 406 tệp ngoài phạm vi giữ nguyên hash; metadata phân nhánh chỉ đổi một chữ ký có ghi trước/sau.

Chrome preview đã thử B1 lớp 10: sai vẫn khóa và có gợi ý, đúng mở đủ phần, hiện lời dành cho em, Cách nhớ và nguồn Edus. B28 lớp 12 mở đủ ba phần, giữ hai nhánh h4, số liệu năm 2024 và nguồn tương ứng. B9 lớp 8 mở đủ ba phần, hiện ba nhóm đất, nguồn Edus/FAO và làm đúng câu tự kiểm tra với phản hồi “Chính xác”. Đây là phạm vi desktop preview; chưa phải kiểm mọi thiết bị hoặc nghiệm thu giáo viên. Tính năng giọng đọc tiếp tục được gỡ.

## Nguồn mã và xuất bản

Phát hành vào Site đang có, giữ quyền riêng chỉ chủ sở hữu. Biên nhận phiên bản, commit và triển khai được cập nhật sau khi native báo thành công. Không xuất ZIP trong đợt này.

GitHub công khai `dat0123xxx-ops/GEOEASY-WEB` chưa được đồng bộ: lần gửi nguồn trước bị automatic approval review chặn vì thiếu xác nhận rõ của người dùng cho đích công khai. Không thử lại hoặc chuyển đường để vượt từ chối; bản dựng và hồ sơ được lưu trong nguồn riêng Sites.

## Biên nhận phát hành

Đã phát hành Sites v103, source `29d19a563a89a73f7108344ee738027b97564391`, deployment `appgdep_6b291723ddcc8191a5fa13ce9fb43a66`, native `succeeded`. Build sạch, releasecheck 206 tệp đạt; 208 tệp trong gói được kiểm hash. Biên nhận ở `evidence/edus-student-review-2026-12-21/deployment.json` và `verification.json`. Quyền riêng chỉ chủ sở hữu giữ nguyên.
