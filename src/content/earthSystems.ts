import {EarthLessonModule,EarthModuleId,EarthModuleInfo,EarthPart,SphereId,BoundaryKind} from '../types/earthSystems';
import {WEATHER_SOURCES} from './atmosphere';

export const EARTH_SYSTEM_SOURCES=[
  ...WEATHER_SOURCES,
  {id:'nasa-layers',title:'NASA Space Place · Các lớp bên trong Trái Đất',url:'https://spaceplace.nasa.gov/earth-fan/en/'},
  {id:'usgs-interior',title:'USGS · Inside the Earth',url:'https://pubs.usgs.gov/gip/dynamic/inside.html'},
  {id:'usgs-mantle',title:'USGS · Các mảng có nổi trên magma không?',url:'https://www.usgs.gov/faqs/are-tectonic-plates-floating-magma'},
  {id:'usgs-plate',title:'USGS · What is a tectonic plate?',url:'https://pubs.usgs.gov/gip/dynamic/tectonic.html'},
  {id:'usgs-boundaries',title:'USGS · Ranh giới mảng (nguồn Bird 2003, DeMets 2010)',url:'https://earthquake.usgs.gov/arcgis/rest/services/eq/map_plateboundaries/MapServer'},
  {id:'nasa-systems',title:'NASA · Tương tác giữa các quyển',url:'https://mynasadata.larc.nasa.gov/basic-page/earth-system-interactions-background-information'},
  {id:'nasa-life',title:'NASA · Sinh quyển',url:'https://mynasadata.larc.nasa.gov/basic-page/about-biosphere'},
  {id:'natural-earth',title:'Natural Earth · Dữ liệu đất liền 1:110 triệu, public domain',url:'https://www.naturalearthdata.com/about/terms-of-use/'},
  {id:'nps-collision',title:'NPS · Tạo núi do va chạm lục địa',url:'https://www.nps.gov/subjects/geology/plate-tectonics-collisional-mountain-ranges.htm'},
  {id:'nps-subduction',title:'NPS · Đới hút chìm và dãy núi lửa',url:'https://www.nps.gov/subjects/geology/plate-tectonics-subduction-zones.htm'},
  {id:'nps-transform',title:'NPS · Ranh giới trượt ngang',url:'https://www.nps.gov/subjects/geology/plate-tectonics-transform-plate-boundaries.htm'},
  {id:'nps-rift',title:'NPS · Tách giãn lục địa, núi đứt gãy và thung lũng',url:'https://www.nps.gov/subjects/geology/plate-tectonics-divergent-plate-boundaries.htm'},
  {id:'usgs-plate-motion',title:'USGS · Chuyển động mảng và các kiểu ranh giới',url:'https://pubs.usgs.gov/gip/dynamic/understanding.html'},
  {id:'usgs-quake-science',title:'USGS · Cơ chế động đất',url:'https://www.usgs.gov/programs/earthquake-hazards/science-earthquakes'},
  {id:'usgs-quake-prediction',title:'USGS · Có thể dự báo chính xác động đất không?',url:'https://www.usgs.gov/faqs/can-you-predict-earthquakes'},
];
export const EARTH_MODULES:EarthModuleInfo[]=[
  {id:'structure',name:'Cấu tạo Trái Đất',subtitle:'Mở mặt cắt, khám phá từ vỏ đến nhân.',notice:'Màu sắc quy ước. Bề dày lớp vỏ được phóng đại để dễ nhìn; mô hình không theo tỉ lệ chính xác.',reviewStatus:'in_review',sourceIds:['nasa-layers','usgs-interior','usgs-mantle']},
  {id:'spheres',name:'Các quyển tự nhiên',subtitle:'Quan sát đất, nước, không khí và sinh vật cùng tương tác.',notice:'Cảnh quan giả định, chỉ minh họa vùng gần bề mặt. Các quyển giao nhau, không phải năm lớp vỏ lồng kín quanh Trái Đất.',reviewStatus:'in_review',sourceIds:['nasa-systems','nasa-life','usgs-interior']},
  {id:'plates',name:'Các mảng kiến tạo',subtitle:'Địa cầu, tạo núi và hệ quả chuyển động mảng.',notice:'Địa cầu dùng dữ liệu USGS; các mặt cắt minh họa cơ chế bằng màu và kích thước quy ước, không theo tỉ lệ hay thời gian thực.',reviewStatus:'in_review',sourceIds:['usgs-plate','usgs-mantle','usgs-boundaries','natural-earth','nps-collision','nps-subduction','nps-transform','nps-rift','usgs-plate-motion','usgs-quake-science','usgs-quake-prediction']},
  {id:'atmosphere',name:'Khí áp & gió mùa',subtitle:'Hình thành áp cao, áp thấp và quan sát hướng gió theo mùa.',notice:'Sơ đồ học tập theo mùa. Vị trí khí áp, đường gió và tốc độ phát đều là quy ước.',reviewStatus:'in_review',sourceIds:[...WEATHER_SOURCES.map(source=>source.id),'natural-earth']},
];
export const getEarthModule=(id:string|null|undefined)=>EARTH_MODULES.find(module=>module.id===id);

