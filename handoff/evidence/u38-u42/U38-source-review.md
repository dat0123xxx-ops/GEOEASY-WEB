# U38 — Bài 1–4 lớp 10

Bản thảo: `/workspace/work/u38-u42/U38-draft.json`. Chỉ viết ngoài repo; root kiểm tra, tích hợp và phát hành.

Đã xem trực tiếp **12 ảnh SGK trang 5–16** bằng `view_image`, từ đúng reader OLM đã dùng ở U37. Bài 1: trang 5–6; Bài 2: 7–11; Bài 3: 12–14; Bài 4: 15–16. URL ảnh lấy từ `download_book_pages_urls`, ghi từng trang trong `evidence.urls`. Không dùng trang lời giải để xác nhận đề mục. Bản sách đã kiểm trang 116 ở U37: mã đuôi h26, bản quyền 2022, ĐKXB 7-2026/CXBIPH/97-09/GD; ngày in để trống.

## Đề mục và nội dung

Giữ nguyên bốn lesson ID, toàn bộ topic ID, thứ tự và số topic **2/5/2/3**. Không cần tái cấu trúc.

- **Bài 1:** hai mục; mục đầu có hai nhánh a/b. Hoàn chỉnh hai nhãn chính theo ảnh sách. Phủ đặc điểm tổng hợp, liên môn; vai trò kiến thức, kĩ năng và trách nhiệm; nhóm nghề và nhu cầu đào tạo thêm.
- **Bài 2:** đủ năm phương pháp, không có nhánh a/b. Mỗi phương pháp có đối tượng, hình thức và khả năng biểu hiện. Hình 2.1/2.3/2.4 có mốc **2020**. Hình 2.4: chấm nhỏ tương ứng **500.000 người**, khác các hình tròn đô thị có chú giải riêng. Không thay scene `map_methods` đang có.
- **Bài 3:** hai mục và hai nhánh a/b; hoàn chỉnh cả bốn nhãn. Đọc bản đồ theo mục đích, chú giải, tỉ lệ, mối liên hệ và đối chiếu bản đồ liên quan. GPS khác bản đồ số; thông thường cần ít nhất bốn vệ tinh để xác định vị trí ba chiều cùng sai số đồng hồ máy thu. GPS không tự sửa dữ liệu đường hoặc tự gửi vị trí cho người khác; theo dõi cần chức năng truyền thông. Sai số định vị khác lỗi bản đồ.
- **Bài 4:** ba mục; khoáng vật, đá và ba nhóm đá là nội dung bullet trong mục 3, không tự đặt nhãn a/b như đề mục in. Khoảng bề dày **5–70 km** theo SGK là khái quát; Mô-hô ngăn vỏ với manti; vỏ khác thạch quyển. Sơ đồ lớp đá khái quát thành phần, không phải các tấm đá thuần nhất. Trầm tích còn có kiểu kết tủa/sinh vật; biến chất khác nóng chảy hoàn toàn rồi đông rắn.

## Nguồn gốc Trái Đất cần root xem

SGK trang 15 nêu nhiều giả thuyết, minh hoạ một giả thuyết về Mặt Trời đi qua đám mây khí bụi. Không trình bày chi tiết đó thành kết luận đã chốt. Bản thảo phân biệt giả thuyết lịch sử sách đề cập với diễn giải bồi tụ hiện đại theo NASA, giữ ý chung vật chất tập hợp dưới tác dụng hấp dẫn và phân hoá. Tuổi hành tinh dùng mức khái quát khoảng 4,5 tỉ năm.

## Nguồn sơ cấp đã mở đọc

- [NASA Space Place — GPS](https://spaceplace.nasa.gov/gps/en/): đọc lại nguồn `g10-gps`.
- [NASA — Facts About Earth](https://science.nasa.gov/earth/facts/): mục Formation, Structure, Surface. Chỉ dùng hình thành và phân biệt các lớp; không lặp mô tả manti hoàn toàn nóng chảy.
- [GPS.gov — GPS Accuracy](https://www.gps.gov/gps-accuracy): dùng FAQ về vật cản, phản xạ, thiết bị và lỗi bản đồ; không dùng thông số hệ thống có thể thay đổi hoặc đoạn đầu trang về L2.
- [USGS — Rock and mineral](https://www.usgs.gov/faqs/what-difference-between-a-rock-and-a-mineral).
- [USGS — Igneous rocks](https://www.usgs.gov/faqs/what-are-igneous-rocks).
- [USGS — Sedimentary rocks](https://www.usgs.gov/faqs/what-are-sedimentary-rocks).
- [USGS — Metamorphic rocks](https://www.usgs.gov/faqs/what-are-metamorphic-rocks).

Có **sáu nguồn mới** riêng: SGK U38, GPS Accuracy và bốn USGS. Giữ nguyên mọi nguồn cũ. Đường dẫn NASA solar-system/formation và hai đường GPS.gov cũ trả 404; không tính đã đọc, thay bằng các URL hợp lệ nêu trên.

## Câu hỏi và hoạt động

Bảy MCQ chỉ có patch explanation/sourceIds; đề, phương án và khóa giữ nguyên. Case `geo10-mid1-case1` được tính lại: 1 cm = 1 km; A: 5 km / 10 km/h = 30 phút; B: 8 km / 40 km/h = 12 phút. Không thấy lỗi cần sửa khóa/dữ kiện. `caseNotes` chỉ ghi kết quả và đề nghị tùy chọn thêm nguồn SGK; không thay passage, statements, associations hoặc examScopes.

Bốn activity spec gồm ba hoạt động mới và một exercise bổ sung cho Bài 2:

- Bài 1: bảng ba nhiệm vụ nghề giả định.
- Bài 2: bảng độc lập, **500 người/chấm**; nhãn tách rõ scene hiện có **100 người/chấm** và SGK 2020 **500.000 người/chấm**. Đổi phương pháp trên lược đồ không đổi bảng luyện. Root chỉ ghép exercise và nhãn liên quan, giữ scene kind/sectionIds/rendering.
- Bài 3: hai tuyến giả định, tỉ lệ **1:50.000**. A: 12 cm → 6 km; 20 km/h → 18 phút. B: 16 cm → 8 km; 40 km/h → 12 phút. Đây là dữ liệu khác case có sẵn 1:100.000. Có phiếu bốn trường duy nhất của U38. Độ dài bản đồ được cho, không đo cm trực tiếp trên màn hình. Thiếu dữ liệu an toàn nên không suy tuyến an toàn hơn.
- Bài 4: ba mẫu A/B/C phân loại theo quá trình, không giả là kết quả xét nghiệm mẫu đá thực.

Đã kiểm cấu trúc JSON, ID, topic count, body/summary, bốn phương án, chỉ số đáp án và kiểu chuỗi của các ô bảng. Không chạy test ứng dụng hoặc sửa app source. Chưa giáo viên duyệt; không phân phối ảnh SGK.
