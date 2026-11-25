# Texture micro-normal do GEOEASY tạo bằng Blender

25/11/2026, Asia/Bangkok. Blender4.3.2 CPU/Cycles thực sự bake tangent normal từ mặt phẳng nguồn133.128tam giác sang một UVtile; không dùng ảnh/mesh tải ngoài, script ZIP hoặc addon/MCP. Hai lần bake nằm dưới timeout115giây/lần, bản cuối exit0. Bản đầu quá nhẹ (245mã RGB); tăng độ đa dạng/cường độ nguồn trước khi chốt, bản cuối1.260mã RGB. Không thay PNG bằng xử lí ảnh hậu kì.

Asset `public/assets/geoeasy/terrain-detail-normal.png`:256×256,RGB8,59.282bytes,SHA256`a8cf9dc8d404c02470d002f258c6b1f7a45d171add0931d41d1706eeff8e4c4d`. Màu là dữ liệu pháp tuyến OpenGL+Y, dùng `NoColorSpace`,không sRGB. NormalScale đề xuất0,12;roughness tham khảo0,88/metalness0;RepeatWrapping hai trục. Chỉ bổ sung chi tiết ánh sáng trung tính, không là bản đồ địa chất/địa hình hoặc phép đo.

Hàm nguồn tuần hoàn đúng trên hai trục; sai khác đạo hàm tại0/1 dưới8,2e-16. Ảnh PNG lấy mẫu tại tâm pixel nên hàng/cột đầu-cuối gần nhau chứ không ép giống nhau: chênh tối đa4/255ởcột,3/255ởhàng; mean0,852/0,608,so với chênh pixel lân cận nội bộ mean0,786/max6. Normal length sai khác tối đa0,0045doRGB8. File đã giải mã kiểm trực tiếp bằngstdlib và xem ảnhnormal thực; không phảiảnhchụp môhình/browser.

Bộnhớ ước tính:RGBgiảimã196.608bytes;GPU RGBA8base262.144bytes/fullmips349.524bytes. Blender log báo peak59,79MB, không là RSS hoặc số đoGPUweb. Mesh cao chỉ offline, `.blend`5,1MB ởscratch, cóhash và tái lập từscript; không chèn mesh/LOD vào web. Biên hở của plane là chủ ýbake, không exportmesh/collision.

Đã đọc đầy đủ5skill:animation,materials,asset-optimization,realistic-style,export-pipeline. Áp dụng micro-detail bằngnormal,master material trung tính và ngân sách/kiểm file; không khai đạt AAAphotoreal/scan/rig/NLA hoặc kiểm import trongengine. Parent cần gắntexture vào terrainUV đúnghướng,normalScale,bỏquagỡkhi lỗi và quản lícache/dispose. Không thay vertex height, GLB, scalarcolour hoặc sốliệuhọc tập. Kiểm targetlighting/WebGL/browser còn chờ.
