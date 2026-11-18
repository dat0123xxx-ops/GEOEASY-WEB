# U67 — kiểm toán GLB và phép gắn tọa độ GEOEASY

Ngày 18/11/2026. Phạm vi của nhánh nghiên cứu: chỉ đọc Site và tài nguyên; chỉ ghi các file `U67-*` trong scratch. Không sửa ứng dụng, Git, bản dựng hoặc triển khai. Đã đọc `AGENTS.md`, hồ sơ bắt đầu/hiện trạng/lộ trình/kỹ thuật và các file `geoCoordinates.ts`, `EarthModel.ts`, `EarthMarkers.ts`, `EarthViewer.tsx`, `EarthGrid.ts`, `earthModelConfig.ts`.

**Kết luận có căn cứ: mapping root đúng là `longitudeOffsetDeg: 90`, `longitudeDirection: 1`, cực Bắc `+Y`, bán kính chuẩn `2.5`. Baseline đọc đầu phiên dùng offset `−90`, nên các luồng root-local lệch kinh độ 180° so với mesh/texture. Giữ trạng thái `unverified` vì chưa nghiệm thu WebGL và tọa độ thành phố trên ảnh thực tế.**

Các nhận xét baseline dưới đây nói về nguồn đã đọc đầu phiên; root đang tích hợp bản sửa song song và có thể đã thay các dòng đó. Nghiên cứu không ghi đè các sửa đổi ấy.

## Dữ liệu tài nguyên và hệ trục

`public/assets/geoeasy/earth.glb`: **22.669.004 byte**, SHA-256 `d16a9e05c6d8b8d66cf66edc560bd8f012e6480b2873a30f06086d0e13b689fa`. GLB v2 có JSON 2.476 byte tại offset 20 và BIN 22.666.500 byte tại offset 2.504. Có một mesh, một primitive TRIANGLES, 3.223 vertex, 17.664 index và **5.888 tam giác**, không có tam giác suy biến. Một JPEG gốc 8.192 × 4.096 chiếm 22.492.705 byte. Metadata gốc ghi tác giả Akshat, Sketchfab, CC BY 4.0; nghiên cứu này không xác minh lại giấy phép bên ngoài.

Trong mesh-local, hình học là cầu đơn vị: radius vertex từ **0,999998217 đến 1,000000530**, tâm AABB gần `(4,1723e−7, −3,5763e−7, 0)`. Đây không phải mesh radius 2,5. Root GLB có sẵn scale 100.

Chuỗi node duy nhất:

1. `Sketchfab_model`: Rx(−90°).
2. `8a888f...fbx`: Rx(+90°), gần triệt tiêu node trước.
3. `RootNode`: identity.
4. `Sphere`: scale 100 và Rx(−90° − khoảng 9,33e−6°).
5. `Sphere_Material.002_0`: identity, chứa mesh.

Ma trận tích lũy mesh → scene, ghi theo **hàng**, xấp xỉ:

```text
[100,  0,             0,             0]
[  0, −0.0000162921,  100,           0]
[  0, −100,          −0.0000162921,  0]
[  0,  0,             0,             1]
```

Do đó mesh `+Z → root +Y`, mesh `+X → root +X`, mesh `+Y → root −Z`. Không được suy hệ trục root trực tiếp từ POSITION hoặc áp Rx(−90°) lần thứ hai cho overlay.

## Tâm, bán kính và chuẩn hóa

Tái hiện đúng AABB theo cơ chế `Box3.setFromObject` không bật precise của baseline:

| Đại lượng | Kết quả |
| --- | --- |
| Tâm trước chuẩn hóa | `(0,0000417233, ~0, 0,0000357628)` |
| Radius lấy nửa extent lớn nhất | `100,0000162920` |
| Scale wrapper | `0,02499999592699` |
| Tâm cầu lý tưởng sau chuẩn hóa | khoảng `(−1,04308e−6, 0, −8,94070e−7)` |
| Radius vertex chuẩn hóa nhỏ nhất/lớn nhất | `2,4999959244 / 2,5000020806` |

Không có lỗi radius 100 lần trong `EarthModel.ts`: hierarchy `scaleWrapper · translate(−center) · nativeScene` đúng. Không nên sửa GLB hoặc đổi chuẩn hóa chỉ để khử sai số vài phần triệu. Công thức cầu root lý tưởng radius2,5 đủ chính xác cho overlay trực quan; khi cần exact mesh coordinates, dùng đầy đủ ma trận trong JSON.

Mesh có các mặt phẳng tam giác nằm cách gốc khoảng `0,9975585–0,9978577` radius mesh. Vì vậy bề mặt không phải cầu trơn chính xác giữa các vertex; giao tia có thể thấp hơn radius chuẩn 2,5 khoảng 0,0061 đơn vị. Grid radius `2,5 × 1,004 = 2,51` vẫn nằm ngoài mesh. Pin baseline dùng mesh radius `1,012` nên sau scale thành khoảng `2,53`; không thay tham số mesh-local bằng `2,5`. Chiều cao pin là quy ước minh họa.

