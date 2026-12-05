# Rà soát minh hoạ THPT lớp 10–12

Mốc đọc: `ab0f73b807228dcdff04cc75344f0d42f1537d1c`; phạm vi chỉ đọc, không tải ảnh, sửa repo, commit hoặc phát hành.

Đã kiểm kê **106 bài** (40 lớp 10, 31 lớp 11, 35 lớp 12), đủ 106 visual. Có **103 hoạt động evidence** chủ yếu bằng bảng/dữ kiện; ba loại còn lại là bản đồ phương pháp, chuỗi sản xuất và cơ cấu ngành. **14 bài** có liên kết 3D. Các mô hình đã phủ nhiều cơ chế tự nhiên; thiếu rõ nhất là ảnh quan sát vật liệu, thực địa và hoạt động sản xuất.

Tuyển chọn **15 hình**, 12 P1 và 3 P2, gắn 36 vị trí ở 23 bài. Đây là đề xuất nguồn ảnh, không khẳng định đã có giấy phép hay nghiệm thu học thuật.

## Nguyên tắc triển khai

- Giữ IDs/tên/thứ tự/phân cấp SGK và textbookHierarchy; không tạo gate mới.
- Đặt hình trong nội dung đã mở của đúng topic/subtopic; không tiết lộ qua preview/audio trước gate.
- Không sửa câu hỏi/choices/answers/explanations/hints/preparation, bank thi hay source hiện có trong bước triển khai ảnh.
- Không tự nâng phê duyệt nội dung/minh hoạ/calibration; ảnh mới vẫn chờ giáo viên duyệt.
- Mỗi asset cần trang nguồn, tác giả, thời gian/địa điểm khi biết, giấy phép và attribution; không suy giấy phép từ tên cơ quan.
- Caption/alt trong audit là dự thảo sư phạm, phải đối chiếu ảnh thật rồi viết đúng điều nhìn thấy.
- Ưu tiên ảnh thật/ảnh vệ tinh có metadata. Hình tạo mới chỉ dùng cho chú giải hoặc sơ đồ giản lược ghi rõ quy ước; không dựng ảnh thực địa giả.

## Danh sách tuyển chọn

### 1. Ba mẫu đá quan sát được kết cấu — P1

Mã: `thpt-rock-samples` · dạng `photo_triptych`.

**Giá trị học:** Bảng hiện có phân loại theo quá trình giả định; 3D cấu tạo Trái Đất không cho học sinh quan sát vật liệu đá.

**Yêu cầu ảnh:** Ba ảnh mẫu granit, sa thạch, đá hoa được cơ quan chuyên môn xác định; thấy hạt/kết cấu, có thước hoặc kích thước mẫu do nguồn cung cấp. Không tự tạo thước.

**Đích gắn chính xác:**

- `geo10-b04` → `geo10-b04-sgk-3`. Căn cứ hiện có: `g10-sgk-u38`, `g10-mineral-u38`, `g10-igneous-u38`, `g10-sedimentary-u38`, `g10-metamorphic-u38`.

**Chú thích dự thảo:** Granit, sa thạch và đá hoa là các ví dụ của ba nhóm đá. Quan sát kết cấu giúp mô tả mẫu; phân loại theo nguồn gốc vẫn cần thông tin về quá trình hình thành.

**Alt dự thảo:** Ba mẫu đá có nhãn: granit có hạt khoáng, sa thạch có cấu tạo hạt, đá hoa có kết cấu kết tinh.

**Quan sát:** Chỉ ra chi tiết em quan sát được và thông tin nguồn cần thêm để phân loại theo nguồn gốc.

**Giới hạn:** Không dạy nhận dạng chắc chắn mọi đá chỉ qua màu hoặc một bức ảnh. Không thay bằng ba khối đá do AI tạo.

**Tìm nguồn:** USGS/bảo tàng địa chất hoặc Commons có tên mẫu và giấy phép rõ; tra từng ảnh, không suy toàn bộ ảnh trên website là tự do.

### 2. Nếp uốn ở vách đá ngoài thực địa — P2

Mã: `thpt-folded-outcrop` · dạng `field_photo`.

**Giá trị học:** 3D kiến tạo đã giải thích nén ép và uốn nếp; còn thiếu bước nhận ra dấu hiệu của mô hình trong vách lộ thật.

**Yêu cầu ảnh:** Vách lộ nhiều lớp đá liên tục, uốn cong rõ; hồ sơ địa chất xác nhận là nếp uốn. Có vật chuẩn kích thước nếu nguồn cung cấp.

