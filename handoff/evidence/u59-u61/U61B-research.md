# U61B — lớp 12 Bài 27–28

Ngày đối chiếu: 17/11/2026. Đây là bản thảo nghiên cứu nội bộ, chưa nghiệm thu giáo viên. Không sửa mã nguồn Site, Git, giao diện, baseline duyệt, phụ thuộc hay triển khai. Ảnh SGK chỉ được tải để xem đối chiếu, không đưa vào học liệu hoặc gói web.

## Kết quả và tệp bàn giao

- `U61B-draft.json`: hai bài hoàn chỉnh theo schema hiện có, một nguồn mới, bốn bản vá lời giải/nguồn MCQ, một ghi chú nguồn case, hai hoạt động evidence và hồ sơ bằng chứng.
- `U61B-build.py`: tạo lại JSON từ bản thảo đã soạn, đọc ngân hàng hiện có, kiểm tra cấu trúc và tham chiếu; chỉ ghi `U61B-draft.json`.
- `U61B-pages/`: 23 ảnh đã tải và xem thật bằng `view_image`; phục vụ đối chiếu nội bộ, không phân phối.

Giữ hai lessonId, sáu topicID và thứ tự I–III. Các nhánh đánh số thực tăng từ 9 lên 17. Mỗi cấp topic/subtopic có body, summary, sourceIds; overview, objectives, takeaways và application đều được hoàn chỉnh. Chỉ thêm `g12-sgk-u61b`; dùng lại `g12-regions-u58` trong 34 nguồn cũ cho chính trang NIEF đã đọc. Không sửa hoặc xoá nguồn cũ.

## Phạm vi sách và vùng

Mục lục tr.3 xác nhận Bài 27 tr.119–128; Bài 28 tr.129–140; Bài 29 bắt đầu tr.141.

- Bắc Trung Bộ: thành phố Huế, Thanh Hoá, Nghệ An, Hà Tĩnh, Quảng Trị.
- Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ): Đà Nẵng, Quảng Ngãi, Gia Lai, Đắk Lắk, Khánh Hoà, Lâm Đồng. Đây là **một vùng** trong bản sách 2026 và cách phân vùng sau Nghị quyết 252/2025/QH15. Duyên hải và cao nguyên được trình bày là các khu vực trong vùng, không là hai vùng kinh tế – xã hội ngang cấp.

Số liệu có mốc năm 2024 giữ theo phạm vi vùng mà bản SGK điện tử 2026 đang trình bày. Không ghép tổng thống kê vùng cũ với danh sách tỉnh mới; không tự tính lại sau sáp nhập. Tên địa phương của các ví dụ được đọc theo bản sách hiện tại, ví dụ Nhân Cơ ở Lâm Đồng, bến Nhơn Hội ở Gia Lai, Phú Quý ở Lâm Đồng.

## Đề mục đã đối chiếu trực tiếp

**Bài 27**

- I. Khái quát: 1. Vị trí địa lí và phạm vi lãnh thổ; 2. Dân số.
- II. Phát triển nông nghiệp, lâm nghiệp và thuỷ sản: 1. Thế mạnh và hạn chế đối với việc hình thành và phát triển nông nghiệp, lâm nghiệp và thuỷ sản; 2. Một số đặc điểm nổi bật về nông nghiệp, lâm nghiệp và thuỷ sản.
- III. Phát triển du lịch: 1. Thế mạnh du lịch; 2. Tình hình phát triển.

Trong II.1, lớp a) Thế mạnh/b) Hạn chế cùng hai nhóm điều kiện của phần a được giữ trong body và summary. Trong II.2, lớp a) Nông nghiệp/b) Lâm nghiệp/c) Thuỷ sản và các gạch đầu dòng được giữ trong nội dung; không tạo mục subtopic giả.

**Bài 28**

- I. Khái quát: 1. Vị trí địa lí và phạm vi lãnh thổ; 2. Dân số.
- II. Thế mạnh và hạn chế đối với phát triển các ngành kinh tế: 1. Thế mạnh; 2. Hạn chế.
- III. Các ngành kinh tế: 1. Khai thác và nuôi trồng hải sản; 2. Giao thông vận tải biển; 3. Du lịch; 4. Khai thác khoáng sản; 5. Phát triển thuỷ điện; 6. Phát triển cây công nghiệp lâu năm; 7. Phát triển lâm nghiệp.

Trong II.1, lớp a) Điều kiện tự nhiên và tài nguyên thiên nhiên/b) Điều kiện kinh tế – xã hội được thể hiện ở body/summary. Các gạch đầu dòng khai thác/nuôi trồng hải sản, bô-xít/dầu khí/khoáng sản khác, khai thác – chế biến/trồng – khoanh nuôi – bảo vệ rừng được giữ ở body/summary.

