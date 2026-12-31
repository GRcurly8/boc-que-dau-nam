/**
 * Bộ luận quẻ cá nhân hóa theo khảo sát 2 bước cho US Tarot House
 * Kết hợp 64 quẻ Kinh Dịch (8 nhóm khí vận chuẩn cổ điển) × 20 hoàn cảnh thực tế × 6 hào động
 * Giọng văn gần gũi, dễ thương, thẳng vào vấn đề, chi tiết nhưng súc tích.
 */

export const SURVEY_TOPICS = [
  {
    id: 'tinhDuyen',
    label: 'Tình duyên',
    question: 'Chuyện tình cảm của bạn dạo này sao rồi?',
    situations: [
      { id: 'doc_than', label: 'Độc thân', hint: 'Đang mở lòng hoặc chờ người hợp gu' },
      { id: 'map_mo', label: 'Crush / Mập mờ', hint: 'Đang tìm hiểu, chưa rõ đi tới đâu' },
      { id: 'co_ny', label: 'Đang có người yêu', hint: 'Xem độ bền và hòa hợp năm nay' },
      { id: 'vua_ctay', label: 'Vừa chia tay', hint: 'Đang chữa lành hoặc lấn cấn chuyện cũ' },
    ],
  },
  {
    id: 'suNghiep',
    label: 'Công việc',
    question: 'Tình hình công việc hiện tại của bạn?',
    situations: [
      { id: 'tim_viec', label: 'Đang tìm việc', hint: 'Rải CV, phỏng vấn hoặc mới ra trường' },
      { id: 'dang_lam', label: 'Đang có công việc', hint: 'Xem đà tăng tiến, môi trường làm việc' },
      { id: 'nhay_viec', label: 'Đang tính nhảy việc', hint: 'Phân vân nên đi hay ở lại thêm' },
      { id: 'kinh_doanh', label: 'Tự làm / Kinh doanh', hint: 'Freelance, bán hàng hoặc mở tiệm riêng' },
    ],
  },
  {
    id: 'taiLoc',
    label: 'Tài chính',
    question: 'Dòng tiền của bạn đang ở trạng thái nào?',
    situations: [
      { id: 'lam_cong', label: 'Lương cố định', hint: 'Mong tăng thu, thưởng hoặc thêm nguồn phụ' },
      { id: 'kinh_doanh_tien', label: 'Buôn bán / Đầu tư', hint: 'Xem vòng quay vốn và độ sinh lời' },
      { id: 'tiet_kiem', label: 'Đang tích góp mục tiêu', hint: 'Để dành mua đồ lớn hoặc chốt xong nợ' },
      { id: 'hoc_sinh', label: 'Đi học / Mới đi làm', hint: 'Tự chủ chi tiêu, kiếm thêm thu nhập nhỏ' },
    ],
  },
  {
    id: 'sucKhoe',
    label: 'Bình an',
    question: 'Điều bạn mong nhất về sức khỏe & tinh thần?',
    situations: [
      { id: 'stress', label: 'Dạo này hay mệt / quá tải', hint: 'Cần hồi pin tinh thần và giấc ngủ' },
      { id: 'gia_dinh', label: 'Cầu bình an gia đình', hint: 'Mong nhà cửa, người thân êm ấm' },
      { id: 'thay_doi', label: 'Đổi nếp sống khỏe hơn', hint: 'Tập tành, ăn ngủ gọn gàng hơn' },
      { id: 'on_dinh', label: 'Đang ổn, giữ phong độ', hint: 'Tránh ốm vặt, giữ năng lượng đều' },
    ],
  },
  {
    id: 'tongQuan',
    label: 'Tổng quan',
    question: 'Năm mới này bạn đang mong vibe nào nhất?',
    situations: [
      { id: 'but_pha', label: 'Muốn bứt phá mạnh', hint: 'Làm điều mới, nâng cấp bản thân' },
      { id: 'on_dinh_yen', label: 'Muốn êm đềm, nhẹ đầu', hint: 'Ít biến cố, mọi thứ đều đặn' },
      { id: 'go_roi', label: 'Cần gỡ rối vận cũ', hint: 'Năm cũ hơi chững, mong đổi gió' },
      { id: 'bat_ngo', label: 'Để quẻ tự nhắn nhủ', hint: 'Xem vũ trụ muốn nhắc điều gì nhất' },
    ],
  },
];

// Phân nhóm 64 quẻ Kinh Dịch theo đúng bản chất khí vận cổ điển (đủ 1..64 không thiếu, không trùng)
const ARCHETYPE_GROUPS = {
  khai_mo: [1, 11, 14, 19, 34, 35, 42, 46, 55],
  hoa_hop: [8, 13, 16, 17, 31, 37, 45, 58, 61],
  vung_ben: [2, 9, 10, 15, 26, 32, 48, 53, 60],
  chuyen_hoa: [18, 21, 24, 40, 43, 49, 50, 59, 63, 64],
  cho_thoi: [4, 5, 20, 22, 27, 33, 52, 62],
  tinh_tao: [25, 30, 38, 44, 51, 54, 56, 57],
  tu_duong: [3, 7, 23, 28, 41],
  hoa_giai: [6, 12, 29, 36, 39, 47],
};

export const HEXAGRAM_ARCHETYPE = {};
for (const [archetype, ids] of Object.entries(ARCHETYPE_GROUPS)) {
  ids.forEach((id) => {
    HEXAGRAM_ARCHETYPE[id] = archetype;
  });
}

// Nhịp thời điểm theo Hào Ứng Nghiệm (1..6) — súc tích, dễ nhớ
export const HAO_TIMING = {
  1: {
    label: 'Hào 1 · Khởi nhịp đầu xuân',
    note: 'Tín hiệu mở sớm ngay quý 1 — cứ mạnh dạn bước bước nhỏ đầu tiên, đừng chờ hoàn hảo mới bắt đầu nha.',
  },
  2: {
    label: 'Hào 2 · Đều nhịp & có quý nhân',
    note: 'Càng sống tử tế, giữ thái độ chừng mực thì tầm tháng 2–4 âm sẽ tự nhiên có người đứng ra nâng đỡ.',
  },
  3: {
    label: 'Hào 3 · Khúc chuyển mình',
    note: 'Giữa năm dễ có một lựa chọn quan trọng. Khoan vội gật đầu ngay, ngủ một giấc suy nghĩ kỹ là chuẩn bài.',
  },
  4: {
    label: 'Hào 4 · Sát nút bứt tốc',
    note: 'Cơ hội đang ở rất gần tầm tay rồi. Chủ động mở lời và chốt rõ kỳ vọng sẽ kéo kết quả về nhanh hơn.',
  },
  5: {
    label: 'Hào 5 · Điểm rơi vượng nhất',
    note: 'Hào chủ sáng nhất trong quẻ — vận đẹp tập trung mạnh vào khoảng giữa đến cuối năm, cứ tự tin đón nhận.',
  },
  6: {
    label: 'Hào 6 · Giữ phong độ đường dài',
    note: 'Khi mọi chuyện đang xuôi chèo mát mái, nhớ tiết chế vừa độ để giữ lộc bền qua tận năm sau nha.',
  },
};

