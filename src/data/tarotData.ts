export type TopicId = 'love' | 'career' | 'finance' | 'healing' | 'awakening';

export type ElementType = 'Lửa' | 'Nước' | 'Khí' | 'Đất';

export interface TopicConfig {
  id: TopicId;
  emoji: string;
  label: string;
  fullTitle: string;
  frequency: string;
  dominantElement: string;
  harmony: number;
  subtitle: string;
  cosmicOpening: string;
  sampleQuestions: string[];
}

export interface TarotCard {
  id: string;
  number: number;
  roman: string;
  name: string;
  viName: string;
  keywords: string;
  element: ElementType;
  astrology: string;
  icon: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  imageUrl?: string;
  archetypeTag: string;
  pastBadge: string;
  presentBadge: string;
  futureBadge: string;
  pastHeading: string;
  presentHeading: string;
  futureHeading: string;
  coreMeaning: string;
  reversedMeaning: string;
  astrologyLesson: string;
  mantra: string;
  actionAdvice: string;
  energyKey: string;
  topicInsights: Record<TopicId, {
    past: string;
    present: string;
    future: string;
  }>;
  ritualSuggestion: string;
}

export interface SavedReading {
  id: string;
  createdAt: string;
  topicId: TopicId;
  topicLabel: string;
  cardIds: [string, string, string];
  question?: string;
  note?: string;
  aiSummary?: string;
}

export const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAUjtjDD1YYrG_rEv_ywsfuns83cSXFIL4XXrSboOb3MS_g1on4bkWvdQBL-N6xNhsaH0Vog0ONbbTZEQd_iLVgB_gwUVqTaSbEpAJBze6dWQ-mJc2oJZNOVdPt23h5xlv9judEwGuKkSzzC4vJsApo2NtlMHeKyYWXa7fbNBa5w9WOEBg10ku7P7vQyzVmf2M2-Ao9gPWPdGJRkDfjflyJttoTJGCZ_hoeLmCGqOri';

export const TOPICS: TopicConfig[] = [
  {
    id: 'love',
    emoji: '💖',
    label: 'Tình Duyên',
    fullTitle: 'Tình Duyên & Tri Kỷ',
    frequency: '888 Hz',
    dominantElement: 'Nước & Khí',
    harmony: 96,
    subtitle: 'Dòng chảy năng lượng kết nối từ hư vô, soi tỏ cội nguồn cảm xúc và hé lộ chuyển hóa diệu kỳ trong mối duyên tiền định.',
    cosmicOpening: 'Vượt qua ảo ảnh của bản ngã để bước vào cõi hoan lạc',
    sampleQuestions: [
      'Người ấy đang mang cảm xúc và suy nghĩ gì về mối quan hệ này?',
      'Tôi cần điều chỉnh điều gì để đón nhận tình duyên lành sắp tới?',
      'Mối liên kết hiện tại sẽ chuyển biến ra sao trong 3 tháng tới?',
    ],
  },
  {
    id: 'career',
    emoji: '💼',
    label: 'Sự Nghiệp',
    fullTitle: 'Sự Nghiệp & Định Hướng',
    frequency: '741 Hz',
    dominantElement: 'Lửa & Đất',
    harmony: 92,
    subtitle: 'Soi chiếu con đường sứ mệnh, tháo gỡ nút thắt công việc và mở ra bước ngoặt thăng hoa trong sự nghiệp.',
    cosmicOpening: 'Kiến tạo bản lĩnh vững vàng giữa những ngã rẽ chuyển mình',
    sampleQuestions: [
      'Tôi nên tiếp tục công việc hiện tại hay nắm bắt hướng đi mới?',
      'Điểm mạnh nào sẽ giúp tôi bứt phá trong dự án sắp tới?',
      'Thử thách lớn nhất trong sự nghiệp lúc này đang dạy tôi điều gì?',
    ],
  },
  {
    id: 'finance',
    emoji: '💰',
    label: 'Tài Chính',
    fullTitle: 'Tài Chính & Vận May',
    frequency: '528 Hz',
    dominantElement: 'Đất & Lửa',
    harmony: 94,
    subtitle: 'Cân bằng dòng chảy thịnh vượng, nhận diện cơ hội tài lộc ẩn giấu và thu hút sự sung túc bền vững.',
    cosmicOpening: 'Đồng điệu tần số thịnh vượng từ sự sáng suốt và kỷ luật nội tâm',
    sampleQuestions: [
      'Dòng chảy tài chính của tôi trong thời gian tới có điểm sáng nào?',
      'Tôi cần lưu ý rủi ro gì trước khi đưa ra quyết định đầu tư?',
      'Làm thế nào để mở rộng nguồn thu nhập bền vững hơn?',
    ],
  },
  {
    id: 'healing',
    emoji: '🌿',
    label: 'Chữa Lành',
    fullTitle: 'Chữa Lành & Bình An',
    frequency: '432 Hz',
    dominantElement: 'Nước & Đất',
    harmony: 98,
    subtitle: 'Xoa dịu những vết xước tâm hồn, buông bỏ gánh nặng quá khứ và tái sinh nguồn năng lượng bình an thuần khiết.',
    cosmicOpening: 'Trở về ngôi đền tĩnh lặng bên trong để tự chữa lành sâu sắc',
    sampleQuestions: [
      'Tâm hồn tôi đang cần được vỗ về và chữa lành ở khía cạnh nào?',
      'Tôi nên buông bỏ chấp niệm nào để tìm lại sự bình yên?',
      'Thông điệp an ủi nào vũ trụ muốn gửi tới tôi ngay lúc này?',
    ],
  },
  {
    id: 'awakening',
    emoji: '🔮',
    label: 'Thức Tỉnh',
    fullTitle: 'Bản Thân & Thức Tỉnh',
    frequency: '963 Hz',
    dominantElement: 'Khí & Tinh Tú',
    harmony: 97,
    subtitle: 'Đánh thức trực giác tối cao, giải mã thông điệp linh hồn và kết nối với ánh sáng dẫn đường của vũ trụ.',
    cosmicOpening: 'Lắng nghe tiếng nói chân thật vượt lên trên mọi lớp sương mù nhận thức',
    sampleQuestions: [
      'Bài học linh hồn quan trọng nhất tôi đang trải qua là gì?',
      'Trực giác của tôi đang cố nhắc nhở điều gì trong giai đoạn này?',
      'Phiên bản trưởng thành hơn của tôi đang hướng về điều gì?',
    ],
  },
];