## Nhật kí trang đã xem

| Trang in và ảnh | Nội dung thực xem |
| --- | --- |
| 3 | Mục lục, mốc bắt đầu và kết thúc hai bài |
| 119 | Bài 27: tên, mục tiêu; I.1 vị trí/phạm vi, I.2 dân số |
| 120 | II.1.a: tự nhiên, tài nguyên và bắt đầu điều kiện kinh tế – xã hội |
| 121 | Tiếp điều kiện kinh tế – xã hội; bản đồ tự nhiên hình 27.1 |
| 122 | II.1.b; II.2.a; bảng 27.1 lúa 2010–2024 |
| 123 | Chăn nuôi; bản đồ nông – lâm – thuỷ sản và du lịch hình 27.2 |
| 124 | Bảng 27.2 vật nuôi; II.2.b, khai thác và chế biến lâm sản |
| 125 | Hình 27.3 diện tích rừng/gỗ; trồng, khoanh nuôi, bảo vệ rừng |
| 126 | II.2.c, bảng 27.3 thuỷ sản; III.1 bắt đầu |
| 127 | Tài nguyên du lịch tự nhiên/văn hoá; III.2 bắt đầu |
| 128 | III.2 tiếp; luyện tập/vận dụng Bài 27 |
| 129 | Bài 28: tên, mục tiêu; I.1, I.2 |
| 130 | Tiếp dân số; II.1.a tự nhiên và tài nguyên |
| 131 | Bản đồ tự nhiên hình 28.1 |
| 132 | II.1.b kinh tế – xã hội; II.2 hạn chế; III.1 bắt đầu |
| 133 | III.1 khai thác/nuôi trồng; bảng 28.1 cá biển khai thác |
| 134 | Bản đồ các ngành kinh tế hình 28.2 |
| 135 | III.2 vận tải biển; III.3, hình 28.3 doanh thu lữ hành |
| 136 | III.3 tiếp; III.4 bô-xít/dầu khí/khoáng sản khác |
| 137 | III.5 thuỷ điện theo lưu vực |
| 138 | III.6 cây công nghiệp lâu năm, bảng 28.2 |
| 139 | III.6 tiếp; III.7 khai thác/chế biến, bảng 28.3 gỗ |
| 140 | III.7 trồng/bảo vệ rừng, định hướng; luyện tập/vận dụng |

URL ảnh cụ thể của toàn bộ 23 trang nằm trong `evidence.urls` của JSON, lấy đúng phần tử `urls[p-1]` từ danh sách 176 ảnh. Không xem ảnh ghép hay dựa riêng OCR. `pagesViewed` chỉ ghi những ảnh đã gọi `view_image` và thực sự đọc.

## Nguồn và cách truy cập