**Đích gắn chính xác:**

- `geo10-b07` → `geo10-b07-sgk-1` / subtopicIndex 1 (b) Tác động). Căn cứ hiện có: `g10-sgk-u39`.

**Chú thích dự thảo:** Các lớp đá liên tục uốn cong là dấu hiệu biến dạng có thể quan sát ở vách lộ. Ảnh không cho biết trực tiếp tốc độ hay toàn bộ lịch sử nâng núi.

**Alt dự thảo:** Vách đá có nhiều lớp sáng tối liên tục, uốn cong thành nếp rõ rệt.

**Quan sát:** Tìm hai lớp đá liên tục và lần theo đường cong của chúng.

**Giới hạn:** Không suy tuổi, tốc độ, lực nén, quá trình nâng núi chỉ từ hình dạng ảnh; không thêm sơ đồ kiến tạo trùng 3D.

**Tìm nguồn:** USGS/NPS/cơ quan khảo sát địa chất; cần chú thích xác nhận cấu trúc và quyền ảnh.

### 3. Bờ xói và bãi bồi trong cùng khúc sông — P1

Mã: `thpt-river-erosion-deposition` · dạng `field_photo`.

**Giá trị học:** Hoạt động hiện tại có bốn ghi chép chữ; 3D mảng không phủ ngoại lực. Cần dấu hiệu thực tế của bóc mòn và bồi tụ trong cùng hệ thống.

**Yêu cầu ảnh:** Ảnh trên cao một khúc uốn thấy bờ ngoài bị khoét và bãi cát/sỏi phía trong. Ghi chú trên ảnh chỉ vào dấu hiệu nhìn thấy, không vẽ mũi tên dòng chảy nếu nguồn không xác nhận.

**Đích gắn chính xác:**

- `geo10-b07` → `geo10-b07-sgk-2` / subtopicIndex 1 (b) Tác động). Căn cứ hiện có: `g10-sgk-u39`, `g10-erosion`.

**Chú thích dự thảo:** Ở khúc uốn này, bờ ngoài có dấu hiệu bị xói, còn vật liệu tích tụ thành bãi ở bờ trong. Bóc mòn và bồi tụ có thể diễn ra ở các vị trí khác nhau trong cùng hệ thống sông.

**Alt dự thảo:** Khúc sông uốn cong; bờ ngoài dốc bị khoét, đối diện là bãi cát hoặc sỏi thấp ở phía trong khúc uốn.

**Quan sát:** Chỉ vào nơi vật liệu bị lấy đi và nơi vật liệu tích tụ; nêu dấu hiệu trong ảnh.

**Giới hạn:** Không suy tốc độ xói bồi, nguyên nhân mất rừng hay lịch sử dịch chuyển sông từ một ảnh.

**Tìm nguồn:** NPS/USGS/Commons ảnh thực địa khúc uốn có mô tả bờ xói–bãi bồi; ưu tiên ảnh không che khuất hai bờ.

### 4. Phẫu diện đất từ mặt đất xuống vật liệu phong hoá — P1

Mã: `thpt-soil-profile` · dạng `field_photo`.

**Giá trị học:** 3D Các quyển chỉ phân biệt đất với đá; bảng hiện tại so sánh che phủ và lượng đất mất, chưa thể hiện phẫu diện.

**Yêu cầu ảnh:** Mặt cắt đất thực, có thước và hồ sơ địa điểm; thấy đất mặt và vật liệu phong hoá. Nhãn mô tả theo nguồn, không áp mọi tầng O/A/B/C cho mọi đất.

**Đích gắn chính xác:**

- `geo10-b14` → `geo10-b14-sgk-1`. Căn cứ hiện có: `g10-sgk-u41`, `g10-soil`.
- `geo10-b14` → `geo10-b14-sgk-2`. Căn cứ hiện có: `g10-sgk-u41`, `g10-soil`, `g10-land`.

**Chú thích dự thảo:** Mặt cắt cho thấy đất phát triển ở phần trên của vật liệu phong hoá. Các tầng khác nhau về màu và thành phần; màu sẫm riêng lẻ chưa đủ để kết luận toàn bộ độ phì.

**Alt dự thảo:** Mặt cắt đất có thước tỉ lệ; lớp đất mặt sẫm màu nằm trên các lớp sáng hơn và vật liệu phong hoá phía dưới.

**Quan sát:** Phân biệt đất mặt với vật liệu phong hoá ở dưới bằng các dấu hiệu quan sát được.

