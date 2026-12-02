export type Screen = "home" | "recognize" | "challenge" | "voice" | "handbook" | "safety";

export const ASSETS = {
  mascot: {
    src: "/assets/may-sao-mascots.webp",
    width: 1536,
    height: 1024,
    alt: "Mây và Sao, hai người bạn đồng hành của Biệt đội Lên Tiếng",
  },
  posterDirect: {
    src: "/assets/nhan-dien-bat-nat-truc-tiep.webp",
    width: 1055,
    height: 1491,
  },
  posterOnline: {
    src: "/assets/nhan-dien-bat-nat-truc-tuyen.webp",
    width: 1055,
    height: 1491,
  },
  homeBanner: {
    src: "/assets/home-banner.webp",
    width: 1024,
    height: 587,
    alt: "Bạn lên tiếng trước hành vi bắt nạt học đường — Cùng xây dựng môi trường học đường an toàn, thân thiện!",
  },
  helpPosterCompare: {
    src: "/assets/giup-ban-phan-biet-bat-nat.webp",
    width: 951,
    height: 1024,
  },
  helpPosterWitness: {
    src: "/assets/giup-ban-khi-chung-kien.webp",
    width: 1024,
    height: 1005,
  },
  helpPosterMessage: {
    src: "/assets/giup-ban-thong-diep-len-tieng.webp",
    width: 720,
    height: 1024,
  },
  safetyPosterModel: {
    src: "/assets/ho-tro-mo-hinh-ban-len-tieng.webp",
    width: 1024,
    height: 951,
  },
  safetyPosterProcess: {
    src: "/assets/ho-tro-quy-trinh-hoat-dong.webp",
    width: 767,
    height: 1024,
  },
  safetyPosterMembers: {
    src: "/assets/ho-tro-danh-sach-thanh-vien.webp",
    width: 1024,
    height: 1001,
  },
} as const;

export const DIGITAL_MAILBOX_URL = "https://forms.gle/NVoAvuCz9NSVq6X59";

export const navigation: { href: string; label: string; short: string; screen: Screen }[] = [
  { href: "/", label: "Trang chủ", short: "Nhà", screen: "home" },
  { href: "/nhan-dien", label: "Nhận diện", short: "Hiểu", screen: "recognize" },
  { href: "/biet-cach-giup-ban", label: "Biết cách giúp bạn", short: "Giúp bạn", screen: "challenge" },
  { href: "/luyen-tap-tinh-huong", label: "Luyện tập tình huống", short: "Luyện tập", screen: "voice" },
  { href: "/cam-nang-ban-len-tieng", label: "Cẩm nang bạn lên tiếng", short: "Cẩm nang", screen: "handbook" },
  { href: "/goc-ho-tro", label: "Góc hỗ trợ", short: "Hỗ trợ", screen: "safety" },
];

export const mascotLines = [
  "Mình ở đây để lắng nghe bạn!",
  "Lên tiếng không phải là mách lẻo đâu.",
  "Bạn không cần giải quyết mọi chuyện một mình.",
  "Một hành động nhỏ cũng có thể giúp một người bạn.",
];

export const homeNeeds = [
  {
    href: "/nhan-dien",
    title: "Mình muốn nhận diện",
    copy: "Xem 12 dấu hiệu bắt nạt trực tiếp và trực tuyến bằng infographic.",
    color: "lavender",
    iconKey: "recognize",
  },
  {
    href: "/goc-ho-tro",
    title: "Mình cần được hỗ trợ",
    copy: "Tìm người lớn đáng tin cậy và những bước an toàn nên làm ngay.",
    color: "pink",
    iconKey: "support",
  },
  {
    href: "/biet-cach-giup-ban",
    title: "Mình muốn giúp một người bạn",
    copy: "Học cách ở bên bạn mà không khiến cả hai gặp thêm nguy hiểm.",
    color: "mint",
    iconKey: "help",
  },
] as const;

export const journeyStations = [
  { href: "/nhan-dien", number: "01", title: "Nhìn rõ", copy: "Nhận biết dấu hiệu và ranh giới.", screen: "recognize" as Screen },
  { href: "/biet-cach-giup-ban", number: "02", title: "Biết giúp bạn", copy: "Ở bên bạn đúng cách và an toàn.", screen: "challenge" as Screen },
  { href: "/luyen-tap-tinh-huong", number: "03", title: "Luyện tập", copy: "Chọn hành động qua tình huống.", screen: "voice" as Screen },
  { href: "/cam-nang-ban-len-tieng", number: "04", title: "Cẩm nang", copy: "Ghi nhớ cách lên tiếng từng bước.", screen: "handbook" as Screen },
  { href: "/goc-ho-tro", number: "05", title: "Góc hỗ trợ", copy: "Kết nối người lớn đáng tin cậy.", screen: "safety" as Screen },
] as const;

export const homeStories = [
  {
    tag: "Trong lớp",
    title: "Một biệt danh không vui",
    text: "An cười gượng khi cả nhóm gọi bạn bằng cái tên bạn không thích. Nếu là bạn ngồi cạnh, bạn sẽ làm gì?",
    color: "pink",
  },
  {
    tag: "Nhóm chat",
    title: "Tin nhắn bị chia sẻ",
    text: "Một ảnh chế về Minh xuất hiện trong nhóm lớp. Minh im lặng và rời nhóm ngay sau đó.",
    color: "lavender",
  },
  {
    tag: "Giờ ra chơi",
    title: "Chiếc ghế còn trống",
    text: "Mai nhiều lần bị nhóm bạn bảo rằng bàn đã hết chỗ, dù bên cạnh vẫn còn ghế trống.",
    color: "mint",
  },
] as const;

