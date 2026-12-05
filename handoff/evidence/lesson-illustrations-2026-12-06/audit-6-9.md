# Rà soát minh hoạ lớp 6–9

Nguồn: `/workspace/sites/geoeasy`, baseline `ab0f73b`, Sites v91. Chỉ đọc mã và nội dung; chưa tạo/tải ảnh, chưa xác minh giấy phép và không sửa repo.

| Lớp | Bài | Mục/nhánh | visualLearning | Chỉ dữ kiện | Hình tương tác/biểu đồ riêng | Link 3D/bài có 3D |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 6 | 31 | 75/53 | 31 | 19 | 12 | 11/9 |
| 7 | 21 | 58/61 | 21 | 17 | 4 | 1/1 |
| 8 | 14 | 37/40 | 14 | 13 | 1 | 1/1 |
| 9 | 24 | 76/114 | 24 | 23 | 1 | 0/0 |

90/90 bài có `visualLearning`, nhưng 72 spec `evidence` chỉ là bảng/văn bản và trắc nghiệm; 18 spec có hình hoặc đồ thị riêng không đồng nghĩa 18 ảnh. Có 13 link 3D ở 11 bài, tái dùng 4 mô-đun. Không tính poster danh mục hoặc icon. Renderer lý thuyết ở baseline chưa có ảnh.

Chọn 20 hình học tập: 5 cụm ảnh thật và 15 sơ đồ, đặt tại 43 vị trí ở 30 bài. Năm cụm ảnh thật cần metadata và giấy phép từng file. Nguồn học thuật hiện có không cấp quyền dùng ảnh.

| Hình | Ưu tiên | Loại | Vị trí chính |
| --- | --- | --- | --- |
| Núi, đồi, cao nguyên và đồng bằng | P1 | schematic | `geo6-b13-sgk-1` |
| Đá tại chỗ, vật liệu được chuyển đi và bãi bồi | P1 | schematic | `geo6-b11-sgk-1` |
| Từ hơi nước đến mây và mưa | P1 | schematic | `geo6-b16-sgk-2 / nhánh 0 (0-based)` |
| Dòng chính, phụ lưu, chi lưu và lưu vực | P1 | schematic | `geo6-b20-sgk-1 / nhánh 0 (0-based)` |
| Nước trong lỗ rỗng của đất đá | P1 | schematic | `geo6-b20-sgk-2` |
| Ba vận động khác nhau của nước biển | P1 | schematic | `geo6-b21-sgk-3` |
| Các tầng đất và các khoảng rỗng | P1 | schematic | `geo6-b22-sgk-1` |
| Tán rừng và thực vật dưới tán | P1 | photo | `geo6-b24-sgk-1` |
| Xa van và hoang mạc tự nhiên | P1 | photo | `geo6-b25-sgk-1` |
| Rừng lá kim và đài nguyên | P1 | photo | `geo7-b14-sgk-4` |
| Sườn đón gió và sườn khuất gió | P1 | schematic | `geo7-b14-sgk-2` |
| Các đai thực vật trên một sườn An-đét | P2 | schematic | `geo7-b16-sgk-3` |
| Đá vôi và địa hình các-xtơ | P2 | photo | `geo8-b02-sgk-1 / nhánh 3 (0-based)` |
| Rừng ngập mặn ở bờ bùn cửa sông | P1 | photo | `geo8-b02-sgk-2 / nhánh 2 (0-based)` |
| Băng trên lục địa và băng biển | P2 | schematic | `geo6-b20-sgk-3` |
| Phù sa, đê và các nhánh ở châu thổ | P1 | schematic | `geo8-chude-64-sgk-1 / nhánh 0 (0-based)` |
| Dòng vật chất trong chăn nuôi tuần hoàn | P1 | schematic | `geo9-b07-sgk-1 / nhánh 1 (0-based)` |
| Từ thuỷ sản đến sản phẩm chế biến | P1 | schematic | `geo9-b08-sgk-2 / nhánh 2 (0-based)` |
| Phòng ngừa chất thải trong sản xuất | P1 | schematic | `geo9-b08-sgk-3` |
| Đặt hàng trực tuyến và giao hàng | P1 | schematic | `geo9-b10-sgk-2 / nhánh 1 (0-based)` |

JSON đi kèm ghi toàn bộ lessonId/topicId/subtopicIndex, các vị trí tái dùng trực tiếp, brief, chú thích và alt tiếng Việt, đoạn lý thuyết làm bằng chứng cùng sourceIds có thật. Hướng tìm ảnh chưa phải nguồn ảnh hoặc giấy phép đã xác minh.

Hình nằm trong nhánh `unlocked` của đề mục: sau `LessonTheory` ở thân mục hoặc sau `LessonSubsectionContent` ở nhánh. Không hiện hình, chú thích hoặc alt làm lộ kiến thức khi chưa trả lời đúng. Giữ nguyên câu hỏi, gợi ý, đáp án, lời giải, ID, thứ tự/tên đề mục SGK, readingGroups/textbookHierarchy và các hoạt động hiện có.

Không cần thêm ảnh cho các nội dung đã có tương tác tốt: tọa độ, tỉ lệ, la bàn, mùa, cấu tạo Trái Đất, mảng, khí áp/gió mùa, biểu đồ khí hậu, mật độ. Lát cắt An-đét P2 cần đối chiếu lại hình SGK; ảnh các-xtơ Đông Bắc P2 cần đúng địa điểm mới tái dùng ở lớp 9. Không suy thoái hoá đất, xu thế khí hậu hoặc độ phì từ một ảnh.

Kiểm tra đã làm: đọc nguồn; nạp 90 VisualLessonSpec bằng tsx; đếm bảng, dữ kiện và link 3D; xác nhận từng target và sourceId trong bốn bank lớp 6–9. Không chạy test/build vì không sửa ứng dụng. Không ghi nghiệm thu giáo viên/thiết bị hoặc chuyển trạng thái `in_review`.