**Giới hạn:** Không suy toàn bộ độ phì từ màu. Chưa gắn lớp 12 về feralit nếu nguồn chưa xác nhận loại đất và điều kiện hình thành.

**Tìm nguồn:** FAO/USDA NRCS/Commons có hồ sơ phẫu diện, thước, địa điểm và giấy phép từng ảnh.

### 5. Ruộng lúa nước và cơ giới hoá thu hoạch — P1

Mã: `thpt-vietnam-rice` · dạng `field_photo`.

**Giá trị học:** Các bài có bảng sản lượng, năng suất nhưng chưa có dấu hiệu thực địa để gắn lúa gạo với mặt nước, đồng bằng và kĩ thuật sản xuất.

**Yêu cầu ảnh:** Ảnh thực tại Đồng bằng sông Cửu Long, thấy ruộng lúa, bờ/kênh và máy thu hoạch hoặc quy trình canh tác. Hồ sơ ghi địa điểm/ngày; chỉ chọn cảnh thấy các chi tiết được nêu.

**Đích gắn chính xác:**

- `geo10-b24` → `geo10-b24-sgk-1` / subtopicIndex 2 (c) Sự phân bố của một số cây trồng chính). Căn cứ hiện có: `g10-sgk-u43`.
- `geo11-b12` → `geo11-b12-sgk2-t2` / subtopicIndex 0 (1. Nông nghiệp, lâm nghiệp và thuỷ sản). Căn cứ hiện có: `g11-sgk-u49`.
- `geo12-b12` → `geo12-b12-sgk2-t3` / subtopicIndex 0 (1. Trồng trọt). Căn cứ hiện có: `g12-sgk`, `g12-sgk-u58`, `g12-yield-method-u58`.
- `geo12-b31` → `geo12-b31-sgk2-t3` / subtopicIndex 1 (2. Tình hình phát triển). Căn cứ hiện có: `g12-sgk-u62`, `g12-yield-method-u58`.

**Chú thích dự thảo:** Ruộng lúa và hoạt động thu hoạch ở Đồng bằng sông Cửu Long là một ví dụ nông nghiệp nhiệt đới của Việt Nam và Đông Nam Á. Tổ chức nước, giống và kĩ thuật cùng ảnh hưởng kết quả sản xuất.

**Alt dự thảo:** Ruộng lúa tại Đồng bằng sông Cửu Long, có máy thu hoạch và các bờ ruộng hoặc kênh nước.

**Quan sát:** Tìm dấu hiệu của điều kiện tự nhiên và dấu hiệu của kĩ thuật sản xuất trong cùng ảnh.

**Giới hạn:** Ảnh không chứng minh năng suất, số vụ, sản lượng hay tỉ trọng của vùng. Chỉ dùng khi xác nhận vị trí thuộc Đồng bằng sông Cửu Long, không thay bằng ruộng bậc thang.

**Tìm nguồn:** Commons/IRRI có ảnh Việt Nam và quyền rõ. Chọn cảnh ruộng đồng bằng, không cần gương mặt nhận diện.

### 6. Cà phê ở cao nguyên: hàng cây và quản lí nước — P1

Mã: `thpt-central-highlands-coffee` · dạng `field_photo`.

**Giá trị học:** Cây công nghiệp lâu năm đang được học qua chữ/bảng; ảnh có thể cho thấy cây thật và cách tổ chức trồng trên cao nguyên.

**Yêu cầu ảnh:** Ảnh vườn cà phê có hồ sơ xác nhận Tây Nguyên, giống nếu biết; ưu tiên thấy hàng cây, đất che phủ hoặc tưới tiết kiệm, không ghép mọi chi tiết nếu ảnh không có.

**Đích gắn chính xác:**

- `geo11-b12` → `geo11-b12-sgk2-t2` / subtopicIndex 0 (1. Nông nghiệp, lâm nghiệp và thuỷ sản). Căn cứ hiện có: `g11-sgk-u49`.
- `geo12-b12` → `geo12-b12-sgk2-t3` / subtopicIndex 0 (1. Trồng trọt). Căn cứ hiện có: `g12-sgk`, `g12-sgk-u58`, `g12-yield-method-u58`.
- `geo12-b28` → `geo12-b28-sgk2-t3` / subtopicIndex 5 (6. Phát triển cây công nghiệp lâu năm). Căn cứ hiện có: `g12-sgk`, `g12-sgk-u61b`.