export const recognizePosters = [
  {
    id: "direct" as const,
    badge: "Ở trường học",
    title: "Bắt nạt trực tiếp",
    copy: "Nhận biết 6 dấu hiệu thường gặp ở lớp học, hành lang và sân trường.",
    src: ASSETS.posterDirect.src,
    width: ASSETS.posterDirect.width,
    height: ASSETS.posterDirect.height,
  },
  {
    id: "online" as const,
    badge: "Trên môi trường số",
    title: "Bắt nạt trực tuyến",
    copy: "Nhận biết 6 dấu hiệu có thể xuất hiện trong tin nhắn, mạng xã hội và nhóm chat.",
    src: ASSETS.posterOnline.src,
    width: ASSETS.posterOnline.width,
    height: ASSETS.posterOnline.height,
  },
];

export const helpFriendPosters = [
  {
    id: "compare" as const,
    badge: "Hiểu đúng ranh giới",
    tone: "lavender" as const,
    title: "Phân biệt Bắt nạt và Mâu thuẫn thường gặp",
    copy: "So sánh 5 tiêu chí quan trọng để nhận ra khi nào cần can thiệp và hỗ trợ ngay.",
    src: ASSETS.helpPosterCompare.src,
    width: ASSETS.helpPosterCompare.width,
    height: ASSETS.helpPosterCompare.height,
  },
  {
    id: "witness" as const,
    badge: "Hành động an toàn",
    tone: "mint" as const,
    title: "Khi chứng kiến tình huống bắt nạt",
    copy: "5 bước can thiệp trực tiếp ở trường và 5 bước hỗ trợ trên không gian mạng.",
    src: ASSETS.helpPosterWitness.src,
    width: ASSETS.helpPosterWitness.width,
    height: ASSETS.helpPosterWitness.height,
  },
  {
    id: "message" as const,
    badge: "Thông điệp lan tỏa",
    tone: "pink" as const,
    title: "Lên tiếng đúng cách – Trường học an toàn",
    copy: "5 điều cần ghi nhớ và 3 gợi ý thực hiện mỗi ngày để bảo vệ bạn bè.",
    src: ASSETS.helpPosterMessage.src,
    width: ASSETS.helpPosterMessage.width,
    height: ASSETS.helpPosterMessage.height,
  },
];

export const helpDirectSteps = [
  "Không cười theo hoặc cổ vũ hành vi bắt nạt",
  "Đến gần và hỏi nhỏ: “Bạn có ổn không?”",
  "Đưa bạn tới nơi an toàn hoặc người lớn tin cậy",
  "Kể đúng điều đã thấy, không thêm bớt hoặc lan truyền",
];

export const helpOnlineSteps = [
  "Không thích, bình luận hoặc chuyển tiếp nội dung",
  "Chụp lại bằng chứng nếu việc đó an toàn",
  "Nhắn riêng để bạn biết rằng bạn không đơn độc",
  "Báo cáo nội dung và cùng bạn tìm người lớn hỗ trợ",
];

export const waygroundGames = [
  {
    index: "01",
    code: "36165515",
    subtitle: "Thử thách khởi động · Mã 36165515",
    title: "Nhận biết và lên tiếng",
    copy: "Ôn nhanh các dấu hiệu bắt nạt và chọn hành động an toàn trong những tình huống quen thuộc.",
    href: "https://wayground.com/join?gc=36165515&source=liveDashboard",
    cta: "Mở trò chơi 1",
    tone: "yellow" as const,
  },
  {
    index: "02",
    code: "55654283",
    subtitle: "Thử thách tiếp sức · Mã 55654283",
    title: "Biết cách giúp bạn",
    copy: "Luyện cách ở bên người bị tổn thương, không làm sự việc lan rộng và tìm đúng người hỗ trợ.",
    href: "https://wayground.com/join?gc=55654283&source=liveDashboard",
    cta: "Mở trò chơi 2",
    tone: "mint" as const,
  },
];

export const safetyPosters = [
  {
    id: "model" as const,
    badge: "Giới thiệu mô hình",
    tone: "lavender" as const,
    title: "Mô hình “Bạn lên tiếng”",
    copy: "Mục đích, đối tượng và 3 nhiệm vụ cốt lõi: Đồng hành – Kết nối – Tôn trọng.",
    src: ASSETS.safetyPosterModel.src,
    width: ASSETS.safetyPosterModel.width,
    height: ASSETS.safetyPosterModel.height,
  },
  {
    id: "process" as const,
    badge: "Quy trình 3 bước",
    tone: "pink" as const,
    title: "Quy trình hoạt động & Hộp thư số",
    copy: "Hai kênh tiếp nhận (Hộp thư giấy & Hộp thư số) cùng quy trình xử lý an toàn 3 bước.",
    src: ASSETS.safetyPosterProcess.src,
    width: ASSETS.safetyPosterProcess.width,
    height: ASSETS.safetyPosterProcess.height,
  },
  {
    id: "members" as const,
    badge: "Đội ngũ đồng hành",
    tone: "mint" as const,
    title: "Danh sách thành viên Nhóm “Bạn Lên Tiếng”",
    copy: "17 thành viên chia theo 4 nhóm: Điều phối, Lắng nghe, Đồng hành và Kết nối.",
    src: ASSETS.safetyPosterMembers.src,
    width: ASSETS.safetyPosterMembers.width,
    height: ASSETS.safetyPosterMembers.height,
  },
];

