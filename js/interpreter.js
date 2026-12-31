/**
 * Bộ luận quẻ tổng quan đầu năm cho US Tarot House
 * - Tự phân tích ngày tháng năm sinh -> tuổi, cung hoàng đạo & giai đoạn (đi học / sinh viên / đi làm / trưởng thành)
 * - Giữ nguyên tinh thần random tự nhiên của 64 quẻ Kinh Dịch: rút 1 quẻ ra trọn bộ thông điệp tổng quan 4 phương diện
 */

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
    note: 'Cơ hội đang ở rất gần tầm tay rồi. Chủ động mở lời và rõ ràng mục tiêu sẽ kéo kết quả về nhanh hơn.',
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

const HEXAGRAM_ARCHETYPE = {};
for (const [archetype, ids] of Object.entries(ARCHETYPE_GROUPS)) {
  ids.forEach((id) => {
    HEXAGRAM_ARCHETYPE[id] = archetype;
  });
}

// Bổ sung nét luận học tập / khởi đầu khi khách đang ở tuổi đi học hoặc sinh viên
const STUDY_CAREER_NOTES = {
  student: {
    khai_mo: 'Đà học tập và thi cử năm nay cực sáng nha! Dễ bứt điểm, đạt giải hoặc vào đúng lớp/trường mục tiêu — cứ tự tin phát biểu và thử sức ở các kỳ thi quan trọng.',
    hoa_hop: 'Học nhóm và bạn bè cùng lớp chính là quý nhân năm nay. Chịu khó trao đổi bài với bạn giỏi và hỏi thầy cô sớm là mọi môn khó đều thông thoáng.',
    vung_ben: 'Thành tích lên đều nhờ chăm chỉ tích lũy từng tuần chứ không cần học nhồi đêm khuya. Giữ nhịp ôn bài gọn gàng mỗi ngày là kỳ thi nào cũng chắc tay.',
    chuyen_hoa: 'Năm mới rất hợp để đổi cách học mới hiệu quả hơn và gỡ điểm những môn năm cũ còn yếu. Dọn gọn bàn học, đổi phương pháp ghi chép là thấy tiến bộ rõ.',
    cho_thoi: 'Đầu học kỳ có thể hơi chậm vào guồng một chút, đừng lo nha. Cứ nắm chắc kiến thức nền trước, càng gần giai đoạn thi cuối kỳ bạn càng bứt tốc tốt.',
    tinh_tao: 'Dễ có môn hoặc bài kiểm tra bất ngờ đòi hỏi sự tập trung cao. Đừng học tủ hay chủ quan trước những chi tiết nhỏ — đọc kỹ đề là giữ điểm ngon ơ.',
    tu_duong: 'Lịch học năm nay hơi dày khiến đôi lúc dễ ngợp. Hãy chia nhỏ bài tập theo ngày, ưu tiên môn trọng tâm trước thay vì ôm dồn sát hạn nộp.',
    hoa_giai: 'Nếu gặp bài khó hay điểm một bài kiểm tra chưa như ý, đừng nản lòng nha. Xem lại lỗ hổng kiến thức sớm và nhờ bạn/thầy chỉ lại là qua ải nhẹ tênh.',
  },
  uni: {
    khai_mo: 'Năm cực sáng cho việc học, săn học bổng, thực tập hoặc bước đầu đi làm! Đừng ngại nộp CV hay thử dự án mới — bạn có cơ hội chạm tới môi trường xịn hơn kỳ vọng.',
    hoa_hop: 'Vận kết nối ở trường và nơi làm thêm rất tốt. Chịu khó tham gia hoạt động, làm đồ án nhóm tử tế sẽ gặp anh chị đi trước hoặc bạn bè kéo cho kèo thực tập/việc ngon.',
    vung_ben: 'Giai đoạn xây nền tảng cực chắc: vừa giữ điểm ổn định vừa gom thêm kinh nghiệm thực tế từng chút một. Cuối năm nhìn lại hồ sơ cá nhân sẽ dày dặn đáng nể.',
    chuyen_hoa: 'Rất hợp để định hình lại hướng đi chuyên ngành, đổi môi trường làm thêm tốt hơn hoặc nâng cấp portfolio/CV. Bước chuyển mình năm nay mở ra khá nhiều cánh cửa mới.',
    cho_thoi: 'Nếu chưa thấy cơ hội lớn chốt ngay đầu năm thì cứ bình tĩnh nha. Tranh thủ học thêm ngoại ngữ và kỹ năng chuyên môn trong quý 1–2, giữa năm trở đi cơ hội mở rõ hơn nhiều.',
    tinh_tao: 'Nhiều cơ hội học hỏi, việc làm thêm và trải nghiệm mới gõ cửa cùng lúc. Tỉnh táo chọn việc giúp ích cho định hướng dài hạn và tránh mấy kèo online thiếu rõ ràng nha.',
    tu_duong: 'Vừa học vừa làm hoặc chạy deadline dày dễ làm bạn hơi hụt hơi đầu năm. Sắp xếp lịch tuần rõ ràng, ưu tiên việc chính trước là cân bằng lại ngon lành.',
    hoa_giai: 'Đôi lúc sẽ có cảm giác hơi chênh vênh chuyện chọn hướng đi sau ra trường — hoàn toàn bình thường thôi. Cứ hoàn thành tốt từng môn học và dự án trước mắt, lối đi sẽ tự sáng dần.',
  },
};