**Chú thích dự thảo:** Vườn cà phê ở Tây Nguyên minh hoạ cây công nghiệp lâu năm của vùng cao nguyên. Nâng chất lượng cần giống, chăm sóc, chế biến và thị trường; mùa khô còn đặt ra yêu cầu sử dụng nước hợp lí.

**Alt dự thảo:** Vườn cà phê ở Tây Nguyên có các hàng cây mang lá và quả; mặt đất giữa các hàng cây nhìn thấy rõ.

**Quan sát:** Phân biệt dấu hiệu nhìn thấy của vườn cây lâu năm với điều kiện cần tra thêm như đất, độ cao và nước.

**Giới hạn:** Không suy loại đất badan, Robusta/Arabica, độ cao, năng suất hay lượng nước chỉ qua ảnh; dùng thông tin hồ sơ nguồn nếu nêu.

**Tìm nguồn:** Commons/nguồn nghiên cứu nông nghiệp có ảnh Tây Nguyên và giấy phép rõ. Không dùng ảnh đồn điền nước khác như ảnh địa phương.

### 7. Công nghệ theo dõi và điều khiển trong nhà trồng — P1

Mã: `thpt-monitored-greenhouse` · dạng `field_photo`.

**Giá trị học:** Hoạt động hiện tại phân biệt hình thức bằng liên kết; thiếu ví dụ nhìn thấy công nghệ cụ thể và phân biệt cơ sở sản xuất với toàn khu.

**Yêu cầu ảnh:** Ảnh trong một khu nông nghiệp công nghệ cao Việt Nam được hồ sơ xác nhận; thấy thiết bị cảm biến/điều khiển và hệ tưới. Cần chú thích giải thích thiết bị bằng nguồn, không gọi mọi nhà kính là khu công nghệ cao.

**Đích gắn chính xác:**

- `geo10-b26` → `geo10-b26-sgk-2` / subtopicIndex 0 (a) Một số vấn đề phát triển nền nông nghiệp hiện đại trên thế giới). Căn cứ hiện có: `g10-sgk-u43`.
- `geo12-b12` → `geo12-b12-sgk2-t4`. Căn cứ hiện có: `g12-sgk`, `g12-sgk-u58`.
- `geo12-b14` → `geo12-b14-sgk2-t2`. Căn cứ hiện có: `g12-sgk`, `g12-sgk-u58`.

**Chú thích dự thảo:** Cảm biến và hệ tưới điều khiển hỗ trợ theo dõi, quản lí sản xuất. Đây là một hạng mục trong khu nông nghiệp công nghệ cao; chức năng nghiên cứu và chuyển giao của toàn khu cần được tìm hiểu thêm.

**Alt dự thảo:** Bên trong nhà trồng có cây theo hàng, đường ống tưới và thiết bị cảm biến hoặc bộ điều khiển được chỉ rõ.

**Quan sát:** Chỉ ra thiết bị giúp theo dõi hay điều khiển; nêu một dữ kiện cần thêm để đánh giá hiệu quả.

**Giới hạn:** Ảnh nhà kính đơn thuần không chứng minh công nghệ cao, hiệu quả, sản phẩm sạch hoặc địa vị pháp lí của khu. Chỉ triển khai target lớp 12 B14 nếu có hồ sơ khu.

**Tìm nguồn:** Đơn vị nghiên cứu/khu nông nghiệp công nghệ cao cho phép dùng ảnh, hoặc Commons. Cần xác định chức năng thiết bị và giấy phép; ảnh báo chí không mặc nhiên được phép tái sử dụng.

### 8. Khai thác và nuôi trồng thuỷ sản là hai hoạt động — P1

Mã: `thpt-fisheries-two-activities` · dạng `photo_pair`.

**Giá trị học:** Bảng hiện có tách hai loại sản lượng nhưng học sinh chưa quan sát được sự khác nhau trong hoạt động sản xuất.

**Yêu cầu ảnh:** Ghép hai ảnh Việt Nam: thu sản phẩm từ nguồn tự nhiên bằng tàu/lưới và ao nuôi tôm có thả giống, quản lí. Mỗi ô có địa điểm/ngày và nhãn riêng; hồ sơ phải xác nhận hoạt động.

**Đích gắn chính xác:**