export interface QuickQuizScenario {
  id: string;
  tag: string;
  title: string;
  situation: string;
  options: {
    label: string;
    safe: boolean;
    feedback: string;
  }[];
  takeaway: string;
}

export const quickQuizScenarios: QuickQuizScenario[] = [
  {
    id: "nickname",
    tag: "Trong lớp",
    title: "Biệt danh gây tổn thương",
    situation:
      "Mỗi lần An đứng dậy phát biểu, vài bạn lại đồng thanh gọi An bằng biệt danh gắn với ngoại hình. An cúi mặt và không dám giơ tay nữa.",
    options: [
      {
        label: "Cười nhẹ cho qua vì nghĩ cả lớp chỉ đang đùa cho vui.",
        safe: false,
        feedback: "Khi có người thấy tổn thương và bị lặp lại nhiều lần, đó không còn là đùa vui nữa. Sự im lặng dễ khiến nhóm trêu chọc tiếp tục.",
      },
      {
        label: "Không hùa theo, sau giờ học hỏi thăm An và cùng An báo giáo viên chủ nhiệm.",
        safe: true,
        feedback: "Tuyệt vời! Bạn vừa không tiếp tay cho lời trêu chọc, vừa giúp An thấy mình không đơn độc và kết nối với người lớn có trách nhiệm.",
      },
      {
        label: "Đặt biệt danh ngược lại để trêu nhóm kia cho bỏ tức.",
        safe: false,
        feedback: "Trả đũa bằng lời nói dễ làm sự việc căng thẳng hơn và khiến chính bạn cũng bị cuốn vào vòng xoáy gây tổn thương.",
      },
    ],
    takeaway: "Nguyên tắc 3B: Không cười theo, ở bên bạn và báo thầy cô.",
  },
  {
    id: "group-chat",
    tag: "Nhóm chat lớp",
    title: "Ảnh chế lan truyền trong nhóm",
    situation:
      "Một bạn gửi ảnh chụp lén dáng ngủ gật của Minh kèm chú thích châm chọc vào nhóm chat lớp, rồi nhiều người thả biểu tượng cười.",
    options: [
      {
        label: "Lưu lại ảnh chụp màn hình nếu an toàn, không thả cảm xúc và nhắn riêng động viên Minh.",
        safe: true,
        feedback: "Rất tỉnh táo! Bạn giữ bằng chứng cần thiết, ngắt sự lan truyền và cho Minh biết vẫn có bạn đứng về phía mình.",
      },
      {
        label: "Chuyển tiếp bức ảnh sang nhóm bạn thân khác để kể lại.",
        safe: false,
        feedback: "Dù chỉ để kể chuyện, việc chuyển tiếp khiến hình ảnh gây tổn thương lan rộng hơn và khó kiểm soát.",
      },
      {
        label: "Nhắn vào nhóm mắng tay đôi với người đăng ảnh ngay lập tức.",
        safe: false,
        feedback: "Tranh cãi tay đôi trong nhóm chat dễ biến thành công kích tập thể. Hãy báo giáo viên hoặc quản trị nhóm để xử lý an toàn.",
      },
    ],
    takeaway: "Trên mạng: Không like, không share, lưu bằng chứng và báo người lớn.",
  },
  {
    id: "group-work",
    tag: "Hoạt động nhóm",
    title: "Cố tình gạt bạn ra khỏi nhóm",
    situation:
      "Khi thầy giao làm dự án nhóm 4 người, một nhóm nhỏ thì thầm và bảo Lan: “Nhóm đủ rồi, bạn tự đi xin thầy làm một mình đi”, dù thực tế mới có 3 người.",
    options: [
      {
        label: "Nhường nhịn đứng ngoài vì sợ mất lòng các bạn trong nhóm.",
        safe: false,
        feedback: "Cố tình cô lập một bạn khỏi tập thể là một dạng bắt nạt quan hệ. Im lặng sẽ khiến người bị gạt ra cảm thấy tự ti.",
      },
      {
        label: "Mời Lan vào nhóm mình hoặc trao đổi riêng với thầy để thầy sắp xếp lại công bằng.",
        safe: true,
        feedback: "Rất ấm áp và công bằng! Một lời mời đúng lúc hoặc nhờ thầy cô điều phối sẽ bảo vệ Lan khỏi bị cô lập.",
      },
      {
        label: "Quay clip thái độ của nhóm đó đăng lên story để mọi người đánh giá.",
        safe: false,
        feedback: "Đăng lên mạng xã hội có thể làm tình hình tệ hơn và xâm phạm quyền riêng tư. Hãy xử lý trực tiếp với thầy cô.",
      },
    ],
    takeaway: "Cô lập có chủ đích cũng là bắt nạt — lời mời kịp thời có sức mạnh rất lớn.",
  },
  {
    id: "school-yard",
    tag: "Sân trường",
    title: "Chặn đường xin tiền ăn vặt",
    situation:
      "Giờ ra về ở góc hành lang vắng, bạn thấy hai học sinh lớp lớn hơn đang chắn lối và đòi lấy tiền của một bạn khối 6.",
    options: [
      {
        label: "Chạy thẳng vào giữa để kéo bạn nhỏ ra một mình.",
        safe: false,
        feedback: "Lao vào đối đầu trực diện khi đối phương đông hơn có thể khiến cả bạn và em nhỏ gặp nguy hiểm thể chất.",
      },
      {
        label: "Giữ khoảng cách an toàn, gọi ngay thầy cô, bác bảo vệ hoặc phòng giám thị gần nhất.",
        safe: true,
        feedback: "Chính xác! An toàn của bản thân luôn là ưu tiên số một. Gọi người lớn có thẩm quyền gần nhất là cách can thiệp hiệu quả nhất.",
      },
      {
        label: "Đứng lại xem cho biết rồi mai kể với các bạn cùng bàn.",
        safe: false,
        feedback: "Đứng xem làm bạn nhỏ thêm sợ hãi và không nhận được sự giúp đỡ kịp thời lúc đang nguy hiểm.",
      },
    ],
    takeaway: "Không tự đối đầu một mình — tìm người lớn gần nhất ngay lập tức.",
  },
  {
    id: "after-school",
    tag: "Khi lên tiếng",
    title: "Người lớn đầu tiên chưa hiểu hết",
    situation:
      "Bạn lấy hết can đảm kể chuyện bị nhắn tin đe dọa với một người thân, nhưng người đó bận nên chỉ bảo: “Chắc bạn đùa thôi, kệ đi con”.",
    options: [
      {
        label: "Tin rằng chuyện này không đáng kể và giấu kín từ đó trở đi.",
        safe: false,
        feedback: "Cảm giác bất an của bạn là thật và xứng đáng được lắng nghe. Nếu bỏ qua, hành vi đe dọa có thể leo thang.",
      },
      {
        label: "Tìm một người lớn khác đáng tin cậy như giáo viên chủ nhiệm, chuyên viên tư vấn học đường hoặc gọi Tổng đài 111.",
        safe: true,
        feedback: "Thật dũng cảm! Nếu người đầu tiên chưa kịp lắng nghe, hãy tiếp tục gõ cửa một người lớn khác trong Vòng tròn an toàn của bạn.",
      },
      {
        label: "Nhắn tin đe dọa lại để chứng minh mình không dễ bị bắt nạt.",
        safe: false,
        feedback: "Nhắn trả đũa khiến mọi thứ phức tạp hơn và làm bạn mất đi bằng chứng trong sạch khi cần nhà trường hỗ trợ.",
      },
    ],
    takeaway: "Nếu người đầu tiên chưa lắng nghe, bạn luôn có quyền tìm một người lớn khác.",
  },
];

