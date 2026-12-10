# Rà biên tập cuối theo mẫu — lý thuyết GEOEASY

Thời điểm ghi nhận: 2026-12-10T10:56:26.507989+00:00. Kho được đọc: `/workspace/sites/geoeasy`, nhánh `feat/revision-theory-structure-20261209`; trạng thái thay đổi đang tích hợp, chưa commit/phát hành.

## Kết quả

Không phát hiện lỗi mới cụ thể trong **15 nút lý thuyết được đọc trực tiếp**: các ý vẫn trọn nghĩa, nhóm đọc bám đúng đối tượng, điều kiện quan trọng không bị mất do tách/gộp. Có **một lỗi lời văn còn sót ở ghi chú nguồn hiển thị cho người học**, đã báo root; xem mục dưới. Kết luận này chỉ áp dụng cho mẫu bên dưới, không phải nghiệm thu toàn bộ 196 bài.

### Một lỗi còn sót tại thời điểm đọc

- **E01 — ghi chú nguồn FDI chưa đồng bộ về nghĩa.** `src/content/grades/grade11.json:522`, source `g11-oecd-fdi-u52`, vẫn ghi: “FDI là lợi ích lâu dài và ảnh hưởng đáng kể…”. Trong khi đó `geo11-b25/topics/0` đã sửa đúng hướng thành “đầu tư nhằm thiết lập quan hệ lâu dài và có ảnh hưởng đáng kể…”, đồng bộ ở body/summary/nhóm/keyIdeas.
- Đây là lời văn đã có từ baseline, không phải hồi quy mới do nhóm đọc. Tuy nhiên, nó còn xuất hiện trong bản hiện tại và có thể khiến người học hiểu “lasting interest” thành lợi ích/kết quả được bảo đảm. `lessonBuilder.ts:43` đưa `source.note` vào tham chiếu và `LessonReferences.tsx:13` hiển thị ghi chú này.
- Đề nghị root sửa phần diễn giải ghi chú theo nghĩa quan hệ/lợi ích sở hữu lâu dài, giữ ID, URL, phạm vi flows/stock và bằng chứng đã đọc. Tôi không sửa tệp nguồn. Nếu root sửa sau thời điểm báo cáo, cần ghi rõ đã đóng E01 thay vì coi báo cáo này là trạng thái mới nhất.

## Phạm vi thực đọc và đối chiếu

Đọc trước/sau của 15 nút từ `baseline/grade6..12.json` và bảy grade bank hiện tại. Mẫu bao gồm **66 ý trước → 85 ý hiện tại, 30 nhóm đọc trong 13 nút**; hai nút ngắn còn lại không có nhóm. Chọn mẫu theo rủi ro khái niệm mới, quan hệ nhân quả, điều kiện và tổ chức nhóm, không chọn ngẫu nhiên.

| Lớp | Bài / đường dẫn trong bài | Trọng điểm đã kiểm |
| --- | --- | --- |
| 6 | `geo6-b15/topics/3` | Khí áp chuẩn thay cách gọi “trung bình”; giữ cùng độ cao/cách quy đổi và giới hạn mô hình đai áp. |
| 6 | `geo6-b22/topics/2` | Các nhân tố đất tách thành ý cùng cấp; giữ xói mòn và tác động phối hợp. |
| 7 | `geo7-b10/topics/0/subtopics/1` | Nạn đói: nguyên nhân, khả năng tiếp cận, cơ chế xung đột và ứng phó không bị lẫn. |
| 7 | `geo7-b19/topics/2/subtopics/0` | Tách thềm băng/núi băng từ băng lục địa khỏi băng biển; giữ điều kiện tích tụ tuyết. |
| 8 | `geo8-b10/topics/0` | Giải nghĩa đa dạng trong loài/hệ sinh thái trước ví dụ; không đồng nhất số loài với nguồn gen. |
| 8 | `geo8-b07/topics/2` | Định nghĩa sử dụng tổng hợp đứng trước nhu cầu; giữ quan hệ thượng lưu–hạ lưu và nước qua thuỷ điện. |
| 9 | `geo9-b03/topics/1` | Thất nghiệp/thiếu việc làm: giữ tìm việc, sẵn sàng làm, tiêu chí giờ và mẫu số lực lượng lao động. |
| 9 | `geo9-b12/topics/3` | GRDP được giải nghĩa tên; tách cơ cấu khỏi quan hệ tỉ trọng–giá trị, giữ thuế ròng. |
| 10 | `geo10-b07/topics/1/subtopics/1` | Ba loại phong hoá, tại chỗ/di chuyển; nhóm phong hoá, bóc mòn, vận chuyển–bồi tụ có nội dung tương ứng. |
| 10 | `geo10-b29/topics/0` | Trữ lượng có thể thu hồi trong điều kiện kinh tế–kĩ thuật; khác sản lượng trong kì và quặng/kim loại. |
| 10 | `geo10-b37/topics/0` | Cung/cầu đủ sẵn sàng + có khả năng + mức giá + thời kì; nhân tố được đặt sau khái niệm. |
| 11 | `geo11-b16/topics/0/subtopics/1` | Nguồn lực → khác biệt; phụ thuộc thị trường/bất ổn → biến động; đa dạng hoá có điều kiện đầu tư. |
| 11 | `geo11-b25/topics/0` | Bốn hình thức đối ngoại cùng nhóm; thời kì báo cáo riêng; FDI đã bỏ ý bảo đảm lợi ích. |
| 12 | `geo12-b07/topics/0/subtopics/1` | Cơ cấu vàng/già hoá được giải thích, không đồng nhất nhóm tuổi với lực lượng lao động; số liệu và phạm vi tuổi giữ. |
| 12 | `geo12-b22/topics/1/subtopics/1` | Khu/điểm du lịch có tài nguyên và đầu tư, khu có quy hoạch; không chỉ phân biệt lớn–nhỏ. |

