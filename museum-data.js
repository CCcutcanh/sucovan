const cloneData=value=>JSON.parse(JSON.stringify(value));
/* =====================================================================
   DỮ LIỆU MẪU: Chiến dịch Điện Biên Phủ 1954 (giáo viên có thể sửa/xoá tất cả)
   Quy ước kịch bản: mỗi dòng là một đoạn thuyết minh. Với sa hình, dòng bắt đầu
   bằng [n] sẽ làm nổi bật điểm chú thích số n.
   ===================================================================== */
export const DEFAULT_DBP={
meta:{
  title:'Bảo tàng ảo',
  war:'Chiến dịch Điện Biên Phủ 1954',
  subtitle:'Bước vào các phòng trưng bày để tìm hiểu chiến dịch qua tranh, sa hình, đạo cụ, ảnh và tư liệu.',
  welcome:`Chào mừng các em đến với bảo tàng ảo về chiến dịch Điện Biên Phủ năm 1954.
Chúng ta sẽ lần lượt đi qua các phòng trưng bày. Hãy quan sát thật kỹ từng hiện vật và ghi lại điều em thấy thú vị nhé.`,
  outro:`Buổi tham quan đến đây là kết thúc.
Hãy cùng thảo luận: theo các em, yếu tố nào đã làm nên thắng lợi của chiến dịch?`
},
settings:{transition:'curtain',voice:false,rate:1},
items:[
{id:'keo-phao',type:'tranh',art:'keo-phao',title:'Kéo pháo vào trận địa',date:'Tranh minh hoạ, đầu năm 1954',origin:'Hình minh hoạ mẫu, có thể thay bằng tranh thật',
 detail:`Đầu năm 1954, những khẩu pháo lớn được đưa lên các sườn núi quanh lòng chảo Điện Biên Phủ hoàn toàn bằng sức người, qua những con đường rừng dốc hẹp do bộ đội và dân công mở.
Khi tình hình thay đổi, Bộ chỉ huy chiến dịch quyết định chuyển từ phương châm "đánh nhanh, thắng nhanh" sang "đánh chắc, tiến chắc". Pháo phải được kéo ra khỏi trận địa rồi lại kéo vào vị trí mới, đòi hỏi quyết tâm và kỷ luật rất cao.`,
 script:`Bức tranh này tái hiện cảnh bộ đội và dân công kéo pháo lên các sườn núi quanh Điện Biên Phủ.
Những khẩu pháo nặng được kéo bằng sức người, qua đèo cao và vực sâu, trong điều kiện mưa rừng và thiếu thốn.
Hãy nhìn dáng người của họ: cả thân mình nghiêng về phía trước, dồn toàn bộ sức lực vào sợi dây.
Sự chuẩn bị gian khổ ấy đã tạo nên thế trận bất ngờ đối với quân đội Pháp.`,
 question:'Vì sao việc đưa pháo lên trận địa bằng sức người lại có ý nghĩa quan trọng đối với chiến dịch?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'sa-ban',type:'sahinh',art:'sa-ban',title:'Sa hình tập đoàn cứ điểm Điện Biên Phủ',date:'Sơ đồ minh hoạ, không theo tỉ lệ',origin:'Hình minh hoạ mẫu',
 detail:`Sa hình thể hiện lòng chảo Mường Thanh, nơi quân Pháp xây dựng tập đoàn cứ điểm gồm ba phân khu: Bắc, Trung tâm và Nam.
Hãy bấm vào các điểm đánh số để xem diễn biến, hoặc chọn từng đợt tấn công ở phía trên sa hình.`,
 script:`Đây là sa hình thung lũng Mường Thanh. Quân Pháp bố trí một tập đoàn cứ điểm mạnh, chia thành ba phân khu: Bắc, Trung tâm và Nam.
[1] Ngày 13 tháng 3 năm 1954, chiến dịch mở màn bằng trận đánh vào cứ điểm Him Lam ở phía Bắc.
[2] Tiếp đó là cứ điểm Độc Lập.
[3] Rồi đến Bản Kéo. Đến ngày 17 tháng 3, phân khu Bắc bị tiêu diệt, kết thúc đợt tấn công thứ nhất.
[4] Đợt hai là những trận giằng co ác liệt trên các quả đồi phía Đông, nhất là đồi A1, nơi quân ta đào hầm ngầm đặt khối bộc phá.
[5] Đợt ba, ngày 7 tháng 5, quân ta tiến vào trung tâm Mường Thanh và bắt sống Bộ chỉ huy của tập đoàn cứ điểm.
[6] Cụm cứ điểm Hồng Cúm ở phía Nam bị cô lập và sau đó chấm dứt kháng cự.`,
 question:'Hãy sắp xếp ba đợt tấn công theo thứ tự thời gian và giải thích vì sao trận đánh đầu tiên diễn ra ở phân khu phía Bắc.',img:'',text:'',
 phases:`Đợt 1 (13 đến 17/3/1954)
Đợt 2 (30/3 đến 30/4/1954)
Đợt 3 (1 đến 7/5/1954)`,
 hotspots:`28 | 26 | 1 | Him Lam | Cứ điểm phía Bắc, nơi nổ súng mở màn chiến dịch vào chiều 13/3/1954. Tại đây, chiến sĩ Phan Đình Giót đã lấy thân mình lấp lỗ châu mai.
50 | 12 | 1 | Độc Lập | Cứ điểm phía Bắc, bị tiến công trong đợt 1. Quân Pháp mất thêm một vị trí quan trọng ở vòng ngoài.
68 | 27 | 1 | Bản Kéo | Cụm cứ điểm phía Bắc cuối cùng bị tiêu diệt (17/3/1954). Sau đợt 1, phân khu Bắc không còn, sân bay Mường Thanh bị uy hiếp.
76 | 52 | 2 | Các đồi phía Đông (A1, C1, D1, E1) | Cửa ngõ bảo vệ trung tâm. Đợt 2 diễn ra giằng co ác liệt, nhất là ở đồi A1. Ngày 6/5, khối bộc phá đặt trong hầm ngầm dưới đồi A1 được kích nổ, mở đường cho đợt tổng công kích cuối cùng.
44 | 52 | 3 | Trung tâm Mường Thanh | Nơi có sở chỉ huy và sân bay. Chiều 7/5/1954, quân ta tiến vào hầm chỉ huy, bắt sống tướng Đờ Cát-tơ-ri cùng Bộ chỉ huy.
44 | 84 | 3 | Hồng Cúm | Cụm cứ điểm phía Nam, bị cô lập khi trung tâm thất thủ; lực lượng tại đây chấm dứt kháng cự sau ngày 7/5.`,inTour:true},
{id:'tong-cong-kich',type:'tranh',art:'tong-cong-kich',title:'Tổng công kích ngày 7/5/1954',date:'Tranh minh hoạ, 7/5/1954',origin:'Hình minh hoạ mẫu, có thể thay bằng tranh thật',
 detail:`Chiều ngày 7/5/1954, sau 56 ngày đêm chiến đấu, quân ta tiến vào sở chỉ huy của tập đoàn cứ điểm, bắt sống tướng Đờ Cát-tơ-ri (Christian de Castries) cùng toàn bộ Bộ chỉ huy.
Chiến dịch kết thúc thắng lợi, tạo bước ngoặt cho cuộc kháng chiến chống thực dân Pháp.`,
 script:`Bức tranh tái hiện khoảnh khắc quyết định của chiến dịch.
Ngày 7 tháng 5 năm 1954, bộ đội ta tiến công trên toàn mặt trận. Chiều hôm đó, quân ta tiến vào hầm sở chỉ huy và bắt sống tướng Đờ Cát-tơ-ri cùng toàn bộ Bộ chỉ huy.
Chiến dịch kết thúc thắng lợi sau năm mươi sáu ngày đêm.`,
 question:'Thắng lợi ở Điện Biên Phủ tác động như thế nào đến Hội nghị Giơ-ne-vơ?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'xe-tho',type:'daocu',art:'xe-tho',title:'Chiếc xe đạp thồ',date:'Phương tiện vận tải, 1953 đến 1954',origin:'Hình minh hoạ mẫu',
 detail:`Xe đạp thồ được gia cố khung và gắn thêm đòn tay dài để dắt, giữ thăng bằng, nhờ vậy có thể chở hàng trăm ki-lô-gam lương thực, đạn dược qua đường rừng.
Cùng với gánh gồng, xe cút kít, ngựa thồ và hàng trăm nghìn dân công hoả tuyến, xe thồ là mạch máu hậu cần của chiến dịch.`,
 script:`Đây là chiếc xe đạp thồ, một phương tiện giản dị nhưng có sức mạnh lớn trong chiến dịch.
Khung xe được gia cố, thêm một thanh gỗ hoặc tre dài để dắt và giữ thăng bằng, nhờ vậy mỗi chiếc xe có thể chở hàng trăm ki-lô-gam lương thực và đạn dược.
Cùng với hàng trăm nghìn dân công hoả tuyến, những chiếc xe thồ đã nối liền hậu phương với mặt trận.`,
 question:'Vì sao có thể nói hậu cần là yếu tố quyết định của chiến dịch này?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'bep-hoang-cam',type:'daocu',art:'bep-hoang-cam',title:'Bếp Hoàng Cầm',date:'Dụng cụ cấp dưỡng, kháng chiến chống Pháp',origin:'Hình minh hoạ mẫu',
 detail:`Bếp được đào sâu dưới đất, dẫn khói qua một rãnh dài rồi toả ra nhiều lỗ nhỏ trên mặt đất, nên khói loãng đi và khó bị máy bay địch phát hiện.
Bếp mang tên anh nuôi Hoàng Cầm, người sáng tạo ra loại bếp này.`,
 script:`Bếp Hoàng Cầm là một sáng kiến nhỏ nhưng rất thông minh của bộ đội ta.
Bếp được đào dưới đất, khói đi qua một đường rãnh dài rồi tản ra nhiều lỗ nhỏ, nên khói loãng đi và khó bị máy bay địch phát hiện.
Nhờ vậy, bộ đội vẫn có cơm nóng ngay cả khi đóng quân gần trận địa.`,
 question:'Em hãy nêu thêm một sáng kiến khác của bộ đội và nhân dân ta nhằm khắc phục khó khăn trong chiến tranh.',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'co-chien-thang',type:'anh',art:'co-chien-thang',title:'Lá cờ trên nóc hầm chỉ huy',date:'Ảnh minh hoạ, chiều 7/5/1954',origin:'Hình minh hoạ mẫu, nên thay bằng ảnh tư liệu gốc',
 detail:`Chiều 7/5/1954, lá cờ "Quyết chiến Quyết thắng" được cắm trên nóc hầm sở chỉ huy của tập đoàn cứ điểm.
Đây là hình ảnh biểu tượng cho thắng lợi của chiến dịch Điện Biên Phủ.`,
 script:`Đây là hình ảnh biểu tượng của chiến thắng: lá cờ Quyết chiến Quyết thắng tung bay trên nóc hầm sở chỉ huy.
Chiều ngày 7 tháng 5 năm 1954, sau năm mươi sáu ngày đêm chiến đấu, tập đoàn cứ điểm Điện Biên Phủ đã bị tiêu diệt.
Em hãy nhìn bố cục bức ảnh: ánh mắt của chúng ta bị thu hút về đâu?`,
 question:'Vì sao hình ảnh lá cờ trên nóc hầm chỉ huy trở thành biểu tượng của chiến thắng?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'dan-cong',type:'anh',art:'dan-cong',title:'Dân công hoả tuyến',date:'Ảnh minh hoạ, năm 1954',origin:'Hình minh hoạ mẫu, nên thay bằng ảnh tư liệu gốc',
 detail:`Hàng trăm nghìn dân công từ nhiều vùng đã gánh gạo, đẩy xe, thồ hàng, đi đêm qua rừng núi dưới sự đe doạ của máy bay địch để đưa lương thực, đạn dược ra mặt trận.`,
 script:`Phía sau mỗi trận đánh là những con đường dài của dân công hoả tuyến.
Họ gánh gạo, đẩy xe, thồ hàng, đi đêm qua rừng núi, dưới sự đe doạ của máy bay địch.
Không có họ thì pháo không thể tới nơi, bộ đội không đủ lương thực để chiến đấu lâu dài.`,
 question:'Theo em, vai trò của hậu phương trong chiến dịch được thể hiện như thế nào qua bức ảnh này?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'quyet-dinh',type:'tailieu',art:'',title:'Quyết định chuyển phương châm tác chiến',date:'Tóm lược tư liệu, cuối tháng 1/1954',origin:'Nội dung mẫu, nên thay bằng văn bản gốc',
 detail:`Đây là tư liệu về một quyết định quan trọng trước khi chiến dịch bước vào giai đoạn quyết định.`,
 text:`Tóm lược tư liệu (nội dung mẫu, thay bằng văn bản gốc)
Cuối tháng 1 năm 1954, Đảng uỷ và Bộ chỉ huy chiến dịch nhận định rằng phương châm "đánh nhanh, thắng nhanh" có nguy cơ thất bại, vì quân địch đã tăng cường lực lượng và xây dựng công sự vững chắc.
Quyết định: chuyển sang phương châm "đánh chắc, tiến chắc", hoãn cuộc tấn công, kéo pháo ra khỏi vị trí, tổ chức lại hậu cần và chuẩn bị chiến trường kỹ hơn.
Ý nghĩa: đây được xem là một trong những quyết định quan trọng góp phần tạo nên thắng lợi của chiến dịch.`,
 script:`Đây là tư liệu về quyết định quan trọng vào cuối tháng 1 năm 1954.
Ban đầu, phương án là đánh nhanh, thắng nhanh. Nhưng khi quân địch tăng cường và xây dựng công sự vững chắc, Bộ chỉ huy đã quyết định chuyển sang đánh chắc, tiến chắc.
Quyết định ấy cho thấy sự cân nhắc thận trọng và dám thay đổi khi tình hình thay đổi.`,
 question:'Em đánh giá thế nào về việc dám thay đổi phương châm khi tình hình thay đổi?',img:'',phases:'',hotspots:'',inTour:true},
{id:'gio-ne-vo',type:'tailieu',art:'',title:'Hiệp định Giơ-ne-vơ (21/7/1954)',date:'Tóm lược tư liệu, 21/7/1954',origin:'Nội dung mẫu, nên thay bằng văn bản gốc',
 detail:`Hiệp định ghi nhận kết quả của cuộc kháng chiến chống thực dân Pháp và tạo cơ sở pháp lý quốc tế cho độc lập, chủ quyền của các nước Đông Dương.`,
 text:`Tóm lược tư liệu (nội dung mẫu, thay bằng văn bản gốc)
Hiệp định về chấm dứt chiến sự ở Việt Nam được ký tại Giơ-ne-vơ ngày 21 tháng 7 năm 1954.
Các nước tham dự cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào và Cam-pu-chia.
Vĩ tuyến 17 được chọn làm giới tuyến quân sự tạm thời để tập kết, chuyển quân; dự kiến tổ chức tổng tuyển cử để thống nhất đất nước.`,
 script:`Sau chiến thắng Điện Biên Phủ, Hội nghị Giơ-ne-vơ đi đến ký kết hiệp định vào ngày 21 tháng 7 năm 1954.
Hiệp định công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào và Cam-pu-chia.
Vĩ tuyến 17 được dùng làm giới tuyến quân sự tạm thời, chờ ngày thống nhất đất nước.`,
 question:'Vì sao có thể nói thắng lợi quân sự ở Điện Biên Phủ đã tạo thế mạnh trên bàn đàm phán?',img:'',phases:'',hotspots:'',inTour:true}
]};