export interface FlipCardItem {
  id: string;
  group: "traditional" | "online";
  type: string;
  name: string;
  front: string;
  questions: string[];
  conclusion: string;
  signs: string;
  impact: string;
  witness: string;
  message: string;
}

export const flipCards: FlipCardItem[] = [
  {
    id: "TT01",
    group: "traditional",
    type: "BẮT NẠT TRUYỀN THỐNG",
    name: "TRÒ ĐÙA KHÔNG CÒN VUI",
    front:
      "Trong nhiều tuần, một nhóm bạn gọi Minh bằng biệt danh liên quan đến ngoại hình. Minh đã nói rõ mình không thích, nhưng cả nhóm vẫn tiếp tục. Minh bắt đầu tránh giờ ra chơi.",
    questions: [
      "Đây chỉ là trò đùa hay có dấu hiệu bắt nạt?",
      "Chi tiết nào giúp bạn nhận diện?",
      "Ai đang bị ảnh hưởng, và người đứng xem có vai trò gì?",
    ],
    conclusion: "Có dấu hiệu bắt nạt bằng lời nói.",
    signs: "Lặp lại trong nhiều tuần; tiếp tục xúc phạm sau khi Minh yêu cầu dừng; áp lực từ một nhóm đối với một bạn.",
    impact: "Minh bị tổn thương, có thể tự ti và xa lánh tập thể.",
    witness: "Người chứng kiến không nên cười theo hoặc xem đây là chuyện vô hại.",
    message: "Một câu nói lặp lại có thể để lại tổn thương lâu dài.",
  },
  {
    id: "TT02",
    group: "traditional",
    type: "BẮT NẠT TRUYỀN THỐNG",
    name: "CẶP SÁCH BỊ GIỮ LẠI",
    front:
      "Ba học sinh thường chặn Khôi ở hành lang, giật cặp và buộc Khôi mua đồ ăn mới trả. Khôi thấp bé hơn, sợ bị trả đũa nên không dám phản đối.",
    questions: [
      "Có những hành vi đáng lo ngại nào?",
      "Nhóm bạn đang dựa vào ưu thế gì?",
      "Điểm nào cho thấy đây không phải trò đùa bình thường?",
    ],
    conclusion: "Dấu hiệu rõ của bắt nạt trực tiếp và cưỡng ép.",
    signs: "Nhiều lần chặn đường, giữ tài sản, ép buộc; chênh lệch số lượng và sức mạnh; Khôi lo sợ.",
    impact: "Khôi bị xâm phạm tài sản và cảm giác an toàn.",
    witness: "Không tiếp tay, không coi hành vi chiếm giữ đồ đạc là trò chơi.",
    message: "Ép buộc người khác không phải cách thể hiện sức mạnh.",
  },
  {
    id: "TT03",
    group: "traditional",
    type: "BẮT NẠT TRUYỀN THỐNG",
    name: "KHÔNG AI MUỐN CÙNG NHÓM",
    front:
      "Sau một bất đồng nhỏ, một bạn có ảnh hưởng trong lớp yêu cầu mọi người không cho Hạ tham gia hoạt động. Việc tẩy chay diễn ra nhiều ngày, kể cả khi Hạ muốn hòa giải.",
    questions: [
      "Bất đồng ban đầu có đồng nghĩa với bắt nạt không?",
      "Đâu là dấu hiệu khiến việc cô lập trở nên đáng lo?",
      "Có thể có những người bị ảnh hưởng nào?",
    ],
    conclusion: "Có dấu hiệu bắt nạt quan hệ (cô lập, tẩy chay).",
    signs: "Lôi kéo tập thể loại trừ một người; duy trì nhiều ngày; dùng ảnh hưởng của nhóm gây áp lực.",
    impact: "Hạ có thể cô đơn, mất cơ hội tham gia và giảm cảm giác thuộc về lớp.",
    witness: "Người chứng kiến có thể vô tình tiếp tay nếu làm theo yêu cầu tẩy chay.",
    message: "Loại trừ một người khỏi tập thể cũng có thể là bắt nạt.",
  },
  {
    id: "TT04",
    group: "traditional",
    type: "BẮT NẠT TRUYỀN THỐNG",
    name: "ĐƯỜNG RA CỔNG TRƯỜNG",
    front:
      "Một học sinh lớn tuổi hơn thường đón chặn Tuấn sau giờ học, xô đẩy và nói: “Nếu kể với thầy cô thì biết tay”. Hai bạn khác chứng kiến nhưng cho rằng đây là chuyện riêng.",
    questions: [
      "Những hành vi nào xuất hiện?",
      "Chi tiết nào cho thấy sự chênh lệch quyền lực?",
      "Người chứng kiến có thật sự không liên quan?",
    ],
    conclusion: "Có dấu hiệu bắt nạt thể chất kèm đe dọa.",
    signs: "Xô đẩy lặp lại; lời đe dọa bịt miệng; chênh lệch tuổi, sức mạnh hoặc vị thế.",
    impact: "Tuấn có nguy cơ bị thương và lo sợ khi tan học.",
    witness: "Sự im lặng của người chứng kiến có thể khiến hành vi khó được phát hiện.",
    message: "Bạo lực và đe dọa không phải “chuyện riêng” để bỏ qua.",
  },
  {
    id: "TT05",
    group: "traditional",
    type: "BẮT NẠT TRUYỀN THỐNG",
    name: "MỘT LẦN CÃI NHAU",
    front:
      "Trong buổi thảo luận, Linh và Phúc bất đồng ý kiến rồi tranh cãi lớn tiếng. Cả hai đều nói những câu thiếu lịch sự. Sau đó, hai bạn xin lỗi nhau và không tái diễn.",
    questions: [
      "Đã đủ căn cứ kết luận đây là bắt nạt chưa?",
      "Thiếu hoặc có những thông tin nào quan trọng?",
      "Dù không phải bắt nạt, hành vi nào vẫn cần điều chỉnh?",
    ],
    conclusion: "Chưa đủ căn cứ kết luận là bắt nạt; phù hợp hơn với một vụ mâu thuẫn.",
    signs:
      "Hai bên tranh cãi tương đối ngang nhau; xảy ra một lần; chủ động xin lỗi, không tái diễn. Chưa thấy dấu hiệu rõ về mất cân bằng quyền lực hoặc lặp lại.",
    impact: "Cả Linh và Phúc đều có thể khó chịu, tổn thương vì lời nói.",
    witness: "Không quy chụp một bên là “kẻ bắt nạt” khi chưa hiểu sự việc.",
    message: "Nhận diện đúng cũng là không gán nhãn sai cho người khác.",
  },
  {
    id: "TM01",
    group: "online",
    type: "BẮT NẠT TRỰC TUYẾN",
    name: "BỨC ẢNH TRONG NHÓM LỚP",
    front:
      "Một bạn chụp ảnh An ngủ gật rồi đăng lên nhóm lớp với lời chế giễu. An yêu cầu xóa, nhưng ảnh tiếp tục bị chia sẻ và chế thành ảnh hài.",
    questions: [
      "Có những hành vi gây hại nào trên mạng?",
      "Việc người khác chia sẻ tiếp làm sự việc thay đổi thế nào?",
      "Ai đang bị ảnh hưởng trực tiếp và gián tiếp?",
    ],
    conclusion: "Có dấu hiệu bắt nạt trực tuyến.",
    signs: "Đăng ảnh để làm nhục; tiếp tục lan truyền dù An phản đối; nhiều tài khoản cùng tham gia khiến ảnh hưởng gia tăng.",
    impact: "An bị xâm phạm quyền riêng tư, danh dự và có thể lo lắng khi đến lớp.",
    witness: "Người bình luận hoặc chia sẻ tiếp có thể trở thành người tiếp tay.",
    message: "Một lượt chia sẻ có thể khiến tổn thương lan xa.",
  },
  {
    id: "TM02",
    group: "online",
    type: "BẮT NẠT TRỰC TUYẾN",
    name: "TÀI KHOẢN MANG TÊN TÔI",
    front:
      "Mai phát hiện một tài khoản dùng ảnh và tên mình để đăng lời xúc phạm các bạn cùng lớp. Người lập tài khoản còn nhắn rằng sẽ tiếp tục nếu Mai lên tiếng.",
    questions: [
      "Đây là những hành vi trực tuyến nào?",
      "Tại sao người đọc dễ hiểu nhầm về Mai?",
      "Dấu hiệu đe dọa thể hiện ở đâu?",
    ],
    conclusion: "Có dấu hiệu mạo danh, bôi nhọ và quấy rối trực tuyến.",
    signs: "Dùng danh tính người khác trái phép; tạo nội dung khiến người khác hiểu lầm; đe dọa tiếp tục hành vi.",
    impact: "Mai bị ảnh hưởng uy tín; các bạn nhận nội dung giả mạo cũng bị đánh lừa.",
    witness: "Cẩn thận trọng với thông tin chưa được xác minh, không vội quy kết Mai.",
    message: "Tài khoản mang tên ai đó chưa chắc do chính người ấy tạo.",
  },
  {
    id: "TM03",
    group: "online",
    type: "BẮT NẠT TRỰC TUYẾN",
    name: "TIN NHẮN LÚC NỬA ĐÊM",
    front:
      "Suốt một tuần, Bình nhận hàng chục tin nhắn mang nội dung xúc phạm từ nhiều tài khoản. Khi Bình chặn một tài khoản, tài khoản khác lại tiếp tục nhắn.",
    questions: [
      "Đâu là dấu hiệu của quấy rối lặp lại?",
      "Việc dùng nhiều tài khoản có ý nghĩa gì?",
      "Những ảnh hưởng nào có thể không nhìn thấy từ bên ngoài?",
    ],
    conclusion: "Có dấu hiệu bắt nạt trực tuyến bằng tin nhắn quấy rối.",
    signs: "Tần suất liên tục, nhiều tài khoản theo đuổi cùng mục tiêu; có tính vượt qua việc chặn liên lạc.",
    impact: "Bình có thể căng thẳng, mất ngủ, lo sợ và khó tập trung.",
    witness: "Không góp thêm tin nhắn xúc phạm hoặc chuyển tiếp thông tin riêng tư.",
    message: "Bạo lực bằng lời nói trên mạng vẫn có tác động ngoài đời.",
  },
  {
    id: "TM04",
    group: "online",
    type: "BẮT NẠT TRỰC TUYẾN",
    name: "TIN ĐỒN CHƯA KIỂM CHỨNG",
    front:
      "Một bài đăng ẩn danh khẳng định Phương gian lận thi cử nhưng không có bằng chứng. Nhiều người bình luận chỉ trích, đăng lại và kêu gọi tẩy chay Phương. Một số bạn nói: “Ai cũng bảo thế”.",
    questions: [
      "Thông tin nào đã được kiểm chứng?",
      "Các hành vi nào có thể dẫn tới bắt nạt trực tuyến?",
      "Vì sao nhiều lượt đăng lại không chứng minh tin đồn là đúng?",
    ],
    conclusion: "Có dấu hiệu bôi nhọ, kích động tẩy chay trên mạng; nội dung tố cáo chưa được xác minh.",
    signs: "Phát tán cáo buộc thiếu bằng chứng, nhiều người cùng công kích và kêu gọi cô lập.",
    impact: "Phương có nguy cơ bị tổn hại danh dự, quan hệ bạn bè và tâm lý.",
    witness: "Không biến tin đồn thành “sự thật” chỉ vì có nhiều người nhắc lại.",
    message: "Đông người tin không có nghĩa là thông tin đúng.",
  },
  {
    id: "TM05",
    group: "online",
    type: "BẮT NẠT TRỰC TUYẾN",
    name: "BỊ RỜI KHỎI NHÓM CHAT",
    front:
      "Sau khi kết thúc dự án nhóm, lớp trưởng xóa nhóm chat tạm thời và lập nhóm mới cho đội tham gia vòng tiếp theo. Ngọc không được thêm vào nên nghi mình bị tẩy chay. Chưa có lời xúc phạm hoặc bằng chứng cố tình loại Ngọc khỏi hoạt động chung.",
    questions: [
      "Đã đủ căn cứ kết luận Ngọc bị bắt nạt chưa?",
      "Những thông tin nào cần làm rõ trước khi kết luận?",
      "Khi nào việc loại khỏi nhóm có thể trở thành bắt nạt?",
    ],
    conclusion: "Chưa đủ căn cứ kết luận là bắt nạt trực tuyến.",
    signs: "Cần biết mục đích nhóm mới, tiêu chí tham gia và liệu có hành vi cố ý cô lập, lặp lại hoặc dùng quyền lực hay không.",
    impact: "Ngọc có thể buồn hoặc thấy bị loại trừ, dù chưa đủ dấu hiệu bắt nạt.",
    witness: "Không vội lan truyền cáo buộc; xem xét thông tin từ nhiều phía.",
    message: "Hiểu đúng bối cảnh trước khi đưa ra kết luận.",
  },
];