Ngoài 15 nút trên, chỉ kiểm tra đúng cụm phục hồi **“sông giàu thuỷ năng”** ở `geo12-b28/topics/1/subtopics/0`; cụm đã có trong body và summary hiện tại. Không tính nút này vào mẫu 15 hoặc coi là đã đọc trọn nút/bài.

## Bằng chứng và kiểm tra cục bộ

- Đã đọc báo cáo năm nhóm biên tập để hiểu phạm vi/lí do, rồi tự đọc nội dung hiện tại và baseline của mẫu; không dùng con số “đã rà 196 bài” của các báo cáo làm kết quả đọc độc lập của tôi.
- Đã đọc các record/excerpt liên quan trong `source-audit/source-audit.json`: C05/C07 về khí áp, C17 về CBD, C19/C20 về trữ lượng và cung/cầu; đọc `source-appendix.json` xác nhận bốn nguồn lớp 10 được gắn vào đúng nút hiện tại.
- Đã đọc trực tiếp các đoạn cache SGK10 dòng 278–310 (đặc biệt 291–293 về ba loại phong hoá), SGK12 quanh dòng 379–400 (cơ cấu tuổi), 1242–1253 (khu/điểm du lịch), cùng nhật ký nguồn liên quan. Bằng chứng này là văn bản cache HTML do auditor truy xuất, không phải kiểm ảnh trang sách hoặc mở lại toàn bộ nguồn trực tuyến.
- Script trên đúng 15 nút: dãy token số trước/sau giữ nguyên ở 15/15; tất cả 13 nút có nhóm đều flatten đúng body; 11 nút vốn có summary đầy đủ vẫn đồng bộ; 9 nút chính có inquiry keyIdeas khớp body; ý dài nhất 40 từ. Chi tiết và body SHA256 tại thời điểm kiểm trong `final-editorial-sample.json` cạnh báo cáo.
- “Dân số vàng” được giải thích định tính trong mẫu; lượt này không xác minh một ngưỡng phân loại thống kê chính thức hoặc thêm ngưỡng mới. Định nghĩa trữ lượng trong bài là khái quát học tập, không phải kết luận một mỏ đáp ứng JORC hay phân hạng trữ lượng dầu khí EIA.

## Giới hạn và thao tác

Không đọc lại toàn bộ 196 bài, không kiểm toàn bộ SGK, không xác minh mới mọi số liệu/địa giới, không chạy trình duyệt hay kiểm âm thanh. Không có kết luận nghiệm thu giáo viên, học sinh hoặc thiết bị. Không chạy bộ test toàn dự án vì root đang tích hợp; các kiểm tra ở đây chỉ là kiểm dữ liệu của mẫu. Không sửa mã nguồn, grade bank, fixture hay baseline; không commit, merge hoặc phát hành. Chỉ ghi hai tệp báo cáo nằm ngoài Git: báo cáo này và `final-editorial-sample.json`.


## Xử lí sau rà cuối

E01 đã được root sửa ở đúng note nguồn `g11-oecd-fdi-u52`, đồng bộ với quan hệ đầu tư lâu dài trong lý thuyết. ID/URL và các số/ngày của note giữ nguyên; delta nằm trong `source-note-corrections.json`. Kiểm thử nguồn và 620 kiểm thử toàn dự án đã đạt sau sửa.