- `geo10-b25` → `geo10-b25-sgk-2` / subtopicIndex 2 (c) Hoạt động khai thác và nuôi trồng thuỷ sản). Căn cứ hiện có: `g10-sgk-u43`.
- `geo11-b12` → `geo11-b12-sgk2-t2` / subtopicIndex 0 (1. Nông nghiệp, lâm nghiệp và thuỷ sản). Căn cứ hiện có: `g11-sgk-u49`.
- `geo12-b13` → `geo12-b13-sgk2-t2` / subtopicIndex 1 (2. Tình hình phát triển và phân bố ngành thuỷ sản). Căn cứ hiện có: `g12-sgk`, `g12-sgk-u58`.

**Chú thích dự thảo:** Khai thác thuỷ sản thu sản phẩm từ nguồn tự nhiên; nuôi trồng có thả giống, chăm sóc và quản lí. Cả hai đều cần bảo quản, kiểm soát môi trường và bảo vệ nguồn lợi.

**Alt dự thảo:** Hai ảnh: tàu hoặc lưới thuỷ sản ngoài tự nhiên; ao nuôi tôm có bờ bao và thiết bị quản lí nước.

**Quan sát:** Ảnh nào là khai thác, ảnh nào là nuôi trồng; đặc điểm nào cần thông tin nguồn để xác nhận?

**Giới hạn:** Không suy mức thâm canh, sản lượng, bền vững hay chất lượng nước từ quạt nước/bờ ao; không dùng tàu vận chuyển như tàu khai thác.

**Tìm nguồn:** Commons/FAO có giấy phép riêng hoặc đơn vị nghiên cứu thuỷ sản cấp quyền. Hai ảnh cần metadata độc lập.

### 9. Rừng tự nhiên và rừng trồng: quan sát cấu trúc — P1

Mã: `thpt-natural-planted-forest` · dạng `photo_pair`.

**Giá trị học:** Bảng đã cảnh báo diện tích tăng không đồng nghĩa chất lượng tăng; cần đối chiếu dấu hiệu cấu trúc để hiểu vì sao hai loại rừng không thay thế hoàn toàn.

**Yêu cầu ảnh:** Ảnh rừng tự nhiên và rừng trồng tại Việt Nam, góc nhìn đủ thấy cấu trúc tầng/hàng cây. Phân loại dựa hồ sơ, không dựa cảm giác cây thẳng hay rậm.

**Đích gắn chính xác:**

- `geo10-b25` → `geo10-b25-sgk-1` / subtopicIndex 2 (c) Hoạt động trồng rừng và khai thác rừng). Căn cứ hiện có: `g10-sgk-u43`.
- `geo11-b11` → `geo11-b11-sgk2-t2` / subtopicIndex 3 (4. Sinh vật). Căn cứ hiện có: `g11-sgk-u49`.
- `geo12-b05` → `geo12-b05-sgk2-t1` / subtopicIndex 1 (2. Tài nguyên sinh vật). Căn cứ hiện có: `g12-sgk-u56`.
- `geo12-b13` → `geo12-b13-sgk2-t1` / subtopicIndex 0 (1. Thế mạnh và hạn chế đối với phát triển lâm nghiệp). Căn cứ hiện có: `g12-sgk`, `g12-sgk-u58`.

**Chú thích dự thảo:** Hai khu rừng có cấu trúc khác nhau theo hồ sơ nguồn. Rừng trồng cung cấp sản phẩm nhưng không thay thế toàn bộ giá trị sinh thái của rừng tự nhiên; ảnh chỉ cho thấy một phần cấu trúc của từng nơi.

**Alt dự thảo:** Hai ảnh rừng có nhãn nguồn: rừng tự nhiên với nhiều lớp cây; rừng trồng có các hàng cây tương đối đồng đều.

**Quan sát:** Mô tả hai khác biệt nhìn thấy; nêu một chỉ tiêu sinh thái không thể đọc trực tiếp từ ảnh.

**Giới hạn:** Không đếm đa dạng loài, lượng các-bon hay đánh giá chất lượng toàn khu chỉ từ ảnh; không dùng ảnh trước–sau giả định.

**Tìm nguồn:** Commons/cơ quan lâm nghiệp/nghiên cứu có hồ sơ loại rừng và quyền từng ảnh; chọn cùng vùng khí hậu nếu so trực quan.

### 10. Mỏ than lộ thiên: tầng khai thác và vận chuyển — P1

Mã: `thpt-quang-ninh-coal` · dạng `field_photo`.

**Giá trị học:** Hoạt động ngành than chưa có ảnh phân biệt không gian khai thác với nhà máy sử dụng than; ảnh cho thấy quy mô tổ chức của mỏ.