export interface VideoScenario {
  id: string;
  tag: string;
  title: string;
  summary: string;
  youtubeUrl: string;
  question: string;
  guidance: string[];
}

/**
 * 5 video minh họa cho mục "Biết cách giúp bạn".
 */
export const helpFriendVideos: VideoScenario[] = [
  {
    id: "help-video-1",
    tag: "Video 01",
    title: "Video 1 · Biết cách giúp bạn",
    summary: "Quan sát cách nhận ra dấu hiệu bạn đang cần giúp đỡ và mở lời bình tĩnh, tử tế.",
    youtubeUrl: "https://youtu.be/-aE7BVj_ZrQ",
    question: "Theo bạn, hành động nhỏ nào trong video giúp người bị bắt nạt cảm thấy bớt đơn độc nhất?",
    guidance: [
      "Không cười hùa theo hoặc đứng quay clip cổ vũ.",
      "Chủ động lại gần hỏi thăm nhẹ nhàng ở nơi an toàn.",
      "Cùng bạn trao đổi với thầy cô hoặc người lớn đáng tin cậy.",
    ],
  },
  {
    id: "help-video-2",
    tag: "Video 02",
    title: "Video 2 · Biết cách giúp bạn",
    summary: "Tìm hiểu cách đứng về phía bạn đúng lúc mà vẫn giữ an toàn cho chính mình.",
    youtubeUrl: "https://youtu.be/sf_mAkEfFmI",
    question: "Khi tình huống bắt đầu căng thẳng, bạn nên ưu tiên điều gì trước tiên?",
    guidance: [
      "Ưu tiên sự an toàn của cả bạn và người đang bị tổn thương.",
      "Không dùng lời lẽ kích động hay lao vào xô xát một mình.",
      "Rời khỏi khu vực nguy hiểm và gọi người lớn gần nhất hỗ trợ.",
    ],
  },
  {
    id: "help-video-3",
    tag: "Video 03",
    title: "Video 3 · Biết cách giúp bạn",
    summary: "Thực hành lắng nghe, tôn trọng cảm xúc của bạn và không ép buộc bạn kể khi chưa sẵn sàng.",
    youtubeUrl: "https://youtu.be/MvMt8uueYEg",
    question: "Nếu bạn ấy ngại kể với thầy cô, bạn có thể đồng hành cùng bạn bằng cách nào?",
    guidance: [
      "Lắng nghe kiên nhẫn, không trách móc hay đổ lỗi.",
      "Gợi ý đi cùng bạn gặp giáo viên chủ nhiệm hoặc tư vấn học đường.",
      "Giữ kín câu chuyện với bạn bè khác, chỉ chia sẻ với người lớn có trách nhiệm.",
    ],
  },
  {
    id: "help-video-4",
    tag: "Video 04",
    title: "Video 4 · Biết cách giúp bạn",
    summary: "Cách hỗ trợ bạn an toàn trước những lời công kích, chế giễu trên không gian mạng.",
    youtubeUrl: "https://youtu.be/IkoZL7pQihc",
    question: "Khi thấy bạn bị chế giễu trong nhóm chat, việc cần dừng lại ngay lập tức là gì?",
    guidance: [
      "Không thả cảm xúc, không bình luận và không chuyển tiếp nội dung.",
      "Lưu lại ảnh chụp màn hình làm bằng chứng nếu an toàn.",
      "Nhắn riêng động viên bạn và báo cáo tài khoản/nội dung vi phạm.",
    ],
  },
  {
    id: "help-video-5",
    tag: "Video 05",
    title: "Video 5 · Biết cách giúp bạn",
    summary: "Lan tỏa tinh thần đoàn kết và cùng nhau xây dựng lớp học an toàn, thân thiện mỗi ngày.",
    youtubeUrl: "https://youtu.be/3Wi8FWxRKOQ",
    question: "Một thói quen tử tế nào cả lớp có thể cùng làm để không ai bị bỏ lại phía sau?",
    guidance: [
      "Chủ động mời những bạn còn lẻ loi vào nhóm học tập hoặc trò chơi.",
      "Lên tiếng nhắc nhở nhẹ nhàng khi thấy lời trêu đùa đi quá giới hạn.",
      "Duy trì thói quen hỏi thăm và kết nối với thầy cô khi có dấu hiệu bất thường.",
    ],
  },
];