/* =====================================================================
   CHỦ ĐỀ MẪU: Kháng chiến chống quân Xiêm (1784 – 1785)
   Số liệu theo sách giáo khoa Lịch sử 8; các tài liệu có thể ghi khác.
   ===================================================================== */
export const XIEM={
meta:{
  title:'Bảo tàng ảo',
  war:'Kháng chiến chống quân Xiêm (1784 – 1785)',
  subtitle:'Nguyễn Huệ, người sau này là vua Quang Trung, và trận Rạch Gầm – Xoài Mút: vì sao quân ít hơn lại đánh thắng quân đông.',
  welcome:`Chào mừng các em đến với bảo tàng ảo về cuộc kháng chiến chống quân Xiêm xâm lược của Nguyễn Huệ, người sau này là vua Quang Trung.
Chúng ta sẽ cùng tìm hiểu vì sao quân ít hơn lại có thể đánh thắng quân đông.`,
  outro:`Buổi tham quan đến đây là kết thúc.
Hãy cùng thảo luận: vì sao Nguyễn Huệ chọn đánh ở khúc sông này, và điều đó cho thấy gì về nghệ thuật quân sự của ông?`
},
settings:{transition:'curtain',voice:true,rate:1,voiceName:'',tourMinutes:4},
items:[
{id:'boi-canh',type:'tailieu',art:'',title:'Bối cảnh: quân Xiêm kéo vào Gia Định',date:'Tóm lược tư liệu, năm 1784',origin:'Tổng hợp từ sách giáo khoa Lịch sử 8, nên thay bằng văn bản gốc',
 detail:`Đây là tư liệu về bối cảnh dẫn đến trận Rạch Gầm – Xoài Mút.
Lưu ý: năm 1785 Nguyễn Huệ chưa lên ngôi. Ông lên ngôi hoàng đế, lấy niên hiệu Quang Trung, vào năm 1788.`,
 text:`Tóm lược tư liệu (tổng hợp từ sách giáo khoa Lịch sử 8, nên thay bằng văn bản gốc)
Sau khi chính quyền chúa Nguyễn ở Đàng Trong bị lật đổ, Nguyễn Ánh nhiều lần bị Tây Sơn đánh bại nên sang Xiêm cầu viện.
Cuối tháng 7 năm 1784, quân Xiêm kéo vào Gia Định và nhanh chóng chiếm phần lớn miền tây Gia Định.
Cuối năm 1784, Nguyễn Nhạc cử Nguyễn Huệ đem thủy quân vào Nam để phản công. Nguyễn Huệ đặt đại bản doanh ở Mỹ Tho.`,
 script:`Năm 1784, Nguyễn Ánh nhiều lần thất bại trước Tây Sơn nên sang Xiêm cầu viện.
Cuối tháng bảy, quân Xiêm kéo vào Gia Định và chiếm phần lớn miền tây Gia Định.
Cuối năm ấy, Nguyễn Nhạc cử Nguyễn Huệ đem thủy quân vào Nam để phản công.`,
 question:'Việc Nguyễn Ánh cầu viện quân Xiêm đã đẩy tình hình đất nước vào nguy cơ gì?',img:'',phases:'',hotspots:'',inTour:true},
{id:'tuong-quan',type:'dohoa',art:'tuong-quan',title:'Tương quan lực lượng giữa hai bên',date:'Đồ họa phân tích, năm 1785',origin:'Đồ họa do tác giả dựng từ số liệu sách giáo khoa; các tài liệu khác có thể ghi khác',
 detail:`Đồ họa so sánh quân số và thuyền chiến của hai bên. Con số khoảng 5 vạn và khoảng 2 vạn là số liệu làm tròn thường dùng trong sách giáo khoa.
Điều quan trọng không chỉ là con số mà còn là thế trận: bên đông hơn chưa chắc đã mạnh hơn nếu bất lợi về địa hình và chủ quan.`,
 script:`Hãy nhìn đồ họa này. Quân Xiêm khoảng năm vạn người, cùng chừng ba trăm chiến thuyền. Quân Tây Sơn khoảng hai vạn người, chưa bằng một nửa.
Tính ra, quân Xiêm đông gấp hai phẩy năm lần.
Nhưng đông chưa chắc đã mạnh: quân Xiêm xa lạ với sông nước vùng này, còn Tây Sơn có pháo binh mạnh và được nhân dân giúp chuẩn bị trận địa.`,
 question:'Nếu hai bên đánh giáp mặt ở nơi trống trải thì kết quả có thể ra sao? Vì sao Nguyễn Huệ không chọn cách đó?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'thuy-binh',type:'tranh',art:'thuy-binh',title:'Rạng sáng trên sông Tiền',date:'Tranh minh họa, đầu năm 1785',origin:'Hình minh họa mẫu, có thể thay bằng tranh thật',
 detail:`Thủy binh Tây Sơn ém quân trong các rạch nhỏ và sau những cù lao, ẩn dưới tán cây rậm hai bờ sông. Mặt sông yên ắng, nhưng một trận địa phục kích đã sẵn sàng.
Nhân dân Tiền Giang đóng góp rất nhiều để giúp quân Tây Sơn chuẩn bị trận địa.`,
 script:`Rạng sáng trên sông Tiền, thủy binh Tây Sơn ém quân trong các rạch nhỏ và sau cù lao.
Mặt sông phẳng lặng, nhưng dưới tán cây hai bờ là cả một trận địa đã sẵn sàng.`,
 question:'Vì sao yếu tố bí mật và sự giúp đỡ của nhân dân lại đặc biệt quan trọng với một trận phục kích?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'tran-dia',type:'sahinh',art:'sa-ban-rg',title:'Sa hình trận địa Rạch Gầm – Xoài Mút',date:'Sơ đồ minh họa, không theo tỉ lệ',origin:'Hình minh họa mẫu',
 detail:`Sa hình thể hiện khúc sông Tiền từ Rạch Gầm đến Xoài Mút, dài chừng 7 km, rộng khoảng 1 km. Giữa sông có cù lao Thới Sơn, hai bên bờ cây cối rậm rạp và nhiều kênh rạch nhỏ.
Hãy bấm vào các điểm đánh số để xem vai trò của từng vị trí.`,
 script:`Đây là sa hình khúc sông Tiền từ Rạch Gầm đến Xoài Mút, dài chừng bảy ki-lô-mét.
 [1] Nguyễn Huệ đặt đại bản doanh ở Mỹ Tho và trực tiếp khảo sát sông, chọn khúc có cù lao cùng nhiều kênh rạch làm trận địa.
 [2] Trong đêm trước trận đánh, quân Tây Sơn bí mật bố trí lực lượng ở hai bờ, cù lao và các nhánh sông.
 [3] Khi đội thuyền Xiêm tiến sâu vào khu vực đã chọn, quân Tây Sơn đồng loạt đánh từ nhiều hướng.
 [4] Thủy binh từ Rạch Gầm khóa đuôi, từ Xoài Mút chặn đầu đội hình địch.
 [5] Pháo binh phối hợp với hỏa công; đường rút bị cắt, đoàn thuyền Xiêm rối loạn.
Lưu ý: một số tài liệu ghi ngày trận đánh khác nhau.`,
 question:'Theo em, vì sao khúc sông này thuận lợi cho phục kích hơn một khúc sông rộng và thẳng?',img:'',text:'',
 phases:`Bố trí trận địa
Tổng công kích`,
 hotspots:`88 | 87 | 1 | Mỹ Tho (đại bản doanh) | Nơi Nguyễn Huệ đóng đại bản doanh, ở phía hạ lưu so với khúc sông quyết chiến.
50 | 50 | 1 | Cù lao Thới Sơn | Cù lao giữa sông, cùng các nhánh sông nhỏ quanh đó là nơi ém quân, giấu pháo và xuất phát của thuyền chiến Tây Sơn.
30 | 12 | 1 | Hai bờ cây rậm, nhiều kênh rạch | Địa hình rậm rạp, nhiều kênh rạch giúp che giấu lực lượng mai phục và cơ động nhanh.
15 | 15 | 2 | Rạch Gầm (khóa đuôi) | Thủy binh Tây Sơn từ đây lao ra khóa đuôi, chặn đường rút lui của đoàn thuyền Xiêm.
85 | 15 | 2 | Xoài Mút (chặn đầu) | Thủy binh Tây Sơn từ đây lao ra chặn đầu, không cho đoàn thuyền Xiêm tiến tiếp.`,inTour:true},
{id:'phim-rg',type:'phim',art:'rach-gam-phim',title:'Phim sa hình: trận Rạch Gầm – Xoài Mút',date:'Phim ngắn khoảng 1 phút, rạng sáng 19/1/1785',origin:'Sơ đồ động minh họa, không theo tỉ lệ; số liệu theo sách giáo khoa',
 detail:`Bấm "Phát phim" để xem diễn biến trận đánh qua sáu cảnh, hoặc kéo thanh tua để dừng ở từng cảnh. Phần ghi chú phân tích của mỗi cảnh hiện ngay dưới màn hình.
Lưu ý: một số tài liệu ghi trận đánh diễn ra ngày 20/1/1785.`,
 script:`Bắt đầu phim. Quân Xiêm đông gấp hơn hai lần, kéo cả đoàn thuyền vào sông Tiền. Nếu đánh giáp mặt ở chỗ rộng, Tây Sơn khó thắng.
Nguyễn Huệ cho vài thuyền nhỏ ra khiêu chiến rồi giả thua bỏ chạy. Quân Xiêm chủ quan, ỷ đông nên đuổi theo vào khúc sông đã chọn.
Khi cả đoàn thuyền đã lọt vào trận địa, thủy binh từ Rạch Gầm khóa đuôi, từ Xoài Mút chặn đầu, quân hai bờ và cù lao lao ra chia cắt đội hình địch.
Pháo bắn dồn dập từ bờ, cù lao và thuyền chiến, kết hợp hỏa công. Thuyền địch nối nhau bốc cháy; càng đông, họ càng chen chúc và rối loạn.
Bị chia cắt, các thuyền Xiêm không thể cứu viện nhau. Đội hình tan vỡ, nhiều thuyền cháy hoặc đắm.
Chỉ trong chưa đầy một ngày, phần lớn quân Xiêm bị tiêu diệt, số còn lại chạy bộ qua Chân Lạp. Lợi thế số đông của địch đã bị biến thành điểm yếu.`,
 question:'Hãy chỉ ra thời điểm quân Xiêm bắt đầu mất lợi thế số đông và giải thích vì sao.',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'hoa-cong',type:'tranh',art:'hoa-cong',title:'Hỏa công trên sông Tiền',date:'Tranh minh họa, năm 1785',origin:'Hình minh họa mẫu, có thể thay bằng tranh thật',
 detail:`Lửa cháy sáng rực trên mặt sông. Hỏa công là cách đánh hiệu quả với những đoàn thuyền gỗ đi sát nhau trong khúc sông hẹp: một thuyền cháy có thể làm cháy lan sang nhiều thuyền khác.`,
 script:`Lửa sáng rực trên mặt sông Tiền. Hỏa công là cách đánh rất hiệu quả với những đoàn thuyền gỗ đi sát nhau.`,
 question:'Vì sao đội hình đông và dày đặc lại dễ bị thiệt hại nặng bởi hỏa công?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'la-co-tay-son',type:'daocu',art:'co-tay-son',title:'Lá cờ Tây Sơn',date:'Mô hình tái dựng theo hình ảnh tham khảo',origin:'Họa tiết dựa trên hình ảnh tham khảo; chưa xác minh đây là mẫu cờ thống nhất của quân Tây Sơn',
 detail:`Mô hình lá cờ sử dụng nền đỏ, viền vàng và hình tròn vàng ở giữa, dựa trên hình ảnh tham khảo được cung cấp. Đây là cách tái hiện trực quan cho không gian trưng bày, không khẳng định mọi đơn vị Tây Sơn đều dùng cùng một mẫu cờ.`,
 script:`Đây là mô hình lá cờ Tây Sơn được tái dựng theo hình ảnh tham khảo: nền đỏ, viền vàng và hình tròn vàng ở giữa. Màu sắc và biểu tượng giúp lá cờ nổi bật khi trưng bày, nhưng hiện vật này là mô phỏng minh họa, không phải khẳng định về một mẫu cờ thống nhất trong toàn quân Tây Sơn.`,
 question:'Một biểu tượng trên cờ có thể giúp tập hợp và nhận diện lực lượng như thế nào?',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'chien-luoc',type:'dohoa',art:'chien-luoc',title:'Chiến lược: từ thế yếu đến thế thắng',date:'Đồ họa phân tích',origin:'Tổng hợp theo sách giáo khoa Lịch sử 8 và các bài nghiên cứu',
 detail:`Nguyễn Huệ không đối đầu trực diện mà lựa chọn địa hình, nhử địch vào trận địa, chặn đầu khóa đuôi để chia cắt, rồi dùng hỏa lực và hỏa công đánh nhanh dứt điểm.
Nhờ vậy, lợi thế số đông của địch bị biến thành bất lợi trong khúc sông hẹp.`,
 script:`Tổng hợp lại, Nguyễn Huệ làm bốn việc. Một, chọn khúc sông hẹp có cù lao và kênh rạch để mai phục. Hai, nhử địch bằng thuyền nhỏ. Ba, chặn đầu khóa đuôi, chia cắt đội hình. Bốn, dùng pháo và hỏa công đánh nhanh dứt điểm.
Nhờ vậy, thế yếu về quân số đã trở thành thế thắng.`,
 question:'Trong bốn bước trên, theo em bước nào quyết định nhất? Hãy giải thích.',img:'',text:'',phases:'',hotspots:'',inTour:true},
{id:'y-nghia',type:'tailieu',art:'',title:'Ý nghĩa của chiến thắng',date:'Tóm lược tư liệu',origin:'Tổng hợp từ sách giáo khoa và báo chí, nên thay bằng văn bản gốc',
 detail:`Chiến thắng Rạch Gầm – Xoài Mút đập tan cuộc xâm lược của quân Xiêm, thể hiện tài chỉ huy của Nguyễn Huệ và sức mạnh đoàn kết của nhân dân.`,
 text:`Tóm lược tư liệu (tổng hợp, nên thay bằng văn bản gốc)
Chiến thắng đập tan âm mưu xâm lược của quân Xiêm, chấm dứt mộng bành trướng của Xiêm La đối với Đại Việt.
Nguyễn Huệ chứng tỏ tài chỉ huy chiến lược và chiến thuật: biết tận dụng địa hình, thời cơ và sức mạnh đoàn kết của nhân dân.
Chiến thắng là biểu tượng của ý chí đoàn kết, dũng cảm, bất khuất và chống ngoại xâm.
Thắng lợi tạo điều kiện để phong trào Tây Sơn tiếp tục tiến ra Bắc, lật đổ chính quyền Lê – Trịnh và chấm dứt cục diện chia cắt đất nước.`,
 script:`Chiến thắng Rạch Gầm – Xoài Mút đã đập tan âm mưu xâm lược của quân Xiêm.
Nguyễn Huệ cho thấy tài chỉ huy khi tận dụng địa hình, thời cơ và sự giúp sức của nhân dân.
Thắng lợi còn tạo điều kiện để phong trào Tây Sơn tiến ra Bắc.`,
 question:'Chiến thắng này cho thấy những phẩm chất nào của người chỉ huy và nhân dân?',img:'',phases:'',hotspots:'',inTour:true},
{id:'ket-qua-xiem',type:'tailieu',art:'',title:'Kết quả trận Rạch Gầm – Xoài Mút',date:'Rạng sáng 19/1/1785 (một số nguồn ghi ngày khác)',origin:'Tham khảo tóm tắt EZ Sử do người dùng cung cấp; quân số và ngày trận có dị bản',
 detail:`Trong chưa đầy một ngày, quân Tây Sơn phá tan lực lượng thủy binh Xiêm và một bộ phận quân Nguyễn.`,
 text:`Tóm lược tư liệu
Trong chưa đầy một ngày, khoảng 300 thuyền và 2 vạn thủy binh Xiêm cùng một bộ phận quân của chúa Nguyễn bị quân Tây Sơn đánh tan.
Chiêu Tăng, Chiêu Sương cùng một số tàn quân chạy lên bờ bắc sông Mỹ Tho, mở đường qua Quang Hóa và Chân Lạp để về Xiêm.
Sau khi mất chỗ dựa quân sự, Nguyễn Ánh rời vùng Long Hồ – Mỹ Tho – Ba Lai, chạy về Hà Tiên rồi tiếp tục lánh sang Xiêm cầu viện.
Lưu ý: tài liệu có thể ghi khác nhau về quân số, số thuyền và ngày diễn ra trận đánh.`,
 script:`Trong chưa đầy một ngày, quân Tây Sơn phá tan thủy binh Xiêm ở Rạch Gầm – Xoài Mút.
Chiêu Tăng, Chiêu Sương cùng một số tàn quân chạy qua Chân Lạp về Xiêm. Nguyễn Ánh mất chỗ dựa quân sự và phải tiếp tục lẩn trốn, cầu viện.`,
 question:'Vì sao thất bại ở Rạch Gầm – Xoài Mút khiến Nguyễn Ánh mất chỗ dựa quân sự?',img:'',phases:'',hotspots:'',inTour:true},
{id:'tulieu-cau-vien',type:'tulieuanh',title:'Tranh vẽ Nguyễn Ánh cầu viện quân Xiêm',date:'Tháng 3 năm Giáp Thìn, 1784',origin:'Tranh vẽ tư liệu; nên đối chiếu lại nguồn gốc',detail:'Sau nhiều lần thất bại trước Tây Sơn, Nguyễn Ánh sang Xiêm cầu viện. Cuối năm 1784, quân Xiêm do Chiêu Tăng và Chiêu Sương chỉ huy kéo vào Gia Định, mở đầu cuộc xâm lược bị chặn đứng tại Rạch Gầm – Xoài Mút.',script:'',question:'',img:'images/cauvien.webp',art:'',text:'',phases:'',hotspots:'',inTour:false,gallerySlot:''},
{id:'tulieu-chien-luoc',type:'tulieuanh',title:'Lược đồ chiến thắng Rạch Gầm – Xoài Mút',date:'Đồ họa minh họa, 1785',origin:'Sơ đồ khái quát, không theo tỉ lệ',detail:'Lược đồ thể hiện thế trận chặn đầu, khóa đuôi của thủy binh Tây Sơn trên khúc sông Tiền, kết hợp pháo binh hai bờ và lực lượng ém ở cù lao Thới Sơn.',script:'',question:'',img:'images/chien-luoc.webp',art:'',text:'',phases:'',hotspots:'',inTour:false,gallerySlot:''},
{id:'tulieu-hoa-cong',type:'tulieuanh',title:'Hỏa công trên sông Tiền',date:'Tranh minh họa, 1785',origin:'Hình minh họa mẫu, có thể thay bằng ảnh tư liệu thật',detail:'Hỏa công là cách đánh hiệu quả với đoàn thuyền gỗ đi sát nhau trong khúc sông hẹp: một thuyền cháy có thể làm cháy lan sang nhiều thuyền khác.',script:'',question:'',img:'images/hoa-cong.webp',art:'',text:'',phases:'',hotspots:'',inTour:false,gallerySlot:''},
{id:'tulieu-thuy-binh',type:'tulieuanh',title:'Tranh minh họa trận Rạch Gầm – Xoài Mút',date:'Tranh minh họa, 1785',origin:'Hình minh họa mẫu, có thể thay bằng ảnh tư liệu thật',detail:'Thủy binh Tây Sơn ém quân trong các rạch nhỏ và sau những cù lao, ẩn dưới tán cây rậm hai bờ sông, chờ đoàn thuyền Xiêm lọt vào trận địa.',script:'',question:'',img:'images/thuy-binh.jpg',art:'',text:'',phases:'',hotspots:'',inTour:false,gallerySlot:''},
{id:'tulieu-dai-bac',type:'tulieuanh',title:'Đại bác trên thuyền chiến Tây Sơn',date:'Vũ khí, thế kỷ XVIII',origin:'Hình minh họa mẫu, nên thay bằng ảnh hiện vật thật',detail:'Đại bác được bố trí trên thuyền chiến và tại các vị trí phòng thủ, góp phần tạo hỏa lực mạnh trong các trận đánh của quân Tây Sơn.',script:'',question:'',img:'images/dai-bac.webp',art:'',text:'',phases:'',hotspots:'',inTour:false,gallerySlot:''},
{id:'tulieu-y-nghia',type:'tulieuanh',title:'Ý nghĩa của chiến thắng',date:'Tóm lược tư liệu',origin:'Tổng hợp từ sách giáo khoa và báo chí, nên thay bằng văn bản gốc',detail:'Hai chiến thắng Rạch Gầm – Xoài Mút và Ngọc Hồi – Đống Đa thể hiện tài chỉ huy của Nguyễn Huệ – Quang Trung, nghệ thuật tận dụng địa hình, thời cơ và sức mạnh đoàn kết của nhân dân.',script:'',question:'',img:'images/y-nghia.jpg',art:'',text:'',phases:'',hotspots:'',inTour:false,gallerySlot:''}
]};