const STUDY_MONEY_NOTES = {
  student: {
    khai_mo: 'Tiền lì xì đầu năm khá rủng rỉnh và dễ có thêm phần thưởng từ thành tích học tập. Nhớ cất riêng một phần nhỏ để dành cho món đồ bạn thích lâu nay nha.',
    hoa_hop: 'Có lộc ăn uống, quà cáp từ gia đình và bạn bè. Đi chơi hội nhóm vui vẻ nhưng vẫn để ý chi tiêu vừa vặn túi tiền là đẹp.',
    vung_ben: 'Rất hợp tập thói quen bỏ ống heo đều đặn từ tiền lì xì và tiền tiêu vặt. Gom nhỏ vậy mà cuối năm mở ra cũng bất ngờ lắm đó.',
    chuyen_hoa: 'Năm nay bạn biết cân nhắc mua món gì thật sự cần thay vì mua theo trào lưu nhất thời. Đầu tư cho sách vở, dụng cụ học tập sẽ cực kỳ đáng tiền.',
    cho_thoi: 'Chi tiêu khá nhẹ nhàng, không có khoản lớn phải lo. Giữ tiền lì xì gọn gàng chưa cần vội tiêu hết ngay trong tháng giêng nha.',
    tinh_tao: 'Dễ bị thu hút bởi mấy món đồ xinh xinh giảm giá trên mạng. Nghĩ kỹ một hôm trước khi bấm mua là giữ được kha khá tiền tiêu vặt.',
    tu_duong: 'Thỉnh thoảng có mấy khoản phát sinh ăn vặt hay đi chơi cùng lớp hơi nhiều. Chia sẵn phần tiêu theo tuần là lúc nào cũng dư dả.',
    hoa_giai: 'Ưu tiên giữ tiền gọn trong tầm tay, tránh cho mượn linh tinh hoặc mua hàng ở chỗ không uy tín để khỏi tốn tiền oan nha.',
  },
  uni: {
    khai_mo: 'Có tín hiệu kiếm thêm thu nhập rất vui từ việc làm thêm, học bổng hoặc job freelance nhỏ. Tiền tự làm ra giúp bạn thoải mái và tự chủ hơn hẳn năm cũ.',
    hoa_hop: 'Dễ được bạn bè hoặc anh chị giới thiệu kèo cộng tác, việc part-time uy tín. Tuy vậy vẫn nhớ cân đối mấy kèo tụ họp cuối tuần kẻo cháy ví giữa tháng nha.',
    vung_ben: 'Dòng tiền ổn định nếu bạn chia rõ tiền sinh hoạt, tiền học và trích giữ một phần nhỏ ngay đầu tháng. Tập thói quen quản lý tiền sớm cực lợi cho sau này.',
    chuyen_hoa: 'Năm nay chi tiêu khôn ngoan hơn hẳn: cắt bớt những khoản đặt đồ ăn/mua sắm cảm tính để dồn vào khóa học kỹ năng hoặc món đồ phục vụ học/làm.',
    cho_thoi: 'Thu nhập mức vừa đủ xoay xở — đừng áp lực phải kiếm thật nhiều ngay nếu lịch học đang nặng. Đầu tư cho tay nghề vững trước rồi tiền sẽ bật lên rất nhanh.',
    tinh_tao: 'Cẩn thận mấy lời mời việc nhẹ lương cao online yêu cầu đóng phí hay cọc tiền trước nha. Chỉ nhận việc rõ ràng và giữ sẵn một khoản dự phòng nhỏ.',
    tu_duong: 'Đầu năm chi tiêu hơi sát nút vì nhiều khoản lặt vặt cộng dồn. Tự nấu vài bữa hoặc ghi nhanh các khoản chi lớn là thấy ví dễ thở lại liền.',
    hoa_giai: 'Giữ chi tiêu gọn nhẹ, tránh mua trước trả sau nhiều món nhỏ cùng lúc. Sống vừa sức túi tiền của mình sẽ giúp đầu óc cực kỳ thoải mái để học và làm.',
  },
};