/**
 * 4 video tình huống cho mục "Luyện tập tình huống".
 */
export const videoScenarios: VideoScenario[] = [
  {
    id: "practice-video-1",
    tag: "Tình huống 01",
    title: "Video 1 · Luyện tập tình huống",
    summary: "Xem kỹ diễn biến tình huống và tự đặt mình vào vị trí người chứng kiến trước khi xem gợi ý.",
    youtubeUrl: "https://youtu.be/1FD_MooKEtA",
    question: "Nếu là bạn trong tình huống này, bước đầu tiên an toàn nhất bạn sẽ chọn là gì?",
    guidance: [
      "Giữ bình tĩnh, không hùa theo hành vi gây tổn thương.",
      "Quan sát mức độ an toàn của không gian xung quanh trước khi hành động.",
      "Ở bên bạn bị ảnh hưởng và báo ngay cho giáo viên hoặc người lớn tin cậy.",
    ],
  },
  {
    id: "practice-video-2",
    tag: "Tình huống 02",
    title: "Video 2 · Luyện tập tình huống",
    summary: "Phân tích ranh giới giữa đùa vui và bắt nạt, chọn cách phản hồi khéo léo và an toàn.",
    youtubeUrl: "https://youtu.be/6uMFf7XLO_0",
    question: "Bạn sẽ nói câu gì để giúp bạn mình thoát khỏi tình huống khó xử này?",
    guidance: [
      "Gọi tên sự việc rõ ràng, không dùng lời lẽ công kích ngược lại.",
      "Kéo bạn sang một hoạt động khác hoặc rời khỏi khu vực gây áp lực.",
      "Chia sẻ lại sự việc trung thực với giáo viên chủ nhiệm nếu hành vi lặp lại.",
    ],
  },
  {
    id: "practice-video-3",
    tag: "Tình huống 03",
    title: "Video 3 · Luyện tập tình huống",
    summary: "Luyện phản xạ xử lý khi bắt nạt xảy ra qua tin nhắn, nhóm lớp hoặc mạng xã hội.",
    youtubeUrl: "https://youtu.be/XsvoZdDf5pA",
    question: "Khi gặp tình huống trên mạng như trong video, 3 việc nên làm ngay là gì?",
    guidance: [
      "Không trả đũa và không chia sẻ tiếp hình ảnh/tin nhắn gây tổn thương.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản vi phạm.",
      "Nhắn riêng hỏi thăm bạn và nhờ cha mẹ, thầy cô hỗ trợ kịp thời.",
    ],
  },
  {
    id: "practice-video-4",
    tag: "Tình huống 04",
    title: "Video 4 · Luyện tập tình huống",
    summary: "Rèn sự tự tin khi lên tiếng và tìm đúng người hỗ trợ trong Vòng tròn an toàn.",
    youtubeUrl: "https://youtu.be/Hq-VhbQSBqM",
    question: "Nếu người đầu tiên bạn kể chưa kịp lắng nghe, bước tiếp theo bạn nên làm gì?",
    guidance: [
      "Không im lặng bỏ cuộc — cảm giác bất an của bạn xứng đáng được lắng nghe.",
      "Tiếp tục tìm một người lớn khác tin cậy (giáo viên khác, tư vấn học đường, cha mẹ).",
      "Ghi nhớ Tổng đài Quốc gia Bảo vệ Trẻ em 111 luôn miễn phí 24/7.",
    ],
  },
];

