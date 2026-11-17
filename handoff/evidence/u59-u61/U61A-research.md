# U61A — lớp 12 Bài 24–26

Ngày đối chiếu: 17/11/2026. Đây là bản thảo nội bộ để root hợp nhất; không sửa checkout, Git, Site, giao diện Mono hoặc baseline duyệt. Chưa có giáo viên nghiệm thu. Không đưa ảnh SGK vào ứng dụng.

## Tệp bàn giao

- `U61A-draft.json`: ba bài đầy đủ hai chế độ, nguồn bổ sung, đề xuất vá câu hỏi, hoạt động và chứng cứ.
- `U61A-build.py`: tái tạo bản thảo và chạy các assertion về cấu trúc, nguồn, số học và giới hạn vá câu hỏi.
- `U61A-page-downloads.json`: URL/path của 17 ảnh đã tải để đối chiếu.
- `U61A-p3.png`, `U61A-p103.png`–`U61A-p118.png`: ảnh chỉ dùng nghiên cứu; tất cả đã mở thật bằng `view_image`.

## Phạm vi SGK đã xem

[SGK học sinh Địa lí 12, bản điện tử 2026](https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859). Dùng `reader.html` và `urls.json` cache từ U56–U58; chỉ số URL là trang in trừ 1. Đã tải bằng urllib và xem trực tiếp đúng 17 ảnh: tr.3 và tr.103–118. Không claim xem trang khác.

| Bài | Trang in | Cấu trúc xác nhận |
| --- | --- | --- |
| 24 | 103–109 | I. Khái quát: 1. Vị trí địa lí và phạm vi lãnh thổ; 2. Dân số. II. Khai thác thế mạnh để phát triển kinh tế: bốn nhánh khoáng sản, thuỷ điện, cây công nghiệp/cây ăn quả/cây rau, gia súc lớn; mỗi nhánh có a) Thế mạnh/b) Khai thác thế mạnh. III. Ý nghĩa của phát triển kinh tế – xã hội đối với quốc phòng, an ninh. |
| 25 | 110–117 | I. Khái quát: vị trí/phạm vi và dân số. II. Các thế mạnh và hạn chế đối với sự phát triển kinh tế – xã hội: điều kiện tự nhiên/tài nguyên và điều kiện kinh tế – xã hội; mỗi nhánh có a) Thế mạnh/b) Hạn chế. III. Một số vấn đề phát triển kinh tế – xã hội: công nghiệp và dịch vụ; dịch vụ có a) Giao thông vận tải, b) Thương mại, c) Du lịch, d) Các ngành dịch vụ khác. |
| 26 | 118 | Bài bị menu/lớp văn bản bỏ sót, đã xác nhận bằng ảnh. I. Nội dung; II. Nguồn tư liệu; III. Gợi ý thực hiện. Ba ý tiềm năng, thực trạng, định hướng là gạch đầu dòng, không tạo nhánh đánh số giả. |

Giữ 3 lessonId, 9 topicID và thứ tự. Khôi phục 6 nhánh đánh số: B24 I có 2; B25 I có 2, II có 2. Tổng subtopics từ 6 lên 12. Các nhánh a/b và a–d được viết trong cả `body` và `summary` vì schema chỉ có một cấp nhánh con. Mỗi bài đủ overview/objectives/takeaways/application; mọi topic/subtopic có body/summary/sourceIds.

## Nguồn và địa giới

Giữ nguyên 34 nguồn cũ. Dùng lại `g12-regions-u58`, không thêm nguồn NIEF trùng URL. Chỉ thêm `g12-sgk-u61a` cho phạm vi ảnh đã xem và `g12-seaspace24-u61a` cho quan hệ cảng – hậu phương, sử dụng không gian, kiểm soát nguồn thải.