1. [SGK Địa lí 12 điện tử 2026, OLM](https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859): native web open thành công; dùng HTML/danh sách ảnh đã lưu từ U56–U58, urllib tải 23 ảnh và `view_image` xem thật. Nguồn dùng xác nhận cả cấu trúc và các dữ kiện trong bài.
2. [NIEF, Bộ Tài chính: Điều chỉnh phân vùng sau sắp xếp](https://nief.mof.gov.vn/kinh-te-xa-hoi/die-u-chi-nh-phan-vu-ng-kinh-te-xa-ho-i-va-mo-t-so-di-nh-huo-ng-lo-n-cho-ca-c-vu-ng-sau-sa-p-xe-p-don-vi-ha-nh-chi-nh-11845.html): native web open đọc nội dung phân vùng theo Nghị quyết 252/2025/QH15, danh sách hai vùng, liên kết đông – tây và định hướng ngành. Dùng lại ID `g12-regions-u58`; không thêm URL trùng.
3. [IMSAT – Vinacomin: Cơ hội mở rộng công nghiệp bô-xít – nhôm](https://imsat.vn/?p=114552): native web open đọc được. Nội dung có mốc 2019; không dùng các số kế hoạch/công suất/địa giới cũ làm dữ liệu 2026. Không thêm nguồn vào bank vì bài không cần dùng dữ kiện ngoài SGK từ trang này.
4. [Cổng Quốc hội: tin Nghị quyết 252](https://quochoi.vn/tintuc/Pages/su-kien-noi-bat.aspx?ItemID=97818): tìm thấy bằng native search, nhưng open trả 0 dòng đọc được. Không ghi là đã đọc toàn văn, không thêm sourceId. Phạm vi vùng được đối chiếu bằng SGK và bài NIEF đọc được.

## Kiểm tra số liệu và các giới hạn cần giữ

- **Bộ tỉ trọng Bài 27 chưa nhất quán:** SGK tr.122 nông nghiệp 74,5%; tr.124 lâm nghiệp 7,4%; tr.126 thuỷ sản 19,4% cùng ghi về cơ cấu giá trị sản xuất nông – lâm – thuỷ sản năm 2024. Tổng là 101,3%. Chưa xác định nguyên nhân; không quy cho làm tròn và không tự sửa. Không đưa bộ ba này vào bài như cơ cấu đầy đủ hoặc dùng để vẽ biểu đồ.
- **Rừng Bài 27:** cả bốn hàng kiểm tra tổng = rừng tự nhiên + rừng trồng. Tổng rừng 2010–2024 tăng 362,1 nghìn ha; rừng trồng tăng 286,4 nghìn ha. Rừng tự nhiên 2015–2024 giảm 33,0 nghìn ha; tổng rừng tăng không chứng minh rừng tự nhiên tăng liên tục, càng không đủ kết luận chất lượng rừng.
- **Thuỷ sản Bài 27:** 556,8 + 212,0 = 768,8 nghìn tấn năm 2024; khai thác chiếm khoảng 72,4% sản lượng. Chỉ tiêu này không phải tỉ trọng giá trị sản xuất nông – lâm – thuỷ sản.
- **Chăn nuôi Bài 27:** trâu/bò/lợn dùng nghìn con; gia cầm dùng triệu con. Không cộng trực tiếp. Mật độ dân số tính từ tổng đã làm tròn chỉ để kiểm tra gần đúng.
- **Hình 28.3:** doanh thu du lịch **lữ hành**, đơn vị tỉ đồng, không phải tổng thu du lịch. Năm 2020 thấp hơn 2015, nên không mô tả là tăng liên tục ở mọi mốc.
- **Bảng 28.2:** tỉ lệ so với cả nước có mẫu số riêng cho từng cây, không cộng thành cơ cấu cây trồng của vùng.
- **Bảng 28.3:** gỗ khai thác 2020–2024 tăng 1.731,2 nghìn m³ trong khi tỉ lệ so với cả nước giảm 3,4 điểm phần trăm. Cần phân biệt số tuyệt đối và tỉ lệ. Trồng mới 102,4 nghìn ha năm 2024 khác tổng diện tích rừng trồng đang có.
- **Thuỷ điện/cảng biển:** không chuyển công suất SGK thành hiện trạng 2026; không chuyển định hướng quy hoạch cảng thành kết quả hoàn thành. Không thêm số công suất hiện tại khi chưa có đối chiếu cần thiết cho bài.
- **Hoạt động giả định Bài 28:** nước ban đầu 50 + 15 = 65, khả năng phân bổ 60, sau tưới tiết kiệm 45 + 15 = 60 nghìn m³ trong cùng mùa. Đã tách phần dành sinh hoạt/môi trường khỏi ngân sách bài tập. Không dùng số này mô tả lưu vực thật hoặc kết luận lợi nhuận khi thiếu doanh thu, chi phí.
- **Case chung B26/B28/B33:** (300 − 60)/300 = 80%; (30 − 20)/20 = 50%. Vẫn còn 60 m³/ngày nước thải chưa xử lí, thiếu dữ liệu các tác nhân khác và lợi nhuận. Chỉ đề xuất thêm nguồn, không sửa dữ kiện, nhận định, đáp án hoặc lời giải.

## Phạm vi kiểm tra đã chạy

Chạy `python /workspace/work/u59-u61/U61B-build.py` thành công và `python -m json.tool /workspace/work/u59-u61/U61B-draft.json` thành công. Kiểm tra JSON roundtrip, đúng hai lessonId, giữ sáu topicID/thứ tự, 17 nhánh có body/summary/nguồn, nguồn tham chiếu tồn tại, bốn bản vá MCQ chỉ có id/explanation/sourceIds, hai activity đúng grade/kind/topicID, bốn lựa chọn phân biệt, answer 0–3, bảng hình chữ nhật dùng chuỗi và lời giải đầy đủ. Các phép cộng rừng, nước, tỉ trọng thuỷ sản và case đều đã rà bằng script.

Không chạy build/test ứng dụng vì không sửa checkout; root thực hiện kiểm tra tích hợp sau khi hợp nhất. Không có nghiệm thu giáo viên, không kiểm tra trình duyệt hoặc tương tác ở phạm vi bản thảo này.