**Yêu cầu ảnh:** Ảnh mỏ than lộ thiên Quảng Ninh, thấy tầng khai thác, đường vận chuyển và thiết bị, có hồ sơ xác nhận loại mỏ. Không thay bằng mỏ đá hoặc quặng khác.

**Đích gắn chính xác:**

- `geo10-b29` → `geo10-b29-sgk-1` / subtopicIndex 0 (a) Công nghiệp khai thác than). Căn cứ hiện có: `g10-sgk-u44`.
- `geo12-b17` → `geo12-b17-sgk2-t1` / subtopicIndex 0 (1. Công nghiệp khai thác than). Căn cứ hiện có: `g12-sgk-u59`.

**Chú thích dự thảo:** Các tầng khai thác và đường vận chuyển tại mỏ than lộ thiên cho thấy hoạt động lấy tài nguyên từ lòng đất. Khai thác cần công nghệ, an toàn, kiểm soát bụi, nước thải và phục hồi môi trường.

**Alt dự thảo:** Mỏ than lộ thiên ở Quảng Ninh có nhiều tầng khai thác và đường vận chuyển nối giữa các tầng.

**Quan sát:** Chỉ ra nơi khai thác và tuyến vận chuyển; phân biệt việc nhìn thấy mỏ với biết sản lượng.

**Giới hạn:** Không suy trữ lượng, sản lượng, độ sâu hay mức ô nhiễm từ ảnh; không gọi mọi hố mỏ là than.

**Tìm nguồn:** Commons hoặc đơn vị khai thác cho phép dùng; xác nhận mỏ, địa điểm và giấy phép. Ảnh doanh nghiệp cần quyền cụ thể.

### 11. Hai nguồn phát điện tái tạo trong thực tế — P2

Mã: `thpt-wind-solar-electricity` · dạng `photo_pair`.

**Giá trị học:** Bảng điện lực tập trung phân biệt MW/kWh; ảnh có thể giúp nhận dạng thiết bị và không gian sử dụng, nhưng không thay được dữ kiện điện lượng.

**Yêu cầu ảnh:** Hai ảnh nhà máy điện gió và điện mặt trời tại Việt Nam, thấy turbine/panel và kết nối hạ tầng. Mỗi ô địa điểm/ngày riêng; không dựng turbine thành biểu tượng vô tỉ lệ.

**Đích gắn chính xác:**

- `geo10-b31` → `geo10-b31-sgk-2`. Căn cứ hiện có: `g10-sgk-u44`, `g10-eia-storage-u44`.
- `geo12-b17` → `geo12-b17-sgk2-t2`. Căn cứ hiện có: `g12-sgk-u59`, `g12-evn-u59`.

**Chú thích dự thảo:** Tua-bin gió và tấm quang điện sử dụng nguồn năng lượng được bổ sung tự nhiên. Sản lượng phát còn phụ thuộc điều kiện gió, nắng, vận hành và khả năng tiếp nhận của hệ thống điện.

**Alt dự thảo:** Hai ảnh: hàng tua-bin điện gió và dãy tấm pin quang điện tại các cơ sở phát điện ở Việt Nam.

**Quan sát:** Xác định thiết bị của mỗi nguồn phát; giải thích vì sao chỉ ảnh không cho biết nguồn nào phát nhiều điện hơn.

**Giới hạn:** Không suy MW, kWh, hệ số sử dụng, điện nền hay mức phát thải vòng đời từ diện tích trong ảnh.

**Tìm nguồn:** Commons/đơn vị điện lực có ảnh và quyền rõ; ghi ngày chụp và trạng thái vận hành nếu dùng.

### 12. Một công đoạn trong dây chuyền điện tử — P2

Mã: `thpt-electronics-assembly` · dạng `field_photo`.

**Giá trị học:** Sơ đồ chuỗi sản xuất lớp 11 B2 đã giải thích liên kết công đoạn; thiếu hình thực của một khâu cụ thể để tránh đồng nhất lắp ráp với làm chủ cả công nghệ.

**Yêu cầu ảnh:** Ảnh cơ sở điện tử ở Việt Nam có hồ sơ giải thích thao tác đang làm: lắp ráp/kiểm tra linh kiện. Thấy sản phẩm, thiết bị và tổ chức công đoạn, không cần nhận diện người.

**Đích gắn chính xác:**

- `geo10-b29` → `geo10-b29-sgk-3`. Căn cứ hiện có: `g10-sgk-u44`.
- `geo11-b12` → `geo11-b12-sgk2-t2` / subtopicIndex 1 (2. Công nghiệp). Căn cứ hiện có: `g11-sgk-u49`.
- `geo12-b17` → `geo12-b17-sgk2-t3`. Căn cứ hiện có: `g12-sgk-u59`.

