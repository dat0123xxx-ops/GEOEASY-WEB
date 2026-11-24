# U88–U91 — Ngày đêm, mùa và lập luận bằng chứng

Ngày 25/11/2026, Asia/Bangkok. Người dùng giao trực tiếp: “tiến hành từ U88 đến U91”. Yêu cầu này đổi ưu tiên cho bốn đợt: tích hợp và phát hành ngay, thay ghi chú trước đó để tính năng sau V1. Mốc bàn giao V1 03/12, nghiệm thu U69 và backlog U78–U85 giữ nguyên. Đã phát hành Site v63 thành công, cùng địa chỉ và owner-private. Source `51124d119af1028934e8550e23b65f917b13375f`; native xác nhận version/source/deployment/72 file. Metadata ở `LATEST_RELEASE.json` và evidence/publication.json.

## Kết quả triển khai

| Đợt | Nội dung trên ứng dụng |
| --- | --- |
| U88 | Áp dụng 15 trường tóm tắt và 3 danh sách ghi nhớ cho L6 B7, L6 B8, L10 B5. Mỗi bài có điểm dễ nhầm và hai câu tự kiểm, đáp án mở theo yêu cầu. Giữ 6 đề mục/9 nhánh và toàn bộ nội dung chi tiết. |
| U89 | Cảnh Trái Đất–Mặt Trời thật bằng Three.js, điểm quan sát A, vùng sáng/tối, giờ Mặt Trời, vĩ độ, chạy/dừng/từng bước và điều khiển góc nhìn bằng nút/phím. |
| U90 | Dùng chung cảnh cho mùa: quỹ đạo tròn, trục giữ hướng, độ nghiêng giả định, mốc gần tháng 3/6/9/12 và bảng ngày–đêm hai bán cầu. Sơ đồ 2D và bảng dùng cùng hình học, vẫn hoạt động khi WebGL lỗi. |
| U91 | Ghi dự đoán trước, chụp hai lượt dữ kiện độc lập, kiểm giữ biến, tự viết bằng chứng–giải thích–sửa kết luận, rồi mới mở hướng dẫn đối chiếu. Có câu hỏi chuyển sang bán cầu kia và vĩ độ khác. |

Đường dẫn: `/mo-hinh-3d/trai-dat-mat-troi`. Mở từ mục “Em thử giải thích” trong ba bài hoặc thẻ mới ở Thư viện 3D. `from` chỉ nhận ba mã bài trong danh sách cho phép; quay về đúng `#section-self-check`. Thư viện hiện có 6 mục, liên kết 26 bài khác nhau; năm mục cũ giữ nguyên.

Giữ Mono và token sáng/tối hiện có. Trên màn hình hẹp, khung quan sát lên trước điều khiển; bảng có vùng cuộn. Điều khiển có nhãn, bàn phím và nút thay thao tác kéo; không tự chạy khi mở trang. Giảm chuyển động dùng từng bước; chuyển tab dừng, ngoài vùng nhìn tạm ngừng. Cảnh vẽ theo thay đổi, DPR tối đa 1,5 và khoảng 1,8 triệu pixel; dọn điều khiển, sự kiện, geometry/material/renderer khi đóng. Chưa có số đo hiệu năng thiết bị thật.

## Phạm vi khoa học và nội dung

