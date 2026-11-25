import type {EvidenceFact} from './ReasoningResponse';

export interface TransferMetric {label:string;unit:string;start:number;end:number;}
export interface TransferSheet {
 id:string;title:string;context:string;claim:string;
 metrics:readonly [TransferMetric,TransferMetric];
 feedback:string;missing:string;
}
export interface TransferPair {
 id:string;lessonId:string;label:string;
 sheets:readonly [TransferSheet,TransferSheet];
 source:{title:string;url:string};
}
export const TRANSFER_PAIRS:readonly TransferPair[]=[
 {
  id:'forest',lessonId:'geo7-b17',label:'Lớp 7 · Diện tích cây và rừng tự nhiên',
  sheets:[
   {id:'forest-before',title:'Phiếu trước · Cảnh quan A',context:'Một khu vực gồm rừng tự nhiên và phần cây trồng. Hai mốc dùng cùng ranh giới và cách phân loại; diện tích rừng tự nhiên nằm trong tổng diện tích có cây che phủ.',
    claim:'Diện tích có cây che phủ tăng, nên diện tích rừng tự nhiên và chất lượng mọi sinh cảnh đều đã phục hồi.',
    metrics:[{label:'Tổng diện tích có cây che phủ',unit:'ha',start:80,end:88},{label:'Diện tích rừng tự nhiên',unit:'ha',start:50,end:45}],
    feedback:'Diện tích có cây tăng 8 ha (10%) nhưng rừng tự nhiên giảm 5 ha (10%). Hai chỉ tiêu không đồng nghĩa. Bảng bác bỏ phần nhận định rừng tự nhiên tăng; chưa đo chất lượng sinh cảnh hoặc nguyên nhân biến động.',
    missing:'Cần loài cây, cấu trúc rừng, kết nối sinh cảnh, đất/nước và ý kiến cộng đồng. Chỉ tăng diện tích có cây chưa xác nhận phục hồi đầy đủ.'},
   {id:'forest-after',title:'Phiếu sau · Vùng rừng ven biển B',context:'Một cảnh quan ven biển khác, gồm rừng tự nhiên và phần cây trồng. Hai mốc dùng cùng ranh giới và cách phân loại; rừng tự nhiên là một phần diện tích có cây che phủ.',
    claim:'Diện tích có cây che phủ tăng, nên diện tích rừng tự nhiên và chất lượng mọi sinh cảnh đều đã phục hồi.',
    metrics:[{label:'Tổng diện tích có cây che phủ',unit:'ha',start:60,end:66},{label:'Diện tích rừng tự nhiên',unit:'ha',start:40,end:36}],
    feedback:'Diện tích có cây tăng 6 ha (10%) nhưng rừng tự nhiên giảm 4 ha (10%). Bối cảnh ven biển không làm hai chỉ tiêu trở thành một. Chưa có bằng chứng để kết luận chất lượng mọi sinh cảnh phục hồi hoặc quy biến động cho một nguyên nhân.',
    missing:'Cần loài, cấu trúc và kết nối sinh cảnh, chế độ nước, đất và sinh kế. Kết luận phải giới hạn ở hai chỉ tiêu diện tích của cảnh quan B.'},
  ],
  source:{title:'FAO · Forest and Landscape Restoration',url:'https://www.fao.org/sustainable-forest-management/toolbox/modules/forest-and-landscape-restoration/basic-knowledge/en/'},
 },
 {
  id:'trade',lessonId:'geo11-b03',label:'Lớp 11 · Thị trường, doanh thu và lợi nhuận',
  sheets:[
   {id:'trade-before',title:'Phiếu trước · Cơ sở may A',context:'Sau khi mở thêm thị trường xuất khẩu, cơ sở A có hai kỳ bán cùng loại sản phẩm. Giá ghi bằng cùng một đơn vị tiền giả định ở mỗi kỳ; chưa có chi phí, lạm phát hoặc nhóm đối chứng.',
    claim:'Lượng hàng bán tăng chứng minh cơ sở có lợi nhuận cao hơn, chỉ nhờ mở thị trường.',
    metrics:[{label:'Lượng hàng bán',unit:'sản phẩm',start:100,end:110},{label:'Giá bán mỗi sản phẩm',unit:'đơn vị tiền/sản phẩm',start:20,end:18}],
    feedback:'Doanh thu theo giá giao dịch từng kỳ: 100 × 20 = 2 000, sau đó 110 × 18 = 1 980 đơn vị tiền, giảm 1%. Lượng bán tăng chưa bảo đảm doanh thu tăng. Chưa có chi phí nên chưa biết lợi nhuận; cùng xảy ra sau mở thị trường chưa chứng minh nguyên nhân duy nhất.',
    missing:'Cần chi phí, chất lượng, cầu, năng lực, thời gian và bằng chứng về cơ chế. Doanh thu hai kỳ chưa quy về cùng mặt bằng giá; không gọi đây là tăng trưởng thực.'},
   {id:'trade-after',title:'Phiếu sau · Cơ sở chế biến B',context:'Sau khi tham gia một hiệp định khu vực, cơ sở B có hai kỳ bán cùng loại thực phẩm đóng hộp. Hai kỳ dùng cùng đơn vị tiền giả định; chưa có chi phí, lạm phát hoặc nhóm đối chứng.',
    claim:'Lượng hàng bán tăng chứng minh cơ sở có lợi nhuận cao hơn, chỉ nhờ hiệp định.',
    metrics:[{label:'Lượng hàng bán',unit:'sản phẩm',start:80,end:88},{label:'Giá bán mỗi sản phẩm',unit:'đơn vị tiền/sản phẩm',start:50,end:45}],
    feedback:'Doanh thu theo giá giao dịch từng kỳ: 80 × 50 = 4 000, sau đó 88 × 45 = 3 960 đơn vị tiền, giảm 1%. Chưa biết lợi nhuận vì thiếu chi phí. Chưa thể quy mọi biến động cho hiệp định khi chưa xét cầu, giá, năng lực và các yếu tố khác.',
    missing:'Cần chi phí, điều khoản thực thi, thị trường và bằng chứng đối chiếu. Báo cáo phải tách cơ hội với kết quả, doanh thu với lợi nhuận và hệ giá với sản lượng.'},
  ],
  source:{title:'World Bank · World Development Report 2020',url:'https://www.worldbank.org/en/publication/wdr2020'},
 },
 {
  id:'harvest',lessonId:'geo12-b31',label:'Lớp 12 · Năng suất, sản lượng và sinh kế',
  sheets:[
   {id:'harvest-before',title:'Phiếu trước · Vùng trồng lúa A',context:'Cùng một loại lúa, phạm vi và cách thống kê ở hai vụ. Diện tích là diện tích gieo trồng của từng vụ, năng suất là mức bình quân trên diện tích đó; chưa có giá bán, chi phí hoặc số đo nước.',
    claim:'Năng suất tăng nên sản lượng và thu nhập chắc chắn tăng; có thể áp dụng cách sản xuất này ở mọi nơi.',
    metrics:[{label:'Diện tích gieo trồng',unit:'ha',start:100,end:90},{label:'Năng suất',unit:'tấn/ha',start:3,end:3.3}],
    feedback:'Sản lượng: 100 × 3 = 300 tấn, sau đó 90 × 3,3 = 297 tấn, giảm 3 tấn (1%). Năng suất tăng chưa bù phần diện tích giảm. Chưa có giá/chi phí nên không suy được thu nhập, cũng chưa có căn cứ áp dụng mọi nơi.',
    missing:'Cần nguồn nước ngọt, độ mặn theo nơi/mùa, đất, vốn, kĩ năng, giá và chi phí. Không dùng bài tính giả định để khuyến nghị sản xuất thực tế.'},
   {id:'harvest-after',title:'Phiếu sau · Vùng trồng lúa B',context:'Một vùng khác với cùng loại lúa, phạm vi và cách thống kê giữa hai vụ. Năng suất bình quân tương ứng diện tích gieo trồng từng vụ; chưa có giá bán, chi phí hoặc số đo nước.',
    claim:'Năng suất tăng nên sản lượng và thu nhập chắc chắn tăng; có thể áp dụng cách sản xuất này ở mọi nơi.',
    metrics:[{label:'Diện tích gieo trồng',unit:'ha',start:80,end:72},{label:'Năng suất',unit:'tấn/ha',start:5,end:5.5}],
    feedback:'Sản lượng: 80 × 5 = 400 tấn, sau đó 72 × 5,5 = 396 tấn, giảm 4 tấn (1%). Cần cả diện tích và năng suất để xét sản lượng. Bảng không cho thu nhập, hiệu quả nước hoặc mức phù hợp cho mọi tiểu vùng.',
    missing:'Cần điều kiện đất/nước theo mùa, sinh thái, chi phí, thị trường và sinh kế. Có thể giới hạn hoặc đổi lựa chọn khi dữ kiện mới cho thấy điều kiện khác.'},
  ],
  source:{title:'World Bank · Đa dạng hoá sinh kế ở Đồng bằng sông Cửu Long (2021)',url:'https://www.worldbank.org/en/news/feature/2021/10/21/for-mekong-delta-farmers-diversification-is-the-key-to-climate-resilience'},
 },
];
export const transferPairForLesson=(id:string)=>TRANSFER_PAIRS.find(p=>p.lessonId===id)??TRANSFER_PAIRS[0];
export const transferFacts=(sheet:TransferSheet):EvidenceFact[]=>sheet.metrics.map((m,i)=>({id:`${sheet.id}:${i}`,label:`${m.label}: ${m.start.toLocaleString('vi-VN')} → ${m.end.toLocaleString('vi-VN')} ${m.unit}`}));