**Chú thích dự thảo:** Ảnh cho thấy một công đoạn lắp ráp hoặc kiểm tra sản phẩm điện tử tại Việt Nam. Thiết kế, chế tạo linh kiện, phần mềm và lắp ráp là các khâu khác nhau trong chuỗi sản xuất.

**Alt dự thảo:** Dây chuyền điện tử có bàn thao tác, thiết bị và các linh kiện hoặc sản phẩm đang được lắp ráp, kiểm tra.

**Quan sát:** Xác định công đoạn ảnh thể hiện theo chú thích; nêu hai công đoạn khác không thể thấy từ ảnh này.

**Giới hạn:** Không suy năng suất, mức tự động hoá toàn nhà máy hay quyền làm chủ công nghệ chỉ từ cảnh dây chuyền.

**Tìm nguồn:** Commons/nguồn doanh nghiệp hoặc nghiên cứu cấp quyền tái sử dụng. Ưu tiên ảnh xác nhận công đoạn, không dùng ảnh xưởng bất kỳ.

### 13. Container nối tàu biển, bãi và đường vận chuyển — P1

Mã: `thpt-container-port` · dạng `field_photo`.

**Giá trị học:** Bảng vận tải luyện đơn vị, chưa cho thấy cách một đầu mối nối chặng biển với hậu phương; hình cảng có thể chỉ rõ thiết bị và container.

**Yêu cầu ảnh:** Ảnh cảng container Việt Nam góc cao, đồng thời thấy tàu, cẩu, bãi và đường/xe nối cảng. Chọn ảnh trong đó các chi tiết thật sự có thể quan sát.

**Đích gắn chính xác:**

- `geo10-b34` → `geo10-b34-sgk-3` / subtopicIndex 3 (d) Đường biển). Căn cứ hiện có: `g10-sgk-u45`.
- `geo11-b12` → `geo11-b12-sgk2-t2` / subtopicIndex 2 (3. Dịch vụ). Căn cứ hiện có: `g11-sgk-u49`.
- `geo12-b21` → `geo12-b21-sgk2-t1` / subtopicIndex 3 (4. Đường biển). Căn cứ hiện có: `g12-sgk`, `g12-sgk-u60`.

**Chú thích dự thảo:** Tàu, cẩu và bãi container là các bộ phận của đầu mối vận tải biển. Container theo quy cách thống nhất giúp nối các chặng; hiệu quả của cảng còn phụ thuộc kết nối với nơi sản xuất và tiêu thụ.

**Alt dự thảo:** Cảng container ở Việt Nam có tàu hàng bên cầu cảng, cẩu xếp dỡ, bãi container và tuyến xe vận chuyển.

**Quan sát:** Lần theo một container từ tàu qua bãi đến phương tiện nối cảng; nêu kết nối ngoài ảnh cần tìm thêm.

**Giới hạn:** Không suy sản lượng thông qua, giá trị thương mại hay toàn bộ mạng hậu phương chỉ từ cảnh cảng; không dùng ảnh Singapore như ảnh Việt Nam.

**Tìm nguồn:** Commons/cảng hoặc cơ quan hàng hải cấp quyền; cần tên cảng, ngày và giấy phép. Ảnh Việt Nam đồng thời là ví dụ Đông Nam Á hợp phạm vi lớp 11.

### 14. Hai ảnh cùng phạm vi cho thấy không gian xây dựng mở rộng — P1

Mã: `thpt-urban-growth-observation` · dạng `satellite_pair`.

**Giá trị học:** Hoạt động hiện có tính tỉ lệ thành thị; còn thiếu việc phân biệt dấu vết mở rộng xây dựng với tỉ lệ dân thành thị.

**Yêu cầu ảnh:** Cặp ảnh quan sát Trái Đất tại cùng khu vực đô thị Việt Nam, hai ngày có hồ sơ, cùng khung, hướng, thang đo, mùa và cách phối màu gần tương đương. Giữ tên cảm biến và chú giải nếu giả màu.

**Đích gắn chính xác:**

- `geo10-b20` → `geo10-b20-sgk-2` / subtopicIndex 0 (a) Khái niệm). Căn cứ hiện có: `g10-sgk-u42`, `g10-urban`.
- `geo12-b09` → `geo12-b09-sgk2-t1`. Căn cứ hiện có: `g12-sgk`, `g12-sgk-u57`.

