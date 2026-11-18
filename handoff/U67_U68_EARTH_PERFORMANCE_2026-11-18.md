# U67–U68 — điều khiển địa cầu và hiệu năng

Ngày 18/11/2026, Asia/Saigon. Phạm vi được giao: U67 và U68; U69 chưa thực hiện. Đã phát hành **Site v50**, trạng thái `succeeded`, cùng [web thử](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/trai-dat-3d), giữ quyền riêng cho chủ sở hữu. Source `c9f632d8ae40af4747c4d1808506265f1cfc01a3`, deployment `appgdep_6afd0e4c828881919daa090ec7abae05`; saved version/source/deployment và archive59file đã xác minh. Bản dựng từ commit sạch khớp58hash đo. Archive gzip SHA256 `3ba7708054ebf9a01ce2d91cedf16b609ca09eccca1b801fc7fab3e2c2964c56`; Sites canonical tar content hash `sha256:772abe5f924092ba1eae3c2ae248a57ca854d1bf95dd16b81e0dbbedcd3ede7d` (định dạng đóng gói khác nhau). Xem `evidence/u67-u68/publication.json`. Commit hậu phát hành chỉ ghi hồ sơ; nguồn đang chạy là SHA trên.

## U67: hệ tọa độ và điều khiển

Đối chiếu trực tiếp node, POSITION và UV trong GLB gốc cho thấy cực Bắc ở root +Y, Greenwich ở root +X, chiều kinh độ ứng với offset **+90°**, direction **+1**. Offset cũ −90° làm các đối tượng sử dụng công thức root lệch 180° so với hệ trục mesh. Bản cũ đặt ghim qua một công thức mesh riêng; bản này đưa lưới, ghim, điều hướng và đọc tọa độ về cùng hệ root đã hiệu chỉnh. Không sửa geometry, UV hay texture gốc.

Nghiên cứu kiểm 3.223 vertex/5.888 tam giác, 648 giao tia với UV và đối chiếu vị trí bờ biển trên ảnh texture. Kiểm chéo bằng Three.js thực hiện 15 giao tia ở năm điểm, ba góc quay root; sai số đối chiếu ma trận lớn nhất khoảng 1,85×10⁻⁶ đơn vị. Phép giao tia/UV có sai số do nội suy tam giác, không được diễn giải thành độ chính xác tọa độ tuyệt đối. Ảnh chẩn đoán chỉ là các phần trích để kiểm nguồn, không phải ảnh chụp ứng dụng.

Camera tự căn khoảng cách để toàn cầu nằm trong cả chiều ngang và dọc của vùng xem, giữ mức zoom tương đối khi đổi kích thước. Zoom có giới hạn; thao tác xoay giữ tâm địa cầu. Điều hướng đưa địa điểm về phía camera hiện tại và giữ hướng Bắc chiếu thẳng lên; dừng quán tính cũ trước khi đặt lại/điều hướng. Phân biệt nhấp, kéo và nhiều ngón; giao tia chỉ dùng bề mặt thật hoặc ghim phía trước bề mặt, bỏ qua lưới/trục và ghim bị che.

Hiệu chỉnh cá nhân lưu offset/direction dưới khóa mới `geoeasy_globe_calibration_v1`, kèm định danh hệ trục mô hình. Không ghi trạng thái đã nghiệm thu; khi đọc lại luôn **`unverified`**. Đã bỏ nút tự xác nhận mô hình chuẩn. Lỗi bộ nhớ cho thông báo đúng thực tế. Phím thoát toàn màn hình đồng bộ lại trạng thái nút.

**Giới hạn U67:** phép kiểm hình học, UV và bờ biển hỗ trợ công thức +90°, chưa thay nghiệm thu texture hiển thị trong WebGL, ghim thành phố, thao tác và camera trên desktop/375 px. Trạng thái mô hình tiếp tục `unverified`.

## U68: dung lượng và vòng đời mô hình

Hai trang Atlat/địa cầu lấy metadata bài từ danh mục nhẹ thay vì kéo toàn bộ nội dung và ngân hàng chỉ để dựng đường quay lại. Trang lớp dùng chỉ mục 196 ID minh họa; có kiểm thử đối chiếu với đặc tả gốc và script `node --import tsx scripts/refresh-visual-index.ts` để cập nhật khi thêm/bớt minh họa.

Đo trên baseline local đã giữ trước sửa và bản dựng mới, cùng script phân tích AST/import graph. Bảng là tổng **JavaScript gzip level 9**, nén từng file riêng, của entry và bao đóng import tĩnh của route đại diện. Không gồm CSS/font/ảnh/GLB/tile hoặc import do effect gọi sau mount; không phải thời gian mạng hay chỉ số trải nghiệm.

| Trang | Trước (byte) | Sau (byte) | Giảm |
| --- | ---: | ---: | ---: |
| Lớp 6 | 232.625 | 130.949 | 43,71% |
| Atlat G01 | 897.656 | 179.925 | 79,96% |
| Địa cầu 3D | 1.020.197 | 304.117 | 70,19% |
| Bài học mẫu | 883.444 | 883.557 | tăng 113 byte |
| Ôn tập | 743.503 | 743.465 | gần như không đổi |