Đã đọc [NOAA — General Solar Position Calculations](https://gml.noaa.gov/grad/solcalc/solareqns.PDF) để đối chiếu quan hệ vĩ độ–xích vĩ–góc giờ và [NASA — What Causes the Seasons?](https://spaceplace.nasa.gov/seasons/en/) để kiểm cơ chế mùa. Hình học dùng góc chân trời 90°, quỹ đạo tròn và tâm Mặt Trời; không áp dụng hiệu chỉnh mọc/lặn 90,833° của NOAA. Không có khúc xạ, kích thước đĩa Mặt Trời, lịch thiên văn chính xác hay dự báo thời tiết. Độ nghiêng 23,5° tính với pháp tuyến quỹ đạo, tương đương 66,5° với mặt phẳng đó; các giá trị khác là phép thử giả định. Lưới chỉ là sơ đồ; hình không theo tỉ lệ. Toàn bộ hình học được tạo bằng mã, không sao chép ảnh nguồn.

Chỉ ba bài thay phần tóm tắt/takeaways và thêm `studyGuide`. 193 bài khác và mọi nguồn, mục tiêu, đề mục, body, ứng dụng, textbookAlignment, MCQ/case/examScopes giữ nguyên. Sáu câu tự kiểm không vào ngân hàng thi, không ảnh hưởng bankVersion hoặc tiến độ cũ. Không đổi baseline duyệt: 196 in_review, 0 provisional. Errata U87 về thiên đỉnh lớp 10 B5 vẫn áp dụng, chưa thêm đề mục đó.

Lượt A/B là ảnh chụp bất biến; thay mô hình sau đó không làm sửa bằng chứng đã ghi. Nếu hai lượt đổi quỹ đạo/vĩ độ/giờ hoặc cùng độ nghiêng, giao diện báo chưa cô lập biến và chưa mở phần đối chiếu. Không tự chấm câu trả lời mở; phần tự kiểm không chứng minh năng lực dài hạn. Ghi chép chỉ trong phiên trang, có thông báo cần sao chép trước khi rời; không thêm khóa Storage.

## Kiểm chứng

- 393/393 kiểm thử, gồm 12 test mới; 14/14 ca đích và typecheck đạt. Hai kiểm nội dung cũ được cập nhật theo câu chữ mới, giữ điều kiện đổi ngày/hướng lệch/phạm vi ôn đới. Fixture U71 cũ giữ nguyên; ba fingerprint U88 bổ sung riêng, 193 bài vẫn đối chiếu nguyên mốc cũ.
- Kiểm ngày phân/xích đạo/vùng cực, trục giữ hướng, hai bán cầu đổi mùa, trục 0°, giờ trưa/đêm, chuẩn hóa dữ kiện và liên kết quay lại an toàn. Mốc 45°/xích vĩ 23,5° có ngày hình học 15,4364474144 giờ.
- 64 trạng thái điểm quan sát của đối tượng Three.js khớp hình học giải tích; resource được giải phóng đúng một lần. Đây là kiểm tính nhất quán CPU, không là phép đo GPU hoặc một lịch thiên văn độc lập.
- React fixture kiểm dự đoán/giữ biến/snapshot, dừng tab/ngoài viewport, giảm chuyển động, teardown và fallback 2D khi callback renderer báo lỗi; chưa chạy WebGL thật.
- SSR: 392 trạng thái bài, 4.780 đích mục lục, 196 phạm vi ôn, 26 liên kết mô-đun cũ, 12 query G01, 543 URL và 6 ngữ cảnh mô hình mới, 0 lỗi. CSS/Leaflet được bỏ hoặc stub; không kiểm layout, tiles hay DOM trình duyệt.

Chứng cứ ở `evidence/u88-u91-solar-2026-11-25/validation.json`, log kiểm thử, SSR và `integrity.json`. Bản dựng từ commit sạch đạt; gói 72 tệp có đủ 7 tham chiếu từ trang khởi đầu, toàn bộ hash khớp file đã dựng và manifest. Native xác nhận v63/source/deployment/72 tệp. Archive được chuẩn hóa phía native chưa tải lại để tính hash; không suy hash của nó bằng gói tar.gz cục bộ. Skill dùng theo việc: Sites; Ponytail Full; tra cứu UI UX Pro Max cho thao tác/giảm chuyển động; Socratic chỉ tham khảo thiết kế câu hỏi, không mở phiên gia sư hoặc mastery.

## Nghiệm thu và bước tiếp

Chưa có công cụ browser/control/viewer được cung cấp trong cuộc chat. Không cài trình duyệt thay thế hoặc gán fixture thành nghiệm thu thật. Danh sách kiểm mới ở `U88_U91_BROWSER_CHECKS_2026-11-25.csv`; chưa ca nào chạy trên thiết bị. Q28 Đang kiểm, 32 ca V1 khác chưa bắt đầu và 6 phép đo U72 vẫn chờ; bằng chứng người dùng v61 giữ đúng mốc, không đổi thành xác nhận bản mới. GLB/engine/hiệu chuẩn địa cầu cũ giữ nguyên, calibration unverified.

Sau phát hành đã xác nhận, lộ trình mở rộng đạt 5/24 bước (20,8% theo số bước): U87 chuẩn bị và U88–U91 triển khai; bốn đợt tính năng đã phát hành, chưa là tỷ lệ nghiệm thu toàn dự án. U92 tiếp theo là tóm tắt địa hình/đọc bản đồ cho L6 B14, L7 B5, L8 B2. Giữ đo thiết bị 28/11, đóng băng 30/11, nghiệm thu 01–02/12 và bàn giao 03/12.
