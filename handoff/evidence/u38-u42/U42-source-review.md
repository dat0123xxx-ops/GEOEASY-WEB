# U42 — nghiên cứu và bản thảo Bài 19–23 lớp 10

Phạm vi chỉ nghiên cứu/biên soạn ngoài checkout. Không sửa mã ứng dụng, không phát hành. Bản thảo ở `U42-draft.json`; root tiếp nhận, rà soát và áp dụng. Ngày đối chiếu 16/11/2026.

Đã **xem trực tiếp đủ 14 ảnh SGK tr.55–68** bằng view_image từ bản sách học sinh Địa lí10 Kết nối tri thức trên OLM. Danh sách URL từng ảnh trong `evidence.urls` của JSON. Không chỉ dùng trang lời giải; không đưa ảnh vào source hoặc web. Các lời giải/nội dung là diễn giải mới cho học sinh, không chép đoạn sách.

## Cấu trúc đã đối chiếu

- B19 tr.55–59: ba mục Quy mô dân số; Gia tăng dân số; Cơ cấu dân số. Mục2 có a tự nhiên/b cơ học/c thực tế/d các nhân tố tác động đến gia tăng dân số. Mục3 có a sinh học/b xã hội. Giữ ID/thứ tự/3mục và số nhánh4/2; hoàn chỉnh nhãn2d. Các gạch dưới sinh học (giới/tuổi) và xã hội (văn hoá/lao động) được diễn giải đầy đủ trong body/summary cùng cấp sẵn có.
- B20 tr.60–62: hai mục Phân bố dân cư/Đô thị hoá. Mục1 có2 nhánh,mục2 có3. Hoàn chỉnh nhãn1b,2b,2c đang rút gọn; không thêm/sửa thứ tự nhánh. Bản đồ hình20 ghi năm2020; bảng20.2 là cơ cấu thành thị/nông thôn1950,1970,2000,2020.
- B21 tr.63–64: ba mục Khái niệm/Phân loại/Vai trò nguồn lực. Sơ đồ2 tiêu chí là nguồn gốc và phạm vi; các nhóm sơ đồ được diễn giải bằng đoạn,không giả là nhánh a/b in trong sách.
- B22 tr.65–66: hai mục Cơ cấu kinh tế/GDP vàGNI; mục1 có a khái niệm/b phân loại. Ba cách cơ cấu ngành,thành phần,lãnh thổ đầy đủ. Không đồng nhất ba tiêu chí.
- B23 tr.67–68: ba mục Vai trò/Đặc điểm/Nhân tố ảnh hưởng tới sự phát triển và phân bố. Nhóm Tự nhiên và Kinh tế–xã hội là hai cột sơ đồ; diễn giải đủ các nhân tố bằng hai đoạn thay vì phát sinh nhãn a/b không in trong sách.

Tổng năm bài giữ số mục **3/2/3/2/3**,không đổi ID; tổng13nhánh đã có,hoàn chỉnh4nhãn. Những đề mục xác nhận không có nghĩa nội dung đã được giáo viên nghiệm thu; baseline giữ nguyên,root áp dụng cơ chế in_review.

## Dữ liệu và ranh giới kiến thức

B19: bảng19 tr.55 có2,5/6,2/7,8 tỉ người cho1950/2000/2020;9,7 tỉ2050 được ghi rõ dự báo,không dùng như quan trắc hay dự báo mới nhất. Sinh/tử và di cư dùng cùng kỳ/dân số trung bình; không suy tỉ suất từ số đầu năm khi chưa nêu quy ước. 10‰=1%. Ví dụ sinh18‰,tử7‰,cơ học−2‰⇒thực tế9‰=0,9%. Theo mẫu số giả định100000 người⇒900 người tăng ròng.

Tr.58 có quy ước dân số trẻ dưới15≥35% và65+<7%;già hoá65+≥7%,già≥14%;vàng15–64≥2/3. Draft gắn rõ vào quy ước SGK,không biến thành định nghĩa pháp lý tuổi lao động hoặc mọi người15–64đều có việc làm. Học vấn tr.59:biết chữ15+,năm học trung bình25+;hai mẫu số khác nhau. Tỉ lệ nam trong tổng khác tỉ số nam/100 nữ:51nam,49nữ⇒51% so104,1nam/100nữ. Hình19.1/19.2 dùng2020 nên không nói hiện thời.