export const MAJOR_ARCANA: TarotCard[] = [
  {
    id: 'the-fool',
    number: 0,
    roman: '0',
    name: 'The Fool',
    viName: 'Kẻ Khờ',
    keywords: 'Tự do & Khởi đầu mới',
    element: 'Khí',
    astrology: 'Thiên Vương Tinh (Uranus)',
    icon: 'explore',
    accentColor: 'tertiary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDKgBxMz7BRFGYLzurhP_-zzygEXn8rPQHdj29bpMWccJhjYnuq5Uoa66usmK4hTCtxSbgWmZmaeoZYmEX1DnhfQkDMvOYH-A5BCiIKunFAPuFoYDZ_QPReyFT8v4Ra-9gnolaiN9qPu9DbzK5SczYZLU1g27dv4MEQeNN_TrNcqdIys-6WKTY_nvWphBTFsxFzYTQBdFqZkZnOlqTqCvmO9A4DsqalxyOh1XxDFa3f',
    archetypeTag: 'Cánh Cổng Tái Sinh',
    pastBadge: 'Bước Chân Vô Ưu',
    presentBadge: 'Khoảnh Khắc Nhảy Vọt',
    futureBadge: 'Cánh Cổng Tái Sinh',
    pastHeading: 'Khởi Nguyên Hồn Nhiên',
    presentHeading: 'Nhảy Vào Chân Trời Mới',
    futureHeading: 'Khởi Đầu Tự Do',
    coreMeaning:
      'The Fool là bước nhảy lượng tử của niềm tin ngây thơ và can đảm. Một trang mới hoàn toàn sạch bóng những định kiến cũ sắp mở ra. Đừng ngần ngại đón nhận thử thách mới mà không cần bản đồ dự liệu hoàn hảo.',
    reversedMeaning:
      'Chần chừ trước bước ngoặt vì sợ rủi ro, hoặc hành động thiếu cân nhắc trước khi quan sát kỹ thực tại.',
    astrologyLesson:
      'Được dẫn lối bởi Thiên Vương Tinh (Uranus), The Fool nhắn gửi bạn hãy bước ra khỏi vùng an toàn và tin vào sự dẫn dắt của vũ trụ.',
    mantra: '“Tôi bước về phía trước với trái tim rộng mở, nhẹ nhàng và tin tưởng vào hành trình mới.”',
    actionAdvice: 'Can đảm nói "Có" với cơ hội bất ngờ xuất hiện trong vòng 21 ngày tới.',
    energyKey: 'Buông bỏ kiểm soát thái quá để đón nhận phép màu của sự khởi đầu.',
    topicInsights: {
      love: {
        past: 'Bạn từng bước vào một mối liên kết bằng sự hồn nhiên, không toan tính và tràn đầy kỳ vọng mới mẻ.',
        present: 'Trái tim bạn đang sẵn sàng cởi bỏ những rào cản cũ để đón nhận rung động thuần khiết và tự nhiên nhất.',
        future: 'Một cánh cửa tình cảm hoàn toàn mới chuẩn bị rộng mở — tươi trẻ, tự do và không lặp lại kịch bản cũ.',
      },
      career: {
        past: 'Một quyết định chuyển hướng táo bạo hoặc dự án khởi nghiệp từng mở ra chân trời học hỏi chưa từng có.',
        present: 'Đã đến lúc thử nghiệm ý tưởng mới thay vì đi mãi trên lối mòn an toàn đã quen thuộc.',
        future: 'Một cơ hội nghề nghiệp mới mẻ hoặc hành trình độc lập đầy cảm hứng đang chờ bạn đặt bước chân đầu tiên.',
      },
      finance: {
        past: 'Bạn từng chi tiêu hoặc đầu tư theo cảm hứng, thu về những trải nghiệm quý giá hơn cả vật chất.',
        present: 'Hãy giữ tâm thế cởi mở với nguồn thu mới nhưng vẫn thiết lập một lưới an toàn cơ bản.',
        future: 'Một dòng tài lộc bất ngờ từ hướng đi sáng tạo hoặc lĩnh vực mới tinh khôi sắp xuất hiện.',
      },
      healing: {
        past: 'Tâm hồn bạn mang dấu ấn của sự ngây thơ nguyên sơ trước khi những va vấp tạo nên lớp vỏ phòng vệ.',
        present: 'Hãy cho phép bản thân được hít thở tự do như một đứa trẻ không mang gánh nặng quá khứ.',
        future: 'Sự nhẹ nhõm và tái sinh hoàn toàn về tinh thần sẽ đến khi bạn buông xuống nỗi sợ bị phán xét.',
      },
      awakening: {
        past: 'Hành trình thức tỉnh bắt đầu từ khoảnh khắc bạn dám đặt câu hỏi về những gì mình từng mặc định.',
        present: 'Trạng thái "tâm trí người mới bắt đầu" giúp bạn tiếp nhận minh triết vũ trụ không qua lăng kính định kiến.',
        future: 'Một bước nhảy vọt trong nhận thức sẽ đưa bạn chạm tới tự do nội tâm đích thực.',
      },
    },
    ritualSuggestion:
      'Mở cửa sổ đón gió sớm, hít sâu 3 nhịp và viết ra một điều mới mẻ bạn sẵn lòng thử trong tuần này mà không đặt nặng kết quả.',
  },
  {
    id: 'the-magician',
    number: 1,
    roman: 'I',
    name: 'The Magician',
    viName: 'Nhà Ảo Thuật',
    keywords: 'Ý chí & Hiện thực hóa',
    element: 'Khí',
    astrology: 'Sao Thủy (Mercury)',
    icon: 'auto_fix_high',
    accentColor: 'primary',
    archetypeTag: 'Bậc Thầy Kiến Tạo',
    pastBadge: 'Hạt Giống Tài Năng',
    presentBadge: 'Sức Mạnh Hiện Thực',
    futureBadge: 'Phép Màu Ý Chí',
    pastHeading: 'Khơi Nguồn Nội Lực',
    presentHeading: 'Hội Tụ Tứ Đại Nguyên Tố',
    futureHeading: 'Hiện Thực Hóa Ước Mơ',
    coreMeaning:
      'Mọi công cụ bạn cần đều đã nằm sẵn trong tay. The Magician đại diện cho sự tập trung sắc bén, khả năng biến ý niệm trừu tượng thành thành tựu hữu hình.',
    reversedMeaning:
      'Phân tán năng lượng, thiếu tự tin vào năng lực bản thân hoặc giao tiếp chưa rõ ràng.',
    astrologyLesson:
      'Dưới ánh sáng của Sao Thủy (Mercury), trí tuệ minh mẫn và ngôn từ chân thật chính là đũa phép mạnh mẽ nhất của bạn.',
    mantra: '“Ý niệm của tôi rõ ràng, hành động của tôi nhất quán, vũ trụ đồng thuận cùng tôi kiến tạo.”',
    actionAdvice: 'Chọn duy nhất một mục tiêu ưu tiên trong 7 ngày tới và dồn toàn tâm thực hiện bước đầu tiên.',
    energyKey: 'Chuyển hóa suy nghĩ thành hành động cụ thể ngay trong hiện tại.',
    topicInsights: {
      love: {
        past: 'Sự cuốn hút và chủ động giao tiếp từng tạo nên tia lửa kết nối mạnh mẽ giữa hai người.',
        present: 'Bạn nắm giữ chìa khóa để làm mới mối quan hệ thông qua lời nói chân thành và sự tinh tế.',
        future: 'Một mối duyên đầy sức hút trí tuệ và sự đồng điệu sâu sắc sẽ thành hình nhờ sự chủ động của bạn.',
      },
      career: {
        past: 'Những kỹ năng bạn dày công trau dồi đã đặt nền móng cho vị thế vững vàng hôm nay.',
        present: 'Đây là thời điểm vàng để thuyết trình, đàm phán hoặc khởi chạy dự án mang dấu ấn cá nhân.',
        future: 'Thành công rực rỡ đến từ khả năng kết hợp nhuần nhuyễn giữa sáng tạo và chiến lược.',
      },
      finance: {
        past: 'Bạn đã học được cách xoay xở linh hoạt và tận dụng tốt các nguồn lực sẵn có.',
        present: 'Hãy chủ động đàm phán giá trị bản thân và triển khai kế hoạch tạo thu nhập đa kênh.',
        future: 'Dòng tiền tăng trưởng rõ rệt nhờ tư duy nhạy bén và quyết định đúng thời điểm.',
      },
      healing: {
        past: 'Bạn từng tự mình vượt qua giai đoạn khó khăn bằng ý chí bền bỉ đáng kinh ngạc.',
        present: 'Hãy nhận thức lại sức mạnh tự chữa lành đang hiện hữu trong từng hơi thở của chính bạn.',
        future: 'Bạn bước ra khỏi vai trò thụ động để trở thành người kiến tạo bình an cho cuộc đời mình.',
      },
      awakening: {
        past: 'Những dấu hiệu trùng hợp kỳ lạ từng đánh thức nhận thức về sức mạnh tâm thức bên trong bạn.',
        present: 'Luật hấp dẫn và sự tập trung tâm ý đang cộng hưởng mạnh mẽ với trường năng lượng của bạn.',
        future: 'Bạn làm chủ nghệ thuật cân bằng giữa thế giới tinh thần và đời sống vật chất.',
      },
    },
    ritualSuggestion:
      'Đặt một cốc nước lọc trước mặt, nói rõ một ý định tích cực thành tiếng và uống từng ngụm chậm rãi với sự tin tưởng trọn vẹn.',
  },
  {
    id: 'the-high-priestess',
    number: 2,
    roman: 'II',
    name: 'The High Priestess',
    viName: 'Nữ Tư Tế',
    keywords: 'Trực giác & Bí ẩn',
    element: 'Nước',
    astrology: 'Mặt Trăng (Moon)',
    icon: 'visibility',
    accentColor: 'secondary',
    imageUrl: '/src/assets/images/tarot_high_priestess_1796153883848.jpg',
    archetypeTag: 'Tiếng Nói Thầm Lặng',
    pastBadge: 'Bí Mật Nội Tâm',
    presentBadge: 'Đỉnh Cao Trực Giác',
    futureBadge: 'Chân Lý Ẩn Tàng',
    pastHeading: 'Lắng Nghe Trong Tĩnh Lặng',
    presentHeading: 'Ánh Sáng Giác Quan Thứ Sáu',
    futureHeading: 'Hé Lộ Điều Chưa Nói',
    coreMeaning:
      'The High Priestess mời gọi bạn tạm lùi khỏi ồn ào bên ngoài để lắng nghe trí tuệ tĩnh lặng bên trong. Câu trả lời không nằm ở lý trí vội vã mà ở cảm nhận sâu thẳm.',
    reversedMeaning:
      'Bỏ qua linh cảm ban đầu hoặc giữ kín cảm xúc quá lâu khiến nội tâm bị dồn nén.',
    astrologyLesson:
      'Được bảo hộ bởi Mặt Trăng, Nữ Tư Tế dạy bạn tôn trọng nhịp điệu thủy triều của cảm xúc và những giấc mơ mang điềm báo.',
    mantra: '“Trong tĩnh lặng tuyệt đối, trực giác dẫn lối tôi đến với sự thật vẹn nguyên.”',
    actionAdvice: 'Dành 15 phút tĩnh lặng không màn hình trước khi đưa ra bất kỳ quyết định quan trọng nào.',
    energyKey: 'Không cần vội vàng chứng minh; sự thật sẽ tự hiển lộ đúng lúc.',
    topicInsights: {
      love: {
        past: 'Có những rung động thầm kín hoặc cảm xúc sâu sắc chưa từng được gọi tên thành lời.',
        present: 'Linh cảm của bạn về đối phương rất chuẩn xác; hãy quan sát hành động thay vì chỉ nghe lời hứa.',
        future: 'Một kết nối tâm linh sâu thẳm vượt lên trên ngôn từ sẽ dần mở ra trong sự tôn trọng lẫn nhau.',
      },
      career: {
        past: 'Bạn đã âm thầm tích lũy tri thức và quan sát cục diện trước khi hành động.',
        present: 'Hãy giữ kín chiến lược của mình thêm một thời gian để nuôi dưỡng ý tưởng chín muồi.',
        future: 'Một cơ hội hậu trường hoặc vai trò cố vấn mang tính chiều sâu sẽ tìm đến bạn.',
      },
      finance: {
        past: 'Bạn từng tránh được rủi ro nhờ một linh cảm bất chợt khuyên nên dừng lại đúng lúc.',
        present: 'Kiểm tra kỹ các điều khoản ẩn trước khi ký kết hoặc đầu tư.',
        future: 'Sự thận trọng và tầm nhìn xa trông rộng bảo vệ tài sản của bạn bền vững.',
      },
      healing: {
        past: 'Tâm hồn bạn tìm đến sự cô độc như một cách tự bảo vệ trước những tổn thương.',
        present: 'Thiền định, viết nhật ký và lắng nghe giấc mơ là phương thuốc dịu dàng nhất lúc này.',
        future: 'Bạn tìm thấy sự bình yên sâu lắng không còn phụ thuộc vào biến động ngoại cảnh.',
      },
      awakening: {
        past: 'Cánh cửa huyền học và tâm linh đã âm thầm gõ cửa tâm trí bạn từ lâu.',
        present: 'Trực giác của bạn đang ở độ nhạy bén hiếm có; hãy ghi lại những tín hiệu lặp lại.',
        future: 'Màn sương bí mật được vén lên, mở ra tầng hiểu biết sâu sắc về bản chất cuộc sống.',
      },
    },
    ritualSuggestion:
      'Đặt một quyển sổ nhỏ cạnh giường để ghi lại giấc mơ và những cảm nhận đầu tiên ngay khi vừa thức giấc.',
  },
  {
    id: 'the-empress',
    number: 3,
    roman: 'III',
    name: 'The Empress',
    viName: 'Nữ Hoàng',
    keywords: 'Nuôi dưỡng & Trù phú',
    element: 'Đất',
    astrology: 'Sao Kim (Venus)',
    icon: 'spa',
    accentColor: 'primary',
    archetypeTag: 'Suối Nguồn Trù Phú',
    pastBadge: 'Vòng Tay Ấm Áp',
    presentBadge: 'Nở Rộ Sáng Tạo',
    futureBadge: 'Mùa Màng Sung Túc',
    pastHeading: 'Hạt Mầm Được Chăm Bón',
    presentHeading: 'Vẻ Đẹp & Sự Nuôi Dưỡng',
    futureHeading: 'Thu Hoạch Ngọt Ngào',
    coreMeaning:
      'The Empress tỏa sáng năng lượng trù phú của Đất Mẹ và Sao Kim. Đây là thời kỳ sáng tạo nở rộ, tình yêu thương đong đầy và cuộc sống đón nhận nhiều quả ngọt.',
    reversedMeaning:
      'Quên chăm sóc bản thân vì mải lo cho người khác, hoặc cảm giác cạn kiệt nguồn cảm hứng.',
    astrologyLesson:
      'Sao Kim (Venus) nhắc bạn rằng sự trù phú chân chính khởi nguồn từ khả năng tận hưởng vẻ đẹp hiện tại và yêu thương chính mình.',
    mantra: '“Tôi xứng đáng được nuôi dưỡng, yêu thương và đón nhận sự sung túc tự nhiên.”',
    actionAdvice: 'Chăm sóc cơ thể bằng một bữa ăn lành mạnh, thiên nhiên xanh mát hoặc hoạt động nghệ thuật.',
    energyKey: 'Thay vì ép buộc kết quả, hãy nuôi dưỡng bằng tình yêu và sự kiên nhẫn.',
    topicInsights: {
      love: {
        past: 'Một giai đoạn ấm áp, bao dung và tràn đầy sự quan tâm dịu dàng từng nuôi dưỡng trái tim bạn.',
        present: 'Sức hút tự nhiên và sự dịu dàng của bạn đang tỏa sáng rực rỡ nhất.',
        future: 'Mối quan hệ đơm hoa kết trái, ngập tràn sự gắn bó, an toàn và hạnh phúc viên mãn.',
      },
      career: {
        past: 'Những dự án được bạn đặt trọn tâm huyết đã bắt đầu bén rễ vững chắc.',
        present: 'Sức sáng tạo dồi dào giúp bạn tạo ra sản phẩm và giải pháp giàu tính thẩm mỹ.',
        future: 'Thành quả nghề nghiệp nở rộ, mang lại cả danh tiếng lẫn sự hài lòng sâu sắc.',
      },
      finance: {
        past: 'Cách quản lý tài chính biết vun vén đã tạo nền tảng an ổn cho hiện tại.',
        present: 'Dòng chảy sung túc đang hướng về phía bạn thông qua các giá trị bền vững.',
        future: 'Tài chính tăng trưởng dồi dào, đủ đầy để sẻ chia và tận hưởng chất lượng sống cao hơn.',
      },
      healing: {
        past: 'Bạn từng thiếu vắng sự vỗ về hoặc phải gồng mình quá lâu.',
        present: 'Hãy ôm ấp đứa trẻ bên trong bằng sự tử tế, nghỉ ngơi và kết nối với thiên nhiên.',
        future: 'Trái tim hồi phục trọn vẹn, tràn đầy sinh lực và lòng từ bi.',
      },
      awakening: {
        past: 'Sự kết nối với thiên nhiên và nghệ thuật từng chạm đến chiều sâu linh hồn bạn.',
        present: 'Hãy cảm nhận sự thiêng liêng hiện diện ngay trong những điều bình dị hàng ngày.',
        future: 'Bạn sống hài hòa với nhịp điệu tự nhiên của vũ trụ, thu hút điều lành không cần gắng gượng.',
      },
    },
    ritualSuggestion:
      'Cắm một bình hoa tươi hoặc đi dạo dưới tán cây xanh 15 phút để nạp lại năng lượng Đất Mẹ.',
  },
  {
    id: 'the-emperor',
    number: 4,
    roman: 'IV',
    name: 'The Emperor',
    viName: 'Hoàng Đế',
    keywords: 'Cấu trúc & Bản lĩnh',
    element: 'Lửa',
    astrology: 'Bạch Dương (Aries)',
    icon: 'shield',
    accentColor: 'primary',
    archetypeTag: 'Trụ Cột Vững Chãi',
    pastBadge: 'Kỷ Luật Thép',
    presentBadge: 'Làm Chủ Cuộc Chơi',
    futureBadge: 'Đế Chế Bền Vững',
    pastHeading: 'Rèn Giũa Bản Lĩnh',
    presentHeading: 'Thiết Lập Ranh Giới',
    futureHeading: 'Nền Tảng Vững Vàng',
    coreMeaning:
      'The Emperor đại diện cho trật tự, ranh giới lành mạnh và quyền năng lãnh đạo điềm tĩnh. Đây là lúc cần chiến lược rõ ràng và giữ vững nguyên tắc.',
    reversedMeaning:
      'Cứng nhắc quá mức trong kiểm soát hoặc thiếu quyết đoán khi cần đứng lên bảo vệ lập trường.',
    astrologyLesson:
      'Bạch Dương mang ngọn lửa tiên phong, dạy bạn kết hợp lòng dũng cảm với trách nhiệm để bảo vệ những gì mình trân quý.',
    mantra: '“Tôi đứng vững trên giá trị của mình với sự điềm tĩnh, minh triết và trách nhiệm.”',
    actionAdvice: 'Lập kế hoạch cụ thể bằng văn bản và thiết lập ranh giới thời gian rõ ràng cho tuần mới.',
    energyKey: 'Kỷ luật không trói buộc bạn; kỷ luật tạo nên tự do bền vững.',
    topicInsights: {
      love: {
        past: 'Sự ổn định hoặc những nguyên tắc rõ ràng từng đóng vai trò quan trọng trong chuyện tình cảm.',
        present: 'Cần sự thẳng thắn, trách nhiệm và tôn trọng ranh giới cá nhân từ cả hai phía.',
        future: 'Một mối quan hệ bền chặt, đáng tin cậy và mang lại cảm giác được che chở lâu dài.',
      },
      career: {
        past: 'Nỗ lực không ngừng nghỉ và tác phong chuyên nghiệp đã giúp bạn vượt qua thử thách.',
        present: 'Đã đến lúc đảm nhận vai trò dẫn dắt và đưa ra quyết định dứt khoát.',
        future: 'Vị thế sự nghiệp được củng cố vững chắc với quyền hạn và tầm ảnh hưởng lớn hơn.',
      },
      finance: {
        past: 'Kỷ luật tiết kiệm và quản trị rủi ro giúp bạn giữ được sự an toàn.',
        present: 'Tối ưu ngân sách, phân bổ tài sản có hệ thống sẽ phát huy hiệu quả tức thì.',
        future: 'Cơ nghiệp tài chính ổn định, vững chãi trước mọi biến động.',
      },
      healing: {
        past: 'Bạn từng phải tự làm chỗ dựa cho chính mình trong những lúc chông chênh nhất.',
        present: 'Học cách nói "Không" với những điều rút cạn năng lượng là bước chữa lành thiết yếu.',
        future: 'Nội tâm vững vàng như núi đá, không còn dễ bị lung lay bởi tác động bên ngoài.',
      },
      awakening: {
        past: 'Những thử thách kỷ luật đã rèn luyện ý chí tinh thần của bạn thêm sắc bén.',
        present: 'Đưa những nhận thức tâm linh vào cấu trúc thực hành đều đặn mỗi ngày.',
        future: 'Bạn trở thành người dẫn đường đáng tin cậy cho chính cuộc đời mình và cộng đồng.',
      },
    },
    ritualSuggestion:
      'Sắp xếp lại bàn làm việc gọn gàng và viết ra 3 nguyên tắc vàng bạn cam kết giữ vững trong tháng này.',
  },
  {
    id: 'the-hierophant',
    number: 5,
    roman: 'V',
    name: 'The Hierophant',
    viName: 'Giáo Hoàng',
    keywords: 'Minh triết & Truyền thống',
    element: 'Đất',
    astrology: 'Kim Ngưu (Taurus)',
    icon: 'menu_book',
    accentColor: 'secondary',
    archetypeTag: 'Người Giữ Lửa Tri Thức',
    pastBadge: 'Bài Học Truyền Thừa',
    presentBadge: 'Giá Trị Cốt Lõi',
    futureBadge: 'Gắn Kết Chính Đạo',
    pastHeading: 'Nền Tảng Đạo Lý',
    presentHeading: 'Tìm Thầy & Minh Triết',
    futureHeading: 'Cam Kết Bền Lâu',
    coreMeaning:
      'The Hierophant tượng trưng cho tri thức truyền thống, đạo đức, sự học hỏi nghiêm túc và những cam kết thiêng liêng.',
    reversedMeaning:
      'Phá vỡ khuôn mẫu cũ kỹ không còn phù hợp để tìm con đường chân thực của riêng mình.',
    astrologyLesson:
      'Kim Ngưu nhắc nhở giá trị của sự kiên định, lòng biết ơn nguồn cội và xây dựng niềm tin qua thời gian.',
    mantra: '“Tôi trân trọng minh triết đi trước và sống trọn vẹn với giá trị chân chính của mình.”',
    actionAdvice: 'Tìm đọc một cuốn sách kinh điển hoặc lắng nghe lời khuyên từ người cố vấn giàu kinh nghiệm.',
    energyKey: 'Sự đồng thuận về giá trị sống là nền móng cho mọi gắn kết lâu dài.',
    topicInsights: {
      love: {
        past: 'Quan điểm gia đình hoặc các chuẩn mực truyền thống từng ảnh hưởng lớn đến lựa chọn tình cảm.',
        present: 'Hai bạn đang hướng tới sự thấu hiểu sâu hơn về giá trị sống và cam kết nghiêm túc.',
        future: 'Mối quan hệ tiến đến bước gắn bó chính thức, được gia đình và cộng đồng chúc phúc.',
      },
      career: {
        past: 'Quá trình đào tạo bài bản hoặc sự dìu dắt của người đi trước đã giúp bạn trưởng thành.',
        present: 'Tuân thủ quy trình chuẩn mực và không ngừng nâng cấp chuyên môn sẽ mang lại uy tín.',
        future: 'Bạn có cơ hội trở thành người hướng dẫn, giảng dạy hoặc đứng trong một tổ chức uy tín.',
      },
      finance: {
        past: 'Cách tích lũy an toàn, truyền thống từng bảo vệ thành quả lao động của bạn.',
        present: 'Ưu tiên các kênh đầu tư minh bạch, hợp pháp và tham khảo chuyên gia uy tín.',
        future: 'Tài chính tăng trưởng ổn định, bền vững theo năm tháng.',
      },
      healing: {
        past: 'Niềm tin tâm linh hoặc triết lý sống là điểm tựa nâng đỡ bạn qua giông bão.',
        present: 'Tìm về các phương pháp thực hành truyền thống như thiền hơi thở hoặc lời cầu nguyện bình an.',
        future: 'Tâm trí đạt được sự an hòa sâu sắc khi sống đúng với lương tâm và lý tưởng.',
      },
      awakening: {
        past: 'Bạn từng tìm kiếm câu trả lời qua các hệ thống tri thức cổ điển.',
        present: 'Hãy chắt lọc tinh hoa từ thầy hiền bạn tốt để soi sáng con đường tu tập nội tâm.',
        future: 'Sự hợp nhất giữa tri thức cổ xưa và trải nghiệm cá nhân tạo nên minh triết sống động.',
      },
    },
    ritualSuggestion:
      'Dành 20 phút đọc một đoạn sách triết lý hoặc viết 3 điều bạn biết ơn từ những người thầy trong đời.',
  },
  {
    id: 'the-lovers',
    number: 6,
    roman: 'VI',
    name: 'The Lovers',
    viName: 'Tình Nhân',
    keywords: 'Hòa hợp & Lựa chọn',
    element: 'Khí',
    astrology: 'Song Tử (Gemini)',
    icon: 'favorite',
    accentColor: 'primary',
    imageUrl: '/src/assets/images/tarot_the_lovers_1796153884938.jpg',
    archetypeTag: 'Giao Cảm Linh Hồn',
    pastBadge: 'Duyên Khởi Đồng Điệu',
    presentBadge: 'Tiếng Gọi Trái Tim',
    futureBadge: 'Hợp Nhất Viên Mãn',
    pastHeading: 'Khoảnh Khắc Gặp Gỡ',
    presentHeading: 'Sự Lựa Chọn Từ Trái Tim',
    futureHeading: 'Song Hành Đồng Điệu',
    coreMeaning:
      'The Lovers không chỉ nói về tình yêu đôi lứa mà còn là lá bài của sự lựa chọn chân thật nhất với bản ngã. Khi lý trí và trái tim đồng điệu, sự hòa hợp kỳ diệu sẽ xuất hiện.',
    reversedMeaning:
      'Phân vân giữa hai ngã rẽ hoặc sự lệch pha trong giá trị chung cần được đối thoại thẳng thắn.',
    astrologyLesson:
      'Song Tử mang năng lượng giao tiếp và phản chiếu, giúp bạn nhìn thấy phần sâu thẳm của chính mình qua người đối diện.',
    mantra: '“Tôi chọn điều phù hợp với chân lý trái tim và nuôi dưỡng những kết nối chân thành.”',
    actionAdvice: 'Đưa ra một lựa chọn dứt khoát từ sự thành thật với cảm xúc của bản thân.',
    energyKey: 'Yêu thương đích thực bắt đầu từ sự trọn vẹn và trung thực với chính mình.',
    topicInsights: {
      love: {
        past: 'Một sự rung động sâu sắc như thể hai tâm hồn đã nhận ra nhau từ rất lâu.',
        present: 'Sự thấu cảm và lựa chọn đồng hành đang đặt hai bạn vào nhịp đập chung đầy ấm áp.',
        future: 'Tình yêu thăng hoa thành mối liên kết tri kỷ sâu bền và trọn vẹn niềm tin.',
      },
      career: {
        past: 'Bạn từng đứng trước lựa chọn quan trọng giữa đam mê và sự ổn định.',
        present: 'Sự hợp tác ăn ý với cộng sự cùng chí hướng sẽ tạo ra đột phá lớn.',
        future: 'Bạn được làm công việc mình yêu thích cùng những đồng đội trân trọng giá trị chung.',
      },
      finance: {
        past: 'Các quyết định tài chính từng gắn liền với đối tác hoặc người thân.',
        present: 'Cân nhắc kỹ sự hài hòa lợi ích trước khi ký kết hợp tác kinh doanh.',
        future: 'Hợp tác đôi bên cùng có lợi mang lại nguồn thu hanh thông và bền vững.',
      },
      healing: {
        past: 'Bạn từng đấu tranh nội tâm giữa mong muốn cá nhân và kỳ vọng của người khác.',
        present: 'Chữa lành bằng cách chấp nhận trọn vẹn cả ánh sáng lẫn bóng tối bên trong mình.',
        future: 'Sự bình an nảy nở khi bạn không còn chia rẽ với chính bản thân.',
      },
      awakening: {
        past: 'Những mối quan hệ sâu sắc chính là tấm gương soi chiếu hành trình trưởng thành linh hồn.',
        present: 'Âm và Dương bên trong bạn đang tìm thấy điểm cân bằng tuyệt đẹp.',
        future: 'Trạng thái hợp nhất nội tâm mở ra tình yêu thương vô điều kiện với cuộc sống.',
      },
    },
    ritualSuggestion:
      'Đặt tay lên ngực trái, nhắm mắt và tự hỏi: "Nếu không sợ hãi, trái tim mình thực sự chọn điều gì?"',
  },
  {
    id: 'the-chariot',
    number: 7,
    roman: 'VII',
    name: 'The Chariot',
    viName: 'Cỗ Xe Chiến Thắng',
    keywords: 'Quyết tâm & Bứt phá',
    element: 'Nước',
    astrology: 'Cự Giải (Cancer)',
    icon: 'bolt',
    accentColor: 'tertiary',
    archetypeTag: 'Chinh Phục Đỉnh Cao',
    pastBadge: 'Khí Thế Tiến Lên',
    presentBadge: 'Cầm Cương Định Mệnh',
    futureBadge: 'Khải Hoàn Chiến Thắng',
    pastHeading: 'Vượt Qua Trở Ngại',
    presentHeading: 'Tập Trung Cao Độ',
    futureHeading: 'Tiến Bước Khải Hoàn',
    coreMeaning:
      'The Chariot báo hiệu sự bứt phá mạnh mẽ nhờ ý chí kiên cường và khả năng điều phối hai thái cực đối lập. Thành công thuộc về người biết rõ đích đến và không lùi bước.',
    reversedMeaning:
      'Mất phương hướng tạm thời hoặc cố gắng thúc đẩy quá nhanh khi nội lực chưa đồng nhất.',
    astrologyLesson:
      'Cự Giải dạy rằng sức mạnh bền bỉ nhất xuất phát từ động lực bảo vệ điều mình yêu thương bằng trái tim vững vàng.',
    mantra: '“Tôi giữ vững tay lái, chuyển hóa mọi thử thách thành động lực tiến về phía trước.”',
    actionAdvice: 'Hành động ngay hôm nay với tốc độ tập trung, bỏ qua mọi xao nhãng không cần thiết.',
    energyKey: 'Kiểm soát cảm xúc nội tâm chính là bí quyết để làm chủ mọi hành trình.',
    topicInsights: {
      love: {
        past: 'Bạn từng phải nỗ lực rất nhiều để bảo vệ tình cảm trước những khác biệt.',
        present: 'Nếu muốn tiến xa hơn, cả hai cần cùng nhìn về một hướng với sự chủ động rõ ràng.',
        future: 'Vượt qua thử thách khoảng cách hoặc trở ngại để cùng nhau bước sang giai đoạn mới.',
      },
      career: {
        past: 'Sự xông pha và tinh thần không ngại khó đã đưa bạn vượt lên dẫn trước.',
        present: 'Tập trung tối đa nguồn lực cho mục tiêu lớn — bạn đang ở rất gần vạch đích.',
        future: 'Chiến thắng vang dội, thăng tiến hoặc hoàn thành xuất sắc dự án trọng điểm.',
      },
      finance: {
        past: 'Quyết tâm cải thiện thu nhập đã thôi thúc bạn tìm kiếm bước đột phá.',
        present: 'Kiểm soát tốt dòng tiền ra vào để giữ tốc độ tăng trưởng an toàn.',
        future: 'Thành quả tài chính vượt kỳ vọng nhờ sự quyết đoán và kiên trì.',
      },
      healing: {
        past: 'Bạn đã đi một chặng đường dài để thoát khỏi vùng trì trệ.',
        present: 'Đừng quá khắt khe với tốc độ hồi phục; hãy cân bằng giữa tiến bước và nghỉ ngơi.',
        future: 'Bạn làm chủ hoàn toàn năng lượng sống và tự tin bước tiếp.',
      },
      awakening: {
        past: 'Ý chí vượt lên nghịch cảnh đã tôi luyện tâm thức bạn trở nên kiên định.',
        present: 'Hòa giải hai mặt đối lập trong tâm trí để bước đi vững vàng trên con đường tỉnh thức.',
        future: 'Bước chuyển hóa mạnh mẽ đưa bạn tới tầm cao mới của sự tự chủ.',
      },
    },
    ritualSuggestion:
      'Viết ra 1 mục tiêu lớn nhất trong 30 ngày tới và gạch bỏ 3 việc gây xao nhãng ngay lập tức.',
  },
  {
    id: 'strength',
    number: 8,
    roman: 'VIII',
    name: 'Strength',
    viName: 'Sức Mạnh Nội Tâm',
    keywords: 'Dịu dàng & Kiên cường',
    element: 'Lửa',
    astrology: 'Sư Tử (Leo)',
    icon: 'local_fire_department',
    accentColor: 'primary',
    archetypeTag: 'Nhu Thắng Cương',
    pastBadge: 'Lòng Can Đảm Thầm Lặng',
    presentBadge: 'Trái Tim Thuần Hóa',
    futureBadge: 'Bản Lĩnh Bất Khuất',
    pastHeading: 'Kiên Nhẫn Vượt Bão',
    presentHeading: 'Sức Mạnh Của Lòng Từ Bi',
    futureHeading: 'Nội Lực Tỏa Sáng',
    coreMeaning:
      'Sức mạnh thực sự không nằm ở sự gồng mình hay áp đặt, mà ở lòng kiên nhẫn, sự dịu dàng và bản lĩnh làm chủ những cảm xúc mãnh liệt bên trong.',
    reversedMeaning:
      'Tự nghi ngờ bản thân hoặc để sự mệt mỏi làm giảm đi ngọn lửa nhiệt huyết tự nhiên.',
    astrologyLesson:
      'Sư Tử thắp lên ánh sáng ấm áp từ trái tim can đảm, giúp bạn cảm hóa mọi khó khăn bằng tình thương.',
    mantra: '“Sự dịu dàng của tôi chứa đựng sức mạnh kiên cường không gì khuất phục được.”',
    actionAdvice: 'Đối diện với tình huống khó khăn bằng thái độ bình tĩnh và giọng nói ôn hòa.',
    energyKey: 'Thuần hóa nỗi sợ bằng sự chấp nhận thay vì đối kháng.',
    topicInsights: {
      love: {
        past: 'Lòng bao dung và sự kiên nhẫn đã giúp bạn giữ gìn ngọn lửa ấm trong những lúc sóng gió.',
        present: 'Sự dịu dàng chân thành có sức cảm hóa mạnh mẽ hơn mọi lời tranh luận.',
        future: 'Mối quan hệ trưởng thành sâu sắc, bền bỉ qua thử thách và tràn đầy tin cậy.',
      },
      career: {
        past: 'Bạn từng giữ vững tinh thần trước áp lực lớn mà không bỏ cuộc.',
        present: 'Lãnh đạo bằng sự khích lệ và điềm tĩnh sẽ giúp bạn chinh phục tập thể.',
        future: 'Uy tín cá nhân tỏa sáng, khẳng định năng lực bền vững lâu dài.',
      },
      finance: {
        past: 'Sự kiên trì tích lũy từng bước nhỏ đã giúp bạn vượt qua giai đoạn eo hẹp.',
        present: 'Kiềm chế chi tiêu cảm tính, giữ vững chiến lược dài hạn.',
        future: 'Tài chính vững vàng nhờ khả năng tự chủ và sự bền bỉ.',
      },
      healing: {
        past: 'Bạn mạnh mẽ hơn những gì mình từng nghĩ khi đi qua tổn thương.',
        present: 'Hãy đối xử với những phần yếu đuối của bản thân bằng tình thương vô điều kiện.',
        future: 'Nội lực hồi sinh mạnh mẽ, biến vết sẹo quá khứ thành nguồn cảm hứng sống.',
      },
      awakening: {
        past: 'Thử thách đã dạy bạn cách chuyển hóa cơn giận và nỗi sợ thành trí tuệ.',
        present: 'Trái tim rộng mở là trung tâm quyền năng tinh thần lớn nhất của bạn.',
        future: 'Bạn đạt tới trạng thái an nhiên tự tại giữa dòng đời biến động.',
      },
    },
    ritualSuggestion:
      'Thực hành 3 phút thở chậm: hít vào cảm nhận ánh sáng vàng ấm ở vùng tim, thở ra buông bỏ căng thẳng.',
  },
  {
    id: 'the-hermit',
    number: 9,
    roman: 'IX',
    name: 'The Hermit',
    viName: 'Ẩn Sĩ',
    keywords: 'Chiêm nghiệm & Soi sáng',
    element: 'Đất',
    astrology: 'Xử Nữ (Virgo)',
    icon: 'light_mode',
    accentColor: 'secondary',
    archetypeTag: 'Ngọn Đèn Nội Tâm',
    pastBadge: 'Khoảng Lặng Tìm Mình',
    presentBadge: 'Ngọn Đèn Minh Triết',
    futureBadge: 'Thấu Suốt Chân Tâm',
    pastHeading: 'Thu Mình Chiêm Nghiệm',
    presentHeading: 'Tìm Ánh Sáng Bên Trong',
    futureHeading: 'Sự Sáng Suốt Đích Thực',
    coreMeaning:
      'The Hermit khuyến khích một khoảng lặng cần thiết khỏi đám đông để tìm lại la bàn nội tâm. Ngọn đèn nhỏ trong tay bạn soi rõ từng bước chân kế tiếp.',
    reversedMeaning:
      'Cảm giác cô đơn kéo dài do tự khép lòng quá mức, hoặc né tránh sự lắng nghe sâu sắc với chính mình.',
    astrologyLesson:
      'Xử Nữ mang sự tinh tế và khả năng chắt lọc chân lý từ những chi tiết giản dị nhưng sâu sắc.',
    mantra: '“Tôi tìm thấy ánh sáng dẫn đường ngay trong sự tĩnh lặng của tâm hồn mình.”',
    actionAdvice: 'Dành một buổi tối yên tĩnh một mình để suy ngẫm, đọc sách hoặc sắp xếp lại suy nghĩ.',
    energyKey: 'Ở một mình không phải cô độc, mà là cuộc hẹn thiêng liêng với chính mình.',
    topicInsights: {
      love: {
        past: 'Một khoảng thời gian tách mình hoặc giữ khoảng cách để hiểu rõ trái tim thực sự cần gì.',
        present: 'Đừng vội vàng tìm kiếm sự lấp đầy từ bên ngoài; hãy thấu hiểu chính mình trước.',
        future: 'Khi bạn trọn vẹn với bản thân, một kết nối sâu sắc và trưởng thành sẽ tự nhiên xuất hiện.',
      },
      career: {
        past: 'Bạn đã âm thầm nghiên cứu, trau dồi chuyên môn sâu mà ít phô trương.',
        present: 'Đánh giá lại định hướng nghề nghiệp theo giá trị dài hạn thay vì chạy theo số đông.',
        future: 'Bạn trở thành chuyên gia sâu sắc hoặc tìm thấy con đường sự nghiệp đúng với sứ mệnh.',
      },
      finance: {
        past: 'Lối sống tối giản và cẩn trọng đã giúp bạn tránh được nhiều cạm bẫy tài chính.',
        present: 'Rà soát lại các khoản chi và tập trung vào chất lượng thay vì số lượng.',
        future: 'Sự an toàn tài chính bền vững nhờ tư duy tỉnh táo và độc lập.',
      },
      healing: {
        past: 'Bạn đã chọn im lặng để tự chữa lành những vết xước sâu bên trong.',
        present: 'Cho phép mình nghỉ ngơi khỏi nhịp sống hối hả; sự tĩnh lặng đang phục hồi bạn từng giờ.',
        future: 'Tâm trí sáng trong, bình thản và thấu suốt mọi nhân duyên đã qua.',
      },
      awakening: {
        past: 'Những câu hỏi hiện sinh từng dẫn bạn rời xa ồn ào để đi tìm chân lý.',
        present: 'Ngọn đèn trí tuệ đã sáng lên; bạn không cần đi tìm câu trả lời ở đâu xa nữa.',
        future: 'Ánh sáng nội tâm của bạn sẽ trở thành ngọn hải đăng âm thầm nâng đỡ những người xung quanh.',
      },
    },
    ritualSuggestion:
      'Tắt thông báo điện thoại trong 1 giờ, pha một tách trà ấm và viết xuống 3 điều khiến bạn thực sự bình yên.',
  },
  {
    id: 'wheel-of-fortune',
    number: 10,
    roman: 'X',
    name: 'Wheel of Fortune',
    viName: 'Bánh Xe Vận Mệnh',
    keywords: 'Bước ngoặt & Chu kỳ',
    element: 'Lửa',
    astrology: 'Sao Mộc (Jupiter)',
    icon: 'autorenew',
    accentColor: 'primary',
    imageUrl: '/src/assets/images/tarot_wheel_of_fortune_1796153884029.jpg',
    archetypeTag: 'Xoay Chuyển Định Mệnh',
    pastBadge: 'Vòng Quay Quá Khứ',
    presentBadge: 'Thời Khắc Chuyển Giao',
    futureBadge: 'Vận Hội Mới Mở',
    pastHeading: 'Chu Kỳ Đã Khép',
    presentHeading: 'Bước Ngoặt Vũ Trụ',
    futureHeading: 'Cơ Hội Vàng Đang Tới',
    coreMeaning:
      'Bánh xe định mệnh đang chuyển động mạnh mẽ. Một chu kỳ mới mang theo những thay đổi bất ngờ và cơ hội may mắn đang mở ra trước mắt bạn.',
    reversedMeaning:
      'Kháng cự sự thay đổi tất yếu hoặc cảm thấy bất an trước nhịp chuyển động nhanh của hoàn cảnh.',
    astrologyLesson:
      'Sao Mộc (Jupiter) ban tặng vận may và sự mở rộng cho những linh hồn linh hoạt biết thuận theo dòng chảy.',
    mantra: '“Tôi tin tưởng vào nhịp xoay chuyển hoàn hảo của vũ trụ và sẵn sàng đón nhận vận hội mới.”',
    actionAdvice: 'Giữ tâm thế linh hoạt và chớp lấy cơ hội bất ngờ xuất hiện trong tuần này.',
    energyKey: 'Điểm bất biến giữa bánh xe xoay chuyển chính là tâm bình an của bạn.',
    topicInsights: {
      love: {
        past: 'Những cuộc gặp gỡ tình cờ hoặc biến cố bất ngờ từng xoay chuyển hoàn toàn câu chuyện tình cảm.',
        present: 'Mối quan hệ đang bước vào điểm chuyển giao quan trọng theo chiều hướng tích cực.',
        future: 'Một bước ngoặt định mệnh hoặc cuộc tái ngộ đầy duyên lành sắp gõ cửa.',
      },
      career: {
        past: 'Hoàn cảnh thị trường hoặc thay đổi tổ chức từng buộc bạn phải thích nghi nhanh chóng.',
        present: 'Thời thế đang xoay chuyển có lợi cho bạn — hãy sẵn sàng nhận nhiệm vụ mới.',
        future: 'Một bước nhảy vọt bất ngờ mở ra cơ hội thăng tiến và mở rộng tầm ảnh hưởng.',
      },
      finance: {
        past: 'Dòng tiền từng trải qua những chu kỳ lên xuống dạy bạn bài học dự phòng.',
        present: 'Vận may tài chính đang khởi sắc; giữ đầu óc tỉnh táo khi đón cơ hội mới.',
        future: 'Một nguồn thu thuận lợi hoặc cơ hội sinh lời bất ngờ sắp đến.',
      },
      healing: {
        past: 'Một chu kỳ lặp lại của nỗi buồn cũ đã chuẩn bị kết thúc hoàn toàn.',
        present: 'Hãy tha thứ cho quá khứ để bánh xe cuộc đời nhẹ nhàng chuyển sang trang sáng mới.',
        future: 'Sinh khí mới ùa về, mở ra giai đoạn tươi sáng và nhẹ nhàng hơn rất nhiều.',
      },
      awakening: {
        past: 'Mọi sự trùng hợp tưởng chừng ngẫu nhiên đều là mắt xích hoàn hảo của nhân duyên.',
        present: 'Bạn nhận ra quy luật vô thường và mỉm cười đón nhận sự đổi thay.',
        future: 'Một bước nâng cấp tần số lớn đưa bạn sang chương mới của hành trình linh hồn.',
      },
    },
    ritualSuggestion:
      'Viết ra một vòng lặp cũ bạn muốn khép lại và gấp tờ giấy gọn gàng như lời tạm biệt nhẹ nhàng.',
  },
  {
    id: 'justice',
    number: 11,
    roman: 'XI',
    name: 'Justice',
    viName: 'Công Lý',
    keywords: 'Cân bằng & Chân lý',
    element: 'Khí',
    astrology: 'Thiên Bình (Libra)',
    icon: 'balance',
    accentColor: 'tertiary',
    archetypeTag: 'Cán Cân Minh Triết',
    pastBadge: 'Nhân Quả Rõ Ràng',
    presentBadge: 'Quyết Định Sáng Suốt',
    futureBadge: 'Công Bằng Viên Mãn',
    pastHeading: 'Gieo Nhân Ngay Thẳng',
    presentHeading: 'Soi Xét Khách Quan',
    futureHeading: 'Cân Bằng Được Lập Lại',
    coreMeaning:
      'Justice mang đến sự sáng suốt, minh bạch và công bằng. Mọi nỗ lực chân chính đều được đền đáp xứng đáng; hãy quyết định dựa trên sự thật và trách nhiệm.',
    reversedMeaning:
      'Tránh né nhìn nhận sự thật hoặc để cảm xúc thiên vị làm mờ cán cân phán đoán.',
    astrologyLesson:
      'Thiên Bình nhắc nhở rằng công bằng bắt đầu từ sự trung thực với chính mình và tôn trọng lợi ích đôi bên.',
    mantra: '“Tôi chọn sự thật, công bằng và cân bằng trong mọi suy nghĩ lẫn hành động.”',
    actionAdvice: 'Xem xét lại vấn đề hiện tại bằng dữ kiện khách quan trước khi ký kết hay cam kết.',
    energyKey: 'Sự thật giải phóng bạn khỏi mọi mập mờ và do dự.',
    topicInsights: {
      love: {
        past: 'Sự sòng phẳng trong cảm xúc và chia sẻ trách nhiệm từng là phép thử cho mối quan hệ.',
        present: 'Một cuộc trò chuyện thẳng thắn, công tâm sẽ hóa giải mọi khúc mắc hiện tại.',
        future: 'Sự tôn trọng bình đẳng và cam kết minh bạch tạo nên nền tảng gắn bó lâu dài.',
      },
      career: {
        past: 'Công sức và thái độ làm việc nghiêm túc của bạn đều đã được ghi nhận.',
        present: 'Các vấn đề giấy tờ, hợp đồng hoặc đánh giá năng lực cần sự chỉn chu tuyệt đối.',
        future: 'Bạn nhận được phần thưởng, vị trí hoặc sự công nhận xứng đáng với năng lực thật.',
      },
      finance: {
        past: 'Sự minh bạch trong thu chi đã giữ cho bạn tránh xa rắc rối pháp lý.',
        present: 'Cân đối lại các khoản nợ, thuế, hợp đồng để đảm bảo rõ ràng tuyệt đối.',
        future: 'Tài chính cân bằng, thu về đúng thành quả tương xứng với công sức đã bỏ ra.',
      },
      healing: {
        past: 'Bạn từng tự trách mình quá nhiều vì những chuyện vốn không hoàn toàn do lỗi của bạn.',
        present: 'Hãy đặt xuống cán cân tự phán xét và nhìn lại câu chuyện với lòng công tâm.',
        future: 'Sự thanh thản đến khi bạn trả lại cho quá khứ đúng vị trí của nó.',
      },
      awakening: {
        past: 'Quy luật nhân quả đã âm thầm dạy bạn trách nhiệm với từng lựa chọn sống.',
        present: 'Tâm trí bạn trở nên sáng suốt, nhìn thấu bản chất sự việc không bị cảm tính che mờ.',
        future: 'Sự hài hòa sâu sắc giữa cho và nhận thiết lập trật tự an lành trong cuộc sống.',
      },
    },
    ritualSuggestion:
      'Chia một trang giấy làm hai cột: "Sự thật khách quan" và "Lo âu cảm tính" để làm sáng tỏ điều bạn đang băn khoăn.',
  },
  {
    id: 'the-hanged-man',
    number: 12,
    roman: 'XII',
    name: 'The Hanged Man',
    viName: 'Người Treo Ngược',
    keywords: 'Góc nhìn mới & Tạm dừng',
    element: 'Nước',
    astrology: 'Sao Hải Vương (Neptune)',
    icon: 'psychology',
    accentColor: 'secondary',
    archetypeTag: 'Đảo Chiều Nhận Thức',
    pastBadge: 'Khoảng Lặng Chờ Thời',
    presentBadge: 'Thay Đổi Góc Nhìn',
    futureBadge: 'Giác Ngộ Bất Ngờ',
    pastHeading: 'Tạm Dừng Để Hiểu',
    presentHeading: 'Nhìn Thế Giới Khác Đi',
    futureHeading: 'Nút Thắt Tự Tháo Gỡ',
    coreMeaning:
      'Đôi khi không hành động lại là hành động khôn ngoan nhất. The Hanged Man mời bạn tạm dừng cuộc đua để xoay chuyển góc nhìn, từ đó nhìn thấy lối thoát vốn luôn ở ngay trước mắt.',
    reversedMeaning:
      'Trì hoãn kéo dài vô ích hoặc cố gắng chống lại một khoảng nghỉ vốn rất cần thiết.',
    astrologyLesson:
      'Sao Hải Vương hòa tan cái tôi cố chấp, mở ra sự thông tuệ đến từ thái độ buông xả đúng lúc.',
    mantra: '“Khi tôi ngừng ép buộc, góc nhìn mới mở ra và mọi việc tự tìm thấy dòng chảy.”',
    actionAdvice: 'Tạm hoãn quyết định vội vàng trong 48 giờ để quan sát vấn đề từ góc độ của người khác.',
    energyKey: 'Một bước lùi hôm nay chính là đà cho bước nhảy sáng suốt ngày mai.',
    topicInsights: {
      love: {
        past: 'Mối quan hệ từng rơi vào khoảng lặng chững lại để cả hai tự soi chiếu mong muốn thật.',
        present: 'Thử đặt mình vào vị trí của đối phương, bạn sẽ thấy thông điệp yêu thương ẩn sau sự im lặng.',
        future: 'Khi buông bỏ kỳ vọng kiểm soát, sự thấu hiểu sâu sắc giúp hai người mở lòng trở lại.',
      },
      career: {
        past: 'Một dự án từng bị đình trệ khiến bạn có cơ hội rà soát lại hướng đi.',
        present: 'Đừng vội thúc ép tiến độ; hãy tận dụng lúc này để đổi mới tư duy và phương pháp.',
        future: 'Ý tưởng đột phá nảy sinh từ một góc nhìn hoàn toàn khác biệt với số đông.',
      },
      finance: {
        past: 'Thời gian chờ đợi từng khiến bạn sốt ruột về dòng tiền chậm luân chuyển.',
        present: 'Giữ nguyên hiện trạng an toàn, tránh đầu tư nóng vội trong giai đoạn chuyển tiếp.',
        future: 'Bạn tìm ra cách tái cấu trúc tài chính thông minh hơn hẳn kế hoạch ban đầu.',
      },
      healing: {
        past: 'Bạn đã từng gồng mình chịu đựng một tình huống không thuộc về mình.',
        present: 'Chấp nhận tạm nghỉ ngơi không phải là thất bại mà là nghệ thuật phục hồi sâu sắc.',
        future: 'Sự giải thoát nội tâm đến ngay khoảnh khắc bạn buông tay khỏi điều không thể kiểm soát.',
      },
      awakening: {
        past: 'Một sự chững lại bên ngoài từng buộc bạn quay vào khám phá thế giới bên trong.',
        present: 'Nhận thức của bạn đang đảo chiều kỳ diệu, vượt thoát khỏi lối mòn suy nghĩ cũ.',
        future: 'Ánh sáng giác ngộ tỏa rạng khi bạn thấu hiểu ý nghĩa sâu xa đằng sau mọi sự trì hoãn.',
      },
    },
    ritualSuggestion:
      'Nằm thư giãn 5 phút, thả lỏng toàn thân và tưởng tượng vấn đề hiện tại từ góc nhìn của một năm sau.',
  },
  {
    id: 'death',
    number: 13,
    roman: 'XIII',
    name: 'Death',
    viName: 'Chuyển Hóa',
    keywords: 'Khép lại & Tái sinh',
    element: 'Nước',
    astrology: 'Bọ Cạp (Scorpio)',
    icon: 'nights_stay',
    accentColor: 'secondary',
    archetypeTag: 'Bình Minh Sau Đêm Dài',
    pastBadge: 'Chương Cũ Khép Lại',
    presentBadge: 'Lột Xác Sâu Sắc',
    futureBadge: 'Tái Sinh Rực Rỡ',
    pastHeading: 'Buông Bỏ Quá Khứ',
    presentHeading: 'Chuyển Hóa Tận Gốc',
    futureHeading: 'Bình Minh Đời Mới',
    coreMeaning:
      'Lá bài Death trong Tarot không mang nghĩa bi quan, mà là biểu tượng mạnh mẽ của sự lột xác. Những gì đã hết sứ mệnh cần được khép lại dứt khoát để nhường chỗ cho sự sống mới.',
    reversedMeaning:
      'Bám víu vào thói quen hay mối quan hệ đã cạn năng lượng vì sợ đối diện với sự thay đổi.',
    astrologyLesson:
      'Bọ Cạp (Scorpio) đại diện cho sức mạnh tái sinh từ tro tàn, thanh lọc tận gốc rễ để vươn lên mạnh mẽ hơn.',
    mantra: '“Tôi biết ơn những gì đã qua, nhẹ nhàng khép lại chương cũ và chào đón sự tái sinh.”',
    actionAdvice: 'Dọn dẹp không gian sống hoặc chấm dứt một thói quen xấu đã kìm hãm bạn suốt thời gian qua.',
    energyKey: 'Mỗi kết thúc chân thành đều mang trong mình hạt giống của một khởi đầu rực rỡ.',
    topicInsights: {
      love: {
        past: 'Một giai đoạn cũ hoặc mô thức yêu thương tổn thương đã đi đến hồi kết tự nhiên.',
        present: 'Sự thay đổi sâu sắc đang diễn ra — hoặc làm mới hoàn toàn mối quan hệ, hoặc bước ra nhẹ nhàng.',
        future: 'Một chương tình cảm mới lành mạnh, chân thật và sâu sắc hơn hẳn đang chờ phía trước.',
      },
      career: {
        past: 'Một vai trò cũ không còn mang lại cơ hội phát triển đã hoàn thành sứ mệnh của nó.',
        present: 'Sẵn sàng chuyển đổi công việc, mô hình hoặc kỹ năng để bắt kịp bước tiến mới.',
        future: 'Sự nghiệp tái sinh mạnh mẽ theo hướng hoàn toàn mới mẻ và nhiều dư địa phát triển.',
      },
      finance: {
        past: 'Những cách kiếm tiền hoặc thói quen chi tiêu cũ không còn phù hợp nữa.',
        present: 'Cắt bỏ các khoản rò rỉ tài chính để tái lập nền tảng vững chắc.',
        future: 'Cấu trúc tài chính mới gọn gàng, minh bạch và sinh sôi bền vững.',
      },
      healing: {
        past: 'Nỗi đau cũ đã được bạn đi qua đến tận cùng và không còn quyền lực chi phối bạn nữa.',
        present: 'Khoảnh khắc trút bỏ lớp vỏ nặng nề để đón nhận làn gió mới thanh khiết.',
        future: 'Bạn bước sang phiên bản mới tự do, nhẹ nhõm và tràn đầy sinh lực.',
      },
      awakening: {
        past: 'Sự sụp đổ của những ảo tưởng cũ từng khiến bạn bàng hoàng nhưng lại rất cần thiết.',
        present: 'Cái tôi cũ đang tan rã để bản thể chân thật bên trong được hiển lộ.',
        future: 'Một cuộc tái sinh tâm thức sâu sắc mở ra bình minh rạng rỡ cho linh hồn.',
      },
    },
    ritualSuggestion:
      'Dọn sạch một góc tủ hoặc xóa các ghi chú cũ không còn phục vụ phiên bản hiện tại của bạn.',
  },
  {
    id: 'temperance',
    number: 14,
    roman: 'XIV',
    name: 'Temperance',
    viName: 'Điều Độ & Hòa Hợp',
    keywords: 'Cân bằng & Giả kim',
    element: 'Lửa',
    astrology: 'Nhân Mã (Sagittarius)',
    icon: 'water_drop',
    accentColor: 'tertiary',
    archetypeTag: 'Dòng Chảy Giả Kim',
    pastBadge: 'Học Cách Kiên Nhẫn',
    presentBadge: 'Hòa Quyện Thanh Lọc',
    futureBadge: 'Bình An Viên Mãn',
    pastHeading: 'Pha Trộn Trải Nghiệm',
    presentHeading: 'Nhịp Điệu Cân Bằng',
    futureHeading: 'Hòa Hợp Diệu Kỳ',
    coreMeaning:
      'Temperance là nghệ thuật giả kim của tâm hồn: kết hợp những yếu tố tưởng chừng đối lập thành dòng chảy hài hòa, mang lại sự chữa lành dịu êm và bền bỉ.',
    reversedMeaning:
      'Mất cân bằng giữa công việc và nghỉ ngơi, hoặc nóng vội muốn thấy kết quả tức thì.',
    astrologyLesson:
      'Nhân Mã hướng tầm nhìn cao rộng, nhắc bạn rằng điều độ không phải nhàm chán mà là sự tinh tế của bậc thầy.',
    mantra: '“Từng nhịp thở của tôi hòa cùng dòng chảy cân bằng và thanh tịnh của vũ trụ.”',
    actionAdvice: 'Uống đủ nước, ngủ đúng giờ và giữ nhịp độ làm việc vừa sức trong 7 ngày tới.',
    energyKey: 'Sự chữa lành sâu sắc diễn ra khi bạn ngừng cực đoan và chọn trung đạo.',
    topicInsights: {
      love: {
        past: 'Hai người đã từng học cách dung hòa những khác biệt về tính cách và nhịp sống.',
        present: 'Năng lượng dịu dàng, kiên nhẫn và lắng nghe đang chữa lành mọi căng thẳng.',
        future: 'Tình yêu êm đềm, sâu lắng và hòa quyện như hai dòng nước gặp nhau.',
      },
      career: {
        past: 'Bạn đã rèn được khả năng phối hợp đa nhiệm và giữ bình tĩnh trước biến động.',
        present: 'Kết hợp khéo léo giữa sáng tạo và thực tế sẽ tạo ra dự án chất lượng cao.',
        future: 'Công việc trôi chảy thuận lợi, cân bằng hoàn hảo với đời sống cá nhân.',
      },
      finance: {
        past: 'Bạn học được cách cân đối giữa tận hưởng hiện tại và tích lũy cho tương lai.',
        present: 'Duy trì nhịp chi tiêu điều độ; tránh đầu tư mạo hiểm theo cảm xúc.',
        future: 'Tài chính ổn định, hài hòa và đủ đầy dài lâu.',
      },
      healing: {
        past: 'Sau những thái cực cảm xúc, cơ thể và tâm trí bạn đang khao khát sự quân bình.',
        present: 'Đây là giai đoạn vàng của sự hồi phục tự nhiên — từng chút một nhưng vô cùng vững chắc.',
        future: 'Thân - Tâm - Trí hòa hợp trọn vẹn trong trạng thái bình an sâu thẳm.',
      },
      awakening: {
        past: 'Những trải nghiệm trái ngược đã dạy bạn không còn phán xét nhị nguyên.',
        present: 'Phép giả kim nội tâm đang chuyển hóa những ký ức nặng nề thành minh triết.',
        future: 'Bạn sống nhẹ nhàng giữa đời thường mà vẫn giữ trọn kết nối thiêng liêng.',
      },
    },
    ritualSuggestion:
      'Rót chậm một ly trà hoặc nước ấm, quan sát dòng nước hòa quyện và cảm nhận sự tĩnh tại lan tỏa.',
  },
  {
    id: 'the-devil',
    number: 15,
    roman: 'XV',
    name: 'The Devil',
    viName: 'Ảo Ảnh Ràng Buộc',
    keywords: 'Nhận diện & Giải phóng',
    element: 'Đất',
    astrology: 'Ma Kết (Capricorn)',
    icon: 'lock_open',
    accentColor: 'secondary',
    archetypeTag: 'Phá Xiềng Tự Do',
    pastBadge: 'Gắn Bó Vô Thức',
    presentBadge: 'Nhìn Thấu Xiềng Xích',
    futureBadge: 'Giải Thoát Quyền Năng',
    pastHeading: 'Nỗi Sợ & Chấp Niệm',
    presentHeading: 'Chiếc Khóa Ở Trong Tay',
    futureHeading: 'Thu Hồi Chủ Quyền',
    coreMeaning:
      'The Devil phơi bày những sợi dây ràng buộc vô hình — thói quen nghiện ngập, nỗi sợ thiếu thốn hoặc sự phụ thuộc cảm xúc. Điều kỳ diệu là sợi xích ấy vốn lỏng lẻo: bạn hoàn toàn có thể tự tháo bỏ ngay khi nhận diện nó.',
    reversedMeaning:
      'Khoảnh khắc thức tỉnh thoát khỏi cám dỗ, cắt đứt dây trói độc hại và giành lại tự do.',
    astrologyLesson:
      'Ma Kết dạy bạn biến tham vọng và ham muốn thành động lực xây dựng giá trị thực thay vì để chúng kiểm soát mình.',
    mantra: '“Tôi nhìn thấu mọi ảo ảnh trói buộc và lựa chọn tự do cho tâm hồn mình.”',
    actionAdvice: 'Gọi tên thẳng thắn một nỗi sợ hoặc thói quen đang rút cạn năng lượng của bạn và thiết lập giới hạn ngay.',
    energyKey: 'Không ai có thể trói buộc bạn khi bạn đã nhận ra mình nắm giữ chìa khóa.',
    topicInsights: {
      love: {
        past: 'Sự gắn bó quá mức hoặc nỗi sợ mất mát từng tạo nên áp lực ngầm trong mối quan hệ.',
        present: 'Đã đến lúc phân biệt rõ đâu là tình yêu đích thực và đâu là sự phụ thuộc cảm xúc.',
        future: 'Khi gỡ bỏ được ghen tuông và kiểm soát, bạn đón nhận tự do và sự chân thành mới.',
      },
      career: {
        past: 'Áp lực vật chất hoặc kỳ vọng bên ngoài từng khiến bạn kẹt trong công việc thiếu niềm vui.',
        present: 'Nhận diện rõ động lực thật sự để không bán rẻ sức khỏe và thời gian.',
        future: 'Bạn giành lại quyền chủ động trong sự nghiệp và làm việc với đam mê lành mạnh.',
      },
      finance: {
        past: 'Chi tiêu bù đắp cảm xúc hoặc các ràng buộc nợ nần từng gây căng thẳng.',
        present: 'Kiểm soát chặt các khoản mua sắm bốc đồng và thanh toán dứt điểm cam kết cũ.',
        future: 'Giải phóng áp lực tiền bạc nhờ sự tỉnh táo và kỷ luật tự do.',
      },
      healing: {
        past: 'Những bóng tối bị dồn nén đang gõ cửa đòi được nhìn nhận không phán xét.',
        present: 'Ôm ấp phần bản năng của chính mình thay vì tự ghét bỏ là bước giải phóng sâu sắc.',
        future: 'Năng lượng bị kẹt trước đây được chuyển hóa thành sức sống mạnh mẽ.',
      },
      awakening: {
        past: 'Ảo ảnh của bản ngã và vật chất từng thử thách lòng kiên định của bạn.',
        present: 'Ánh sáng nhận thức chiếu rọi giúp sợi dây trói vô hình lập tức tan biến.',
        future: 'Bạn bước đi tự do, làm chủ ham muốn thay vì làm nô lệ cho chúng.',
      },
    },
    ritualSuggestion:
      'Viết ra một điều bạn cảm thấy "không thể sống thiếu nó", rồi tự nhắc bản thân: "Mình luôn có quyền lựa chọn."',
  },
  {
    id: 'the-tower',
    number: 16,
    roman: 'XVI',
    name: 'The Tower',
    viName: 'Ngọn Tháp Thức Tỉnh',
    keywords: 'Đột phá & Giải phóng',
    element: 'Lửa',
    astrology: 'Sao Hỏa (Mars)',
    icon: 'flash_on',
    accentColor: 'primary',
    archetypeTag: 'Tia Sét Chân Lý',
    pastBadge: 'Cú Hích Bất Ngờ',
    presentBadge: 'Phá Vỡ Giới Hạn',
    futureBadge: 'Không Gian Quang Đãng',
    pastHeading: 'Rung Chuyển Nền Cũ',
    presentHeading: 'Tia Sét Giải Phóng',
    futureHeading: 'Xây Mới Trên Sự Thật',
    coreMeaning:
      'The Tower là tia sét chân lý đánh sập những cấu trúc giả tạo không còn đủ sức nâng đỡ bạn. Dù sự thay đổi đến bất ngờ, nó mở ra bầu trời quang đãng để bạn xây dựng lại trên nền tảng chân thật.',
    reversedMeaning:
      'Cảm nhận trước dấu hiệu thay đổi để chủ động điều chỉnh êm ái hơn, tránh va chạm lớn.',
    astrologyLesson:
      'Sao Hỏa giải phóng năng lượng bị dồn nén lâu ngày, buộc sự thật phải lộ diện để bạn không sống trong ảo tưởng.',
    mantra: '“Mọi thứ rời đi chỉ để mở đường cho sự thật vững bền hơn đến với tôi.”',
    actionAdvice: 'Đối diện trực tiếp với sự thật bạn vẫn né tránh; sự rõ ràng sẽ mang lại nhẹ nhõm bất ngờ.',
    energyKey: 'Khi mái nhà cũ sụp xuống, lần đầu tiên bạn nhìn thấy cả bầu trời đầy sao.',
    topicInsights: {
      love: {
        past: 'Một biến cố hoặc lời nói thật bất ngờ từng làm lung lay những kỳ vọng cũ.',
        present: 'Mọi lớp mặt nạ và hiểu lầm cần được gỡ bỏ hoàn toàn để thấy rõ lòng nhau.',
        future: 'Chỉ những kết nối chân thật nhất mới trụ lại và nở hoa rực rỡ sau cơn giông.',
      },
      career: {
        past: 'Một thay đổi đột ngột trong môi trường làm việc từng đẩy bạn ra khỏi vùng an toàn.',
        present: 'Đừng níu kéo mô hình lỗi thời; hãy nhanh chóng xoay trục sang hướng đi đột phá.',
        future: 'Cơ hội xây dựng lại sự nghiệp trên nền tảng tự chủ và chân thực hơn.',
      },
      finance: {
        past: 'Một khoản phát sinh bất ngờ từng nhắc bạn tầm quan trọng của quỹ dự phòng.',
        present: 'Rà soát toàn bộ rủi ro tiềm ẩn và loại bỏ ngay những kênh thiếu minh bạch.',
        future: 'Sau thanh lọc, nền tảng tài chính trở nên thực chất và an toàn hơn.',
      },
      healing: {
        past: 'Sự kìm nén lâu ngày cuối cùng đã tìm thấy lối thoát giải tỏa.',
        present: 'Cho phép cảm xúc được giải phóng trọn vẹn — sau cơn mưa trời lại sáng.',
        future: 'Tâm trí giải thoát khỏi nỗi sợ mất mát, trở nên mạnh mẽ và chân thật.',
      },
      awakening: {
        past: 'Một cú sốc nhận thức từng làm vỡ tan giới hạn suy nghĩ cũ kỹ.',
        present: 'Tia sáng tỉnh thức xé tan màn sương ảo tưởng ngay trong khoảnh khắc này.',
        future: 'Bạn đứng vững trên chân lý nội tâm không gì phá hủy nổi.',
      },
    },
    ritualSuggestion:
      'Hít một hơi thật sâu và thở ra mạnh bằng miệng 3 lần để xả bỏ căng thẳng dồn nén trong cơ thể.',
  },
  {
    id: 'the-star',
    number: 17,
    roman: 'XVII',
    name: 'The Star',
    viName: 'Ngôi Sao',
    keywords: 'Hy vọng & Chữa lành',
    element: 'Khí',
    astrology: 'Bảo Bình (Aquarius)',
    icon: 'auto_awesome',
    accentColor: 'primary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBNtbcvOfhHBkWvqKNXExDLBAc68HXmHPrVgrYbA69YHBIcEzqlLb0EO0ajv2d1aqpOrUMcPUAZjBkQgjB8lciIOektyhlRW9Cl93bTaLcBdOHOj3615EGQ19aV3WSL-LirIF98ZLnuTxhAoNqVEYcKno0yM7nDBqbpiHjC77SLbPElS8oa4WZ5LioJq8VKNoRj3ugRruDSZD0s8CnTIBBCoWzJFrm8n0FIz5OMsEmG',
    archetypeTag: 'Tâm Điểm Dẫn Lối',
    pastBadge: 'Tia Sáng Đầu Tiên',
    presentBadge: 'Tâm Điểm Dẫn Lối',
    futureBadge: 'Lời Hứa Tinh Tú',
    pastHeading: 'Ngọn Nguồn Hy Vọng',
    presentHeading: 'Ánh Sáng Chữa Lành',
    futureHeading: 'Tương Lai Rạng Ngời',
    coreMeaning:
      'The Star mang đến dòng cam lồ thanh khiết của hy vọng. Tâm trí bạn đang bước ra khỏi màn sương hoài nghi. Nguồn năng lượng tích cực đang tuôn chảy, vũ trụ mời gọi bạn đặt niềm tin tuyệt đối vào hành trình phục hồi tự nhiên.',
    reversedMeaning:
      'Tạm thời mất kết nối với niềm tin bên trong do kiệt sức hoặc kỳ vọng kết quả quá gấp.',
    astrologyLesson:
      'Bảo Bình (Aquarius) và nguyên tố Khí mang tới làn gió tươi mát. Khi tần số rung động của bạn nâng cao, định mệnh đang sắp đặt cuộc hội ngộ với những điều cùng hệ giá trị tinh thần.',
    mantra: '“Tôi buông xả âu lo và cho phép ánh sao tái sinh niềm tin trong trái tim mình.”',
    actionAdvice: 'Dành thời gian nuôi dưỡng một ước mơ lớn và chia sẻ nguồn năng lượng tích cực với người bạn tin cậy.',
    energyKey: 'Bạn đang được vũ trụ nâng đỡ vô hình — hãy tiếp tục tỏa sáng chân thật.',
    topicInsights: {
      love: {
        past: 'Dù từng tổn thương, trong thâm tâm bạn luôn giữ gìn niềm tin vào một tình yêu thuần khiết.',
        present: 'Trái tim đang được tưới tắm bằng năng lượng tha thứ và tự yêu lấy chính mình. Một kết nối lành mạnh đang đến gần.',
        future: 'Mối duyên sáng trong, bình yên và truyền cảm hứng bất tận cho cả hai tâm hồn.',
      },
      career: {
        past: 'Một lý tưởng nghề nghiệp cao đẹp từng thắp sáng ngọn lửa đam mê ban đầu của bạn.',
        present: 'Nguồn cảm hứng sáng tạo dồi dào giúp bạn lan tỏa giá trị tích cực và thu hút quý nhân.',
        future: 'Con đường sự nghiệp rạng rỡ, được công nhận rộng rãi và mang lại ý nghĩa sâu sắc.',
      },
      finance: {
        past: 'Niềm tin kiên định giúp bạn giữ vững hy vọng qua những giai đoạn thắt chặt.',
        present: 'Các cơ hội tài chính minh bạch, dài hạn đang dần hé mở đầy triển vọng.',
        future: 'Sự thịnh vượng nhẹ nhàng chảy vào đời sống cùng sự an tâm bền vững.',
      },
      healing: {
        past: 'Sau cơn bão, ánh sao đầu tiên đã xuất hiện báo hiệu chu kỳ hồi phục.',
        present: 'Năng lượng chữa lành tinh tú đang ôm ấp từng tế bào cảm xúc của bạn lúc này.',
        future: 'Tâm hồn thanh sạch, tươi mới và sẵn sàng đón nhận niềm vui sống trọn vẹn.',
      },
      awakening: {
        past: 'Bạn từng ngước nhìn bầu trời đêm và cảm nhận sợi dây liên kết kỳ lạ với vũ trụ.',
        present: 'Kênh kết nối trực giác và cảm hứng sáng tạo đang rộng mở ở tần số cao độ.',
        future: 'Bạn sống đúng với ánh sao bản mệnh của mình, bình an và sáng tỏ.',
      },
    },
    ritualSuggestion:
      'Thắp một nến thơm mùi hoa oải hương hoặc gỗ tuyết tùng vào buổi tối, đặt tay lên luân xa tim và nhẩm lời khẳng định chữa lành.',
  },
  {
    id: 'the-moon',
    number: 18,
    roman: 'XVIII',
    name: 'The Moon',
    viName: 'Mặt Trăng',
    keywords: 'Ảo ảnh & Trực giác',
    element: 'Nước',
    astrology: 'Song Ngư (Pisces)',
    icon: 'nights_stay',
    accentColor: 'secondary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAcYgdvrwrUGETf5v-cu-I2hiNFZb40BkW9xRBb7wMDRN3W47hk4QHNOCQwz-8sS19OScpCtmOEdRPR0gL3o9H-1F7OfqY5K-v5rv0GVyCSO6KCxzmcDMDEweuJpmEjQANUaWnepW60DzLfVFP6UC1FvEnET2KWSZJ3kLmchoacwRrRwCbOYa-oYioLc9aoBfgFIW7_y7cQceAnGHJgr055CELXD8S7z6ppH3K3QztN',
    archetypeTag: 'Tiềm Thức Chưa Lời',
    pastBadge: 'Tiềm Thức Chưa Lời',
    presentBadge: 'Màn Sương Cảm Xúc',
    futureBadge: 'Khám Phá Bí Ẩn',
    pastHeading: 'Vết Thương Tiềm Thức',
    presentHeading: 'Đi Xuyên Màn Sương',
    futureHeading: 'Lắng Nghe Giấc Mơ',
    coreMeaning:
      'Lá bài The Moon đại diện cho những bóng mây sợ hãi, sự bất an và các hiểu lầm chưa từng được tỏ bày. Khi bước qua vùng ánh trăng mờ ảo, trực giác nhạy bén là chiếc la bàn duy nhất dẫn bạn về bờ sáng.',
    reversedMeaning:
      'Bí mật dần sáng tỏ, màn sương nghi ngờ bắt đầu tan đi để nhường chỗ cho sự thật.',
    astrologyLesson:
      'Thuộc cung Song Ngư (Pisces) và nguyên tố Nước, The Moon dạy bạn không trốn chạy bóng tối nội tâm. Chính sự nhạy cảm sâu sắc giúp bạn lắng nghe sự thật sau những lời nói dối.',
    mantra: '“Tôi bình tĩnh bước qua màn sương của nỗi sợ và tin vào ánh sáng trực giác bên trong.”',
    actionAdvice: 'Không kết luận vội vàng khi chưa có đủ thông tin xác thực; hãy ghi lại cảm nhận qua viết lách.',
    energyKey: 'Đừng phủ nhận bóng tối của bạn. Hãy nhìn nhận nó như một đứa trẻ bên trong đang khát khao được lắng nghe.',
    topicInsights: {
      love: {
        past: 'Bạn từng bước đi giữa màn sương mờ ảo của sự bất an, những hiểu lầm chưa hóa giải hoặc cảm giác thiếu an toàn trong một mối liên kết đã qua.',
        present: 'Có những cảm xúc ẩn giấu chưa được nói rõ; tránh suy diễn tiêu cực và hãy chọn đối thoại dịu dàng.',
        future: 'Những nút thắt tiềm thức dần lộ diện để hai bạn thực sự hiểu thấu chiều sâu của nhau.',
      },
      career: {
        past: 'Sự thiếu rõ ràng về lộ trình hoặc thông tin hậu trường từng khiến bạn e dè.',
        present: 'Cẩn trọng trước những lời hứa hẹn mơ hồ; kiểm tra kỹ các chi tiết thực tế.',
        future: 'Sức sáng tạo nghệ thuật và chiều sâu tâm lý trở thành lợi thế nổi bật của bạn.',
      },
      finance: {
        past: 'Từng có giai đoạn bạn lo âu mơ hồ về tài chính hoặc thiếu bức tranh thu chi rõ nét.',
        present: 'Tránh các quyết định đầu tư dựa trên tin đồn hoặc tâm lý đám đông.',
        future: 'Khi minh bạch hóa số liệu, mọi nỗi bất an tài chính sẽ nhanh chóng tan biến.',
      },
      healing: {
        past: 'Những ký ức cũ từ tiềm thức đôi khi trỗi dậy trong giấc mơ đòi hỏi được ôm ấp.',
        present: 'Đừng sợ hãi cảm xúc buồn bã; hãy cho phép mình thành thật với nỗi lòng hiện tại.',
        future: 'Vượt qua vùng nước sâu của tâm thức, bạn chạm đến sự thông tuệ cảm xúc hiếm có.',
      },
      awakening: {
        past: 'Bạn từng cảm thấy bối rối trước những thay đổi tinh tế của trực giác và giấc mơ.',
        present: 'Đêm tối của linh hồn là nơi giác quan thứ sáu được tôi luyện sắc bén nhất.',
        future: 'Bạn làm chủ khả năng đọc vị năng lượng mà không bị cuốn vào ảo giác.',
      },
    },
    ritualSuggestion:
      'Viết ra nỗi sợ mơ hồ nhất của bạn lên giấy vào buổi tối để đưa nó từ tiềm thức ra ánh sáng nhận biết.',
  },
  {
    id: 'the-sun',
    number: 19,
    roman: 'XIX',
    name: 'The Sun',
    viName: 'Mặt Trời',
    keywords: 'Rạng rỡ & Thành công',
    element: 'Lửa',
    astrology: 'Mặt Trời (Sun)',
    icon: 'wb_sunny',
    accentColor: 'primary',
    imageUrl: '/src/assets/images/tarot_the_sun_1796153883143.jpg',
    archetypeTag: 'Hào Quang Viên Mãn',
    pastBadge: 'Ánh Dương Rực Rỡ',
    presentBadge: 'Tỏa Sáng Chân Thật',
    futureBadge: 'Hạnh Phúc Trọn Vẹn',
    pastHeading: 'Ký Ức Ấm Áp',
    presentHeading: 'Năng Lượng Ban Ngày',
    futureHeading: 'Thành Công Rực Rỡ',
    coreMeaning:
      'The Sun là một trong những lá bài tươi sáng nhất của bộ bài Tarot, biểu trưng cho sự rõ ràng tuyệt đối, niềm vui thuần khiết, sức sống dồi dào và thành công hiển lộ.',
    reversedMeaning:
      'Niềm vui đến chậm hơn dự tính một nhịp hoặc bạn đang tự che mờ ánh sáng của mình vì thiếu tự tin.',
    astrologyLesson:
      'Mặt Trời chiếu rọi mọi góc khuất, nhắc bạn hãy bước ra ánh sáng và chia sẻ niềm vui sống không cần che giấu.',
    mantra: '“Tôi tỏa sáng rạng rỡ với niềm vui, sự chân thành và lòng biết ơn cuộc sống.”',
    actionAdvice: 'Đón nắng sớm 10 phút và chủ động lan tỏa lời khen hoặc niềm vui đến một người thân yêu.',
    energyKey: 'Sự minh bạch và lạc quan chính là nam châm hút mọi điều tốt lành.',
    topicInsights: {
      love: {
        past: 'Những kỷ niệm trong sáng, ấm áp và tiếng cười chân thành từng là điểm tựa hạnh phúc.',
        present: 'Mối quan hệ ngập tràn sự ấm áp, rõ ràng và không còn chỗ cho hoài nghi.',
        future: 'Hạnh phúc viên mãn, tin vui lứa đôi hoặc gia đình sum vầy rạng rỡ.',
      },
      career: {
        past: 'Thành tích nổi bật và tinh thần nhiệt huyết từng giúp bạn ghi dấu ấn đậm nét.',
        present: 'Mọi dự án đang tiến triển thuận lợi dưới ánh sáng của sự công nhận.',
        future: 'Thành công vang dội, thăng chức hoặc đạt được cột mốc rực rỡ nhất năm.',
      },
      finance: {
        past: 'Nỗ lực minh bạch và kiên trì đã mang lại nền tảng tài chính sáng sủa.',
        present: 'Dòng tiền dồi dào, các khoản đầu tư sinh lời rõ ràng.',
        future: 'Sự thịnh vượng rực rỡ cho phép bạn tận hưởng và sẻ chia hào phóng.',
      },
      healing: {
        past: 'Ánh sáng ấm áp từng giúp bạn xua tan những ngày ảm đạm nhất.',
        present: 'Sinh lực tràn trề đang lan tỏa khắp cơ thể và tinh thần bạn.',
        future: 'Niềm vui sống hồi sinh trọn vẹn, nụ cười trở lại tự nhiên mỗi ngày.',
      },
      awakening: {
        past: 'Khoảnh khắc nhận ra bản chất tươi sáng của chính mình đã thay đổi cuộc đời bạn.',
        present: 'Mọi đám mây nghi hoặc đều tan biến trước ánh sáng minh triết.',
        future: 'Bạn sống rạng rỡ như mặt trời, tự nhiên sưởi ấm cho cả không gian xung quanh.',
      },
    },
    ritualSuggestion:
      'Đứng dưới ánh nắng ban mai 5 phút, mỉm cười nhẹ và nói lời cảm ơn với 3 điều tốt đẹp đang hiện hữu.',
  },
  {
    id: 'judgement',
    number: 20,
    roman: 'XX',
    name: 'Judgement',
    viName: 'Phán Quyết & Thức Tỉnh',
    keywords: 'Tiếng gọi & Hồi sinh',
    element: 'Lửa',
    astrology: 'Sao Diêm Vương (Pluto)',
    icon: 'campaign',
    accentColor: 'tertiary',
    archetypeTag: 'Tiếng Kèn Thức Tỉnh',
    pastBadge: 'Tiếng Gọi Sứ Mệnh',
    presentBadge: 'Ân Xá Quá Khứ',
    futureBadge: 'Nâng Tầm Sống Mới',
    pastHeading: 'Đáp Lại Tiếng Gọi',
    presentHeading: 'Tha Thứ & Tái Sinh',
    futureHeading: 'Bước Vào Sứ Mệnh',
    coreMeaning:
      'Judgement vang lên tiếng gọi thức tỉnh sâu thẳm, mời bạn tha thứ cho sai lầm cũ, tổng kết bài học quá khứ và bước sang một tầm cao mới với tâm thế hoàn toàn tự do.',
    reversedMeaning:
      'Tự phán xét bản thân quá khắt khe hoặc chần chừ không dám đáp lại tiếng gọi đổi mới.',
    astrologyLesson:
      'Sao Diêm Vương (Pluto) khơi dậy sức mạnh tái sinh sâu sắc nhất từ tận đáy tâm hồn.',
    mantra: '“Tôi tha thứ cho bản thân và quá khứ, sẵn sàng đáp lại tiếng gọi cao đẹp nhất của đời mình.”',
    actionAdvice: 'Viết lời tha thứ cho một lỗi lầm cũ của bản thân để nhẹ nhàng bước sang trang mới.',
    energyKey: 'Quá khứ là người thầy chứ không phải bản án.',
    topicInsights: {
      love: {
        past: 'Một bước ngoặt đánh giá lại toàn bộ ý nghĩa của mối quan hệ từng giúp hai người trưởng thành.',
        present: 'Sự tha thứ chân thành có khả năng hồi sinh tình cảm lên một tầng sâu mới.',
        future: 'Một sự tái hợp chín chắn hoặc mối duyên đúng nghĩa với phiên bản trưởng thành của bạn.',
      },
      career: {
        past: 'Những trải nghiệm đa dạng trước đây đang hội tụ thành tiếng gọi nghề nghiệp rõ ràng.',
        present: 'Thời điểm đánh giá tổng kết và đón nhận cơ hội nâng cấp vị thế quan trọng.',
        future: 'Bạn tìm thấy công việc mang lại cảm giác "đây chính là sứ mệnh của mình".',
      },
      finance: {
        past: 'Bài học từ các quyết định trước đã giúp bạn trưởng thành vượt bậc về tư duy tiền bạc.',
        present: 'Thanh lý nợ cũ hoặc kết thúc bài toán tài chính kéo dài với kết quả tích cực.',
        future: 'Bước sang chu kỳ tài chính mới sạch sẽ, minh bạch và phát triển mạnh.',
      },
      healing: {
        past: 'Bạn từng mang mặc cảm hoặc tự trách mình vì những chuyện đã qua.',
        present: 'Khoảnh khắc ân xá nội tâm: bạn buông bỏ hoàn toàn gánh nặng tội lỗi.',
        future: 'Sự hồi sinh trọn vẹn khiến bạn cảm thấy như được sinh ra một lần nữa.',
      },
      awakening: {
        past: 'Một biến cố hay cuốn sách từng đánh thức câu hỏi về mục đích sống thật sự.',
        present: 'Tiếng gọi của linh hồn đang vang lên rõ rệt hơn bao giờ hết.',
        future: 'Bạn bước lên nấc thang nhận thức mới, sống trọn vẹn với sứ mệnh cá nhân.',
      },
    },
    ritualSuggestion:
      'Đọc thầm câu: "Tôi tha thứ cho chính mình ở quá khứ vì khi ấy tôi đã làm tốt nhất trong khả năng của mình."',
  },
  {
    id: 'the-world',
    number: 21,
    roman: 'XXI',
    name: 'The World',
    viName: 'Thế Giới',
    keywords: 'Hoàn tất & Viên mãn',
    element: 'Đất',
    astrology: 'Sao Thổ (Saturn)',
    icon: 'language',
    accentColor: 'tertiary',
    imageUrl: '/src/assets/images/tarot_the_world_1796153885048.jpg',
    archetypeTag: 'Vòng Nguyệt Quế Hoàn Mỹ',
    pastBadge: 'Khép Tròn Chu Kỳ',
    presentBadge: 'Trọn Vẹn Đủ Đầy',
    futureBadge: 'Thành Tựu Viên Mãn',
    pastHeading: 'Hành Trình Trọn Vẹn',
    presentHeading: 'Vòng Tròn Hợp Nhất',
    futureHeading: 'Đỉnh Cao Viên Mãn',
    coreMeaning:
      'The World là lá bài cuối cùng của Bộ Ẩn Chính — biểu tượng của sự hoàn thành xuất sắc, cảm giác đủ đầy, hội nhập với thế giới rộng lớn và sẵn sàng mở ra một chu kỳ huy hoàng hơn nữa.',
    reversedMeaning:
      'Còn một mảnh ghép cuối cùng chưa hoàn thiện khiến bạn chưa cho phép mình ăn mừng thành quả.',
    astrologyLesson:
      'Sao Thổ (Saturn) trao vòng nguyệt quế cho sự kiên trì bền bỉ đến tận đích cuối cùng.',
    mantra: '“Tôi biết ơn hành trình đã qua và tự hào đón nhận sự viên mãn đang hiện hữu.”',
    actionAdvice: 'Hoàn tất nốt một đầu việc còn dang dở và tự thưởng cho bản thân một lễ ăn mừng nhỏ.',
    energyKey: 'Bạn đã đi trọn một vòng tròn trưởng thành và sẵn sàng bay cao hơn nữa.',
    topicInsights: {
      love: {
        past: 'Hai bạn đã cùng nhau đi qua đủ các cung bậc để thấu hiểu giá trị của sự đồng hành.',
        present: 'Cảm giác an yên, trọn vẹn và hài lòng sâu sắc bên người thương.',
        future: 'Một cái kết đẹp như mơ hoặc hành trình gắn kết bước ra thế giới rộng lớn cùng nhau.',
      },
      career: {
        past: 'Toàn bộ nỗ lực từng bước của bạn đã kết nối thành một bức tranh hoàn chỉnh.',
        present: 'Hoàn thành xuất sắc dự án lớn và sẵn sàng mở rộng hợp tác quốc tế hoặc quy mô lớn hơn.',
        future: 'Thành tựu rực rỡ, danh tiếng lan xa và bước sang chu kỳ phát triển đỉnh cao mới.',
      },
      finance: {
        past: 'Quá trình tích lũy bền bỉ đã hoàn thành mục tiêu tài chính quan trọng.',
        present: 'Tài chính sung túc, các mảnh ghép thu nhập vận hành trơn tru.',
        future: 'Sự thịnh vượng toàn diện cho phép bạn tự do trải nghiệm thế giới.',
      },
      healing: {
        past: 'Bạn đã đi qua toàn bộ các tầng lớp bài học để hiểu mình sâu sắc.',
        present: 'Mảnh ghép cuối cùng của sự tha thứ đã khớp vào vị trí, tâm hồn hoàn toàn bình an.',
        future: 'Cảm giác trọn vẹn tự thân — không còn thiếu hụt hay tìm kiếm trong vô vọng.',
      },
      awakening: {
        past: '21 bài học linh hồn đã tích hợp thành trí tuệ sống động trong bạn.',
        present: 'Bạn cảm nhận sự kết nối hài hòa giữa bản thân với vạn vật xung quanh.',
        future: 'Một chu kỳ tiến hóa tâm thức mới ở tầng cao hơn đang hân hoan mở ra.',
      },
    },
    ritualSuggestion:
      'Liệt kê 5 thành tựu nhỏ hoặc lớn bạn đã hoàn thành trong năm qua và gửi lời cảm ơn tới chính mình.',
  },
];

export const DEFAULT_SPREAD_IDS: [string, string, string] = [
  'the-moon',
  'the-star',
  'the-fool',
];

export const FAN_CARDS = [
  { roman: 'I', icon: 'stars', accent: 'primary' as const },
  { roman: 'IV', icon: 'auto_awesome', accent: 'primary' as const },
  { roman: 'VII', icon: 'wb_sunny', accent: 'secondary' as const },
  { roman: 'X', icon: 'flare', accent: 'primary' as const },
  { roman: 'XIV', icon: 'shield', accent: 'secondary' as const },
  { roman: 'XIX', icon: 'all_inclusive', accent: 'primary' as const },
  { roman: 'XXI', icon: 'diamond', accent: 'tertiary' as const },
];

export function getCardById(id: string): TarotCard {
  return MAJOR_ARCANA.find((c) => c.id === id) ?? MAJOR_ARCANA[0];
}

export function getTopicById(id: TopicId): TopicConfig {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0];
}