## Kiểm chứng UV và ảnh texture thật

Từ toàn bộ POSITION và TEXCOORD_0:

```text
latitude_mesh = 180*v − 90
azimuth_mesh  = wrap(360*u − 180)
meshPosition  = R*(cos(lat)*cos(lon), cos(lat)*sin(lon), sin(lat))
```

Sai số fit latitude lớn nhất `0,000027454°`. Sai số azimuth lớn nhất ngoài cực `0,000208292°`; loại 256 vertex tại cực vì kinh độ tại cực không xác định. Đây là **kiểm chứng quan hệ hình học–UV**, chưa tự xác nhận kinh/vĩ độ địa lí trên ảnh.

Đã trích **đúng nguyên bytes JPEG**, xem bằng `view_image`. Do ảnh đầy đủ quá lớn đối với output, dùng thêm thumbnail và crop chẩn đoán riêng; không thay đổi ảnh trích nguyên bản hoặc GLB. Quan sát ảnh cho thấy **Nam ở phía trên, Bắc ở phía dưới, kinh độ tăng từ trái sang phải**. Châu Mĩ bên trái, châu Phi giữa, Á/Úc bên phải. GLTFLoader hiện cài đặt `texture.flipY=false`, nên UV v=1 ở mesh cực Bắc trỏ đúng phần Bắc phía dưới ảnh. Không cần đảo ảnh/UV.

Đối chiếu độc lập ba mũi đất nhận dạng được từ bờ biển:

| Mốc địa lí gần đúng | Pixel chọn trên ảnh gốc (x,y) | Sai số latitude / longitude so với `u=(lon+180)/360,v=(lat+90)/180` |
| --- | --- | --- |
| Agulhas, khoảng 34,8333°N, 20°Đ | `(4551,1256)` | `+0,0286° / −0,0049°` |
| Comorin, khoảng 8,08°B, 77,55°Đ | `(5859,2233)` | `+0,0499° / −0,0744°` |
| St Vincent, khoảng 37,02°B, 9°T | `(3893,2892)` | `+0,0698° / +0,0791°` |

Trong bảng, ký hiệu tiếng Việt **N = Nam**, **B = Bắc**. Pixel chuẩn góc trên trái, x sang phải, y xuống dưới. Mỗi pixel tương ứng `0,0439453125°` theo cả hai trục. Pick thủ công có bất định khoảng ±6px; lấy **dung sai thô 0,35° mỗi trục**, không lấy số sai số nhỏ trong bảng làm độ chính xác đo đạc. Các tọa độ mốc là giá trị địa lí xấp xỉ dùng trong audit, chưa phải bộ control point có nguồn trắc địa bên ngoài. Crop còn cho thấy Cape Horn/Cape York và Sri Lanka đúng khu vực dự báo; mây/đảo nhỏ khiến không dùng chúng làm phép đo định lượng.

Đây là căn cứ nhận hướng và offset ảnh, đủ phân biệt lỗi 180°; **không xác nhận vị trí Hà Nội/London/New York/Sydney ở mức thành phố**, không xác nhận tính cập nhật của ảnh ghép, cũng không xác nhận thực tế trình duyệt áp texture như kỳ vọng.

## Mapping đề xuất và lỗi baseline

Với hệ root có sẵn sau chuẩn hóa:

```text
rootPosition = R*(cos(lat)*cos(lon), sin(lat), −cos(lat)*sin(lon))
```

Trong công thức hiện tại `x=R*cos(lat)*sin(lon*D+offset)`, `z=R*cos(lat)*cos(lon*D+offset)`, chọn **offset +90°, D +1**. Greenwich tại Xích đạo hướng `+X`, 90°Đ hướng `−Z`, cực Bắc hướng `+Y`.

Baseline có hai đường mapping khác nhau: `geoToEarthMeshLocal` dùng đúng hướng mesh; `latLonToLocalPosition` dùng offset−90. Pin theo mesh vốn ở hướng đúng nhưng grid kinh tuyến gốc, điều hướng theo tọa độ và inverse raycast theo root lệch 180° kinh độ. Ví dụ click vị trí Hà Nội thực tế với inverse baseline cho khoảng **21,0285°B, 74,1458°T**; điều hướng Hà Nội theo baseline sai khoảng **137,943° cung lớn**, New York **98,5744°**, Sydney **112,2624°**. Tại cực, longitude không xác định nên test cực không phát hiện lỗi này. Các vòng vĩ tuyến không đổi khi offset đổi; tập tất cả kinh tuyến bước30° cũng có hình học giống nhau, nhưng nửa kinh tuyến 0° được tô nổi là sai.