export const EARTH_LAYERS:EarthPart[]=[
  {id:'crust',name:'Vỏ Trái Đất',color:'#589a91',short:'Lớp đá ngoài cùng, rất mỏng',detail:'Vỏ là lớp đá ngoài cùng, tạo nên phần lục địa và đáy đại dương. Vỏ đại dương thường mỏng hơn vỏ lục địa.',remember:'Vỏ Trái Đất khác thạch quyển: thạch quyển còn gồm phần trên cùng cứng của man-ti.'},
  {id:'mantle',name:'Man-ti',color:'#d88946',short:'Lớp dày nằm giữa vỏ và nhân',detail:'Man-ti dày khoảng 2.900 km, chủ yếu là đá rắn. Ở thời gian địa chất rất dài, vật chất có thể biến dạng và dịch chuyển chậm.',remember:'Không coi toàn bộ man-ti là một biển magma lỏng.'},
  {id:'outer-core',name:'Nhân ngoài',color:'#d95b48',short:'Vật chất kim loại ở trạng thái lỏng',detail:'Nhân ngoài bao quanh nhân trong, chủ yếu gồm sắt và ni-ken ở trạng thái lỏng.',remember:'Nhân ngoài và nhân trong cùng thuộc lớp nhân trong cách chia ba lớp chính.'},
  {id:'inner-core',name:'Nhân trong',color:'#f0ca64',short:'Phần rắn ở trung tâm',detail:'Nhân trong nằm ở trung tâm, chủ yếu gồm sắt và ni-ken ở trạng thái rắn dù nhiệt độ rất cao.',remember:'Trạng thái vật chất còn phụ thuộc áp suất, không chỉ nhiệt độ.'},
];
export const NATURAL_SPHERES:(EarthPart&{id:SphereId})[]=[
  {id:'lithosphere',name:'Thạch quyển',color:'#a78a70',short:'Vỏ và phần trên cùng cứng của man-ti',detail:'Thạch quyển là phần cứng ngoài cùng gồm vỏ và phần trên cùng cứng của man-ti. Khối đá trong cảnh chỉ minh họa phần gần bề mặt của thạch quyển.',remember:'Thạch quyển được chia thành các mảng kiến tạo.'},
  {id:'atmosphere',name:'Khí quyển',color:'#8fc7e6',short:'Lớp không khí bao quanh Trái Đất',detail:'Khí quyển là lớp không khí bao quanh Trái Đất. Trong cảnh, không gian phía trên mặt đất và mây giúp em nhận biết phần khí quyển gần bề mặt.',remember:'Mây chỉ là một dấu hiệu quan sát; khí quyển không chỉ gồm mây.'},
  {id:'hydrosphere',name:'Thủy quyển',color:'#4e9ec5',short:'Toàn bộ nước trên Trái Đất',detail:'Theo cách dùng trong SGK, thủy quyển gồm nước ở thể lỏng, rắn và hơi: đại dương, nước trên lục địa, nước ngầm, băng tuyết và hơi nước.',remember:'Không chỉ nước biển mới thuộc thủy quyển.'},
  {id:'soil',name:'Thổ nhưỡng quyển',color:'#b28052',short:'Lớp đất có khả năng nuôi cây',detail:'Đất có vật chất khoáng, hữu cơ, nước và không khí. Lớp đất trên lục địa và đảo giúp thực vật sinh trưởng; độ dày và đặc điểm thay đổi theo nơi.',remember:'Lớp đất không phải một vỏ đất nông nghiệp phủ kín toàn bộ đáy đại dương.'},
  {id:'biosphere',name:'Sinh quyển',color:'#72ae74',short:'Không gian có sự sống',detail:'Sinh quyển gồm sinh vật và không gian sống của chúng. Cây trên đất và sinh vật trong nước cho thấy sinh quyển giao với những bộ phận tự nhiên khác.',remember:'Sinh quyển không phải một lớp riêng tách khỏi đất, nước và không khí.'},
];
export const SPHERE_INTERACTIONS=[
  {id:'rain',name:'Mưa xuống',from:'atmosphere',to:'hydrosphere',text:'Nước trong mây thuộc thủy quyển và nằm trong khí quyển. Khi mưa xuống, nước bổ sung cho đất, sông, hồ và biển.'},
  {id:'infiltration',name:'Nước thấm vào đất',from:'hydrosphere',to:'soil',text:'Một phần nước thấm vào các lỗ hổng của đất; đất chứa cả nước và không khí.'},
  {id:'roots',name:'Cây hút nước',from:'soil',to:'biosphere',text:'Rễ cây lấy nước trong đất. Sự sống liên hệ chặt chẽ với điều kiện đất và nước.'},
  {id:'evaporation',name:'Nước trở lại không khí',from:'hydrosphere',to:'atmosphere',text:'Nước có thể bốc hơi từ bề mặt nước vào không khí. Nhiệt và nước cùng tham gia tương tác.'},
] as const;