export function getZodiacSign(day, month) {
  const d = Number(day);
  const m = Number(month);
  if (!d || !m || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const md = m * 100 + d;
  if (md >= 321 && md <= 419) return 'Bạch Dương';
  if (md >= 420 && md <= 520) return 'Kim Ngưu';
  if (md >= 521 && md <= 621) return 'Song Tử';
  if (md >= 622 && md <= 722) return 'Cự Giải';
  if (md >= 723 && md <= 822) return 'Sư Tử';
  if (md >= 823 && md <= 922) return 'Xử Nữ';
  if (md >= 923 && md <= 1023) return 'Thiên Bình';
  if (md >= 1024 && md <= 1122) return 'Bọ Cạp';
  if (md >= 1123 && md <= 1221) return 'Nhân Mã';
  if (md >= 1222 || md <= 119) return 'Ma Kết';
  if (md >= 120 && md <= 218) return 'Bảo Bình';
  return 'Song Ngư';
}

export function analyzeBirthProfile({ day, month, year }) {
  const y = Number(year);
  const m = Number(month);
  const d = Number(day);
  const currentYear = new Date().getFullYear();

  const validYear = Number.isInteger(y) && y >= 1930 && y <= currentYear - 5;
  const validDayMonth = Number.isInteger(d) && Number.isInteger(m) && d >= 1 && d <= 31 && m >= 1 && m <= 12;

  const age = validYear ? currentYear - y : null;
  const zodiac = validDayMonth ? getZodiacSign(d, m) : null;

  let stage = 'general';
  let stageLabel = '';
  let careerTitle = 'Công việc & học tập';
  let moneyTitle = 'Tài chính & tiền bạc';

  if (age !== null) {
    if (age <= 17) {
      stage = 'student';
      stageLabel = 'Đang đi học';
      careerTitle = 'Học tập & thi cử';
      moneyTitle = 'Tài chính & tiền tiêu vặt';
    } else if (age <= 22) {
      stage = 'uni';
      stageLabel = 'Sinh viên · Khởi đầu';
      careerTitle = 'Học tập & khởi đầu sự nghiệp';
      moneyTitle = 'Tài chính & tự lập';
    } else if (age <= 45) {
      stage = 'working';
      stageLabel = 'Đang đi làm';
      careerTitle = 'Công việc & sự nghiệp';
      moneyTitle = 'Tài chính & tiền bạc';
    } else {
      stage = 'mature';
      stageLabel = 'Vững vàng · Gia đạo';
      careerTitle = 'Công việc & cuộc sống';
      moneyTitle = 'Tài chính & tích lũy';
    }
  }

  const parts = [];
  if (zodiac) parts.push(zodiac);
  if (age !== null) parts.push(`${age} tuổi`);
  if (stageLabel) parts.push(stageLabel);

  return {
    day: validDayMonth ? d : null,
    month: validDayMonth ? m : null,
    year: validYear ? y : null,
    age,
    zodiac,
    stage,
    stageLabel,
    careerTitle,
    moneyTitle,
    badgeText: parts.join(' · '),
  };
}

/**
 * Tạo bản luận quẻ tổng quan đầy đủ 1 tràng cho khách sau khi gieo ngẫu nhiên
 */
export function buildFullOverviewReading({ hexagram, movingLine, visitorName, birth }) {
  const profile = analyzeBirthProfile(birth || {});
  const archetype = HEXAGRAM_ARCHETYPE[hexagram.id] || 'vung_ben';
  const timing = HAO_TIMING[movingLine.pos] || HAO_TIMING[5];

  const greeting = visitorName ? `${visitorName} ơi, ` : '';
  const overviewBody = greeting
    ? `${greeting}${hexagram.tongQuan.charAt(0).toLowerCase()}${hexagram.tongQuan.slice(1)}`
    : hexagram.tongQuan;

  // Chọn đoạn luận Công việc/Học tập và Tài chính đúng độ tuổi từ ngày tháng năm sinh
  let careerText = hexagram.suNghiep;
  let moneyText = hexagram.taiLoc;

  if (profile.stage === 'student') {
    careerText = STUDY_CAREER_NOTES.student[archetype] || hexagram.suNghiep;
    moneyText = STUDY_MONEY_NOTES.student[archetype] || hexagram.taiLoc;
  } else if (profile.stage === 'uni') {
    careerText = STUDY_CAREER_NOTES.uni[archetype] || hexagram.suNghiep;
    moneyText = STUDY_MONEY_NOTES.uni[archetype] || hexagram.taiLoc;
  }

  const aspects = [
    {
      key: 'career',
      dot: 'dot-career',
      title: profile.careerTitle,
      text: careerText,
    },
    {
      key: 'money',
      dot: 'dot-money',
      title: profile.moneyTitle,
      text: moneyText,
    },
    {
      key: 'love',
      dot: 'dot-love',
      title: 'Tình duyên & các mối quan hệ',
      text: hexagram.tinhDuyen,
    },
    {
      key: 'health',
      dot: 'dot-health',
      title: 'Sức khỏe & tinh thần',
      text: hexagram.sucKhoe,
    },
  ];

  const contextParts = [];
  if (visitorName) contextParts.push(visitorName);
  if (profile.badgeText) contextParts.push(profile.badgeText);

  return {
    profile,
    contextLine: contextParts.length > 0 ? contextParts.join(' · ') : 'Thông điệp tổng quan đầu năm',
    overview: overviewBody,
    aspects,
    timingLabel: timing.label,
    timingNote: timing.note,
    advice: hexagram.loiKhuyen,
  };
}
