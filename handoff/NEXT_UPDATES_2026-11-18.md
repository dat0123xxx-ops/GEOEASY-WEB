# GEOEASY — tiến độ và đề xuất các đợt tiếp theo

**Cập nhật23/11:** người dùng đã chốtV1ổn định trước03/12/2026. Kếhoạch điều hành hiện tại ở `DELIVERY_PLAN_2026-12-03.md`;U70–U77chỉ lấyphần phục vụV1,U78–U85đểsau,V1chưa đổi mẫu số69. Các đềxuất chi tiết bên dưới giữ làmbacklog,không đều thuộcdeadline.

Ngày 18/11/2026, Asia/Bangkok. Tài liệu này đáp ứng yêu cầu nạp Ponytail và lập kế hoạch chi tiết. **Các mục U70–U86 là đề xuất, chưa triển khai hoặc được tính vào tổng tiến độ.** Chuỗi gốc vẫn69 đợt; U69 là bản chờ nghiệm thu. Các tài liệu lịch sử ghi “không cóU70” phản ánh phạm vi cũ trước yêu cầu lập đề xuất bổ sung này.

## Tiến độ có căn cứ

| Hạng mục | Kết quả hiện tại |
| --- | --- |
| Bản web đang chạy | [GEOEASYv51](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/), giữ owner-private; đã đọc lại Sites ngày18/11 |
| Đợt kế hoạch đã chốt | **68/69 = 98,6%**; giai đoạn 10đạt2/3 đợt |
| U69 | Đã có bản sửa v51, chưa nghiệm thu trực tiếp toàn hệ thống |
| Chuỗi rà nội dung | 196/196 mục đã đi qua các đợt rà; không phải giáo viên đã duyệt |
| Học liệu | 196 mục,340 MCQ,56 case/224 nhận định,196 minh hoạ |
| Trạng thái biên soạn | 0 provisional / 196 in_review; baseline duyệt giữ nguyên |
| Kiểm tra ở v51 | 331/331 test,typecheck,build vàguard CSS production đạt |
| Kiểm tĩnh ở v51 | SSR392 trạng thái bài/196 phạmvi ôn/4.774 đích mục lục/26 luồng3D/12 queryG01/532 URL;88 trạng tháiHTML và26 cặp token màu đạt trong phạm vi kiểm |
| Ngân hàng | 0 lỗi cấu trúc,197 cảnh báo:196 mục ít MCQ,1 mục cần phạm vi tự chọn |
| Hiệu năng | U68đã giảm JS ở lớp/Atlat/địa cầu; v51vẫn trong ngân sách131.156/180.132/304.995byte gzip9. Bài/ôn còn tải toàn bộ bank; GLB gốc22.669.004byte |
| Thư viện skill | 16 skill:14 theo tác vụ và2 mẫu; Ponytail thêm6 skill trong phiên này |

Phần trăm đếm đợt đã chốt, không phải thời gian còn lại hoặc mức nghiệm thu học thuật. bản duyệt U69 không được cộng thành69/69. Các kiểm tra v51 là kết quả phiên phát triển trước; phiên nạp skill này chỉ kiểm tính toàn vẹn thư viện và hồ sơ, không chạy lại331 test khi mã ứng dụng không đổi. Số đo gzip là bao đóng import tĩnh, không phải tốc độ mạng/FPS/LCP.

## Các việc phải chốt trong U69

Ba nhóm dưới đây là chia nhỏ **cùng U69**, không thêm ba đợt vào mẫu số69.

| Nhóm | Công việc cụ thể | Bằng chứng để chốt |
| --- | --- | --- |
| **U69.1 — hiển thị** | Trang chủ/cấp học/lớp/bài/ôn/Atlat/3D ở desktop và375 px,sáng/tối; kiểm poster/header, menu, bảng cuộn, chữ, vùng bấm,focus không bị che | Ảnh chụp đúng viewport, danh sách URL,trình duyệt/theme,kết quả; sửa hết lỗi cản trở sử dụng |
| **U69.2 — thao tác và dữ liệu** | Tab/ShiftTab/Enter/Space/Esc,skiplink,mục lục/hash,dialog; chọn/kiểm tra/làm lại; làm đề/khôi phục quá hạn/tab nền/lịch sử/bộ nhớ lỗi/cross-tab; gây lỗi tải route rồi phục hồi | Các bước và kết quả thật; dữ liệu cũ giữ đúng ID/thứ tự/đáp án/deadline; có kiểm hồi quy cho lỗi logic tìm được |
| **U69.3 — Atlat/3D/hiệu năng** | Lớp7B1/B5/B9đúng châu Âu/Á/Phi và quay lại bài; tile/search/layer/legend/fullscreen; GLB,4 ghim Hà Nội/London/NewYork/Sydney,camera/zoom/picking/phím; đo tải/giải mã/FPS trên thiết bị cụ thể | Không coi SSR là renderer; ghi browser/device/network/cache,kịch bản và ảnh/số đo. Hiệu chuẩn chỉ đổi khi có bằng chứng đúng; không tự xác nhận bằng công thức vòng tròn |