// 20 hoàn cảnh × 8 khí vận = 160 lời luận sát sườn, đúng giọng US Tarot House
const TAILORED_MATRIX = {
  /* -------------------- TÌNH DUYÊN -------------------- */
  doc_than: {
    khai_mo: {
      verdict: 'Tín hiệu thoát ế năm nay sáng rõ lắm nha. Năng lượng của bạn đang tự tin và cuốn hút sẵn, cứ bước ra ngoài là dễ bắt sóng với người xứng tầm.',
      doNow: 'Nhận lời đi chơi, cafe hoặc tham gia hội nhóm mới ngay từ đầu xuân.',
      avoid: 'Ngồi yên một chỗ chờ duyên tự rớt xuống hoặc đặt tiêu chuẩn quá cứng nhắc.',
    },
    hoa_hop: {
      verdict: 'Quẻ cực đẹp cho chuyện gặp người hợp tần số. Bạn dễ quen một người nói chuyện rất tự nhiên, ấm áp — nhiều khả năng qua bạn bè giới thiệu hoặc dịp tụ họp.',
      doNow: 'Mở lòng trò chuyện thoải mái với những mối kết nối mới quanh mình.',
      avoid: 'Ngại ngùng né tránh khi thấy đối phương chủ động bật đèn xanh.',
    },
    vung_ben: {
      verdict: 'Duyên năm nay đi kiểu mưa dầm thấm lâu, không ồn ào sét đánh nhưng cực kỳ chắc chắn. Người phù hợp có thể đã quen biết sơ từ trước hoặc xuất hiện từ tốn.',
      doNow: 'Dành thời gian tìm hiểu kỹ tính cách, lối sống thay vì chỉ xem cảm xúc ban đầu.',
      avoid: 'Nóng ruột thấy bạn bè có đôi rồi vội chọn đại cho đỡ trống trải.',
    },
    chuyen_hoa: {
      verdict: 'Đầu năm là lúc bạn chính thức khép lại gu cũ hoặc nỗi sợ cũ để đón một kiểu người hoàn toàn khác trước. Thay đổi môi trường hay diện mạo một xíu sẽ hút duyên bất ngờ.',
      doNow: 'Làm mới lịch sinh hoạt, thử đi những nơi trước giờ bạn ít ghé.',
      avoid: 'Mang bài học tổn thương cũ ra so đo với người mới vừa xuất hiện.',
    },
    cho_thoi: {
      verdict: 'Nửa đầu năm hợp để bạn chăm bản thân thật xinh và vui trước, duyên chuẩn gu sẽ tới chậm hơn một nhịp vào nửa cuối năm — nhưng tới là đáng chờ.',
      doNow: 'Tập trung nâng cấp cuộc sống riêng, nuôi dưỡng sự vui vẻ tự thân.',
      avoid: 'Sốt ruột quẹt app hay ép mình thích ai đó chỉ vì sợ cô đơn.',
    },
    tinh_tao: {
      verdict: 'Năm nay đào hoa có ghé qua khá bất ngờ, thậm chí hơn một người để ý. Nhưng quẻ nhắc bạn tỉnh táo lọc kỹ giữa người chỉ vui miệng và người thực lòng.',
      doNow: 'Quan sát cách họ hành động trong 3–4 tuần đầu trước khi đặt trọn tình cảm.',
      avoid: 'Rung động nhanh theo lời ngọt mật mà bỏ qua các dấu hiệu thiếu nhất quán.',
    },
    tu_duong: {
      verdict: 'Đầu năm chuyện tình cảm khởi động hơi chậm vì bạn còn đang bận lo nhiều việc cá nhân. Cứ gỡ gọn guồng sống trước, lúc tâm nhẹ thì người hợp tự khắc bước vào.',
      doNow: 'Sắp xếp lại thời gian cho bản thân để thực sự sẵn sàng cho một mối quan hệ.',
      avoid: 'Hẹn hò theo kiểu miễn cưỡng khi trong lòng vẫn đang quá tải chuyện khác.',
    },
    hoa_giai: {
      verdict: 'Chuyện duyên đầu năm chưa cần vội chốt ai cả. Quẻ khuyên bạn ưu tiên bảo vệ năng lượng trái tim, tránh dính vào những mối quan hệ nhập nhằng tốn cảm xúc.',
      doNow: 'Giữ tiêu chuẩn rõ ràng về sự tôn trọng và chân thành ngay từ đầu.',
      avoid: 'Cố níu kéo một cuộc trò chuyện mà chỉ có mình bạn chủ động.',
    },
  },

  map_mo: {
    khai_mo: {
      verdict: 'Mối quan hệ mập mờ này có tín hiệu bước sang trang rõ ràng rất cao nha. Chỉ cần thêm một cú hích nhẹ hoặc buổi hẹn riêng tự nhiên là dễ chốt tên gọi.',
      doNow: 'Chủ động rủ một buổi đi chơi 1-1 ấm cúng đầu năm để kéo gần khoảng cách.',
      avoid: 'Chơi trò đoán ý quá lâu khiến cả hai đều ngại không dám tiến thêm.',
    },
    hoa_hop: {
      verdict: 'Tần số hai bạn đang khớp nhau thật sự đó, không phải do bạn tự tưởng tượng đâu. Đối phương có cảm tình nhưng có thể còn hơi rụt rè, đợi thêm tín hiệu rõ từ bạn.',
      doNow: 'Bật đèn xanh dịu dàng bằng những lời quan tâm cụ thể hơn bình thường một chút.',
      avoid: 'Giả vờ lạnh lùng để thử lòng vì dễ làm người kia hiểu nhầm bạn không thích.',
    },
    vung_ben: {
      verdict: 'Chuyện này tiến chậm nhưng có độ thật, đối phương thuộc kiểu cẩn thận và muốn chắc chắn trước khi hứa hẹn. Đừng ép chốt quá gắt, cứ giữ nhịp đều là đẹp.',
      doNow: 'Quan sát sự ổn định trong cách họ xuất hiện và giữ lời với bạn mỗi tuần.',
      avoid: 'Hối thúc đòi câu trả lời ngay khi hai người chưa đi chung đủ nhiều tình huống.',
    },
    chuyen_hoa: {
      verdict: 'Tình trạng lửng lơ sẽ sớm có lời giải rõ ràng trong thời gian tới — hoặc tiến hẳn lên yêu nhau, hoặc bạn sẽ tự thấy rõ để bước ra nhẹ nhàng không còn lấn cấn.',
      doNow: 'Hỏi thẳng một câu nhẹ nhàng nhưng rõ ràng về mong muốn của cả hai.',
      avoid: 'Tiếp tục treo mình trong vùng xám hết tháng này sang tháng khác.',
    },
    cho_thoi: {
      verdict: 'Lúc này đối phương vẫn đang quan sát hoặc bận xoay xở chuyện riêng, chưa sẵn sàng bước nhanh. Bạn cứ lùi nửa bước giữ sức hút riêng, đừng chạy theo họ quá sát.',
      doNow: 'Giữ nhịp nhắn tin vừa phải và tiếp tục vui với cuộc sống riêng của bạn.',
      avoid: 'Overthinking từng tin nhắn rep chậm rồi tự làm mình xuống mood.',
    },
    tinh_tao: {
      verdict: 'Cảm xúc khá mạnh và cuốn, nhưng quẻ nhắc bạn kiểm tra xem hai người có thực sự hợp nhịp ngoài đời thật hay chỉ vui lúc nhắn tin. Tỉnh táo một xíu sẽ tránh hụt hẫng.',
      doNow: 'Gặp trực tiếp nhiều hơn và xem cách họ đối xử khi có bất đồng nhỏ.',
      avoid: 'Tô hồng đối phương quá sớm khi bạn mới biết một nửa câu chuyện của họ.',
    },
    tu_duong: {
      verdict: 'Đang có chút lệch nhịp giữa mức độ đầu tư của bạn và họ. Hãy thu bớt sự kỳ vọng lại cho cân bằng, xem họ có tự bước tới lấp khoảng trống hay không.',
      doNow: 'Đầu tư đúng bằng mức đối phương dành cho bạn, không hơn không kém.',
      avoid: 'Tự gánh hết phần duy trì cuộc trò chuyện trong khi người kia chỉ hờ hững.',
    },
    hoa_giai: {
      verdict: 'Quẻ khuyên bạn cần thành thật với lòng mình: nếu mối mập mờ này làm bạn bất an nhiều hơn vui, đã tới lúc đặt giới hạn rõ ràng để không mất thêm thời gian đầu năm.',
      doNow: 'Đặt ra mốc thời gian cho bản thân — nếu không rõ ràng thì nhẹ nhàng rút lui.',
      avoid: 'Tự biện hộ cho sự mập mờ của đối phương khi họ liên tục né cam kết.',
    },
  },

  co_ny: {
    khai_mo: {
      verdict: 'Năm nay tình cảm của hai bạn lên hương rõ rệt, dễ cùng nhau đạt cột mốc mới như đi du lịch xa, về ra mắt gia đình hoặc lên kế hoạch tương lai nghiêm túc hơn.',
      doNow: 'Lập chung một mục tiêu vui cho năm mới để cả hai cùng phấn đấu.',
      avoid: 'Chủ quan nghĩ đã quen lâu rồi nên bớt đi những cử chỉ ngọt ngào nhỏ.',
    },
    hoa_hop: {
      verdict: 'Độ ăn ý và ấm áp giữa hai bạn năm nay cực kỳ đáng ghen tị nha. Không khí dễ thương, ít cãi vặt, người kia cũng có xu hướng chiều chuộng và lắng nghe bạn hơn.',
      doNow: 'Tận dụng những buổi hẹn hò đơn giản, nấu ăn hoặc đi chơi xuân để giữ lửa.',
      avoid: 'Để chuyện bận rộn bên ngoài chiếm hết thời gian chất lượng cuối tuần.',
    },
    vung_ben: {
      verdict: 'Mối quan hệ bước vào giai đoạn đầm ấm, tin cậy và thực tế hơn. Có thể bớt chút lãng mạn màu mè nhưng đổi lại là cảm giác an toàn và đồng hành bền lâu.',
      doNow: 'Khen ngợi và cảm ơn nhau nhiều hơn vì những việc nhỏ người kia làm hằng ngày.',
      avoid: 'So sánh chuyện tình của mình với những cặp đôi hào nhoáng trên mạng.',
    },
    chuyen_hoa: {
      verdict: 'Những khúc mắc nhỏ kéo dài từ năm cũ sẽ có cơ hội nói rõ và gỡ sạch trong đầu năm. Sau lần trò chuyện thẳng thắn đó, hai bạn sẽ hiểu và tôn trọng nhau hơn hẳn.',
      doNow: 'Ngồi xuống chia sẻ điều bạn thấy chưa thoải mái bằng giọng nhẹ, không trách móc.',
      avoid: 'Giữ im lặng chiến tranh lạnh để đối phương phải tự đoán.',
    },
    cho_thoi: {
      verdict: 'Năm nay cả hai đều có những khoảng bận riêng cần không gian tập trung. Chỉ cần cho nhau chút khoảng thở lành mạnh và tin tưởng nhau thì tình cảm vẫn rất vững.',
      doNow: 'Thống nhất lịch gặp và cách hỏi thăm gọn nhẹ những tuần cao điểm bận rộn.',
      avoid: 'Bám sát kiểm soát hay suy diễn tiêu cực mỗi khi người kia cần yên tĩnh.',
    },
    tinh_tao: {
      verdict: 'Hai bạn có những điểm khác biệt về tính cách hoặc quan điểm sẽ lộ rõ hơn một chút năm nay. Không xấu đâu — chỉ cần nhường nhau đúng lúc là biến khác biệt thành bổ trợ.',
      doNow: 'Chọn bình tĩnh lắng nghe hết ý người kia trước khi phản hồi khi bất đồng.',
      avoid: 'Nói lời sắc cạnh lúc đang nóng giận hoặc lôi chuyện cũ ra nhắc lại.',
    },
    tu_duong: {
      verdict: 'Đôi lúc một trong hai người hơi gồng gánh áp lực công việc hoặc gia đình khiến tình cảm hơi trùng xuống. Một cái ôm và sự san sẻ đúng lúc sẽ giải tỏa ngay.',
      doNow: 'Hỏi thăm áp lực thật sự của người ấy và cùng chia sẻ bớt việc vặt.',
      avoid: 'Đòi hỏi đối phương lúc nào cũng phải vui vẻ hoàn hảo như lúc mới yêu.',
    },
    hoa_giai: {
      verdict: 'Quẻ nhắc năm nay dễ có va chạm nhỏ vì hiểu lầm hoặc người ngoài góp ý quá nhiều. Hai bạn chỉ cần đóng cửa bảo nhau, ưu tiên sự thấu hiểu của riêng hai người là êm.',
      doNow: 'Giải quyết chuyện hai người trực tiếp với nhau, hạn chế kể lể rộng ra ngoài.',
      avoid: 'Đưa ra quyết định chia tay hay dọa dẫm trong lúc cãi nhau nóng nảy.',
    },
  },

  vua_ctay: {
    khai_mo: {
      verdict: 'Cánh cửa cũ khép lại đúng lúc để mở ra phiên bản rạng rỡ hơn của bạn đó. Năm mới mang tới luồng năng lượng hồi phục rất nhanh — bạn sẽ sớm thấy quyết định buông tay là đúng.',
      doNow: 'Bắt tay làm một dự định cá nhân mà hồi còn yêu bạn chưa kịp làm.',
      avoid: 'Tự nhốt mình trong phòng và lướt lại ảnh cũ hay tin nhắn cũ.',
    },
    hoa_hop: {
      verdict: 'Xung quanh bạn đang có rất nhiều tình thương từ bạn bè, gia đình — và cả một duyên mới dịu dàng hơn đang chờ phía trước khi bạn sẵn sàng. Bạn không hề cô đơn đâu nha.',
      doNow: 'Chủ động gặp hội bạn thân, đi chơi đầu năm để nạp lại năng lượng vui vẻ.',
      avoid: 'Tự thu mình giấu buồn một mình vì ngại làm phiền người khác.',
    },
    vung_ben: {
      verdict: 'Vết thương lòng cần thêm một chút thời gian để lành hẳn, nhưng từng tuần trôi qua bạn sẽ thấy mình vững vàng và tỉnh táo hơn rất nhiều. Không cần ép mình quên trong ngày một ngày hai.',
      doNow: 'Giữ nhịp ăn ngủ đều đặn, chăm chút không gian sống thật gọn gàng ấm cúng.',
      avoid: 'Nhảy vội vào mối quan hệ mới chỉ để lấp chỗ trống cảm xúc.',
    },
    chuyen_hoa: {
      verdict: 'Quẻ cực sáng cho việc tháo gỡ dứt điểm nỗi buồn cũ! Giai đoạn nặng lòng nhất đã qua đỉnh điểm rồi — đầu năm bạn sẽ cảm thấy nhẹ nhõm bất ngờ như vừa trút được tảng đá.',
      doNow: 'Cất gọn kỷ vật cũ, tắt theo dõi nếu còn làm bạn chạnh lòng và bước sang chương mới.',
      avoid: 'Quay lại nhắn tin thăm dò người cũ chỉ vì một tối chợt thấy nhớ.',
    },
    cho_thoi: {
      verdict: 'Khoảng lặng sau chia tay chính là món quà giúp bạn nhìn rõ mình thực sự cần gì ở một người đồng hành. Cứ chậm lại, chữa lành trọn vẹn rồi bước tiếp sẽ gặp người xứng đáng hơn nhiều.',
      doNow: 'Viết ra 3 điều bạn không muốn lặp lại ở mối quan hệ sau để rút kinh nghiệm.',
      avoid: 'Tự trách bản thân hay ngồi phân tích mãi xem lúc đó mình làm khác thì sao.',
    },
    tinh_tao: {
      verdict: 'Đầu năm người cũ có thể bất chợt xuất hiện lại (nhắn tin chúc Tết hoặc hỏi thăm). Quẻ dặn bạn giữ cái đầu thật tỉnh — đừng để cảm xúc nhất thời kéo mình về vòng lặp cũ.',
      doNow: 'Giữ phép lịch sự vừa đủ nhưng đặt ranh giới rõ ràng nếu vấn đề cũ chưa từng đổi.',
      avoid: 'Vội tin lời hứa suông khi chưa thấy sự thay đổi thực tế nào.',
    },
    tu_duong: {
      verdict: 'Tâm trạng còn hơi chông chênh là chuyện hoàn toàn bình thường. Năm nay ưu tiên số một là cắt bớt những thứ gây hao tổn tinh thần và bồi bổ lại sự tự tin cho chính mình.',
      doNow: 'Dành ngân sách nhỏ đầu năm chăm sóc ngoại hình, sức khỏe hoặc học điều mới.',
      avoid: 'So sánh cuộc sống sau chia tay của mình với trạng thái trên mạng của người cũ.',
    },
    hoa_giai: {
      verdict: 'Nếu vẫn còn chút ấm ức hoặc câu chuyện dang dở chưa kịp nói, hãy chọn tha thứ cho nhẹ lòng mình chứ không phải vì họ xứng đáng. Buông được giận hờn thì vận mới lập tức thông.',
      doNow: 'Tập trung toàn lực vào mục tiêu công việc hoặc học tập để kéo năng lượng lên.',
      avoid: 'Tranh cãi đúng sai thêm với người cũ hay giữ nỗi bực dọc qua cả mùa xuân.',
    },
  },

  /* -------------------- CÔNG VIỆC -------------------- */
  tim_viec: {
    khai_mo: {
      verdict: 'Vận tìm việc năm nay sáng lắm nha! Hồ sơ của bạn dễ lọt mắt xanh nhà tuyển dụng và có cơ hội chạm tới vị trí tốt hơn cả mức bạn đang dự tính.',
      doNow: 'Mạnh dạn gửi CV vào cả những công ty mơ ước ngay sau kỳ nghỉ Tết.',
      avoid: 'Tự ti nghĩ mình chưa đủ kinh nghiệm rồi bỏ qua các tin tuyển dụng ngon.',
    },
    hoa_hop: {
      verdict: 'Cơ hội việc làm tốt nhất năm nay rất dễ đến từ sự giới thiệu của người quen, bạn cũ hoặc anh chị trong ngành. Mối quan hệ chính là chiếc chìa khóa vàng của bạn.',
      doNow: 'Nhắn tin chúc Tết và khéo léo chia sẻ rằng bạn đang tìm vị trí phù hợp.',
      avoid: 'Chỉ nộp CV âm thầm trên web mà không tận dụng mạng lưới quen biết.',
    },
    vung_ben: {
      verdict: 'Công việc phù hợp đang tiến tới theo nhịp chắc chắn — có thể trải qua 2–3 vòng phỏng vấn kỹ nhưng một khi đậu sẽ là môi trường ổn định, gắn bó lâu dài được.',
      doNow: 'Chuẩn bị kỹ câu chuyện dự án thực tế và số liệu bạn từng làm được.',
      avoid: 'Nản sớm sau 1–2 lần chưa thấy phản hồi mà bỏ ngang nhịp rải CV.',
    },
    chuyen_hoa: {
      verdict: 'Đầu năm là khúc gỡ nút cực đẹp cho hành trình tìm việc! Nếu trước Tết bị chững thì ra giêng thị trường mở lại, bạn có cơ hội chuyển sang mảng mới mẻ và hợp tay hơn.',
      doNow: 'Chỉnh sửa lại bố cục CV gọn sắc hơn và thử mở rộng thêm 1–2 vị trí liên quan.',
      avoid: 'Dùng nguyên một bản CV cũ không tùy chỉnh cho mọi công ty.',
    },
    cho_thoi: {
      verdict: 'Vài tuần đầu có thể hơi chậm tin vì các bên chưa vào guồng tuyển xong. Đừng cuống — dùng thời gian này trau chuốt portfolio và luyện phỏng vấn, offer đẹp sẽ về ngay sau đó.',
      doNow: 'Học bổ sung một kỹ năng ngắn đang được tuyển nhiều trong ngành bạn.',
      avoid: 'Hoảng lên rồi nhận đại một công việc lương thấp hoặc môi trường không ổn.',
    },
    tinh_tao: {
      verdict: 'Bạn có khả năng nhận được lời mời bất ngờ hoặc hơn một lựa chọn cùng lúc. Nhớ hỏi kỹ JD, chế độ thử việc và văn hóa team để chọn đúng chỗ không bị vỡ mộng.',
      doNow: 'Hỏi rõ lộ trình công việc và KPI ngay trong buổi phỏng vấn với quản lý trực tiếp.',
      avoid: 'Chỉ nhìn mức lương bề nổi mà bỏ qua giờ giấc, áp lực và môi trường thật.',
    },
    tu_duong: {
      verdict: 'Chặng đầu tìm việc hơi tốn sức cạnh tranh một chút, nhưng đừng lo — mỗi buổi phỏng vấn đều giúp bạn lên tay rõ rệt. Gom lại các điểm bị hỏi nhiều để sửa là sẽ qua ngay.',
      doNow: 'Nhờ một người có kinh nghiệm xem góp ý CV và tập trả lời thử 15 phút.',
      avoid: 'Rải hàng trăm CV dàn trải không chọn lọc khiến bản thân nhanh kiệt sức.',
    },
    hoa_giai: {
      verdict: 'Quẻ khuyên bạn giữ tâm lý bình tĩnh nếu vài cơ hội đầu chưa khớp duyên — đó là cách tránh môi trường không hợp đó. Tập trung vào vị trí đúng sở trường lõi nhất sẽ sớm có tin vui.',
      doNow: 'Chốt rõ 1–2 vị trí thế mạnh nhất và đầu tư chăm chút kỹ từng bộ hồ sơ gửi đi.',
      avoid: 'Tự nghi ngờ giá trị bản thân khi gặp nhà tuyển dụng im lặng không báo lại.',
    },
  },

  dang_lam: {
    khai_mo: {
      verdict: 'Năm nay công việc có đà thăng tiến rõ rệt! Công sức của bạn dễ được sếp nhìn thấy, thuận lợi để nhận dự án trọng điểm, tăng lương hoặc bước lên vị trí cao hơn.',
      doNow: 'Chủ động đề xuất ý tưởng cải thiện quy trình hoặc nhận phần việc có độ hiển thị cao.',
      avoid: 'Làm âm thầm không báo cáo kết quả khiến đóng góp của bạn bị bỏ sót.',
    },
    hoa_hop: {
      verdict: 'Điểm sáng lớn nhất nơi công sở năm nay là đồng đội và mối quan hệ. Làm việc nhóm ăn ý, có người hỗ trợ lúc gấp và dễ gặp quý nhân chỉ đường trong chuyên môn.',
      doNow: 'Chủ động hỗ trợ đồng nghiệp và kết nối tốt với các phòng ban liên quan.',
      avoid: 'Đóng cửa làm một mình hay ngại chia sẻ khó khăn với team.',
    },
    vung_ben: {
      verdict: 'Công việc năm nay giữ nhịp ổn định, uy tín cá nhân tăng dần đều theo thời gian. Không quá ồn ào nhưng cực kỳ vững vàng — rất hợp để tích lũy kinh nghiệm dày dặn.',
      doNow: 'Hoàn thành chắc tay các đầu việc cốt lõi và xây dựng quy trình làm việc riêng.',
      avoid: 'Sốt ruột thấy người khác thay đổi liên tục rồi đánh mất phong độ đều của mình.',
    },
    chuyen_hoa: {
      verdict: 'Cơ cấu nhóm, cách làm việc hoặc dự án bạn phụ trách sẽ có sự đổi mới khá rõ trong năm nay. Bạn càng chủ động thích nghi sớm thì càng dễ vươn lên thành người nắm chủ chốt.',
      doNow: 'Xử lý dứt điểm những việc tồn đọng cũ và sớm học công cụ mới phục vụ công việc.',
      avoid: 'Giữ khư khư cách làm cũ khi sếp và thị trường đã chuyển sang nhịp mới.',
    },
    cho_thoi: {
      verdict: 'Đầu năm công việc hơi đều đều, chưa có bước nhảy lớn ngay lập tức. Hãy coi đây là khoảng vàng để nâng cấp kỹ năng ngầm — cơ hội tốt sẽ mở rõ hơn từ giữa năm.',
      doNow: 'Học thêm chuyên môn sâu hoặc chứng chỉ giúp tăng giá trị bản thân.',
      avoid: 'Chán nản làm việc đối phó vì điều đó dễ làm giảm uy tín ngay trước lúc có cơ hội.',
    },
    tinh_tao: {
      verdict: 'Nơi làm việc dễ có thay đổi đột xuất hoặc vài ý kiến trái chiều giữa các bên. Giữ sự chuyên nghiệp, minh bạch bằng văn bản sẽ giúp bạn nổi bật như người bản lĩnh nhất.',
      doNow: 'Chốt rõ đầu việc, deadline qua tin nhắn/email sau mỗi cuộc họp quan trọng.',
      avoid: 'Bị cuốn vào chuyện drama công sở hoặc phản ứng cảm tính lúc họp.',
    },
    tu_duong: {
      verdict: 'Khối lượng công việc năm nay khá nặng đô, dễ bị ôm đồm nhiều đầu việc cùng lúc. Điểm quyết định thắng lợi là biết sắp xếp ưu tiên và từ chối khéo những việc ngoài phạm vi.',
      doNow: 'Chia việc theo mức quan trọng mỗi sáng và trao đổi thẳng với sếp nếu quá tải.',
      avoid: 'Cái gì cũng nhận gánh một mình tới lúc mệt đuối ảnh hưởng chất lượng.',
    },
    hoa_giai: {
      verdict: 'Có một vài khúc mắc nhỏ về giao tiếp hoặc phân chia công việc dễ gây ức chế đầu năm. Cứ bình tĩnh làm chắc phần việc của mình, giữ giấy tờ rõ ràng thì mọi chuyện sẽ êm.',
      doNow: 'Giao tiếp dựa trên dữ kiện công việc thay vì cảm xúc cá nhân.',
      avoid: 'Tranh cãi tay đôi căng thẳng trước mặt đông người hay nói xấu sau lưng.',
    },
  },

  nhay_viec: {
    khai_mo: {
      verdict: 'Quẻ bật đèn xanh khá đẹp cho ý định đổi môi trường đó nha! Ngoài kia đang có những vị trí rộng cửa và trả xứng đáng hơn với năng lực hiện tại của bạn.',
      doNow: 'Cập nhật lại CV và bắt đầu phỏng vấn thăm dò từ cuối tháng 1 đến quý 2.',
      avoid: 'Nghỉ ngang khi chưa nắm rõ mặt bằng lương hoặc chưa kịp chuẩn bị quỹ dự phòng.',
    },
    hoa_hop: {
      verdict: 'Nếu nhảy việc, hãy ưu tiên nơi có văn hóa dễ chịu và sếp hợp tính hơn là chỉ nhìn tên công ty lớn. Rất dễ có người quen giới thiệu cho bạn một bến đỗ cực kỳ ưng ý.',
      doNow: 'Hỏi dò trải nghiệm thực tế từ bạn bè đang làm ở công ty bạn nhắm tới.',
      avoid: 'Rời chỗ cũ trong sự căng thẳng — giữ quan hệ tốt lúc nghỉ sau này rất có ích.',
    },
    vung_ben: {
      verdict: 'Chưa cần vội nộp đơn nghỉ ngay đâu nha. Quẻ khuyên bạn cứ đi làm ổn định, âm thầm phỏng vấn chọn lọc thật kỹ, chỉ đổi khi gặp nơi chắc chắn tốt hơn hẳn chỗ hiện tại.',
      doNow: 'Đặt ra 3 tiêu chí bắt buộc (lương, môi trường, cơ hội học) để chấm điểm chỗ mới.',
      avoid: 'Nhảy việc theo cảm hứng sau một tuần mệt mỏi rồi lại rơi vào chỗ tương tự.',
    },
    chuyen_hoa: {
      verdict: 'Đây đúng là năm rất hợp để lột xác sang một chương công việc mới! Nơi cũ dường như đã tới trần phát triển rồi — chuẩn bị kỹ rồi dứt khoát bước ra sẽ bật lên rõ rệt.',
      doNow: 'Chốt sẵn offer bằng văn bản và bàn giao chỗ cũ thật gọn đẹp trước khi đi.',
      avoid: 'Lưỡng lự đứng núi này trông núi nọ mãi tới cuối năm không đi cũng không ở yên.',
    },
    cho_thoi: {
      verdict: 'Hiện tại thời điểm nhảy việc chưa thật sự chín muồi, dễ bị hớ quyền lợi hoặc mất thưởng. Ở lại gom thêm kỹ năng/thành tích thêm 1–2 quý rồi đi sẽ có vị thế đàm phán cao hơn nhiều.',
      doNow: 'Ghi chép lại toàn bộ dự án, con số thành tích hiện tại để làm vốn đi deal lương sau.',
      avoid: 'Bỏ ngang giữa chừng ngay trước lúc chuẩn bị chốt thành quả hay kỳ xét thưởng.',
    },
    tinh_tao: {
      verdict: 'Có lời mời mới nghe rất hấp dẫn nhưng quẻ nhắc bạn soi kỹ điều khoản và khối lượng công việc thực tế. Đừng để mức lương nhỉnh hơn một xíu đổi lấy áp lực gấp đôi.',
      doNow: 'So sánh kỹ tổng thu nhập năm, chế độ nghỉ phép và sếp trực tiếp trước khi ký.',
      avoid: 'Tin vội lời hứa tăng lương miệng sau thử việc mà không có trong hợp đồng.',
    },
    tu_duong: {
      verdict: 'Bạn muốn đổi việc một phần lớn vì đang kiệt sức hơn là hết đường đi. Hãy nghỉ vài ngày nạp lại năng lượng trước, đầu óc tỉnh táo rồi quyết định đi hay ở sẽ chính xác hơn.',
      doNow: 'Tách bạch xem vấn đề nằm ở công việc, ở sếp hay do mình đang quá tải.',
      avoid: 'Nghỉ việc trong lúc đang stress đỉnh điểm mà chưa có kế hoạch tài chính 3 tháng.',
    },
    hoa_giai: {
      verdict: 'Nếu môi trường hiện tại đang làm bạn bí bách kéo dài, việc tìm đường lui là hợp lý — nhưng phải đi bước chắc: có bến đỗ an toàn trong tay rồi mới rút khỏi chỗ cũ.',
      doNow: 'Âm thầm chuẩn bị phương án mới và giữ thái độ chuyên nghiệp tới ngày cuối.',
      avoid: 'Kể ý định nghỉ việc cho nhiều người ở công ty biết trước khi mọi thứ chốt xong.',
    },
  },

  kinh_doanh: {
    khai_mo: {
      verdict: 'Năm mới có lộc mở hàng và đà tăng trưởng rất sáng cho việc tự làm/kinh doanh! Khách dễ biết đến hơn, thích hợp tung sản phẩm mới hoặc nâng quy mô vừa tầm.',
      doNow: 'Đẩy mạnh nội dung giới thiệu sản phẩm chủ lực ngay đợt cao điểm đầu xuân.',
      avoid: 'Ôm quá nhiều dòng sản phẩm dàn trải khiến vốn và sức bị phân tán.',
    },
    hoa_hop: {
      verdict: 'Vận bán hàng cực vượng nhờ khách cũ giới thiệu khách mới và hợp tác cộng hưởng. Chăm sóc trải nghiệm khách hàng thật dễ thương sẽ biến khách lẻ thành khách ruột.',
      doNow: 'Tạo ưu đãi nhỏ tri ân khách quen hoặc collab nhẹ với bên có cùng tệp khách.',
      avoid: 'Bỏ quên khâu chăm sóc sau bán hoặc phản hồi tin nhắn khách quá chậm.',
    },
    vung_ben: {
      verdict: 'Doanh thu đi lên chậm nhưng cực kỳ chắc, ít trồi sụt bất thường. Năm nay thắng nhờ chữ tín, chất lượng đồng đều và quản trị chi phí vận hành gọn gàng.',
      doNow: 'Chuẩn hóa lại quy trình đóng gói, giao hàng và giữ chất lượng sản phẩm thật đều.',
      avoid: 'Chạy đua giảm giá phá lợi nhuận để cạnh tranh ngắn hạn.',
    },
    chuyen_hoa: {
      verdict: 'Rất hợp để đổi mới bao bì, định vị thương hiệu hoặc chuyển đổi kênh bán hàng! Cắt bỏ món bán chậm và tập trung làm mới món mũi nhọn sẽ kéo doanh số bật rõ.',
      doNow: 'Rà lại top 20% mặt hàng sinh lời tốt nhất năm cũ để nâng cấp và đẩy mạnh.',
      avoid: 'Tiếp tục ôm hàng tồn khó bán chỉ vì tiếc công đã nhập trước đó.',
    },
    cho_thoi: {
      verdict: 'Quý đầu nên test thị trường với số vốn vừa phải để dò đúng gu khách năm nay. Đừng vội nhập lô quá lớn ngay tháng giêng — nắm chắc nhu cầu rồi bơm mạnh sau sẽ thắng đậm.',
      doNow: 'Làm khảo sát nhỏ hoặc bán thử batch giới hạn để đo phản hồi khách trước.',
      avoid: 'Chi mạnh tay cho quảng cáo hay mặt bằng khi chưa tối ưu tỷ lệ chốt đơn.',
    },
    tinh_tao: {
      verdict: 'Thị trường năm nay đổi trend khá nhanh, mang lại cơ hội bắt sóng ngon nếu bạn nhạy bén. Chỉ cần giữ nguyên tắc minh bạch trong mọi giao dịch hợp tác hay nhập hàng.',
      doNow: 'Bắt nhanh xu hướng theo mùa nhưng luôn chốt rõ điều khoản với nhà cung cấp.',
      avoid: 'Nhập hàng theo trend muộn hoặc hùn vốn làm ăn bằng niềm tin không giấy tờ.',
    },
    tu_duong: {
      verdict: 'Đầu năm tự gánh nhiều khâu dễ làm bạn đuối sức và thiếu thời gian nghĩ chiến lược. Tinh gọn bớt việc lặt vặt hoặc thuê hỗ trợ bán thời gian sẽ giúp bạn đi nhanh hơn.',
      doNow: 'Tách rõ quỹ kinh doanh với tiền tiêu cá nhân và lập bảng thu chi hàng tuần.',
      avoid: 'Làm tất ăn cả mọi khâu từ sáng tới đêm dẫn tới kiệt sức bỏ dở.',
    },
    hoa_giai: {
      verdict: 'Có vài giai đoạn đơn hơi chậm hoặc khách khó tính hơn bình thường — đừng lo lắng quá nha. Giữ vững dòng tiền mặt an toàn, chăm kỹ khách hiện có rồi sóng sẽ qua êm.',
      doNow: 'Cắt giảm chi phí cố định không cần thiết và tránh để công nợ kéo dài.',
      avoid: 'Vay vốn lãi cao để xoay vòng hay chạy theo lời khuyên đầu tư thiếu kiểm chứng.',
    },
  },

  /* -------------------- TÀI CHÍNH -------------------- */
  lam_cong: {
    khai_mo: {
      verdict: 'Thu nhập chính có dấu hiệu nhích lên rõ ràng trong năm nay — hoặc qua đợt xét tăng lương, thưởng dự án, hoặc một kèo job ngoài nhẹ nhàng đúng sở trường.',
      doNow: 'Tự tin đề xuất mức thu nhập tương xứng khi nhận thêm trách nhiệm mới.',
      avoid: 'Thu nhập tăng tới đâu nâng mức sống tiêu hết tới đó ngay lập tức.',
    },
    hoa_hop: {
      verdict: 'Có lộc ăn uống, quà cáp và cơ hội kiếm thêm nhờ làm chung dự án nhỏ với bạn bè, đồng nghiệp. Tiền bạc năm nay chảy về khá dễ chịu nhờ sự tín nhiệm của mọi người.',
      doNow: 'Nhận thêm những công việc cộng tác ngắn hạn phù hợp sức nếu bạn bè rủ.',
      avoid: 'Ngại từ chối mấy kèo tụ họp tốn kém quá sức ví tiền mỗi cuối tuần.',
    },
    vung_ben: {
      verdict: 'Dòng tiền ổn định, rất hợp kiểu tích tiểu thành đại. Chỉ cần trích đều một phần cố định ngay ngày nhận lương là cuối năm bạn sẽ bất ngờ với khoản dư của mình.',
      doNow: 'Cài tự động chuyển 15–20% lương sang tài khoản tiết kiệm ngay khi ting ting.',
      avoid: 'Để hết tiền trong tài khoản thanh toán chính rồi lỡ tay mua sắm lặt vặt.',
    },
    chuyen_hoa: {
      verdict: 'Năm nay là dịp tốt để sắp xếp lại cấu trúc chi tiêu và xóa bỏ mấy khoản rò rỉ nhỏ (đăng ký ít dùng, mua theo cảm xúc). Gọn được đầu ra là tiền lập tức dư lên trông thấy.',
      doNow: 'Rà soát sao kê 2 tháng gần nhất để cắt ngay 2–3 khoản chi không thực sự cần.',
      avoid: 'Đầu tư nóng vào kênh lạ chỉ vì muốn nhân tiền nhanh cho kịp người khác.',
    },
    cho_thoi: {
      verdict: 'Thu nhập nửa đầu năm giữ mức an toàn, chưa đột biến ngay — nhưng tiền bỏ ra để học thêm kỹ năng chuyên môn trong giai đoạn này sẽ sinh lời cực cao về cuối năm.',
      doNow: 'Dành một khoản nhỏ có kế hoạch để nâng cấp công cụ hoặc tay nghề kiếm tiền.',
      avoid: 'Sốt ruột vay tiêu dùng hay mua trả góp nhiều món cùng lúc.',
    },
    tinh_tao: {
      verdict: 'Dễ có khoản thu bất ngờ nhưng cũng dễ gặp khoản chi phát sinh bất chợt (xe cộ, tiệc tùng, đồ điện tử). Giữ sẵn một khoản dự phòng nhỏ sẽ giúp bạn cực kỳ ung dung.',
      doNow: 'Để riêng một quỹ dự phòng tương đương 2–3 tháng sinh hoạt phí.',
      avoid: 'Chốt đơn theo flash sale hoặc tin theo lời rủ góp tiền sinh lời quá cao.',
    },
    tu_duong: {
      verdict: 'Đầu năm chi tiêu có phần căng hơn bình thường vì nhiều khoản phải lo cùng lúc. Cứ ưu tiên những khoản thiết yếu trước, qua quý 1 nhịp tiền sẽ dễ thở lại dần.',
      doNow: 'Chia ngân sách theo tuần để kiểm soát rõ tiền đi đâu mỗi ngày.',
      avoid: 'Cà thẻ tín dụng vượt khả năng trả hết trong tháng.',
    },
    hoa_giai: {
      verdict: 'Quẻ nhắc bạn ưu tiên giữ chặt tiền mặt và sự minh bạch tài chính trong năm nay. Không mạo hiểm, không cho vay thiếu chắc chắn thì ví tiền vẫn hoàn toàn an toàn.',
      doNow: 'Giữ tiền ở kênh an toàn và rõ ràng mọi thỏa thuận tiền bạc với người thân/bạn bè.',
      avoid: 'Cho vay cả nể số tiền lớn hoặc nghe theo kèo kiếm tiền nhanh trên mạng.',
    },
  },

  kinh_doanh_tien: {
    khai_mo: {
      verdict: 'Dòng tiền xoay vòng nhanh và có dấu hiệu sinh lời sáng rõ nha. Rất thuận cho các quyết định mở rộng đã tính toán kỹ, đặc biệt từ nửa đầu năm trở đi.',
      doNow: 'Chủ động chốt lời từng phần khi đạt mục tiêu để bảo vệ thành quả.',
      avoid: 'Thấy đang thắng rồi dồn toàn bộ vốn vào một giỏ duy nhất.',
    },
    hoa_hop: {
      verdict: 'Tài lộc đến đẹp nhất từ sự hợp tác minh bạch và uy tín lâu năm. Khách quen quay lại nhiều, đối tác đáng tin giúp vòng quay vốn trôi chảy êm ru.',
      doNow: 'Ưu tiên giữ chữ tín thanh toán đúng hạn và chia sẻ lợi ích hài hòa với đối tác.',
      avoid: 'Tham lợi ngắn hạn làm ảnh hưởng niềm tin với tệp khách trung thành.',
    },
    vung_ben: {
      verdict: 'Năm nay hợp tuyệt đối với chiến lược đầu tư giá trị và tích sản đều đặn thay vì lướt sóng liên tục. Càng kiên nhẫn cầm tài sản tốt, cuối năm quả càng ngọt.',
      doNow: 'Phân bổ vốn theo tỷ lệ an toàn và tái đầu tư đều phần lợi nhuận bền vững.',
      avoid: 'Bán tháo hoặc mua đuổi theo tâm lý đám đông trên hội nhóm.',
    },
    chuyen_hoa: {
      verdict: 'Quẻ ủng hộ việc cơ cấu lại danh mục vốn: mạnh dạn cắt phần kém hiệu quả, thu hồi dòng tiền kẹt để chuyển sang hướng sáng hơn và gọn gàng hơn.',
      doNow: 'Kiểm kê lại toàn bộ dòng tiền, công nợ và mạnh tay loại bỏ khoản chỉ hòa hoặc lỗ.',
      avoid: 'Ôm mãi một khoản đầu tư yếu chỉ vì tâm lý tiếc không muốn cắt.',
    },
    cho_thoi: {
      verdict: 'Thị trường đầu năm còn nhiều nhịp nhiễu, quan sát kỹ rồi mới xuống tiền sẽ lợi hơn hẳn người vội vàng. Giữ sẵn tiền mặt chờ đúng vùng giá đẹp là nước đi cao tay.',
      doNow: 'Đặt ra ngưỡng giá/ngưỡng rủi ro rõ ràng trước khi rót thêm vốn mới.',
      avoid: 'Sợ lỡ cơ hội (FOMO) rồi vào tiền đúng lúc giá đang bị đẩy cao.',
    },
    tinh_tao: {
      verdict: 'Có thể xuất hiện cơ hội sinh lời khá nhanh từ ngách mới, nhưng rủi ro đi kèm cũng không nhỏ. Chỉ nên thử bằng phần vốn nhỏ bạn sẵn sàng kiểm soát được.',
      doNow: 'Kiểm chứng giấy tờ, pháp lý và dữ liệu thực tế trước mọi quyết định tài chính.',
      avoid: 'Dùng đòn bẩy vay mượn lớn cho những kèo chưa hiểu rõ 100%.',
    },
    tu_duong: {
      verdict: 'Dòng vốn đầu năm hơi bị dàn trải hoặc gánh chi phí cố định cao. Co gọn lại vào đúng 1–2 kênh hiểu rõ nhất sẽ giúp lợi nhuận thực ròng tăng lên ngay.',
      doNow: 'Tối ưu chi phí vận hành và giữ tỷ lệ tiền mặt dự phòng tối thiểu 25%.',
      avoid: 'Mở rộng quá sức khi dòng tiền thực thu chưa về kịp.',
    },
    hoa_giai: {
      verdict: 'Giai đoạn này phòng thủ giỏi quan trọng hơn tấn công mạnh. Bảo toàn vốn an toàn qua những đợt rung lắc đầu năm chính là nền để bật mạnh khi thị trường đẹp lại.',
      doNow: 'Thu hồi công nợ gọn gàng, tránh đầu tư vào kênh thiếu thanh khoản.',
      avoid: 'Gỡ lỗ bằng cách đánh lớn hơn hay vay nóng xoay vòng.',
    },
  },

  tiet_kiem: {
    khai_mo: {
      verdict: 'Mục tiêu tích góp bạn đặt ra năm nay cực kỳ khả thi — thậm chí có cơ hội cán đích sớm hơn dự kiến nhờ thêm khoản thưởng hoặc thu nhập phụ bất ngờ.',
      doNow: 'Ghi rõ con số mục tiêu và chia nhỏ thành 12 mốc hàng tháng để dễ theo dõi.',
      avoid: 'Thấy gần đạt mục tiêu rồi tự thưởng quá tay làm hụt lại một khúc.',
    },
    hoa_hop: {
      verdict: 'Bạn sẽ nhận được sự ủng hộ tinh thần hoặc hỗ trợ thiết thực từ người thân, gia đình trong hành trình gom góp này. Mọi thứ đi rất êm và ít áp lực.',
      doNow: 'Chia sẻ mục tiêu tiết kiệm với người thân hoặc người yêu để cùng giữ kỷ luật.',
      avoid: 'Ngại nói thật ngân sách của mình khiến bản thân phải cố chi quá sức.',
    },
    vung_ben: {
      verdict: 'Đúng bài của quẻ luôn: chậm, đều và cực kỳ chắc tay! Cứ giữ nhịp góp đều mỗi tháng không đứt quãng thì cuối năm cầm chắc mục tiêu trong tay.',
      doNow: 'Tách riêng một hũ/tài khoản có tên đúng món đồ hoặc mục tiêu bạn muốn đạt.',
      avoid: 'Rút tạm tiền từ quỹ mục tiêu ra tiêu vặt rồi quên bù lại.',
    },
    chuyen_hoa: {
      verdict: 'Năm nay rất thuận để dọn gọn những khoản nợ cũ nhỏ lẻ hoặc thanh lý đồ không còn dùng để dồn lực về đúng một mục tiêu lớn duy nhất.',
      doNow: 'Thanh lý bớt đồ ít dùng đầu năm để vừa gọn nhà vừa có thêm vốn khởi động.',
      avoid: 'Chia nhỏ tiền vào quá nhiều mục tiêu cùng lúc khiến cái nào cũng dang dở.',
    },
    cho_thoi: {
      verdict: 'Đừng ép bản thân thắt lưng buộc bụng quá khắc nghiệt dễ bị nản giữa chừng. Cứ để dành mức vừa sức ở quý 1, giữa năm thu nhập thoáng hơn thì tăng tốc góp sau.',
      doNow: 'Chọn mức tiết kiệm thoải mái nhưng duy trì 100% đều đặn mọi tháng.',
      avoid: 'Đặt mục tiêu quá căng rồi vỡ kế hoạch ngay tháng thứ hai.',
    },
    tinh_tao: {
      verdict: 'Tiến độ gom góp nhìn chung ổn nhưng hay bị lung lay bởi các đợt sale lớn hoặc chi phí phát sinh đột xuất. Tạo một khoản đệm nhỏ riêng sẽ giữ nguyên quỹ chính.',
      doNow: 'Áp dụng quy tắc chờ 48 giờ trước khi mua bất kỳ món đồ không thiết yếu nào.',
      avoid: 'Để tiền tiết kiệm nằm chung ví với tiền chi tiêu hàng ngày.',
    },
    tu_duong: {
      verdict: 'Giai đoạn đầu gom góp thấy hơi chậm vì còn nhiều khoản chi lẻ tẻ. Chỉ cần siết gọn 1–2 thói quen tiêu tiền theo cảm xúc là tốc độ tích lũy tăng rõ rệt.',
      doNow: 'Ghi chú nhanh các khoản chi trên 100k trong 2 tuần để phát hiện chỗ rò tiền.',
      avoid: 'Chán nản nghĩ để dành ít quá chẳng bõ rồi tiêu hết luôn.',
    },
    hoa_giai: {
      verdict: 'Ưu tiên hàng đầu trước khi mua món lớn là giữ quỹ dự phòng khẩn cấp đủ dày để lòng thật an tâm. Đi chậm hơn một chút nhưng không phải vay nợ mới là bền nhất.',
      doNow: 'Hoàn thành quỹ an toàn cơ bản trước rồi mới dồn phần dư vào mục tiêu lớn.',
      avoid: 'Cố vay mượn mua trước khi dòng tiền trả góp vẫn còn quá sát.',
    },
  },

  hoc_sinh: {
    khai_mo: {
      verdict: 'Năm nay dễ có cơ hội kiếm thêm thu nhập đầu tay cực vui — từ việc làm thêm đúng ngành, học bổng, giải thưởng hoặc job freelance nhỏ giúp bạn tự chủ hơn hẳn.',
      doNow: 'Mạnh dạn thử nhận một dự án nhỏ hoặc công việc part-time liên quan chuyên môn.',
      avoid: 'Tiêu hết sạch khoản tiền tự kiếm đầu tiên mà chưa trích giữ lại một phần.',
    },
    hoa_hop: {
      verdict: 'Hội bạn và anh chị đi trước là nguồn mang tới nhiều kèo học bổng, việc làm thêm tử tế cho bạn năm nay. Cứ năng nổ kết nối và sống chân thành là có lộc.',
      doNow: 'Tham gia câu lạc bộ, dự án nhóm để mở rộng mối quan hệ chất lượng.',
      avoid: 'Cả nể bạn bè đi chơi quá đà vượt ngân sách sinh hoạt của tháng.',
    },
    vung_ben: {
      verdict: 'Rất thích hợp để tập thói quen quản lý tiền sớm: dù khoản tiết kiệm nhỏ mỗi tháng vài trăm nghìn nhưng rèn được kỷ luật này thì sau này bạn kiếm tiền cực chắc.',
      doNow: 'Chia rõ tiền ăn ở, tiền học, tiền đi chơi và một phần nhỏ cất riêng từ đầu tháng.',
      avoid: 'Chi mạnh tay đầu tháng rồi cuối tháng phải ăn mì gói chờ cứu trợ.',
    },
    chuyen_hoa: {
      verdict: 'Năm mới đánh dấu bước trưởng thành rõ rệt trong cách bạn nhìn về tiền bạc: biết món gì đáng đầu tư cho việc học, món gì chỉ là trào lưu nhất thời.',
      doNow: 'Ưu tiên đầu tư cho khóa học kỹ năng, ngoại ngữ hoặc công cụ phục vụ học/làm.',
      avoid: 'Mua đồ theo trend mạng xã hội chỉ dùng được vài bữa rồi bỏ xó.',
    },
    cho_thoi: {
      verdict: 'Đừng quá áp lực phải kiếm thật nhiều tiền ngay lúc này nếu việc học chính đang quan trọng. Tích lũy nền tảng giỏi trước, thu nhập sẽ bật gấp nhiều lần ngay sau khi vững tay.',
      doNow: 'Tập trung hoàn thành tốt điểm số và kỹ năng nền để mở khóa cơ hội lớn hơn.',
      avoid: 'Làm thêm ca đêm quá sức ảnh hưởng sức khỏe và kết quả học tập chính.',
    },
    tinh_tao: {
      verdict: 'Năm nay nhiều lời rủ rê việc nhẹ lương cao hoặc bán hàng online xuất hiện quanh bạn. Quẻ dặn cực kỹ: luôn kiểm tra độ uy tín, tuyệt đối không cọc tiền làm nhiệm vụ nha.',
      doNow: 'Chỉ nhận việc làm thêm có thông tin rõ ràng, tốt nhất qua kênh trường hoặc người quen.',
      avoid: 'Tin lời mời việc online yêu cầu chuyển tiền cọc trước hay đóng phí lạ.',
    },
    tu_duong: {
      verdict: 'Mới bắt đầu tự xoay xở chi tiêu đôi khi thấy hơi hụt hẫng, không sao hết nha! Ai cũng có giai đoạn này — cắt gọn mấy khoản ăn vặt/đặt ship là dư ra ngay.',
      doNow: 'Tự nấu vài bữa đơn giản hoặc mang nước theo để tiết kiệm cực đáng kể.',
      avoid: 'Vay app hay mua trước trả sau nhiều món nhỏ cộng dồn thành áp lực lớn.',
    },
    hoa_giai: {
      verdict: 'Giữ chi tiêu thật gọn nhẹ và đừng so sánh ví tiền của mình với người khác. Giai đoạn này bạn càng bình tĩnh đi đúng sức mình thì tâm càng nhẹ, học càng vào.',
      doNow: 'Đặt hạn mức chi tiêu theo ngày và ưu tiên sự an toàn tài chính tuyệt đối.',
      avoid: 'Cố chạy theo phong cách sống sang chảnh vượt quá khả năng hiện tại.',
    },
  },

  /* -------------------- BÌNH AN & SỨC KHỎE -------------------- */
  stress: {
    khai_mo: {
      verdict: 'Tin vui nè: giai đoạn quá tải nhất sắp qua rồi, năng lượng của bạn sẽ hồi lại rất nhanh ngay khi bạn cho mình một khoảng nghỉ tử tế và sắp lại nhịp sống.',
      doNow: 'Ngủ sớm hơn 45 phút mỗi tối trong 7 ngày đầu năm để reset lại đồng hồ sinh học.',
      avoid: 'Vừa nghỉ ngơi vừa cầm điện thoại đọc tin việc khiến não không được tắt máy.',
    },
    hoa_hop: {
      verdict: 'Liều thuốc hồi pin tốt nhất cho bạn năm nay không phải ngồi một mình mà là ở cạnh những người dễ thương, nói chuyện thoải mái không cần phải gồng.',
      doNow: 'Hẹn cafe nhẹ hoặc tâm sự thật lòng với người bạn tin cậy thay vì giữ hết trong đầu.',
      avoid: 'Tự ép mình tỏ ra mạnh mẽ ổn thỏa khi thực ra đang rất cần được lắng nghe.',
    },
    vung_ben: {
      verdict: 'Tinh thần bạn sẽ dịu lại dần theo từng thói quen nhỏ đều đặn mỗi ngày. Không cần thay đổi gì to tát — chỉ cần ăn đủ bữa, uống đủ nước và đi bộ 15 phút là thấy khác liền.',
      doNow: 'Tạo một nghi thức thư giãn 15 phút mỗi tối không màn hình trước khi ngủ.',
      avoid: 'Thức khuya bù cho ban ngày bận rộn, vì càng thức khuya hôm sau càng đuối.',
    },
    chuyen_hoa: {
      verdict: 'Quẻ báo hiệu một đợt giải tỏa căng thẳng cực kỳ đã! Bạn sẽ sớm bỏ xuống được một áp lực lớn từng đè nặng năm cũ và lấy lại cảm giác nhẹ nhõm yêu đời.',
      doNow: 'Viết ra danh sách việc đang làm bạn mệt và mạnh dạn gạch bỏ hoặc nhờ san sẻ bớt.',
      avoid: 'Ôm thêm trách nhiệm mới ngay khi vừa mới thấy đỡ mệt được vài hôm.',
    },
    cho_thoi: {
      verdict: 'Cơ thể đang gửi tín hiệu nhắc bạn chậm lại một nhịp đó. Không cần lúc nào cũng phải năng suất 100% — cho phép mình sống chậm vài tuần là cách hồi sức nhanh nhất.',
      doNow: 'Dành trọn ít nhất một buổi cuối tuần mỗi tuần chỉ để nghỉ và làm điều mình thích.',
      avoid: 'Cảm thấy tội lỗi mỗi khi mình không làm việc hay không học gì đó.',
    },
    tinh_tao: {
      verdict: 'Tâm trí bạn đang phải nạp quá nhiều thông tin và cảm xúc từ mạng xã hội lẫn người xung quanh. Lọc bớt tiếng ồn bên ngoài đi một xíu là đầu óc sáng và nhẹ hẳn.',
      doNow: 'Tắt thông báo không cần thiết và hạn chế lướt mạng xã hội lúc vừa tỉnh dậy.',
      avoid: 'Uống quá nhiều cà phê hay trà đậm chiều muộn để cố chống buồn ngủ.',
    },
    tu_duong: {
      verdict: 'Dấu hiệu mệt mỏi chủ yếu đến từ việc bạn đang gánh quá nhiều kỳ vọng cùng lúc. Cắt giảm bớt lịch trình thừa và chăm sóc lại giấc ngủ, vai gáy ngay từ bây giờ nha.',
      doNow: 'Tập giãn cơ cổ vai gáy nhẹ 5 phút giữa giờ và uống nước ấm đều trong ngày.',
      avoid: 'Bỏ bữa hoặc bỏ qua những cơn đau mỏi nhẹ kéo dài nhiều tuần.',
    },
    hoa_giai: {
      verdict: 'Nếu dạo gần đây đầu óc hay lo xa, quẻ khuyên bạn chỉ tập trung giải quyết từng việc của đúng hôm nay thôi. Hôm nay ổn là đủ — đừng mượn nỗi lo của tháng sau về gánh.',
      doNow: 'Đi khám tổng quát nhẹ đầu năm để yên tâm hoàn toàn về các chỉ số sức khỏe.',
      avoid: 'Tự tra triệu chứng trên mạng lúc nửa đêm làm bản thân thêm hoang mang.',
    },
  },

  gia_dinh: {
    khai_mo: {
      verdict: 'Gia đạo năm nay vượng khí lắm nha! Không khí trong nhà tươi vui, có cơ hội đón tin mừng về công việc, học hành của người thân hoặc sửa sang nhà cửa khang trang hơn.',
      doNow: 'Tổ chức thêm vài bữa cơm sum vầy hoặc chuyến đi chơi ngắn cùng cả nhà.',
      avoid: 'Quá bận công việc bên ngoài mà ít gọi điện, hỏi thăm người thân.',
    },
    hoa_hop: {
      verdict: 'Quẻ quá đẹp cho hai chữ "đoàn viên"! Người trong nhà dễ thông cảm và thương nhau hơn, những dịp gặp mặt đầu xuân ngập tiếng cười ấm áp.',
      doNow: 'Chủ động nói lời cảm ơn, quan tâm nhỏ với ba mẹ và người thân nhiều hơn.',
      avoid: 'Đem tâm trạng cáu bẳn ngoài xã hội về trút lên người thân trong nhà.',
    },
    vung_ben: {
      verdict: 'Gia đình bình an, êm đềm và là chỗ dựa tinh thần cực kỳ vững chãi cho bạn suốt năm. Sức khỏe người lớn tuổi nhìn chung ổn định nếu giữ nếp ăn ngủ điều độ.',
      doNow: 'Quan tâm chăm sóc bữa ăn ấm bụng và lịch kiểm tra sức khỏe định kỳ cho ba mẹ.',
      avoid: 'Chủ quan với thời tiết giao mùa đối với người lớn tuổi và trẻ nhỏ trong nhà.',
    },
    chuyen_hoa: {
      verdict: 'Những chuyện lấn cấn hay khác biệt thế hệ trong gia đình từ năm cũ sẽ dịu xuống rõ rệt. Một cuộc nói chuyện mềm mỏng đầu năm đủ làm không khí cả nhà ấm lại.',
      doNow: 'Chủ động làm cầu nối nhẹ nhàng khi trong nhà có ý kiến khác nhau.',
      avoid: 'Tranh luận thắng thua với người lớn trong nhà bằng giọng gay gắt.',
    },
    cho_thoi: {
      verdict: 'Gia đạo bình yên, không có biến động lớn. Điều quý nhất năm nay là sự hiện diện bình dị bên nhau — đôi khi chỉ cần về nhà ăn bữa cơm tối cũng đủ bồi phúc.',
      doNow: 'Dành thời gian lắng nghe chuyện vụn vặt của người thân thay vì chỉ lướt điện thoại.',
      avoid: 'Hứa hẹn về thăm hay đưa gia đình đi chơi rồi bận quá lại hoãn nhiều lần.',
    },
    tinh_tao: {
      verdict: 'Có vài khác biệt nhỏ trong kế hoạch chi tiêu hoặc sắp xếp việc nhà cần bàn bạc rõ ràng từ đầu. Nói chuyện sớm, minh bạch và nhẹ nhàng sẽ giữ trọn hòa khí.',
      doNow: 'Thống nhất rõ việc chung trong nhà bằng tinh thần tôn trọng ý kiến của nhau.',
      avoid: 'Giữ bực dọc trong lòng rồi bùng lên vào đúng những dịp lễ tụ họp.',
    },
    tu_duong: {
      verdict: 'Một vài việc vặt trong nhà có thể cần bạn phụ một tay gánh vác nhiều hơn một chút. Nhưng chính sự quan tâm chu đáo của bạn sẽ giữ cho cả nhà vững vàng vượt qua.',
      doNow: 'Chủ động chia sẻ việc nhà và quan tâm tới sức khỏe tinh thần của người thân.',
      avoid: 'Ôm hết lo toan gia đình một mình mà không trao đổi cùng anh chị em/người thân.',
    },
    hoa_giai: {
      verdict: 'Quẻ dặn giữ chữ "Hòa" trong nhà là giữ trọn bình an năm nay. Nếu có chuyện bất đồng nhỏ, nhịn nhau một câu và lắng nghe thêm một chút là sóng gió tự tan hết.',
      doNow: 'Chú ý an toàn đi lại, điện nước trong nhà và giữ lời nói dịu nhẹ đầu xuân.',
      avoid: 'Để chuyện tiền bạc hoặc lời đồn bên ngoài xen vào tình cảm gia đình.',
    },
  },

  thay_doi: {
    khai_mo: {
      verdict: 'Động lực thay đổi bản thân đầu năm của bạn đang cực kỳ tốt! Chọn một bộ môn thể thao hoặc lịch ăn ngủ mới ngay tuần này sẽ tạo đà duy trì rất hứng khởi.',
      doNow: 'Bắt đầu ngay từ bài tập 20 phút bạn thích nhất để tạo cảm giác chiến thắng sớm.',
      avoid: 'Tập quá nặng ngay tuần đầu khiến cơ thể đau nhức rồi bỏ luôn tuần sau.',
    },
    hoa_hop: {
      verdict: 'Bạn sẽ duy trì nếp sống khỏe cực bền nếu có thêm một người bạn tập chung hoặc lớp học vui vẻ. Năng lượng tập thể sẽ kéo bạn đi đều ngay cả những hôm hơi lười.',
      doNow: 'Rủ thêm một người bạn đăng ký chạy bộ, yoga, pilates hoặc cầu lông cùng nhau.',
      avoid: 'Tập một mình trong sự gò bó rồi dễ tìm lý do hoãn sang ngày mai.',
    },
    vung_ben: {
      verdict: 'Bí quyết thành công năm nay nằm ở sự đều đặn chứ không phải cường độ khủng. Chỉ cần giữ 3 buổi/tuần và ngủ đúng giờ suốt 2 tháng là vóc dáng lẫn sắc mặt đổi rõ.',
      doNow: 'Chọn khung giờ cố định dễ duy trì nhất trong ngày và giữ đều như lịch hẹn.',
      avoid: 'Chạy theo chế độ ăn kiêng cực đoan cắt sạch tinh bột làm cơ thể tụt năng lượng.',
    },
    chuyen_hoa: {
      verdict: 'Năm nay cực hợp để "thay máu" hoàn toàn một thói quen cũ không tốt (như thức khuya, ít uống nước hay ngồi liền nhiều tiếng). Quyết tâm một lần là lột xác thấy rõ!',
      doNow: 'Chọn đúng 1 thói quen xấu lớn nhất để bỏ trước trong 30 ngày đầu tiên.',
      avoid: 'Đặt cùng lúc 10 mục tiêu khắt khe khiến bản thân ngợp ngay từ tuần đầu.',
    },
    cho_thoi: {
      verdict: 'Hãy đi từ những bước nhỏ đến mức không thể từ chối: uống thêm 2 cốc nước, đi ngủ sớm hơn 20 phút, ăn thêm đĩa rau. Nhẹ nhàng vậy mà đi đường dài cực hiệu quả.',
      doNow: 'Theo dõi chuỗi ngày hoàn thành nhỏ trên điện thoại để tự tạo niềm vui mỗi ngày.',
      avoid: 'So sánh tốc độ thay đổi cơ thể của mình với người đã tập nhiều năm.',
    },
    tinh_tao: {
      verdict: 'Bạn dễ hứng thú với nhiều phương pháp làm đẹp, dưỡng sinh mới — nhưng nhớ chọn lọc cách khoa học phù hợp cơ địa mình thay vì làm theo mẹo truyền miệng thiếu kiểm chứng.',
      doNow: 'Lắng nghe phản ứng thật của cơ thể sau mỗi bữa ăn và buổi tập.',
      avoid: 'Dùng sản phẩm giảm cân hay thực phẩm bổ sung không rõ nguồn gốc.',
    },
    tu_duong: {
      verdict: 'Ban đầu cơ thể hơi ì một chút do quen nếp cũ — đừng nản nha, chỉ cần vượt qua đúng 2 tuần đầu là cơ thể tự vào guồng và thấy khỏe khoắn sảng khoái liền.',
      doNow: 'Chuẩn bị sẵn giày tập và chai nước ở chỗ dễ thấy để giảm tối đa độ lười.',
      avoid: 'Lỡ nghỉ 1 buổi rồi tự trách bản thân và bỏ luôn cả tuần.',
    },
    hoa_giai: {
      verdict: 'Thay đổi nếp sống nên xuất phát từ sự yêu thương cơ thể chứ không phải áp lực chê bai bản thân. Khi bạn tập vì muốn thấy khỏe và vui, kết quả sẽ tới rất bền.',
      doNow: 'Ưu tiên các bài tập nhẹ khớp, thở sâu và ăn uống ấm bụng dễ tiêu trước.',
      avoid: 'Ép cơ thể tập quá ngưỡng khi đang thiếu ngủ hoặc mới ốm dậy.',
    },
  },

  on_dinh: {
    khai_mo: {
      verdict: 'Phong độ sức khỏe năm nay rất sung mãn, khí sắc tươi tắn và sức bền dồi dào! Đây là nền tảng tuyệt vời giúp bạn tự tin làm được nhiều dự định hay ho trong năm.',
      doNow: 'Giữ đều lịch vận động ngoài trời đón nắng sớm để nhân đôi năng lượng tích cực.',
      avoid: 'Ỷ mình đang khỏe mà thức khuya hoặc ăn uống thất thường liên tục.',
    },
    hoa_hop: {
      verdict: 'Thân khỏe đi kèm tâm vui — không khí tích cực quanh bạn năm nay giúp hệ miễn dịch và tinh thần đều rất vững, ít ốm vặt và ngủ ngon giấc.',
      doNow: 'Duy trì những sở thích giúp tâm hồn thư giãn như nghe nhạc, trồng cây, đi dạo.',
      avoid: 'Tiệc tùng liên miên ngày lễ Tết mà quên bù nước và rau xanh cho cơ thể.',
    },
    vung_ben: {
      verdict: 'Nền tảng thể trạng rất tốt và ổn định suốt bốn mùa. Chỉ cần duy trì đúng nếp sinh hoạt điều độ bạn đang có là cả năm bình an nhẹ nhàng.',
      doNow: 'Giữ nguyên các thói quen tốt hiện tại và khám sức khỏe định kỳ mỗi năm một lần.',
      avoid: 'Bỏ quên việc khởi động kỹ khi tham gia các hoạt động vận động mạnh.',
    },
    chuyen_hoa: {
      verdict: 'Sức khỏe ổn định và thậm chí có dấu hiệu cải thiện sâu hơn về giấc ngủ lẫn sự dẻo dai nếu bạn tinh chỉnh nhẹ lại bữa tối ăn sớm hơn một chút.',
      doNow: 'Ăn tối gọn nhẹ trước giờ ngủ ít nhất 3 tiếng và giữ ấm cơ thể lúc chuyển mùa.',
      avoid: 'Chủ quan trước mấy cơn cảm nhẹ đầu mùa mà không chịu nghỉ ngơi sớm.',
    },
    cho_thoi: {
      verdict: 'Mọi thứ đang ở mức cân bằng dễ chịu. Bí quyết giữ phong độ cả năm là biết nghỉ ngơi chủ động trước khi thấy mệt, giữ nhịp sống vừa vặn không gấp gáp.',
      doNow: 'Chú ý bảo vệ mắt và lưng nếu công việc hằng ngày phải ngồi trước màn hình nhiều.',
      avoid: 'Ngồi lì quá 2 tiếng liên tục không đứng dậy vươn vai uống nước.',
    },
    tinh_tao: {
      verdict: 'Thể trạng tốt nhưng cần để ý một chút khi di chuyển xa hoặc thay đổi thời tiết đột ngột. Chuẩn bị kỹ áo ấm, nước sạch khi đi du xuân là hoàn hảo.',
      doNow: 'Chú ý an toàn đi lại và ăn chín uống sôi khi đi du lịch hoặc công tác xa.',
      avoid: 'Thay đổi nhịp ngủ quá mạnh giữa ngày thường và cuối tuần.',
    },
    tu_duong: {
      verdict: 'Nền sức khỏe ổn nhưng dễ bị hụt pin tạm thời ở những đợt công việc tăng tốc. Bổ sung dinh dưỡng đều và không bỏ bữa sáng sẽ giữ sức bền cực tốt.',
      doNow: 'Chuẩn bị đồ ăn nhẹ lành mạnh như hạt, trái cây cho những buổi chiều bận rộn.',
      avoid: 'Bỏ bữa trưa hoặc ăn quá muộn lúc đêm khuya.',
    },
    hoa_giai: {
      verdict: 'Phòng bệnh hơn chữa bệnh là thông điệp chính cho bạn: lắng nghe những tín hiệu nhỏ nhất của cơ thể và giữ tinh thần thoải mái thì cả năm bình an vô sự.',
      doNow: 'Giữ ấm cổ họng, bàn chân khi trời lạnh và duy trì tâm trạng điềm tĩnh.',
      avoid: 'Nóng giận hay giữ bực bội trong lòng làm ảnh hưởng giấc ngủ và dạ dày.',
    },
  },

  /* -------------------- TỔNG QUAN NĂM MỚI -------------------- */
  but_pha: {
    khai_mo: {
      verdict: 'Đúng ý bạn luôn nè! Quẻ này mang khí thế mở đường rất mạnh — năm nay cực hợp để bạn chơi lớn có tính toán, thử bước ra khỏi vùng an toàn và ghi dấu ấn mới.',
      doNow: 'Chốt 1 mục tiêu táo bạo nhất và bắt đầu hành động ngay trong tháng đầu năm.',
      avoid: 'Chần chừ phân tích quá lâu khiến thời điểm đẹp nhất trôi qua mất.',
    },
    hoa_hop: {
      verdict: 'Cú bứt phá của bạn năm nay không đến từ việc gồng một mình mà đến từ đúng người đồng hành! Kết nối cộng đồng, tìm đồng đội hợp gu sẽ nhân sức bật lên gấp đôi.',
      doNow: 'Chia sẻ dự định của bạn với những người giỏi và tích cực quanh mình.',
      avoid: 'Tự làm tất cả trong im lặng vì ngại nhờ cậy hay hợp tác.',
    },
    vung_ben: {
      verdict: 'Bạn sẽ bứt phá theo kiểu bền bỉ đáng nể: tích lũy chắc từng tuần tới nửa cuối năm nhìn lại mới thấy mình đã đi xa hơn năm cũ cả một chặng dài.',
      doNow: 'Kiên trì bám sát 1–2 hướng mũi nhọn thay vì đổi ý tưởng mỗi tháng một lần.',
      avoid: 'Sốt ruột muốn thấy kết quả bùng nổ ngay sau vài tuần đầu tiên.',
    },
    chuyen_hoa: {
      verdict: 'Quẻ cực chuẩn cho một năm "lột xác"! Để bứt phá mạnh, bước đầu tiên là mạnh dạn bỏ bớt thói quen cũ và những mối bận tâm không còn giúp bạn lớn lên.',
      doNow: 'Dọn dẹp lại danh sách ưu tiên, bỏ 2 việc kém hiệu quả để dồn lực cho cái mới.',
      avoid: 'Muốn kết quả hoàn toàn mới nhưng vẫn giữ nguyên nếp làm việc cũ.',
    },
    cho_thoi: {
      verdict: 'Quý đầu là giai đoạn nạp đạn và mài sắc kỹ năng, cú bật thực sự sẽ rõ nét từ giữa năm trở đi. Chuẩn bị càng kỹ lúc này thì cú nhảy sau càng cao và chắc.',
      doNow: 'Dành 3 tháng đầu tập trung học sâu, hoàn thiện nền tảng cho kế hoạch lớn.',
      avoid: 'Nôn nóng chạy đua với nhịp độ của người khác trên mạng xã hội.',
    },
    tinh_tao: {
      verdict: 'Cơ hội đột phá sẽ tới theo cách khá bất ngờ ngoài kịch bản bạn vẽ sẵn! Giữ tâm thế linh hoạt đón nhận cái mới nhưng vẫn kiểm tra kỹ rủi ro trước khi xuống tay.',
      doNow: 'Mở lòng thử nghiệm nhanh các cơ hội mới ở quy mô nhỏ để kiểm chứng.',
      avoid: 'Cố chấp bám vào kế hoạch cũ khi thực tế đã mở ra lối đi sáng hơn.',
    },
    tu_duong: {
      verdict: 'Khúc khởi đầu sẽ hơi nặng sức một chút như xe đang lên dốc — nhưng vượt qua được đoạn đề-pa đầu năm rồi thì phía sau chạy rất trơn và đáng tự hào.',
      doNow: 'Chia mục tiêu lớn thành từng chặng ngắn 2 tuần để luôn giữ lửa hành động.',
      avoid: 'Ôm quá nhiều dự án cùng lúc khiến cái nào cũng dở dang.',
    },
    hoa_giai: {
      verdict: 'Trước khi bật cao cần đứng thật vững đã nha. Năm nay hãy ưu tiên củng cố nội lực, tài chính và tinh thần thật chắc — chính sự vững vàng đó là cú bứt phá thầm lặng nhất.',
      doNow: 'Hoàn thiện những điểm yếu nhỏ còn tồn đọng từ năm cũ để không bị ngáng đường.',
      avoid: 'Đánh cược mạo hiểm tất tay chỉ vì muốn đổi đời thật nhanh.',
    },
  },

  on_dinh_yen: {
    khai_mo: {
      verdict: 'Năm mới vừa bình yên lại vừa có thêm nhiều niềm vui bất ngờ ghé thăm! Bạn chẳng cần bon chen ồn ào mà mọi thứ vẫn trôi chảy sáng sủa và đủ đầy.',
      doNow: 'Tận hưởng trọn vẹn nhịp sống tích cực và chia sẻ niềm vui với người xung quanh.',
      avoid: 'Tự tạo áp lực phải cạnh tranh hơn thua với người khác.',
    },
    hoa_hop: {
      verdict: 'Một năm cực kỳ dịu dàng và ấm áp đúng như bạn mong cầu. Gia đình yên ấm, bạn bè dễ thương, đi đâu cũng dễ gặp người tử tế và chuyện vui nhẹ nhàng.',
      doNow: 'Dành nhiều thời gian cho những mối quan hệ chất lượng làm bạn thấy bình yên.',
      avoid: 'Dính vào chuyện thị phi hay drama không liên quan tới mình.',
    },
    vung_ben: {
      verdict: 'Quẻ khớp 100% với mong muốn bình yên của bạn! Bốn mùa êm ả, tiền bạc và công việc đều đặn vững vàng, tâm trí nhẹ tênh ngủ ngon mỗi tối.',
      doNow: 'Duy trì nhịp sống gọn gàng, đều đặn và biết đủ với những điều tốt đẹp hiện có.',
      avoid: 'Tự làm xáo trộn nhịp sống yên ổn chỉ vì nhất thời thấy người khác làm gì hay hay.',
    },
    chuyen_hoa: {
      verdict: 'Mấy nỗi lo lặt vặt từ năm cũ sẽ được dọn sạch ngay đầu xuân, trả lại cho bạn một không gian sống và tâm trạng cực kỳ thoáng đãng, nhẹ đầu.',
      doNow: 'Giải quyết sớm một việc tồn đọng nhỏ từ năm cũ để cả năm không phải bận tâm nữa.',
      avoid: 'Trì hoãn việc nhỏ để nó tích tụ thành nỗi lo kéo dài.',
    },
    cho_thoi: {
      verdict: 'Năm nay rất hợp sống chậm một chút, chăm chút những niềm vui giản dị như đọc sách, nấu ăn, đi chơi gần và lắng nghe bản thân nhiều hơn.',
      doNow: 'Giữ không gian sống ngăn nắp, thoáng sáng để nuôi dưỡng năng lượng tĩnh tại.',
      avoid: 'Ôm lịch trình quá dày đặc làm mất đi sự thư thái vốn có.',
    },
    tinh_tao: {
      verdict: 'Cuộc sống vẫn có vài tình huống nhỏ bất ngờ tạo thêm gia vị, nhưng bạn hoàn toàn đủ tỉnh táo để mỉm cười xử lý gọn gàng và giữ lại sự bình yên cho mình.',
      doNow: 'Giữ ranh giới rõ ràng trong thời gian nghỉ ngơi để không bị kéo vào việc gấp vô lý.',
      avoid: 'Lo lắng thái quá trước những biến động nhỏ chưa thực sự ảnh hưởng tới mình.',
    },
    tu_duong: {
      verdict: 'Muốn năm nay thật nhẹ đầu thì bí quyết là "bớt": bớt đồ thừa, bớt mối xã giao hời hợt, bớt nhận việc ngoài sức. Càng tối giản, bạn càng thấy cuộc đời dễ thở.',
      doNow: 'Học cách nói "không" một cách lịch sự với những lời mời làm bạn thấy mệt.',
      avoid: 'Cố làm hài lòng tất cả mọi người rồi tự mình gánh mệt vào thân.',
    },
    hoa_giai: {
      verdict: 'Giữ tâm vững giữa những ồn ào bên ngoài là siêu năng lực của bạn năm nay. Mình sống tử tế, rõ ràng và không tranh chấp thì mọi sóng nhỏ đều tự lùi xa.',
      doNow: 'Bắt đầu mỗi sáng nhẹ nhàng, hạn chế đọc tin tức tiêu cực gây rối tâm.',
      avoid: 'Can dự quá sâu vào chuyện rắc rối của người khác.',
    },
  },

  go_roi: {
    khai_mo: {
      verdict: 'Đổi gió thật sự rồi nha! Quẻ báo vận trình đang xoay chiều từ chững sang thông rất rõ — nhiều cánh cửa mới sẽ tự mở ra kéo bạn thoát khỏi cảm giác bế tắc năm cũ.',
      doNow: 'Mạnh dạn khởi động lại điều bạn từng tạm gác vì năm cũ chưa thuận.',
      avoid: 'Giữ tâm lý sợ thất bại của năm cũ làm chùn bước trước cơ hội mới.',
    },
    hoa_hop: {
      verdict: 'Nút thắt năm cũ sẽ được tháo nhanh nhất khi bạn chịu mở lời hỏi han và kết nối lại với mọi người. Một cuộc trò chuyện đúng người sẽ gợi ra lối thoát cực sáng.',
      doNow: 'Gặp gỡ người có kinh nghiệm hoặc bạn bè tích cực để có góc nhìn mới mẻ hơn.',
      avoid: 'Tự đóng cửa suy nghĩ luẩn quẩn một mình trong chiếc hộp cũ.',
    },
    vung_ben: {
      verdict: 'Mọi thứ gỡ rối theo kiểu từng nút một chứ không biến mất sau một đêm — nhưng chỉ cần kiên nhẫn gỡ đúng thứ tự là tới giữa năm đường đi đã thẳng tắp lại ngay.',
      doNow: 'Chọn đúng 1 nút thắt quan trọng nhất để xử lý xong trước, đừng gỡ 5 chỗ cùng lúc.',
      avoid: 'Thấy gỡ chưa xong ngay trong tháng đầu rồi bỏ cuộc quay lại trạng thái cũ.',
    },
    chuyen_hoa: {
      verdict: 'Quẻ vàng cho câu chuyện "quét vận cũ đón vận mới" luôn! Mọi trì trệ đang tan băng rất nhanh — bạn sắp thấy mình bước vào chu kỳ mới nhẹ nhõm và sáng sủa hơn hẳn.',
      doNow: 'Dọn gọn góc làm việc, khép dứt điểm việc cũ và cho mình một mốc bắt đầu mới.',
      avoid: 'Tiếc nuối giữ lại những thứ đã hết duyên với giai đoạn hiện tại của bạn.',
    },
    cho_thoi: {
      verdict: 'Chững lại đôi khi là để bạn chỉnh lại la bàn cho chuẩn hướng. Đừng cố đạp ga khi còn đang mù sương — dừng lại nhìn rõ mình thực sự muốn gì rồi đi sẽ trúng ngay.',
      doNow: 'Dành một buổi yên tĩnh viết ra điều gì đang làm bạn chững và đâu là lối rẽ mới.',
      avoid: 'Hành động vội vàng vì sốt ruột khiến nút thắt càng rối thêm.',
    },
    tinh_tao: {
      verdict: 'Một sự kiện tình cờ đầu năm sẽ vô tình làm lộ ra nguyên nhân gốc rễ khiến bạn bị chững bấy lâu. Nhận ra đúng vấn đề là coi như giải được hơn nửa bài toán rồi.',
      doNow: 'Chú ý quan sát các dấu hiệu lặp lại và dám thử cách tiếp cận khác hẳn trước.',
      avoid: 'Lặp lại y nguyên cách làm cũ rồi hy vọng kết quả sẽ tự khác đi.',
    },
    tu_duong: {
      verdict: 'Năm cũ hơi chững vì bạn đã phải gánh quá nhiều thứ cùng lúc. Đầu năm cứ nhẹ tay cắt bớt gánh nặng thừa đi — người nhẹ hơn thì bước đi lập tức nhanh trở lại.',
      doNow: 'Hoãn hoặc dừng hẳn một việc tốn công mà không mang lại giá trị rõ ràng.',
      avoid: 'Tự tạo thêm áp lực phải gỡ lại tất cả trong một tháng.',
    },
    hoa_giai: {
      verdict: 'Quẻ nhắc bạn dịu dàng với chính mình hơn nha: hết cơn bĩ cực rồi sẽ tới thái lai. Giữ nhịp sống ngăn nắp, bảo vệ năng lượng bản thân thì vận khí sẽ đảo chiều sớm thôi.',
      doNow: 'Tập trung làm thật tốt những việc nhỏ trong tầm kiểm soát mỗi ngày.',
      avoid: 'Chán nản buông xuôi hoặc tìm lối tắt rủi ro để mong đổi vận tức thì.',
    },
  },

  bat_ngo: {
    khai_mo: {
      verdict: 'Vũ trụ nhắn bạn câu ngắn gọn nè: năm nay cứ tự tin bước lên sân khấu của riêng mình đi, bạn đang sáng hơn bạn nghĩ rất nhiều đó!',
      doNow: 'Nói "có" với một cơ hội thú vị làm bạn vừa hồi hộp vừa háo hức.',
      avoid: 'Tự thu nhỏ bản thân chỉ để hòa tan cho an toàn.',
    },
    hoa_hop: {
      verdict: 'Thông điệp lớn nhất cho bạn năm nay nằm ở chữ "Kết nối": những món quà bất ngờ đẹp nhất sẽ đi qua những con người tử tế bước vào đời bạn.',
      doNow: 'Gửi lời hỏi thăm chân thành tới một người bạn quý mà lâu rồi chưa nhắn.',
      avoid: 'Ngại mở lòng vì sợ phiền hoặc sợ bị từ chối.',
    },
    vung_ben: {
      verdict: 'Lời nhắn dành riêng cho bạn: những hạt giống bạn âm thầm gieo từ trước đang bắt đầu bén rễ chắc rồi đó, cứ kiên nhẫn tưới đều rồi mùa quả ngọt sẽ tới.',
      doNow: 'Giữ vững một thói quen tốt nhỏ bé mỗi ngày không bỏ quãng.',
      avoid: 'Đứng núi này trông núi nọ đúng lúc mình sắp chạm thành quả.',
    },
    chuyen_hoa: {
      verdict: 'Vũ trụ bật mí: một chương mới cực kỳ thoáng đãng đang mở ra ngay trước mặt bạn. Đừng ngại thay đổi một chút — phiên bản mới của năm nay sẽ khiến bạn rất ưng ý!',
      doNow: 'Thử một trải nghiệm mới toanh ngay trong tháng đầu xuân để lấy vía đổi mới.',
      avoid: 'Níu chặt những câu chuyện cũ vốn đã hoàn thành vai trò của nó.',
    },
    cho_thoi: {
      verdict: 'Thông điệp dịu dàng cho bạn: không cần phải chạy theo tốc độ của ai hết. Đúng nhịp của mình mới là nhịp đẹp nhất — chậm một nhịp để nhìn kỹ rồi bước tới sẽ rất chuẩn.',
      doNow: 'Tin vào trực giác yên tĩnh của bản thân trước mỗi lựa chọn quan trọng.',
      avoid: 'Vội vàng quyết định chỉ vì thấy xung quanh ai cũng đang vội.',
    },
    tinh_tao: {
      verdict: 'Năm nay hứa hẹn nhiều bất ngờ thú vị ngoài dự đoán! Giữ đôi mắt sáng và trái tim vui vẻ, bạn sẽ biến cả những ngã rẽ bất chợt thành kỷ niệm cực kỳ đáng nhớ.',
      doNow: 'Luôn chừa một chút khoảng trống linh hoạt trong kế hoạch để đón điều hay ho.',
      avoid: 'Khó chịu khi mọi thứ không diễn ra y chang 100% kịch bản ban đầu.',
    },
    tu_duong: {
      verdict: 'Lời nhắc siêu thật từ lá quẻ: bạn đã cố gắng nhiều rồi, năm nay học thêm kỹ năng "buông bớt cái không cần" để dành sức cho điều thực sự làm bạn hạnh phúc nha.',
      doNow: 'Chọn ra đúng 3 điều quan trọng nhất năm nay và dồn năng lượng vào đó.',
      avoid: 'Gánh thêm những nỗi lo vốn không thuộc trách nhiệm của mình.',
    },
    hoa_giai: {
      verdict: 'Vũ trụ vỗ vai bạn một cái thật êm: dù có chút thử thách nho nhỏ ghé qua cũng chỉ để bạn nhận ra mình bản lĩnh cỡ nào thôi. Bình tĩnh điềm đạm là mọi chuyện đều qua đẹp.',
      doNow: 'Ưu tiên chăm giấc ngủ, ăn ngon và giữ tâm thế nhẹ nhàng mỗi ngày.',
      avoid: 'Để một ngày không vui làm mình quên hết bao nhiêu điều tốt đẹp đang có.',
    },
  },
};