Các ngân sách đặt trước cho ba route được tối ưu đều đạt: lớp ≤135 KB, Atlat ≤200 KB, địa cầu ≤325 KB gzip9. Trang bài học và ôn tập vẫn tải bank toàn bộ; tách bank theo lớp là dư địa tiếp theo, chưa triển khai và không tính thành kết quả đã đạt. Cảnh báo chunk lớn của Vite vẫn được giữ.

Tải đồng thời mô hình dùng chung một promise và kết quả giải mã; lần lỗi có thể thử lại. Mỗi viewer chỉ tạo scene instance riêng. Viewer đã đóng không được gắn lại vào DOM khi tải muộn hoàn tất. Thu hồi bộ quan sát, listener, khung hình, tài nguyên lưới/ghim và renderer khi rời trang; giữ tài nguyên GLB dùng chung cho lần mở tiếp.

Renderer chỉ yêu cầu khung hình khi có tương tác/quán tính/điều hướng/tự xoay; tạm ngừng khi tài liệu ẩn hoặc vùng xem ra ngoài viewport. Tự xoay dùng thời gian thực và tôn trọng chế độ giảm chuyển động. Giới hạn DPR tối đa 1,5 và vùng đệm vẽ tối đa hai triệu pixel. Đây là giới hạn cấu hình được kiểm bằng hàm, chưa chứng minh FPS hoặc bộ nhớ GPU thực.

GLB vẫn **22.669.004 byte**, SHA256 `d16a9e05c6d8b8d66cf66edc560bd8f012e6480b2873a30f06086d0e13b689fa`. JPEG 8.192×4.096 chiếm **99,22%** dung lượng. Không nén/giảm ảnh hay thay bản gốc; ghi công Earth/Akshat/Sketchfab/CC BY 4.0 trong bảng thông tin. Lần mở đầu vẫn phải tải tài nguyên này. Chưa đo FPS/LCP/thời gian giải mã, mạng hoặc thiết bị yếu.

## Kiểm tra và tính tương thích

- Typecheck đạt; loại các snapshot nghiên cứu TypeScript lịch sử trong `handoff` khỏi phạm vi ứng dụng. `src`, script và test vẫn được kiểm. Nguyên nhân là snapshot SSR U65 có tham số không khai báo kiểu, được chép vào hồ sơ sau lần kiểm cũ.
- **330/330 kiểm thử đạt**, gồm 10 kiểm thử hồi quy mới: ma trận GLB độc lập, fit hai chiều, điều hướng/hướng Bắc, giới hạn zoom/pixel, scheduler, bộ nhớ hiệu chỉnh, tải đồng thời/thử lại và chỉ mục minh họa. Guard CSS production đạt.
- Build đạt. SSR kiểm 392 trạng thái bài, 196 phạm vi ôn, 4.774 đích mục lục, 26 luồng mô hình, 12 query G01 và 532 URL: không lỗi. Đường quay lại của bảy ngữ cảnh địa cầu cũng được đối chiếu. G01 SSR thay Leaflet bằng stub; không dựng tile/DOM/WebGL.
- Bảy bank, baseline duyệt, 196 đặc tả minh họa, danh mục/ID, router, logic và khóa lưu tiến độ/ôn tập, Mono/CSS/phông/poster/logo, mô hình gốc và dependency inputs giữ nguyên. Tổng 196 mục/340 MCQ/56 case/196 minh họa; 0 provisional/196 in_review. Xem hash trong `evidence/u67-u68/source-integrity.json`.

Không có bộ điều khiển trình duyệt được hỗ trợ trong phiên này. Chưa nghiệm thu hiển thị, focus/bàn phím, sự kiện, bộ nhớ thật, tile hoặc WebGL. Không coi SSR/toán học/dung lượng build là nghiệm thu trình duyệt hoặc học thuật.

## Bằng chứng và bước tiếp

`evidence/u67-u68/validation.json`, `performance-comparison.json`, `U68-baseline.json`, `U68-after.json`, `U67-glb-audit.json`, `U67-three-crosscheck.json` và `U67U68-links.json` ghi kết quả. Hai báo cáo nghiên cứu mô tả baseline tại thời điểm đọc; báo cáo này mô tả thay đổi cuối.

Script đo nằm trong thư mục bằng chứng; cần truyền `--dist` bản cần đo và `--inputs` snapshot đầu vào baseline. Snapshot source có thể khôi phục riêng từ commit `00a7e9ab19256ec54d4d5ab5efb52b046ee28041`; baseline dist được cố định bởi tree hash trong JSON, không được cam kết tái tạo byte-for-byte chỉ từ một lần build khác. `U68-baseline-validation.json` kiểm bản chụp đầu phiên; không dùng trường `currentDistMatchesSnapshotFiles` của nó để mô tả bản sau sửa. Không đưa bản sao dist, nguyên JPEG, bundle SSR hoặc thông tin xác thực vào Git.

Đã phát hành U67–U68, tiến độ kế hoạch là **68/69 = 98,6%**, giai đoạn 10 có 2/3 đợt phát hành. Phần trăm đếm đợt, không phải tỉ lệ nghiệm thu hay thời gian. Tiếp **U69 — nghiệm thu toàn hệ thống desktop/375 px, sáng/tối, bàn phím và mốc tổng hợp**, khi được giao. Các phép kiểm renderer và hiệu năng thiết bị thật còn chờ được ghi riêng để không mất khi bàn giao.