export const THANH={
meta:{title:'Bảo tàng ảo',war:'Kháng chiến chống quân Thanh (1788 – 1789)',subtitle:'Nguyễn Huệ lên ngôi Hoàng đế, lấy niên hiệu Quang Trung, rồi chỉ huy chiến dịch giải phóng Thăng Long.',welcome:'Cùng tìm hiểu chiến dịch chống quân Thanh và chiến thắng Ngọc Hồi – Đống Đa dưới sự chỉ huy của Hoàng đế Quang Trung.',outro:'Hãy cùng thảo luận: địa hình, thời cơ và cách tổ chức tiến công đã góp phần làm nên chiến thắng như thế nào?'},
settings:{transition:'curtain',voice:true,rate:1,voiceName:'',tourMinutes:4},
items:[
{id:'thanh-hanh-quan',campaign:'thanh',type:'dohoa',title:'Hành quân thần tốc ra Bắc',date:'Cuối năm 1788 – đầu năm 1789',origin:'Sơ đồ khái quát, không theo tỉ lệ',detail:'Quang Trung lên ngôi Hoàng đế tại Phú Xuân, rồi tổ chức hành quân ra Bắc. Đạo quân tiến qua Tam Điệp và chia hướng đánh vào các đồn lũy bảo vệ Thăng Long.',text:'Phú Xuân → Tam Điệp → Thăng Long. Các mũi tiến công được phối hợp để đánh vào hệ thống phòng thủ của quân Thanh trong dịp Tết Kỷ Dậu.',script:'Quang Trung lên ngôi Hoàng đế ở Phú Xuân rồi tiến quân ra Bắc. Từ Tam Điệp, quân Tây Sơn chia hướng, phối hợp tiến công các đồn lũy của quân Thanh.',question:'Việc chọn thời điểm Tết có ý nghĩa gì đối với yếu tố bất ngờ?',img:'',art:'',phases:'',hotspots:'',inTour:true},
{id:'thanh-tran-dia',campaign:'thanh',type:'sahinh',title:'Sa hình chiến dịch Ngọc Hồi – Đống Đa',date:'Tết Kỷ Dậu, 1789',origin:'Mô hình khái quát, không theo tỉ lệ',detail:'Sa hình thể hiện các hướng tiến công của quân Tây Sơn từ Tam Điệp vào các đồn lũy phía nam Thăng Long và trận Đống Đa.',text:'Từ căn cứ Tam Điệp, quân Tây Sơn tiến công dồn dập. Đồn Ngọc Hồi bị đánh ở cửa ngõ phía nam; đạo quân của Đô đốc Long tiến vào Đống Đa. Quân Thanh rút chạy khỏi Thăng Long.',script:'Đêm mồng bốn Tết Kỷ Dậu, quân Tây Sơn tiến công các đồn tiền tiêu. Rạng sáng mồng năm, trận Ngọc Hồi và mũi tiến công vào Đống Đa làm tan vỡ hệ thống phòng thủ phía nam Thăng Long. Quân Thanh tháo chạy, Quang Trung tiến vào Thăng Long.',question:'Vì sao cần phối hợp nhiều mũi tiến công thay vì chỉ đánh một cửa?',img:'',art:'',phases:'Đêm mồng bốn Tết: tiến công đồn tiền tiêu\nRạng sáng mồng năm: đánh Ngọc Hồi và Đống Đa\nQuân Thanh rút khỏi Thăng Long',hotspots:'24 | 72 | 1 | Tam Điệp | Căn cứ tập kết và xuất phát của quân Tây Sơn trước cuộc tiến công ra Bắc.\n70 | 74 | 1 | Đồn Ngọc Hồi | Cửa ngõ phía nam Thăng Long, nơi diễn ra trận đánh lớn trong ngày mồng năm Tết Kỷ Dậu.\n78 | 51 | 2 | Đống Đa | Hướng tiến công của đạo quân Đô đốc Long, đánh vào lực lượng quân Thanh ở phía tây nam thành.\n52 | 24 | 2 | Thăng Long | Quang Trung tiến vào kinh thành sau khi quân Thanh rút chạy.',inTour:true},
{id:'thanh-quang-trung',campaign:'thanh',type:'tailieu',title:'Nguyễn Huệ – Hoàng đế Quang Trung',date:'1753 – 1792',origin:'Tư liệu khái quát; nên đối chiếu với nguồn lịch sử',detail:'Nguyễn Huệ là một trong những thủ lĩnh của phong trào Tây Sơn. Trước khi lên ngôi, ông thường được gọi là Bắc Bình Vương. Cuối năm 1788, ông lên ngôi Hoàng đế, lấy niên hiệu Quang Trung, trực tiếp chỉ huy cuộc tiến quân ra Bắc chống quân Thanh.',text:'Nguyễn Huệ, thường được gọi là Bắc Bình Vương trước khi lên ngôi, là nhà lãnh đạo chính trị và quân sự của phong trào Tây Sơn. Cuối năm 1788, ông lên ngôi Hoàng đế, lấy niên hiệu Quang Trung.\nCùng Nguyễn Nhạc và Nguyễn Lữ, ông là một trong những lãnh đạo tiêu biểu của phong trào Tây Sơn. Chiến dịch chống quân Thanh năm 1788–1789 thể hiện năng lực tổ chức và chỉ huy của ông.',script:'Nguyễn Huệ, thường được gọi là Bắc Bình Vương trước khi lên ngôi, là một lãnh đạo của phong trào Tây Sơn. Cuối năm 1788, ông lên ngôi Hoàng đế, lấy niên hiệu Quang Trung, rồi trực tiếp chỉ huy chiến dịch chống quân Thanh.',question:'Những quyết định nào cho thấy năng lực tổ chức và chỉ huy của Quang Trung?',img:'',art:'',phases:'',hotspots:'',inTour:true},
{id:'thanh-ket-qua',campaign:'thanh',type:'tailieu',title:'Kết quả và ý nghĩa chiến thắng',date:'Tết Kỷ Dậu, 1789',origin:'Tư liệu khái quát; nên đối chiếu với nguồn lịch sử',detail:'Chiến thắng Ngọc Hồi – Đống Đa đánh bại cuộc tiến công của quân Thanh và đưa Quang Trung tiến vào Thăng Long.',text:'Quân Tây Sơn đánh tan hệ thống đồn lũy của quân Thanh ở phía nam Thăng Long; quân Thanh rút chạy và Quang Trung tiến vào kinh thành.\nChiến thắng bảo vệ nền độc lập, thể hiện khả năng tổ chức hành quân và tiến công táo bạo, đồng thời trở thành dấu mốc tiêu biểu trong lịch sử chống ngoại xâm.',script:'Chiến thắng Ngọc Hồi – Đống Đa làm tan vỡ hệ thống phòng thủ của quân Thanh ở phía nam Thăng Long. Quân Thanh rút chạy, Quang Trung tiến vào kinh thành. Thắng lợi bảo vệ nền độc lập và trở thành dấu mốc tiêu biểu trong lịch sử dân tộc.',question:'Địa hình và thời cơ đã được tận dụng ra sao trong chiến dịch?',img:'',art:'',phases:'',hotspots:'',inTour:true},
{id:'thanh-bai-hoc',campaign:'thanh',type:'tailieu',title:'Bài học về chiến lược và thời cơ',date:'Liên hệ lịch sử',origin:'Tư liệu người dùng cung cấp; các số liệu Tết Mậu Thân cần đối chiếu nguồn',detail:'Nghệ thuật tổ chức lực lượng, tạo bất ngờ và phối hợp nhiều mũi tiến công thường được nhắc đến khi nghiên cứu các chiến dịch lịch sử.',text:'Bài học về xây dựng chiến lược, nắm thời cơ và phối hợp lực lượng được vận dụng, phát triển trong những bối cảnh lịch sử khác nhau.\nMột liên hệ là Tổng tiến công và nổi dậy Tết Mậu Thân 1968. Tư liệu bạn cung cấp nêu đợt tiến công đồng loạt bắt đầu đêm 30 rạng sáng 31/1, diễn ra từ vĩ tuyến 17 đến Cà Mau, với mục tiêu tại 6 thành phố, 44 thị xã và hàng trăm quận lỵ. Tài liệu đó cũng nêu bối cảnh Hoa Kỳ đưa hơn 50 vạn quân vào miền Nam; cần kiểm tra mốc và cách tính quân số trước khi trích dẫn.\nĐây là cuộc chiến khác về thời đại, lực lượng và mục tiêu, không nên xem là cùng một trận đánh hay cùng điều kiện với Ngọc Hồi – Đống Đa.',script:'Lịch sử cho thấy việc chuẩn bị chiến lược, nắm thời cơ và phối hợp lực lượng luôn quan trọng. Có thể liên hệ đến Tết Mậu Thân năm 1968, nhưng cần đặt mỗi sự kiện trong hoàn cảnh riêng, không đồng nhất hai cuộc chiến.',question:'Khi rút ra bài học lịch sử, vì sao cần phân biệt bối cảnh của từng cuộc chiến và kiểm tra số liệu?',img:'',art:'',phases:'',hotspots:'',inTour:true},
{id:'thanh-vi-sao-thang',campaign:'thanh',type:'tailieu',title:'Vì sao quân Thanh thất bại?',date:'Tết Kỷ Dậu, 1789',origin:'Tư liệu tổng hợp; nên đối chiếu với nguồn chính sử',detail:'Quân Thanh đông nhưng phải dàn trải lực lượng, chủ quan và mất cảnh giác trong dịp Tết. Quân Tây Sơn hành quân thần tốc, tiến công nhiều hướng, phối hợp chặt chẽ và được nhân dân địa phương ủng hộ nên đã giành thắng lợi nhanh chóng.',script:'Quân Thanh thất bại trước hết vì chủ quan, kiêu ngạo. Tướng Tôn Sĩ Nghị cùng quân lính cho rằng quân Tây Sơn còn ở xa, nên không đề phòng trong dịp Tết Kỷ Dậu.\nThứ hai, quân Thanh phải dàn trải lực lượng để giữ nhiều đồn lũy từ Thăng Long đến biên giới, trong khi quân Tây Sơn tập trung đánh vào những vị trí then chốt như Ngọc Hồi và Đống Đa.\nThứ ba, quân Tây Sơn hành quân thần tốc, giữ bí mật và phối hợp nhiều mũi tiến công cùng lúc, khiến quân Thanh không kịp ứng cứu cho nhau.\nCuối cùng, nhân dân các địa phương đã ủng hộ quân Tây Sơn, góp lương thực, dẫn đường và tham gia chiến đấu, làm nên sức mạnh tổng hợp của cuộc kháng chiến.',question:'Những yếu tố nào quyết định thắng lợi nhanh chóng của quân Tây Sơn trước quân Thanh?',text:'- Quân Thanh chủ quan, mất cảnh giác trong dịp Tết.\n- Lực lượng quân Thanh bị dàn trải, khó ứng cứu lẫn nhau.\n- Quân Tây Sơn hành quân thần tốc, giữ bí mật, tiến công nhiều hướng.\n- Nhân dân địa phương ủng hộ, góp sức cùng quân Tây Sơn.',phases:'',hotspots:'',inTour:true},
{id:'thanh-tuong-quang-trung',campaign:'thanh',type:'daocu',title:'Tượng Quang Trung',date:'Mô hình minh họa',origin:'Mô phỏng hình khối, không phải hiện vật gốc',detail:'Mô hình tượng trưng cho người chỉ huy chiến dịch Ngọc Hồi – Đống Đa.',text:'',script:'',question:'Những phẩm chất nào của người chỉ huy được thể hiện qua chiến dịch?',img:'',art:'',phases:'',hotspots:'',inTour:true},
{id:'tulieu-quan-tay-son',campaign:'thanh',type:'tulieuanh',title:'Tranh vẽ trận Đống Đa',date:'Mùng 5 Tết Kỷ Dậu, 1789',origin:'Tranh vẽ tư liệu; nên đối chiếu lại nguồn gốc',detail:'Đạo quân của Đô đốc Long tiến công đồn Đống Đa, góp phần làm tan vỡ hệ thống phòng thủ của quân Thanh ở phía nam Thăng Long trong những ngày đầu xuân Kỷ Dậu.',text:'',script:'',question:'',img:'images/quantayson.webp',art:'',phases:'',hotspots:'',inTour:false,gallerySlot:''},
{id:'tulieu-luoc-do-tay-son',campaign:'thanh',type:'tulieuanh',title:'Lược đồ chiến thắng của nghĩa quân Tây Sơn',date:'Cuối năm 1788 – đầu năm 1789',origin:'Sơ đồ khái quát, không theo tỉ lệ',detail:'Lược đồ khái quát các hướng tiến quân của nghĩa quân Tây Sơn từ căn cứ Tam Điệp ra Bắc, đánh vào các đồn lũy phòng thủ của quân Thanh.',text:'',script:'',question:'',img:'images/thanh-hanh-quan.webp',art:'',phases:'',hotspots:'',inTour:false,gallerySlot:''}
]};