export function getTopicById(topicId) {
  return SURVEY_TOPICS.find((t) => t.id === topicId) || SURVEY_TOPICS[0];
}

export function getSituationById(topicId, situationId) {
  const topic = getTopicById(topicId);
  return topic.situations.find((s) => s.id === situationId) || topic.situations[0];
}

const ARCHETYPE_BRIDGE = {
  khai_mo: 'đà vượng đang lên rõ, rất hợp mở bước tiến mới',
  hoa_hop: 'khí hòa hợp và kết nối tốt, có duyên gặp người hợp nhịp',
  vung_ben: 'nhịp đi chậm mà chắc, càng kiên trì tích lũy càng bền',
  chuyen_hoa: 'dòng chảy chuyển đổi và tháo gỡ nút thắt cũ rất rõ',
  cho_thoi: 'nhịp chậm để quan sát, chuẩn bị kỹ trước khi ra quyết định',
  tinh_tao: 'yếu tố bất ngờ xen lẫn khác biệt, cần giữ đầu óc tỉnh táo chọn lọc',
  tu_duong: 'giai đoạn cần tinh gọn bớt gánh nặng và gom lại nội lực',
  hoa_giai: 'lời nhắc giữ tâm vững và đặt ranh giới rõ để tự chuyển vận êm đẹp',
};