export const BOUNDARY_TYPES:{id:BoundaryKind;name:string;color:string;text:string}[]=[
  {id:'convergent',name:'Xô vào nhau',color:'#f08f77',text:'Hai mảng tiến lại gần nhau. Một mảng có thể bị hút chìm; khi hai mảng lục địa va chạm, vật chất có thể bị nén ép và nâng lên thành núi.'},
  {id:'divergent',name:'Tách xa nhau',color:'#86d7d2',text:'Hai mảng rời xa nhau. Vật chất nóng từ phía dưới có thể đi lên, hình thành vỏ mới ở những nơi tách giãn.'},
  {id:'transform',name:'Trượt ngang',color:'#e7c971',text:'Hai mảng trượt ngang qua nhau. Ma sát và sự giải phóng năng lượng ở ranh giới có thể gây động đất.'},
  {id:'other',name:'Khác trong nguồn',color:'#aab7c8',text:'Các đoạn được nguồn USGS ghi là Other; không tự gán chúng vào ba kiểu tiếp xúc trên.'},
];
export const PLATE_LABELS=[
  {id:'pacific',name:'Thái Bình Dương',aliases:['Pacific'],longitude:-155,latitude:5},
  {id:'eurasian',name:'Á–Âu',aliases:['Eurasian','Eurasia'],longitude:85,latitude:45},
  {id:'african',name:'Phi',aliases:['African','Africa'],longitude:20,latitude:5},
  {id:'north-american',name:'Bắc Mĩ',aliases:['North American','North America'],longitude:-105,latitude:45},
  {id:'south-american',name:'Nam Mĩ',aliases:['South American','South America'],longitude:-60,latitude:-20},
  {id:'antarctic',name:'Nam Cực',aliases:['Antarctic','Antarctica'],longitude:15,latitude:-75},
  {id:'indian',name:'Ấn Độ',aliases:['Indian'],longitude:75,latitude:10},
  {id:'australian',name:'Ô-xtrây-li-a',aliases:['Australian','Australia'],longitude:135,latitude:-25},
  {id:'nazca',name:'Na-xca',aliases:['Nazca'],longitude:-95,latitude:-20},
  {id:'philippine',name:'Phi-líp-pin',aliases:['Philippine'],longitude:135,latitude:20},
];
export const EARTH_LESSON_MODULES:EarthLessonModule[]=[
  {lessonId:'geo6-b10',module:'structure',sectionIds:['geo6-b10-sgk-1'],focus:'crust',task:'Mở mặt cắt và đọc thứ tự ba lớp chính: vỏ, man-ti, nhân.'},
  {lessonId:'geo6-b10',module:'plates',sectionIds:['geo6-b10-sgk-2'],task:'Tìm một ranh giới mảng nằm dưới đại dương.'},
  {lessonId:'geo6-b11',module:'plates',sectionIds:['geo6-b11-sgk-2'],focus:'collision',task:'Tua mô phỏng va chạm lục địa: quan sát đá uốn nếp, vỏ dày lên và dãy núi hình thành.'},
  {lessonId:'geo6-b12',module:'plates',sectionIds:['geo6-b12-sgk-1','geo6-b12-sgk-2'],focus:'subduction',task:'So sánh hút chìm tạo dãy núi lửa với trượt ngang có thể gây động đất.'},
  {lessonId:'geo6-b15',module:'spheres',sectionIds:['geo6-b15-sgk-2'],focus:'atmosphere',task:'Nhận biết phần không khí gần mặt đất và đọc lại các tầng khí quyển trong bài.'},
  {lessonId:'geo6-b19',module:'spheres',sectionIds:['geo6-b19-sgk-1','geo6-b19-sgk-2'],focus:'hydrosphere',task:'Theo dõi nước đi giữa không khí, mặt nước và đất.'},
  {lessonId:'geo6-b20',module:'spheres',sectionIds:['geo6-b20-sgk-2','geo6-b20-sgk-3'],focus:'hydrosphere',task:'Liên hệ nước mặt và nước trong đất với các dạng nước đã học.'},
  {lessonId:'geo6-b21',module:'spheres',sectionIds:['geo6-b21-sgk-1'],focus:'hydrosphere',task:'Nhận biết nước biển là một bộ phận của thủy quyển.'},
  {lessonId:'geo6-b22',module:'spheres',sectionIds:['geo6-b22-sgk-1','geo6-b22-sgk-2'],focus:'soil',task:'Quan sát lớp đất trên đá và sự liên hệ giữa đất, nước, cây.'},
  {lessonId:'geo6-b23',module:'spheres',sectionIds:['geo6-b23-sgk-1','geo6-b23-sgk-2'],focus:'biosphere',task:'Tìm sinh vật sống trên đất và trong nước.'},
  {lessonId:'geo10-b04',module:'structure',sectionIds:['geo10-b04-sgk-2'],focus:'crust',task:'Phân biệt lớp vỏ mỏng bên ngoài với các phần nằm sâu hơn.'},
  {lessonId:'geo10-b06',module:'structure',sectionIds:['geo10-b06-sgk-1'],focus:'mantle',task:'Giải thích vì sao thạch quyển không đồng nghĩa với vỏ Trái Đất.'},
  {lessonId:'geo10-b06',module:'plates',sectionIds:['geo10-b06-sgk-2'],task:'Đối chiếu ranh giới mảng và ba kiểu tiếp xúc.'},
  {lessonId:'geo10-b07',module:'plates',sectionIds:['geo10-b07-sgk-1'],focus:'collision',task:'Quan sát nén ép, uốn nếp và nâng địa hình; phân biệt với hút chìm tạo dãy núi lửa.'},
  {lessonId:'geo10-b08',module:'plates',sectionIds:['geo10-b08-sgk-2'],task:'Quan sát ranh giới rồi đối chiếu bản đồ động đất, núi lửa trong SGK. Các đường trên địa cầu là ranh giới mảng, không phải vị trí mọi trận động đất.'},
  {lessonId:'geo10-b09',module:'spheres',sectionIds:['geo10-b09-sgk-1'],focus:'atmosphere',task:'Phân biệt khí quyển với thủy quyển và sinh quyển.'},
  {lessonId:'geo10-b11',module:'spheres',sectionIds:['geo10-b11-sgk-1'],focus:'hydrosphere',task:'Chỉ ra các dạng nước và mối liên hệ với các quyển khác.'},
  {lessonId:'geo10-b12',module:'spheres',sectionIds:['geo10-b12-sgk-1'],focus:'hydrosphere',task:'Nhận biết nước biển thuộc thủy quyển và tương tác với không khí.'},
  {lessonId:'geo10-b14',module:'spheres',sectionIds:['geo10-b14-sgk-1'],focus:'soil',task:'Phân biệt đất có khả năng nuôi cây với lớp đá bên dưới.'},
  {lessonId:'geo10-b15',module:'spheres',sectionIds:['geo10-b15-sgk-1','geo10-b15-sgk-2'],focus:'biosphere',task:'Giải thích vì sao không thể tách sinh quyển khỏi đất và nước.'},
  {lessonId:'geo10-b17',module:'spheres',sectionIds:['geo10-b17-sgk-1','geo10-b17-sgk-2'],task:'Chọn một tương tác để giải thích tính thống nhất của vỏ địa lí.'},
  {lessonId:'geo6-b15',module:'atmosphere',sectionIds:['geo6-b15-sgk-4','geo6-b15-sgk-5'],focus:'formation',task:'Quan sát hai cột khí, sau đó xem các đai khí áp và hướng gió quanh tâm áp.'},
  {lessonId:'geo7-b05',module:'atmosphere',sectionIds:['geo7-b05-sgk-2'],focus:'monsoon',task:'Đối chiếu hướng gió mùa châu Á trong sơ đồ tháng 1 và tháng 7.'},
  {lessonId:'geo8-b04',module:'atmosphere',sectionIds:['geo8-b04-sgk-1'],focus:'monsoon',task:'Xem gió mùa Đông Nam Á và liên hệ sự khác nhau về mưa giữa các miền Việt Nam.'},
  {lessonId:'geo10-b09',module:'atmosphere',sectionIds:['geo10-b09-sgk-3'],focus:'circulation',task:'Đổi bán cầu và tâm áp để giải thích hướng gió. Liên hệ với gió mùa.'},
  {lessonId:'geo12-b02',module:'atmosphere',sectionIds:['geo12-b02-sgk2-t1'],focus:'monsoon',task:'Đối chiếu hoàn lưu theo mùa với biểu hiện thiên nhiên nhiệt đới ẩm gió mùa.'},
];
export const getEarthModulesForLesson=(id:string)=>EARTH_LESSON_MODULES.filter(item=>item.lessonId===id);
export const earthModuleUrl=(id:EarthModuleId,from?:string)=>`/mo-hinh-3d/trai-dat?modun=${id}${from?`&from=${encodeURIComponent(from)}`:''}`;