Hiện hồ sơ U69 ghi thiếu công cụ browser được hỗ trợ; Ponytail không cung cấp công cụ đó. Khi phiên làm việc có browser, tiếp tục đúng ma trận, không làm lại mọi phần bất biến đã đạt. Học thuật được duyệt riêng. Sau khi ba nhóm đạt và lỗi nghiêm trọng đã sửa/phát hành, mới có thể chốt69/69 đợt của chuỗi gốc.

## Đề xuất giai đoạn kế tiếp: U70–U86

Giữ mỗi đợt tập trung một nhóm kết quả. Chưa có ngày giao cố định: cần chốt U69 và độ phức tạp thực qua audit. U70 có thể đọc/báo cáo độc lập trong lúc chờ browser nếu được giao; các thay đổi chức năng bắt đầu sau mốc U69 hoặc ưu tiên mới rõ ràng từ người dùng.

### Giai đoạn A — mã nguồn và tải trang

| Đợt | Phạm vi nhỏ | Kết quả/điều kiện hoàn tất | Skill dùng |
| --- | --- | --- | --- |
| **U70 — kiểm toán kỹ thuật** | Đọc sâu route/recovery/dialog,review/Storage,bank loading và vòng đời EarthRuntime; đối chiếu mọi caller bị ảnh hưởng ở U65–U69 | Báo cáo có tình huống cụ thể, mức phải sửa/nên sửa/cải thiện, cách sửa nhỏ nhất và nợ/điều kiện xem lại. Không sửa hàng loạt vì sở thích phong cách | Ponytail audit;review khi cần so diff |
| **U71 — tải học liệu theo lớp** | Tách đường tải bank bài/ôn theo lớp và lượt đang khôi phục; tránh tải cả7 bank để mở một lớp. Dùng cấu trúc/helper hiện có | Đo cả static closure và import sau mount; JSbài/ôn mẫu giảm có căn cứ so v51. Khôi phục được lượt lớp 12khi URLởlớp 6,giữ mọi ID/đáp án/deadline/bankVersion/storage. Giữ lợi ích U68ởlớp/Atlat/địa cầu | Ponytail Full/review;UI UXcho loading/error |
| **U72 — mô hình trên thiết bị thật** | Đo một kịch bản tải lạnh,mở lại,đổi route/tab ẩn của GLB. Chọn tối ưu theo nút thắt thực; thử tải chủ động/chất lượng thích ứng nếu có lợi | Có số liệu trước/sau với cùng thiết bị/network/cache; không thay GLB gốc hoặc làm sai UV/ghim. Quyết định về bản tài nguyên dẫn xuất phải có đối chiếu chất lượng/ghi công trước khi đưa vào | Ponytail Full/review/debt;UI UXThree.js |

Phát hiện nghiêm trọng ở U70 được đưa vào đợt phù hợp và kiểm lại trước khi phát hành; nếu nhiều nhóm độc lập thì chia nhỏ đợt sửa. Không cam kết giảm mã53%hoặc tốc độ41%theo benchmark Ponytail. Mục tiêu là đúng, dễ bảo trì và số đo thực tốt hơn.

### Giai đoạn B — giao diện và chuyển động, giữ Mono

