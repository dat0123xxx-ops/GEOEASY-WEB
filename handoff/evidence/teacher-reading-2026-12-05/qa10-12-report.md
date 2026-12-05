# QA C3.1 — kiểm thử lớp 10–12

Phạm vi: chín file `src/content/grade10*.test.ts`, `grade11*.test.ts`, `grade12*.test.ts`, gồm 47 ca. Đã đọc BRIEF, báo cáo biên tập lớp 11/12, toàn bộ chín file kiểm thử và các main/subbody mà kiểm định văn bản sử dụng. Đây là kiểm hồi quy trong phạm vi test hiện có, không phải rà học thuật toàn bộ ba bank hay nghiệm thu giáo viên/học sinh.

## Kết quả và phân loại lỗi

Lần chạy đầu: 43/47 đạt. Bốn ca lỗi đều do cách viết câu thay đổi; các dữ kiện đang kiểm vẫn có trong body thật:

| Bài | Regex cũ vướng | Kiến thức giữ trong kiểm định mới |
| --- | --- | --- |
| `geo10-b05`, nhánh Giờ trên Trái Đất | Câu thêm dấu phẩy và chủ thể “lịch” giữa hướng đi và thao tác đổi ngày | Đường chuyển ngày quốc tế gần 180°, qua từ tây sang đông lùi một ngày, chiều ngược lại thêm một ngày |
| `geo11-b21`, Một số vùng kinh tế | Danh sách dùng “U-ran và Viễn Đông” | Đọc mainbody thay summary; giữ cả bốn tên vùng, thêm kiểm phạm vi 12 vùng trên bản đồ năm 2020 |
| `geo12-b16`, cơ cấu công nghiệp | “Khác” nay nằm giữa câu, viết thường | Cùng câu phải nói tỉ trọng phản ánh giá trị sản xuất công nghiệp và khác cơ cấu GDP |
| `geo12-b01`, Phạm vi lãnh thổ | Nhãn “Vùng đặc quyền kinh tế:”, “Lãnh hải:”, “Thềm lục địa:” được viết thành câu | Giữ giới hạn ngoài tối đa 200 hải lí từ đường cơ sở; lãnh hải 12 hải lí; thềm lục địa là đáy biển/lòng đất, không bao gồm khối nước |

Các kiểm định có sẵn về thềm lục địa vượt 200 hải lí phải đáp ứng điều kiện pháp lí riêng, giới hạn 350 hải lí hoặc 100 hải lí từ đường đẳng sâu 2500 m cùng điều kiện tương ứng, quyền chủ quyền/quyền tài phán và quyền hợp pháp của quốc gia khác được giữ nguyên. Các kiểm định gió mùa, nguồn khí lạnh, giới hạn đai cao và giới hạn suy luận được giữ nguyên, đã chạy tới và đạt.

Ngoài ca Nga, ba assert lớp 10 (`geo10-b06` kiến thức mở rộng trượt ngang, `geo10-b04` giả thuyết, `geo10-b22` đơn vị thường trú) cũng chuyển từ summary sang body. Mọi kiểm định lý thuyết trong chín file nay đọc main/subbody thật. Các kiểm định bảng, phép tính, câu hỏi/đáp án, case và outline giữ nguyên.

## File đã sửa

- `src/content/grade10ReviewedLearning.test.ts`
- `src/content/grade11RegionsLearning.test.ts`
- `src/content/grade12IndustryRegionsLearning.test.ts`
- `src/content/grade12OpeningLearning.test.ts`

Không ghi bank, code nguồn, câu hỏi, case, đáp án hoặc baseline. Không bỏ assert, bỏ ca hoặc thêm skip: so với HEAD, tên/thứ tự của cả 47 ca và số 314 lệnh assert giữ nguyên.

## Bằng chứng

Lệnh mục tiêu:

```sh
node --import tsx --test src/content/grade10*.test.ts src/content/grade11*.test.ts src/content/grade12*.test.ts
```

- Lần cuối: **47/47 đạt**, không skip/cancel/todo; `qa10-12-final.log`.
- Lần đầu: 43 đạt, 4 lỗi văn phong; `qa10-12-initial.log`.
- `git diff --check` trên chín file đạt.
- Lấy regex từ chính file kiểm thử hiện hành, chạy trên body thật rồi thử 21 biến thể sai/mất fact trong bộ nhớ: toàn bộ body thật đạt, toàn bộ biến thể sai bị từ chối. Bao gồm sai hướng đổi ngày, 180°, phạm vi/năm/vùng Nga, mẫu số công nghiệp/GDP, khoảng cách/đơn vị/đường cơ sở, phạm vi thềm lục địa, điều kiện mở rộng và quyền trên biển. Kết quả ở `qa10-12-assertion-check.log`; không ghi dữ liệu thay đổi ra bank.

Không phát hiện thiếu dữ kiện khoa học trong các đoạn được các assert lý thuyết nêu trên kiểm tra. Không chạy fullsuite, không commit/phát hành. Root tiếp tục kiểm tích hợp và hợp đồng readingGroups/UI/audio; kết quả này không thay đổi trạng thái học thuật hay nghiệm thu thực tế.

NGỪNG GHI: bốn file kiểm thử và báo cáo/log đã bàn giao.