Nên dùng một mapping root chung cho grid/pins/navigation/inverse, hoặc dùng ma trận mesh→root đầy đủ ở mọi luồng. Chỉ áp `earthRoot.matrixWorld` một lần khi đổi sang world; inverse click phải gỡ chính outer root ấy trước khi tính lat/lon. Khi group marker đã gắn root, `worldToLocal` của Three tự cập nhật world matrix, nên **không kết luận có lỗi double-transform rebuild** từ việc thấy gọi `worldToLocal`. Baseline khởi tạo marker trước khi gắn parent nhưng root mới identity nên không sai tại path hiện tại; dùng root mapping chung giúp bỏ nhánh đặc biệt này.

`northPoleAxis` chỉ là metadata trong công thức hiện tại; code/grid hard-code +Y. Điều đó phù hợp asset này nhưng không tạo thành hỗ trợ trục tùy ý. Không cần đổi direction hoặc lật texture.

## Giới hạn toán học và vật liệu

Script bắn tia số học vào **tam giác thật giải mã từ GLB** rồi nội suy UV, không vẽ lại quả cầu. Tại các ray hướng Hà Nội/London/New York/Sydney, sai số UV do mặt tam giác khoảng `0,003–0,008°` latitude và `0,003–0,062°` longitude. Quét 648 hướng latitude−85…85° có max latitude `0,009684°`, max longitude `0,460683°` gần cực; longitude gần cực không nên hiểu như cùng một sai số khoảng cách với Xích đạo. Sai số cung lớn lớn nhất trong lượt quét **0,073217°**. Đây vẫn là kiểm toán toán học của POSITION/UV, **không phải nghiệm thu georeference texture**. Forward/inverse roundtrip riêng có thể đạt dù cả hai cùng offset sai180°.

Đối chiếu thêm bằng **Three revision187 đã cài**, không dùng renderer: dựng đúng node hierarchy từ GLB, cho `Object3D.applyMatrix4` phân rã ma trận, lấy `Box3.setFromObject` thật rồi dùng `THREE.Raycaster` vào BufferGeometry gốc. Raw radius `100,00001629204326`, scale `0,02499999592698985`, khớp numpy. Năm điểm × ba góc xoay root bất kỳ = **15 phép giao tia và inverse** đạt; sai khác lớn nhất giữa điểm mesh biến đổi và công thức root lý tưởng `1,84259e−6` đơn vị. Đây chỉ xác minh API transform/raycast và cơ chế gỡ outer root; không chạy code DOM của ứng dụng, không là bằng chứng WebGL hoặc texture.

GLB chỉ có `KHR_materials_pbrSpecularGlossiness`, diffuse trắng, texture0, glossiness0, specular0 và doubleSided. Plugin tương thích hiện tại gắn lại đúng texture diffuse0 với sRGB, MeshStandard roughness1/metalness0; GLTFLoader giữ doubleSided/flipY=false. Không thấy lỗi UV/radius/hướng từ vật liệu. MeshStandard dielectric specular không khớp tuyệt đối specularFactor0 của vật liệu gốc, nhưng đây là xấp xỉ ánh sáng, không là lỗi georeference. Cần trình duyệt để kiểm việc decode thật, màu, ánh sáng và map thực tế.

JPEG chiếm gần toàn bộ GLB. 8.192×4.096 RGBA8 cùng mipmap đầy đủ ước tính khoảng **170,7 MiB GPU**, không phải số đo runtime; có thể bị giới hạn texture size hoặc downsample theo thiết bị. Không thay/compress asset trong nghiên cứu này.

## Tái lập và bàn giao

```sh
python /workspace/work/u67-u68/U67-reproduce.py
node /workspace/work/u67-u68/U67-three-crosscheck.mjs
```

Script dùng numpy/Pillow đã có; không tải/cài trình duyệt, không truy cập mạng. Ghi JSON, ảnh nguyên bytes và các ảnh chẩn đoán. SHA-256 GLB trước/sau chạy khớp.

- `U67-glb-audit.json`: toàn bộ GLB JSON/chunks, matrices, bounds, thống kê, mốc ảnh và kết quả raycast số học.
- `U67-reproduce.py`: script tái lập, có ghi rõ đâu là mốc chọn thủ công.
- `U67-three-crosscheck.mjs` / `U67-three-crosscheck.json`: đối chiếu Box3/matrix/Raycaster bằng Three đã cài, 15 ca xoay root.
- `U67-original-diffuse.jpeg`: nguyên bytes JPEG trong GLB.
- `U67-diagnostic-thumbnail.jpg`: thumbnail xem tổng thể.
- `U67-landmark-diagnostic.jpg`: sáu crop nguyên hướng với grid pixel và dấu tọa độ dự báo.

**Chưa làm:** WebGL/trình duyệt, city landmark độc lập trên ảnh render, bấm/raycast sau xoay root, focus/375px/desktop, cảm nhận zoom/camera, thời gian tải/FPS/GPU thật, kiểm chứng địa lí từ nguồn khảo sát bên ngoài. Root phụ trách camera/animation/load/perf và tích hợp/test/phát hành. Trạng thái `unverified` được giữ trong audit.