export const XIEM_IDS=new Set(XIEM.items.map(item=>item.id));
export const CAMPAIGN_VERSION=1;
export const DEFAULT={
meta:Object.assign({},XIEM.meta,{war:'Kháng chiến chống quân Xiêm và quân Thanh',subtitle:'Hai chiến thắng của Nguyễn Huệ – Quang Trung: Rạch Gầm – Xoài Mút và Ngọc Hồi – Đống Đa.',welcome:'Khám phá hai chiến dịch chống ngoại xâm của Nguyễn Huệ – Quang Trung: kháng chiến chống quân Xiêm và chiến thắng quân Thanh.',outro:'Hãy so sánh cách Nguyễn Huệ – Quang Trung lựa chọn địa hình, thời cơ và cách phối hợp lực lượng trong hai chiến dịch.'}),
settings:cloneData(XIEM.settings),campaignVersion:CAMPAIGN_VERSION,
items:[...XIEM.items.map(item=>Object.assign({},item,{campaign:'xiem'})),...THANH.items]
};
export const THEMES=[
 {id:'xiem',name:'Kháng chiến chống quân Xiêm (1784 – 1785)',data:XIEM},
 {id:'thanh',name:'Kháng chiến chống quân Thanh (1788 – 1789)',data:THANH},
 {id:'dbp',name:'Chiến dịch Điện Biên Phủ (1954)',data:DEFAULT_DBP}
];