export function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  );
  return match ? match[1] : null;
}

export function getYouTubeThumbnail(url: string): string | null {
  const id = extractYouTubeId(url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

export const handbookChapters = [
  {
    iconKey: "recognize",
    title: "Nhận ra điều đang xảy ra",
    copy: "Gọi tên hành vi, ghi nhớ thời gian, địa điểm và người liên quan.",
    color: "lavender",
  },
  {
    iconKey: "safe",
    title: "Giữ mình an toàn",
    copy: "Rời khỏi nơi nguy hiểm, không trả đũa và tìm chỗ có người lớn.",
    color: "mint",
  },
  {
    iconKey: "save",
    title: "Lưu điều cần thiết",
    copy: "Giữ tin nhắn, ảnh chụp màn hình hoặc thông tin nhân chứng nếu an toàn.",
    color: "yellow",
  },
  {
    iconKey: "speak",
    title: "Lên tiếng với người lớn",
    copy: "Kể ngắn gọn chuyện gì đã xảy ra và nói rõ điều bạn đang cần.",
    color: "pink",
  },
] as const;

export const safetyStepsMine = [
  "Rời khỏi nơi đang khiến bạn nguy hiểm",
  "Tìm một người lớn bạn tin cậy",
  "Lưu lại bằng chứng nếu việc đó an toàn",
  "Tiếp tục tìm người khác nếu chưa được lắng nghe",
];

export const safetyStepsFriend = [
  "Ở bên bạn tại một nơi an toàn",
  "Lắng nghe, không trách móc hoặc ép bạn kể",
  "Cùng bạn tìm một người lớn đáng tin cậy",
  "Không tự đối đầu nếu có thể gặp nguy hiểm",
];

export const supportScripts = {
  teacher:
    "Thưa cô/thầy, em có một chuyện ở trường khiến em không an toàn. Em muốn kể riêng và cần cô/thầy giúp đỡ.",
  parent:
    "Con có một chuyện ở trường làm con lo lắng. Con muốn bố/mẹ nghe hết câu chuyện và cùng con tìm cách an toàn.",
  counselor:
    "Em muốn được tư vấn về một việc bắt nạt. Em chưa biết bắt đầu từ đâu nhưng em cần một người lắng nghe.",
} as const;

export const safetyContacts = [
  { iconKey: "school", title: "Giáo viên chủ nhiệm", copy: "Có thể can thiệp trực tiếp và hỗ trợ bạn ở trường." },
  { iconKey: "counselor", title: "Tư vấn học đường", copy: "Lắng nghe riêng tư và cùng bạn lập kế hoạch an toàn." },
  { iconKey: "home", title: "Cha mẹ / người chăm sóc", copy: "Đồng hành và làm việc cùng nhà trường khi cần." },
  { iconKey: "trusted", title: "Người lớn bạn tin cậy", copy: "Thầy cô khác, người thân hoặc phụ trách hoạt động." },
] as const;