**Chú thích dự thảo:** Hai ảnh cùng phạm vi cho thấy thay đổi của bề mặt xây dựng giữa hai thời điểm. Mở rộng không gian xây dựng là một dấu hiệu cần đối chiếu khi học đô thị hoá; ảnh không cho biết trực tiếp tỉ lệ dân thành thị.

**Alt dự thảo:** Hai ảnh vệ tinh cùng phạm vi một đô thị Việt Nam ở hai thời điểm, khu xây dựng ở ảnh sau mở rộng hơn ảnh trước.

**Quan sát:** Khoanh vùng xây dựng thay đổi; giải thích vì sao vẫn cần số dân và tiêu chí đô thị để tính tỉ lệ thành thị.

**Giới hạn:** Chỉ dùng khi thay đổi nhìn thấy và metadata cho phép so sánh. Không suy số dân, tỉ lệ thành thị, địa giới hành chính hoặc mọi nguyên nhân từ màu ảnh.

**Tìm nguồn:** NASA Earth Observatory/USGS Landsat có cặp ảnh đô thị Việt Nam; kiểm credit riêng, dữ liệu, ngày, scale và quyền; không dùng ảnh AI hoặc hai góc nhìn khác làm trước–sau.

### 15. Ruộng tưới dạng tròn giữa vùng khô hạn Tây Nam Á — P1

Mã: `thpt-arid-irrigation` · dạng `satellite_photo`.

**Giá trị học:** Bảng hiện tại nêu vốn tưới và cân đối nước; ảnh vệ tinh cho thấy dấu vết tổ chức tưới trong nền cảnh khô hạn, phù hợp bài khu vực.

**Yêu cầu ảnh:** Ảnh NASA/USGS được xác nhận ở A-rập Xê-út hoặc nước Tây Nam Á, có ô canh tác tròn và nền khô hạn. Ghi ngày, vị trí, scale; nhãn cơ chế tưới chỉ lấy từ hồ sơ.

**Đích gắn chính xác:**

- `geo11-b15` → `geo11-b15-sgk2-t2` / subtopicIndex 2 (3. Sông, hồ). Căn cứ hiện có: `g11-sgk-u50`.
- `geo11-b16` → `geo11-b16-sgk2-t2` / subtopicIndex 0 (1. Nông nghiệp). Căn cứ hiện có: `g11-sgk-u50`.

**Chú thích dự thảo:** Các ô canh tác tròn ở vùng khô hạn được tạo bởi hệ tưới quay quanh trục theo hồ sơ ảnh. Mở rộng diện tích tưới vẫn cần cân đối nguồn nước, năng lượng và chi phí; hình dạng xanh không chứng minh sử dụng nước bền vững.

**Alt dự thảo:** Ảnh vệ tinh vùng khô hạn Tây Nam Á có nhiều ô canh tác tròn màu xanh nằm giữa nền đất trống sáng màu.

**Quan sát:** Nhận ra dấu vết tưới và nền cảnh khô hạn; nêu dữ kiện cần thêm trước khi quyết định mở rộng canh tác.

**Giới hạn:** Không suy lượng nước ngầm, tốc độ cạn nước, năng suất hoặc tính bền vững chỉ từ màu xanh. Phải xác nhận công nghệ và nguồn nước nếu nêu chúng.

**Tìm nguồn:** NASA Earth Observatory/USGS ảnh center-pivot tại Saudi Arabia có caption khoa học, ngày và credit; không lấy ảnh tưới ở Hoa Kỳ để gọi Tây Nam Á.

## Phạm vi giữ nguyên

- Không thêm hình cho các bài tính chỉ tiêu, báo cáo và tổ chức quốc tế chỉ để đủ số lượng.
- Không dùng cảnh đẹp du lịch hoặc skyline chung thay phân tích đô thị.
- Chưa thêm sơ đồ phân biệt khu công nghiệp/khu công nghệ cao: chức năng/pháp lí không thể kết luận từ ảnh nhà xưởng; hoạt động evidence hiện tại đã xử lí quan hệ này.
- Nếu không tìm được ảnh đủ quyền hoặc đủ thông tin, bỏ ứng viên đó hoặc giữ trạng thái pending; không dùng ảnh không rõ nguồn.

File JSON kèm căn cứ nguyên văn từng node, source metadata hiện có, visual/3D tại từng đích và quyết định cho đủ 106 bài. Caption/alt phải chốt lại theo ảnh thực sau khi tuyển nguồn.