- [Viện Chiến lược và Chính sách kinh tế – tài chính, Bộ Tài chính: phân vùng sau sắp xếp](https://nief.mof.gov.vn/kinh-te-xa-hoi/die-u-chi-nh-phan-vu-ng-kinh-te-xa-ho-i-va-mo-t-so-di-nh-huo-ng-lo-n-cho-ca-c-vu-ng-sau-sa-p-xe-p-don-vi-ha-nh-chi-nh-11845.html): native web open đã đọc phần phương án và định hướng. Theo Nghị quyết 252/2025/QH15, vùng phía Bắc có 9 tỉnh và Đồng bằng sông Hồng có 6 tỉnh/thành phố; trùng phạm vi ảnh SGK 2026.
- [Quy hoạch vùng phía Bắc, QĐ 369 năm 2024](https://xaydungchinhsach.chinhphu.vn/toan-van-quy-hoach-vung-trung-du-va-mien-nui-phia-bac-thoi-ky-2021-2030-tam-nhin-den-nam-2050-119240504194208172.htm) và [Quy hoạch Đồng bằng sông Hồng, QĐ 368 năm 2024](https://xaydungchinhsach.chinhphu.vn/toan-van-quy-hoach-vung-dong-bang-song-hong-thoi-ky-2021-2030-tam-nhin-den-nam-2050-119240504182659904.htm): đã đọc các đoạn về liên kết, chế biến, nhân lực, rừng/nguồn nước, logistics và quản lí lưu vực. Chỉ dùng giải thích cơ chế; không dùng danh mục 14/11 tỉnh cũ, diện tích, dân số hoặc chỉ tiêu mục tiêu như hiện trạng vùng cập nhật.
- [Báo điện tử Chính phủ giới thiệu NQ 139/2024/QH15 về Quy hoạch không gian biển](https://baochinhphu.vn/nghi-quyet-cua-quoc-hoi-ve-quy-hoach-khong-gian-bien-quoc-gia-102240718184015201.htm): đã đọc mục tiêu, phân bổ không gian, trọng tâm và khâu đột phá; hỗ trợ B26 và lời giải MCQ về kết nối cảng. Không coi định hướng là kết quả thực hiện.
- [Nguồn văn kiện NQ 36-NQ/TW năm 2018](https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/hoi-nghi-bch-trung-uong/khoa-xii/nghi-quyet-so-36-nqtw-ngay-22102018-hoi-nghi-lan-thu-tam-ban-chap-hanh-trung-uong-dang-khoa-xii-ve-chien-luoc-phat-trien-ben-3453): đã đọc mục III.1 về các ngành, cảng – logistics và bảo tồn; đây là tài liệu trong nhóm SGK gợi ý. Không gọi là văn bản mới nhất, không đưa mục tiêu 2030 thành số liệu đạt được.

Đã mở metadata [NQ 252/2025/QH15](https://vanban.chinhphu.vn/default.aspx?docid=216616&pageid=27160) và tải PDF 35 trang/19 MB. Native web báo quá lớn; `pdftotext` không có nội dung vì PDF scan. Chưa xem/OCR nội dung PDF nên không claim đọc toàn văn; căn cứ phạm vi là ảnh SGK và bài cơ quan quy hoạch NIEF đã đọc.

Số năm 2024 được dẫn rõ theo SGK bản 2026, với phạm vi vùng của sách. Chưa kiểm độc lập toàn bộ phương pháp quy đổi chuỗi 2010–2024 về địa giới mới; không nối với bảng vùng cũ bên ngoài.

## Kiểm tra số học và điểm cần lưu ý

- Bảng 24 tr.108: trâu 1 601,3 → 1 130,1 nghìn con (−471,2); tỉ trọng 54,9 → 55,6% (+0,7 điểm phần trăm). Bò 1 025,1 → 1 195,1 nghìn con (+170,0); tỉ trọng 17,4 → 19,2% (+1,8 điểm phần trăm).
- Tr.109 ghi đàn bò Sơn La 388,5 nghìn con, chiếm 33,5% đàn bò vùng. Với tổng 1 195,1 nghìn con trong bảng 24, phép chia là 32,5%. Chênh lệch không được gọi là do làm tròn. Bản thảo không đưa tỉ lệ mâu thuẫn này vào kiến thức hoặc bài tập và không tự sửa SGK.
- Tr.106 ghi Hoà Bình 2 400 MW. Bản thảo dùng tên công trình, không đưa số này vào dữ kiện 2024 vì chưa kiểm ngày vận hành mở rộng. Phân biệt tên công trình Hoà Bình với tên tỉnh trước sắp xếp.
- Bảng 25 tr.113: chỉ tiêu lao động đã qua đào tạo tăng 20,4 → 39,2%, tức +18,8 điểm phần trăm. Dân số 24,8 triệu trong bảng là mức làm tròn so với 24,75 triệu ở văn bản tr.110. Không dùng tỉ lệ đào tạo làm phần dân số có việc làm hoặc năng suất.
- Case `g12-final2-case1`: (300−60)/300 = 80%; (30−20)/20 = 50%; phương án B vẫn còn 60 m³/ngày nước thải chưa xử lí. Thiếu chi phí, doanh thu và tác nhân khác nên không kết luận lợi nhuận hoặc hết mọi ô nhiễm.

## Câu hỏi và hoạt động

Năm MCQ chỉ đề xuất `explanation` và `sourceIds`; giữ toàn bộ câu dẫn, bốn phương án, đáp án, lessonIds và phạm vi. Case `g12-final2-case1` chỉ đề xuất thêm nguồn; giữ dữ kiện, nhận định, đáp án và lời giải. Case còn liên kết B28/B33 nên root cần hợp nhất sourceIds với phần nghiên cứu liên quan.

Ba hoạt động `grade:12`, `kind:evidence`, `reviewStatus:in_review` sử dụng topicID hiện có. B24 đọc bảng đàn trâu; B25 đọc bảng dân số/lao động; B26 dùng tình huống kết nối cảng hoàn toàn giả định, có bảng, bốn lựa chọn và phiếu bốn trường. Mỗi hoạt động có table/evidence, một đáp án chỉ số 0–3 và lời giải. Không có cơ chế UI mới.

## Kiểm tra đã chạy

`python /workspace/work/u59-u61/U61A-build.py` đạt: 3 bài, 9 topic, 12 subtopic, 5 MCQ patches, 1 case note, 3 activities, 4 trường phiếu B26, 17 trang đã xem, 34 nguồn cũ không sửa, 2 nguồn mới. Validator kiểm mã/thứ tự, đủ nội dung hai chế độ, nguồn tồn tại, bốn lựa chọn/đáp án, topicID của hoạt động, số học và giới hạn vá MCQ. `python -m json.tool` đọc lại JSON thành công. Chưa chạy test ứng dụng vì không sửa checkout; root thực hiện kiểm tra tích hợp.