function firstSentence(text) {
  const s = String(text || '').trim();
  const match = s.match(/^[^.!?]+[.!?]/);
  return match ? match[0].trim() : s;
}

/**
 * Tạo bản luận giải sát hoàn cảnh khảo sát + bản chất 64 quẻ Kinh Dịch + Hào Động
 */
export function buildTailoredReading({ hexagram, movingLine, topicId, situationId, visitorName }) {
  const topic = getTopicById(topicId);
  const situation = getSituationById(topic.id, situationId);
  const archetype = HEXAGRAM_ARCHETYPE[hexagram.id] || 'vung_ben';

  const sitBucket = TAILORED_MATRIX[situation.id] || TAILORED_MATRIX.bat_ngo;
  const tailored = sitBucket[archetype] || sitBucket.vung_ben;
  const timing = HAO_TIMING[movingLine.pos] || HAO_TIMING[5];

  const greetingName = visitorName ? `${visitorName} ơi, ` : '';
  const verdict = `${greetingName}${tailored.verdict.charAt(0).toLowerCase()}${tailored.verdict.slice(1)}`;
  const finalVerdict = visitorName ? verdict : tailored.verdict;

  // Giải thích bám đúng tượng quẻ Kinh Dịch + từ khóa + kết nối mượt với đúng tình huống khách chọn (không bao giờ vênh hoàn cảnh)
  const symbolLead = firstSentence(hexagram.tongQuan);
  const keywordsStr = hexagram.keywords.join(' · ').toLowerCase();
  const bridge = ARCHETYPE_BRIDGE[archetype] || ARCHETYPE_BRIDGE.vung_ben;
  const whyThisHexagram = `${symbolLead} Với trạng thái "${situation.label}" của bạn, quẻ ${hexagram.name} mang năng lượng ${keywordsStr} — gợi ra ${bridge}.`;

  return {
    topic,
    situation,
    archetype,
    verdict: finalVerdict,
    whyThisHexagram,
    doNow: tailored.doNow,
    avoid: tailored.avoid,
    timingLabel: timing.label,
    timingNote: timing.note,
    advice: hexagram.loiKhuyen,
  };
}