| Đợt | Phạm vi nhỏ | Kết quả/điều kiện hoàn tất | Skill dùng |
| --- | --- | --- | --- |
| **U73 — trang chủ và thư viện lớp** | Điều chỉnh nhịp khoảng cách,hero/poster,nhãn và đường vào lớp dựa trên quan sát U69. Giữ8tranh đúng chủ đề,giấy/lưới/chữ mực của Mono | So sánh trước/sau desktop/375 px,sáng/tối; không tràn ngang; thẻ có đích rõ,có focus,vùng bấm phù hợp; không làm thay nội dung lớp | Mono+UI UX+design-system+brand;Ponytail review |
| **U74 — bố cục đọc bài** | Một nhóm trải nghiệm: mục lục sticky/mobile,độ rộng dòng,nhánh đề mục,bảng/nguồn. Dùng mẫu bài ngắn,dài,bảng rộng trước | Đọc/đổi chế độ/đi tới hash dễ dùng,focus không bị che,bảng chỉ cuộn trong vùng riêng. Giữ IDđề mục,dữ liệu tiến độ và các biểu đồ/học liệu đã có | UI UX+ui-styling+design-system;Ponytail Full/review |
| **U75 — animation có mục đích** | Chỉ động tác menu/thẻ/phản hồi/bảng chuyển trạng thái đã xác định. Dùng Motion/CSShiện có; thời lượng thử khoảng140–240 ms cho trang trí, không trì hoãn dữ liệu/đáp án | Cảm nhận trước/sau bằng browser; tôn trọng thiết lập hệ thống/cá nhân và hủy animation khi đổi nhanh. Giá trị học tập vẫn cập nhật ngay; không tăng phụ thuộc chỉ để thêm hiệu ứng | UI UXmotion+ui-styling;Ponytail review |
| **U76 — Atlat ở màn hình hẹp** | Tập trung tìm→chọn→đọc chú giải/layer→quay lại bài; ưu tiên một panel hoạt động,nhãn rõ và phản hồi tile/kết nối | Thử ba luồng lớp 7B1/B5/B9,keyboard/search/preset/fullscreen/resize; giữ từkhóa/query/ngữcảnh quayvề khi đổi panel và không che vùng bản đồ quan trọng | UI UX+ui-styling+brand;Ponytail Full/review |
| **U77 — địa cầu để học** | Hoàn thiện bố cục công cụ/chú giải/điểm mốc và hướng dẫn theo kết quả WebGLthật. Phân biệt mô hình minh họa với số liệu/độ chính xác | Điều khiển được bằng chạm và phím,dialog/legend không che focus,vào/ra fullscreen đúng. Ghim/lưới/đọc tọa độ nhất quán; trạng thái calibrationtrung thực,giữCCBY/nguồn gốc | UI UXThree.js+ui-styling+brand;Ponytail review/debt |

Các đợt này cải thiện trải nghiệm trong phong cách hiện tại; không có mục tiêu đổi Mono sang template khác. Chốt bằng quan sát và thao tác thật, không chỉ xác nhận class CSStồn tại.

### Giai đoạn C — câu hỏi và hoạt động theo đợt nhỏ

Đề xuất **7 đợt pilot**, mỗi đợt3 mục bài. Ở bài lý thuyết, khởi điểm thêm2–3 MCQ/mục và rà giải thích/nguồn; bài thực hành ưu tiên hoạt động/phiếu phù hợp thay vì ép cùng số MCQ. Khối lượng cuối phụ thuộc câu hỏi cũ và ý kiến người duyệt. Không đổi mã/đáp án câu đã lưu để “tăng số lượng”; câu mới dùng IDmới,quy tắc version được đối chiếu trước khi phát hành.

| Đợt | Mục được chọn | Nội dung tập trung | Đầu ra nhỏ |
| --- | --- | --- | --- |
| **U78 — lớp 6B1–3** | `geo6-b01`…`geo6-b03` | Kinh/vĩ tuyến,tọa độ;phương hướng/lưới;bản đồ và tỉ lệ/khoảng cách | Câu đọc dữ kiện/tình huống,bài tính có đơn vị,lời giải và nguồn;giữ hoạt động bản đồ/địa cầu đang có |
| **U79 — lớp 7B1–3** | `geo7-b01`…`geo7-b03` | Tự nhiên,dân cư và khai thác/bảo vệ thiên nhiên châu Âu | Thêm câu hỏi gắn bản đồ và quan hệ nguyên nhân;không chỉ hỏi nhớ tên/số liệu |
| **U80 — lớp 8B1–3** | `geo8-b01`…`geo8-b03` | Vị trí/phạm vi Việt Nam,địa hình,khoáng sản | Nhận xét lược đồ,phân bố và điều kiện khai thác;nguồn/phạm vi được ghi rõ |
| **U81 — lớp 9B1–3** | `geo9-b01`…`geo9-b03` | Dân tộc/dân số,phân bố/quần cư,lao động/việc làm | Câu phân biệt chỉ tiêu,đọc dữ liệu đúng năm/đơn vị/phạm vi;không trộn quy mô với tốc độ |
| **U82 — lớp 10B1–3** | `geo10-b01`…`geo10-b03` | Địa lí/nghề nghiệp,phương pháp thể hiện bản đồ,sử dụng bản đồ/GPS | Tình huống chọn công cụ/kí hiệu/phương pháp;minh họa có chú giải và giới hạn |
| **U83 — lớp 11B1–3** | `geo11-b01`…`geo11-b03` | Khác biệt phát triển,toàn cầu hóa/khu vực hóa;B3thực hành | Câu phù hợp B1–2;phiếu/rubric tự kiểm B3. Đọc đủ yêu cầu thực hành trước khi bổ sung |
| **U84 — lớp 12B1–3** | `geo12-b01`…`geo12-b03` | Vị trí/phạm vi,thiên nhiên nhiệt đới ẩm gió mùa,phân hóa thiên nhiên | Câu quan hệ tự nhiên và vận dụng,nguồn cập nhật có thời điểm;không tự diễn giải thành kiến thức đã được giáo viên duyệt |