B20 bảng20.2: thành thị29,6/36,6/46,7/56,2%,nông thôn70,4/63,4/53,3/43,8% ở1950/1970/2000/2020. Hai mốc1950/2020 chênh26,6điểm phần trăm; mức tăng tương đối≈89,9%,không suy triệu người khi thiếu tổng dân số. Quốc gia dùng định nghĩa đô thị khác nhau; đọc lại nguồn UNSD hỗ trợ điều này. Mật độ bình quân không mô tả sự phân bố đồng đều trong lãnh thổ và khác số dân tuyệt đối.

B21: nguồn vốn đầu tư từ nước ngoài vừa thuộc kinh tế–xã hội theo nguồn gốc,vừa là ngoại lực nếu phạm vi nước tiếp nhận. Phạm vi phải cố định; nội lực có vai trò quyết định,ngoại lực bổ sung,không bảo đảm kết quả chỉ từ tài nguyên.

B22: SGK tr.66 mô tảGNI theo công dân/quốc tịch còn giản lược. Nội dungweb cũ đã dùng chủ thể cư trú đúng; draft giữ và làm rõ **đơn vị thường trú/trung tâm lợi ích kinh tế**,công thứcGNI=GDP+thu nhập sơ cấp nhận−trả. OECD chính thức đã mởđọc phầnDefinition xác nhận. Không dùng mọi chuyển tiền/kiều hối thay thu nhập sơ cấp. GDP200,nhận15,trả20⇒GNI195,nhỏ hơnGDP5. Bình quân khác thu nhập từng người;giá hiện hành khác giá so sánh. Bảng22.2SGK ViệtNam2019:15,5/38,3/46,2%,tổng100;chú thích **không tính thuế sản phẩm trừ trợ cấp sản phẩm**. Giữ chú thích;không gán thành GDP hiện thời.

B23: đất trồng/mặt nước là tư liệu chủ yếu,sinh vật sống là đối tượng;không gian rộng và chu kỳ sinh trưởng/tự nhiên làm mùa vụ. Công nghệ có thể điều chỉnh thời vụ/giảm rủi ro,không bỏ yêu cầu nước,dinh dưỡng và sinh thái. Vai trò đủ cung cấp sản phẩm/nguyên liệu,thị trường ngànhkhác,xuất khẩu,sinh kế và môi trường có điều kiện. Nhân tố đủ đất,địa hình,khí hậu,nước,sinh vật;lao động,ruộngđất/chínhsách,công nghệ,chế biến/hạ tầng,thịtrường.

## Nguồn chuyên môn đã đọc

- OECD [Gross national income](https://www.oecd.org/en/data/indicators/gross-national-income.html),phầnDefinition: GNI=GDP+thu nhập sơ cấp ròng,các khoản lao động/tài sản và thường trú theo trung tâm lợi ích kinh tế. Thêm nguồn `g10-oecd-gni-u42`;chỉ định nghĩa,không lấy số liệu/tin kinh tế hiện tại.
- UNSD [Population density and urbanization](https://unstats.un.org/unsd/demographic/sconcerns/densurb/default.htm): khác biệt định nghĩa đôthị các quốc gia;dùng nguồn`g10-urban`có sẵn,không sửa metadata cũ.
- UNdata [Population glossary](https://data.un.org/Glossary.aspx?q=Population): khái niệm population và phạm vi thờiđiểm1July trong WPP;dùng kiến thức nền,không lấy quy mô mới.
- Thử nguồnWorldBankmetadataglossaryGNI:404 hoặc toolkhôngtruycập;không tính đã đọc,không thêm nguồn thất bại.

## Câu hỏi và hoạt động

10MCQ chỉ có bản vá explanation/sourceIds;không đổi đề,phương án,đápán,ID,liênkết hoặc phạmviđề. Case chung chỉ gửi notes,không ghi đè. Đã tính lại:mid2-case1 tự nhiên1100,cơ học1900,cuối103000,mậtđộ515;mọi keyđúng. Mid2-case2 tổng1400,B57,1%;hiệuquả nướcA5/B4tấn trên1000m³;keysđúng,giữ giải thíchd U37.

Năm hoạt động evidence dùng UIhiệncó,mỗi hoạt động4 lựa chọn,đápán0–3,lời giải và dữkiện có nhãn. B19đổiđơnvị/mẫu số;B20hai mốcSGK/thayđổiđiểm%;B21hai tiêu chí nguồn lực;B22GDP→GNI;B23sinh thái–công nghệ–đầura. Một phiếu4trường ởB20. Có kiểmtra cấu trúcJSON/sectionIds/số lựa chọn,độ rộng hàng và số học trong vùngscratch;không coi là testapp/browser. Chưa nghiệm thu giáo viên/trìnhduyệt.
