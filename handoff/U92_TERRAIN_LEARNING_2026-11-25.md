# U92 — Lý thuyết ngắn: địa hình và đọc bản đồ

25/11/2026, Asia/Saigon. Theo yêu cầu “Tiếp tục”, thực hiện bước kế tiếp U92 trong lộ trình mở rộng; đưa nhóm này vào ứng dụng, giữ mốc V1 03/12. U93 chưa bắt đầu. Đã phát hành Site v66 thành công, source `4f379521fc8ede815f63d6fd1bd170a895f76ffb`, cùng địa chỉ và owner-private. Metadata ở `LATEST_RELEASE.json` và evidence/publication.json.

| Bài | Nội dung đọc nhanh và tự giải thích | Học liệu mở từ bài |
| --- | --- | --- |
| [Lớp 6 Bài 14](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/lop/6/geo6-b14) | Quy trình đọc đồng mức và lát cắt; đúng mốc, đơn vị, khoảng cao đều, hai thang đo; chưa suy độ dốc hoặc độ an toàn khi thiếu dữ kiện. | Minh họa đồng mức/lát cắt đã có trong bài. |
| [Lớp 7 Bài 5](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/lop/7/geo7-b05) | Giữ vị trí và đủ năm thành phần tự nhiên châu Á; giải thích bằng nhiều điều kiện, phân biệt giả định với toàn châu lục. | Bản đồ tự nhiên châu Á G01, giữ mã bài trong query và đường quay về bài. |
| [Lớp 8 Bài 2](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/lop/8/geo8-b02) | Giữ bốn đặc điểm chung, bốn vùng núi, ba nhóm khu vực và ảnh hưởng tự nhiên/kinh tế; tránh suy trữ lượng hoặc hiệu quả dự án chỉ từ độ cao. | Minh họa và bảng bằng chứng của bài. |

Đã viết lại 21 trường summary và ba danh sách ghi nhớ; giữ bảy đề mục, 14 nhánh. Mỗi bài có một điểm dễ nhầm và hai câu tự giải thích, gợi ý đóng sẵn để mở sau khi thử trả lời. Tổng pilot hiện có sáu bài/12 câu tự kiểm. Câu tự kiểm không vào đề thi và không tự chấm câu trả lời mở.

`LessonStudyGuide` đã bỏ việc mặc định mọi bài đều mở mô hình ngày đêm–mùa. Dùng whitelist ba bài cũ cho mô hình Mặt Trời; bài có metadata G01 mở đúng bản đồ; bài còn lại dùng liên kết fragment tới minh họa sẵn có. Fragment giữ pathname/query của chế độ đang đọc. Không thêm mô hình địa hình 3D trước U93 hoặc thay schema dữ liệu học.

## Nguồn và giới hạn

Các tóm tắt được đối chiếu từng đề mục với nội dung chi tiết đang có và hợp đồng U87; ba hash bài trước sửa khớp mốc biên soạn. Giữ cấu trúc SGK đã đối chiếu ở các đợt trước: L6 B14 trang139–140 (15/11), L7 B5 trang109–114 (13/11), L8 B2 trang99–110 (15/11). Đây là kế thừa hồ sơ đối chiếu, không phải lần đọc mới toàn bộ ảnh SGK ngày25/11. Nguồn, ID và ghi chú đối chiếu của bank giữ nguyên; giáo viên vẫn cần duyệt nội dung.

Đọc lại các nguồn sơ cấp cho cơ chế: [USGS — What is a topographic map?](https://www.usgs.gov/faqs/what-a-topographic-map) hỗ trợ đường đồng mức theo cùng mốc; [NOAA — What Is a Monsoon?](https://www.nesdis.noaa.gov/about/k-12-education/severe-weather/what-monsoon) hỗ trợ đổi hướng gió theo mùa; [WMO — Orographic influence on the windward side](https://cloudatlas.wmo.int/en/orographic-influences-on-the-windward-side.html) giữ điều kiện độ ẩm và nâng khí, không mặc định sườn đón gió luôn mưa. Không sao chép ảnh hoặc đoạn văn của các nguồn.

Giữ rõ diện tích châu Á kể cả đảo khoảng44,4triệu km² là số liệu theo SGK. Tỉ lệ3/4 đất liền Việt Nam là diện tích đồi núi, không là độ cao; ngập theo mùa chỉ xảy ra ở nơi phù hợp. Thềm lục địa về hình thái không tự xác định ranh giới pháp lí. Hình giả định360m/thiếu thang ngang chưa đủ tính độ dốc%; một lát cắt không đại diện toàn khu vực. Phần ghi nhớ vẫn giữ các điều kiện này.

## Kiểm chứng và bảo toàn

- 400/400 kiểm thử, typecheck và tám ca đích đạt; thêm hai test U92. SSR trên component LessonEngine thật kiểm sáu trạng thái của ba bài × hai chế độ, đủ văn bản/outline/anchor và không trùng ID; CSS được bỏ trong test, không chứng nhận layout trình duyệt.
- Sáu guide/12 câu có ID duy nhất, nguồn hợp lệ, đáp án đóng sẵn; ba guide U88 vẫn mở đúng mô hình. U92 mở đúng minh họa hoặc preset châu Á và giữ query ở fragment.
- Chỉ ba bài U92 thay summary/takeaways và thêm studyGuide; 193 bài còn lại khớp hoàn toàn bản v65. Body, đề mục, mục tiêu, application và textbookAlignment của ba bài giữ nguyên. Mọi source/MCQ/case/examScopes của bảy bank không đổi:196 mục/340 MCQ/56 cụm/196 minh họa.
- 318 file được bảo vệ bằng hash, gồm Mono/token, Storage/bankVersion, solar playback/camera, GLB, baseline duyệt và hai worksheet V1/U72. Không đổi hiệu chuẩn unverified hoặc trạng thái196 in_review/0 provisional.
- Fixture U71/U88 giữ nguyên, thêm đúng ba fingerprint U92; các thay đổi nội dung khác vẫn bị bắt. Chứng cứ: `evidence/u92-terrain-2026-11-25/validation.json`, `integrity.json` và log; nội dung để xem lại ở `learning/U92_CONTENT_2026-11-25.json`.

Build từ commit sạch `4f379521fc8ede815f63d6fd1bd170a895f76ffb` đạt. Native xác nhận v66/source/deployment/72 tệp;72 hash archive cục bộ khớp manifest và build,7 tham chiếu entry không thiếu. Archive chuẩn hóa native chưa tải lại. Browser375px/desktop/sáng–tối và duyệt giáo viên chưa chạy trong đợt này. Q28 đang kiểm, 32 ca V1 khác, sáu ca đo thiết bị và các ca mô hình mới vẫn chờ; không gán bằng chứng v61 sang bản mới. Kiểm phần mềm không chứng minh hiệu quả tư duy phản biện của học sinh.

Đã phát hành; lộ trình đạt6/24 bước =25% theo số bước (U87 chuẩn bị, U88–U92 triển khai), năm đợt tính năng; sáu trong21 bài pilot đã được tích hợp, chưa được duyệt học thuật. U93 tiếp dựng địa hình–đường đồng mức với dữ liệu chung cho2D/3D. Giữ mốc đo thiết bị28/11, đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12.