Mỗi pilot phải có đề rõ,đáp án/lời giải/nguồn,kiểm shuffle và chấm điểm,phạmvi chọn đúng,hai chế độ học nhất quán và tương thích lượt ôn cũ. UI UXhỗ trợ khả năng đọc; Socratic chỉ gợi ý cách đặt câu buộc suy luận; **Ponytail review không thay nguồn SGK/primarysource hoặc duyệt học thuật**.

Pilot chỉ bao phủ **21/196 mục**. Các mục còn lại và phần cần tăng độ đa dạng sau pilot sẽ lập tiếp từng cụm2–5 mục/đợt, theo kết quả thực tế. Thêm vài câu không tự giải quyết197 cảnh báo hoặc đủ đánh giá mastery. Đợt mới dùng trạng thái duyệt riêng và không cập nhật baseline thiếu bằng chứng.

### Giai đoạn D — giữ dữ liệu và chốt chu kỳ

| Đợt | Phạm vi nhỏ | Kết quả/điều kiện hoàn tất | Skill dùng |
| --- | --- | --- | --- |
| **U85 — sao lưu tiến độ cục bộ** | Đề xuất xuất/nhập JSONcho tiến độ/lịch sử/thiết lập thuộc người dùng;giữ schema/version và giao diện xác nhận trước khi nhập | Có bản sao trước thay đổi;kiểm file hỏng/sai version/quá lớn/trùng;không mất dữ liệu hiện có,không thực thi nội dung file. Giữ hoàn toàn trong trình duyệt nếu được chọn triển khai | Ponytail Full/review;UI UXcho lỗi/xác nhận |
| **U86 — hồi quy và phát hành chu kỳ** | Rà các diff U71–U85,cập nhật ledger giới hạn;chạy ma trận đầy đủ và đối chiếu học liệu/version/deploy | Báo cáo những phần đạt/chưa đạt,các số đo trước/sau,nguồn/ghi công,tình trạng học thuật và bản web để duyệt. Các lỗi cản trở phải sửa trước khi chốt | Ponytail review/debt/audit theo phạm vi;UI UX+design-system+brand |

U85 là tính năng đề xuất để giảm rủi ro mất dữ liệu khi đổi trình duyệt/xóa bộ nhớ; không tự nhập hoặc xuất dữ liệu người dùng trong phiên lập kế hoạch này. U86 chốt chu kỳ thay đổi đã thực hiện, không tuyên bố toàn bộ196bài đã đạt chất lượng học thuật hoặc ngân hàng đã đủ dày.

## Nhịp làm việc và thứ tự ưu tiên

1. Hoàn tất U69; có thể giao U70 đọc/báo cáo trong thời gian chờ công cụ.
2. Theo audit, ưu tiên lỗi gây mất trạng thái/sai bài rồi U71–U72tải/3D; các tối ưu phải được đo.
3. U73–U77đi từng nhóm UI/animation; mỗi đợt cho xem bản web trước khi sang nhóm khác.
4. U78–U84pilot nhỏ theo từng lớp; sau phản hồi mới quyết định mở rộng các cụm tiếp.
5. U85nếu chọn triển khai, sau đó U86 chốt chu kỳ. Chưa đưa17đề xuất này vào mẫu số tiến độ chuỗi gốc.

Một đợt code có chu trình: đọc phạm vi/caller→thay đổi đủ yêu cầu→kiểm tra phù hợp→Ponytail review→build/web để duyệt→ghi kết quả/giới hạn. Review thuần/báo cáo không bắt buộc tạo phiên bản Site mới khi không có thay đổi ứng dụng. Không tự xuấtZIPhoặc nâng quyền chia sẻ.

Ponytail được nạp trong phiên này để hỗ trợ các bước kỹ thuật trên; không mặc định chạy audit/refactor toàn hệ thống ngay khi nạp. Xem `PONYTAIL_INTEGRATION_2026-11-18.md` cho cách gọi và giới hạn; `skills/REGISTRY_2026-11-18.json` ghi nguyên bản và checksum.
