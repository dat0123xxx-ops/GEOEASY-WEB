import {BoundaryKind,TectonicScenarioId} from '../types/earthSystems';

export interface TectonicScenario {
  id:TectonicScenarioId; name:string; short:string; boundary:BoundaryKind; summary:string;
  stages:{name:string;text:string}[]; outcomes:string[]; example:string; remember:string;
  features:{id:string;name:string;detail:string}[];
  legend:{name:string;color:string}[];
  question:{question:string;options:string[];answer:number;explanation:string};
  sourceIds:string[]; reviewStatus:'in_review';
}
export const TECTONIC_SCENARIOS:TectonicScenario[]=[
  {
    id:'collision',name:'Va chạm lục địa',short:'Uốn nếp · tạo núi',boundary:'convergent',
    summary:'Hai phần lục địa ép vào nhau: đá biến dạng, vỏ dày lên và địa hình nâng cao.',
    stages:[
      {name:'Tiến lại gần',text:'Hai phần lục địa cùng tiến về vùng tiếp xúc.'},
      {name:'Nén ép',text:'Các lớp đá bị ép ngắn lại, bắt đầu uốn nếp.'},
      {name:'Nâng cao',text:'Nếp uốn rõ hơn; phần vỏ bên dưới dày lên.'},
      {name:'Dãy núi',text:'Địa hình nâng thành dãy núi. Ngoài thực tế còn có đứt gãy và xâm thực.'},
    ],
    outcomes:['Uốn nếp, đứt gãy','Vỏ dày lên','Dãy núi nâng cao'],example:'Liên hệ: dãy Hi-ma-lay-a.',
    remember:'Không phải mọi núi đều là núi lửa. Cảnh này nhấn mạnh nén ép, uốn nếp và nâng vỏ.',
    features:[
      {id:'continental-crust',name:'Vỏ lục địa',detail:'Dải đá màu giúp theo dõi sự biến dạng khi bị nén.'},
      {id:'folded-range',name:'Nếp uốn và dãy núi',detail:'Đá uốn cong và được nâng cao ở vùng va chạm.'},
      {id:'crustal-root',name:'Phần vỏ dày lên',detail:'Vỏ dày cả về phía dưới, không chỉ có phần núi trên mặt.'},
    ],
    legend:[{name:'Các lớp đá quy ước',color:'#b5a078'},{name:'Man-ti chủ yếu đá rắn',color:'#536974'}],
    question:{question:'Trong cảnh va chạm lục địa, vì sao xuất hiện dãy núi?',options:['Hai phần lục địa nén ép, làm vỏ biến dạng và nâng cao.','Mọi lớp đá đều biến thành magma.','Hai mảng luôn tách xa nhau.','Chỉ vì nước biển bốc hơi.'],answer:0,explanation:'Nén ép làm đá uốn nếp, đứt gãy, vỏ dày lên và địa hình được nâng cao.'},
    sourceIds:['nps-collision','usgs-plate-motion'],reviewStatus:'in_review',
  },
  {
    id:'subduction',name:'Hút chìm',short:'Rãnh sâu · núi lửa',boundary:'convergent',
    summary:'Phần mảng đại dương đi xuống dưới mảng kia; có thể hình thành rãnh sâu và dãy núi lửa.',
    stages:[
      {name:'Hội tụ',text:'Phần đại dương tiến về phía phần lục địa.'},
      {name:'Hút chìm',text:'Mảng đại dương đi xuống, hình thành rãnh tại vùng tiếp xúc.'},
      {name:'Magma cục bộ',text:'Chất lưu từ mảng chìm giúp đá phía trên nóng chảy cục bộ.'},
      {name:'Dãy núi lửa',text:'Một phần magma đi lên, góp phần hình thành dãy núi lửa trên mảng trên.'},
    ],
    outcomes:['Rãnh sâu','Dãy núi lửa','Có thể có động đất'],example:'Liên hệ: dãy núi lửa Cascade (Hoa Kỳ).',
    remember:'Không phải toàn bộ mảng chìm hay man-ti đều nóng chảy. Hình chỉ minh họa một trường hợp hút chìm.',
    features:[
      {id:'subducting-slab',name:'Phần mảng hút chìm',detail:'Khối đá đi xuống bên dưới mảng trên.'},
      {id:'trench',name:'Rãnh sâu',detail:'Vùng lõm tại nơi mảng bắt đầu đi xuống.'},
      {id:'volcanic-arc',name:'Dãy núi lửa',detail:'Magma có thể đi lên, tạo núi lửa ở phía mảng trên.'},
    ],
    legend:[{name:'Phần mảng đại dương',color:'#639eb6'},{name:'Phần lục địa',color:'#92aa7d'},{name:'Magma cục bộ',color:'#e99558'}],
    question:{question:'Trong cảnh hút chìm, dãy núi lửa nằm ở đâu?',options:['Ở mọi điểm trên cả hai mảng.','Trên mảng phía trên vùng hút chìm.','Luôn nằm trong nhân Trái Đất.','Chỉ ở giữa đại dương, xa mọi ranh giới.'],answer:1,explanation:'Magma hình thành cục bộ phía trên mảng chìm có thể đi lên, tạo núi lửa trên mảng trên.'},
    sourceIds:['nps-subduction','usgs-mantle'],reviewStatus:'in_review',
  },
  {
    id:'divergent',name:'Tách giãn đáy biển',short:'Sống núi · vỏ mới',boundary:'divergent',
    summary:'Hai mảng rời xa. Magma đi lên, nguội thành đá và bổ sung vỏ đại dương mới.',
    stages:[
      {name:'Rời xa',text:'Hai phía đáy đại dương chuyển động tách nhau.'},
      {name:'Đi lên',text:'Vật chất nóng đi lên; giảm áp có thể gây nóng chảy cục bộ.'},
      {name:'Vỏ mới',text:'Magma nguội thành đá, bổ sung vỏ đại dương.'},
      {name:'Sống núi',text:'Vỏ mới được đưa ra hai phía của sống núi giữa đại dương.'},
    ],
    outcomes:['Vỏ đại dương mới','Sống núi giữa đại dương','Đáy biển mở rộng'],example:'Liên hệ: sống núi giữa Đại Tây Dương.',
    remember:'Đây là tách giãn ở đại dương. Tách giãn trên lục địa còn có thể tạo thung lũng và núi đứt gãy.',
    features:[
      {id:'new-crust',name:'Vỏ đại dương mới',detail:'Dải giữa được bổ sung khi magma nguội thành đá.'},
      {id:'ocean-ridge',name:'Sống núi giữa đại dương',detail:'Dãy địa hình cao kéo dài trên đáy biển tại trung tâm tách giãn.'},
      {id:'upwelling',name:'Vật chất đi lên',detail:'Mũi tên màu cam chỉ hướng đi lên; không biểu thị toàn bộ man-ti là chất lỏng.'},
    ],
    legend:[{name:'Vỏ đại dương cũ',color:'#639eb6'},{name:'Vỏ mới quy ước',color:'#b8b983'},{name:'Magma cục bộ',color:'#e99558'}],
    question:{question:'Ở trung tâm tách giãn đáy đại dương, vỏ mới hình thành như thế nào?',options:['Do hai lục địa ép chồng lên nhau.','Do núi bị gió thổi sang.','Magma đi lên rồi nguội thành đá.','Do nhân ngoài trồi thẳng lên mặt biển.'],answer:2,explanation:'Magma nguội và đông rắn, bổ sung vỏ mới tại trung tâm tách giãn.'},
    sourceIds:['usgs-plate-motion','usgs-mantle','nps-rift'],reviewStatus:'in_review',
  },
  {
    id:'transform',name:'Trượt ngang',short:'Đứt gãy · động đất',boundary:'transform',
    summary:'Hai mảng trượt qua nhau. Đoạn đứt gãy bị kẹt có thể đột ngột trượt và giải phóng năng lượng.',
    stages:[
      {name:'Lực tác động',text:'Hai phía có xu hướng trượt ngang ngược chiều tương đối.'},
      {name:'Bị kẹt',text:'Ma sát có thể giữ một đoạn đứt gãy chưa trượt.'},
      {name:'Trượt đột ngột',text:'Khi đoạn bị kẹt trượt, năng lượng được giải phóng gây động đất.'},
      {name:'Dấu mốc lệch',text:'Dấu mốc hai bên đứt gãy đã lệch nhau sau khi trượt.'},
    ],
    outcomes:['Dịch chuyển ngang','Dấu mốc lệch','Có thể có động đất'],example:'Liên hệ: đứt gãy San Andreas (Hoa Kỳ).',
    remember:'Cảnh minh họa trượt ngang thuần túy. Vòng tròn chỉ gợi sự giải phóng năng lượng, không dự báo động đất.',
    features:[
      {id:'fault',name:'Đứt gãy',detail:'Bề mặt hai khối đá có thể trượt tương đối.'},
      {id:'offset-marker',name:'Dấu mốc lệch',detail:'Vạch sáng cho thấy hai phía đã dịch chuyển ngang.'},
      {id:'earthquake',name:'Giải phóng năng lượng',detail:'Sự trượt đột ngột ở đoạn đứt gãy bị kẹt có thể gây động đất.'},
    ],
    legend:[{name:'Hai phía mảng',color:'#92aa7d'},{name:'Dấu mốc quy ước',color:'#e7e0b1'},{name:'Vị trí đứt gãy',color:'#de9272'}],
    question:{question:'Vì sao trượt ở đứt gãy có thể gây động đất?',options:['Vì mọi đứt gãy đều có magma phun.','Vì hai mảng đứng yên mãi mãi.','Vì dấu mốc chỉ đổi màu.','Đoạn bị kẹt trượt đột ngột, giải phóng năng lượng.'],answer:3,explanation:'Năng lượng tích lũy được giải phóng khi đoạn đứt gãy bị kẹt đột ngột trượt.'},
    sourceIds:['nps-transform','usgs-quake-science','usgs-quake-prediction'],reviewStatus:'in_review',
  },
];
export const getTectonicScenario=(id:unknown)=>TECTONIC_SCENARIOS.find(item=>item.id===id);
