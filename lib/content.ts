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
  safetyBanner: {
    src: "/assets/goc-ho-tro-banner.webp",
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
  qrGame1: {
    src: "/assets/qr-tro-choi-1.webp",
    width: 512,
    height: 512,
  },
  qrGame2: {
    src: "/assets/qr-tro-choi-2.webp",
    width: 512,
    height: 512,
  },
  qrFlipCard: {
    src: "/assets/qr-the-lat.webp",
    width: 863,
    height: 1024,
  },
} as const;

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
    qrSrc: ASSETS.qrGame1.src,
    qrWidth: ASSETS.qrGame1.width,
    qrHeight: ASSETS.qrGame1.height,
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
    qrSrc: ASSETS.qrGame2.src,
    qrWidth: ASSETS.qrGame2.width,
    qrHeight: ASSETS.qrGame2.height,
  },
];

export const flipCardQr = {
  title: "Mã QR Thẻ lật",
  copy: "Quét mã bằng điện thoại hoặc mở trực tiếp bộ thẻ lật tương tác.",
  href: "https://sites.google.com/view/huonglien12345566/trang-ch%E1%BB%A7",
  src: ASSETS.qrFlipCard.src,
  width: ASSETS.qrFlipCard.width,
  height: ASSETS.qrFlipCard.height,
} as const;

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

export const flipCards = [
  {
    tag: "Trong lớp",
    front: "Một bạn thường xuyên bị chê ngoại hình trước lớp. Mình có thể giúp thế nào?",
    back: "Không cười theo. Hãy hỏi thăm bạn ở nơi riêng tư và cùng bạn tìm giáo viên đáng tin cậy.",
  },
  {
    tag: "Nhóm chat",
    front: "Có người gửi ảnh chế giễu một bạn trong nhóm lớp. Việc đầu tiên nên làm là gì?",
    back: "Dừng chia sẻ, không bình luận hùa theo. Lưu bằng chứng nếu an toàn và báo cáo nội dung.",
  },
  {
    tag: "Sân trường",
    front: "Một bạn bị chặn đường và giật cặp. Mình có nên lao vào một mình không?",
    back: "Không. Hãy giữ khoảng cách an toàn, gọi thầy cô hoặc người lớn gần nhất đến can thiệp.",
  },
  {
    tag: "Lắng nghe",
    front: "Bạn nói: “Đừng kể với ai nhé”. Mình nên trả lời thế nào?",
    back: "Hãy nói rằng bạn tôn trọng bạn ấy, nhưng nếu có nguy hiểm thì cần cùng tìm một người lớn để được bảo vệ.",
  },
  {
    tag: "Trực tuyến",
    front: "Một tài khoản lạ liên tục gửi lời đe dọa. Có nên nhắn lại để tranh cãi không?",
    back: "Không trả đũa. Chặn tài khoản, lưu tin nhắn, dùng công cụ báo cáo và tìm người lớn hỗ trợ.",
  },
  {
    tag: "Lên tiếng",
    front: "Nếu người lớn đầu tiên chưa lắng nghe, mình nên làm gì?",
    back: "Tiếp tục tìm một người lớn khác mà mình tin cậy. Bạn xứng đáng được lắng nghe và bảo vệ.",
  },
  {
    tag: "Nhóm học tập",
    front: "Một bạn bị nhóm cố tình từ chối không cho vào nhóm thực hành. Mình có thể làm gì?",
    back: "Mời bạn vào nhóm mình hoặc báo khéo với giáo viên để thầy cô điều phối công bằng.",
  },
  {
    tag: "Quay lén",
    front: "Có bạn quay video lúc một bạn khác ngã hoặc lúng túng rồi dọa đăng lên mạng.",
    back: "Đề nghị dừng quay nếu an toàn, không xem hay chia sẻ video và báo ngay cho giáo viên.",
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
 * Chèn đường dẫn YouTube vào trường `youtubeUrl` (hỗ trợ watch?v=, youtu.be/, shorts/, embed/).
 * Khi để trống, giao diện vẫn hiển thị câu hỏi suy ngẫm và gợi ý xử lý an toàn.
 */
export const videoScenarios: VideoScenario[] = [
  {
    id: "video-1",
    tag: "Tình huống 01 · Trong lớp học",
    title: "Khi lời trêu chọc đi quá giới hạn",
    summary: "Quan sát phản ứng của người trong cuộc và những bạn xung quanh để nhận ra ranh giới giữa đùa vui và bắt nạt.",
    youtubeUrl: "",
    question: "Nếu bạn ngồi ở bàn bên cạnh trong cảnh này, câu nói hoặc hành động đầu tiên bạn chọn là gì?",
    guidance: [
      "Không cười hùa theo để tránh tiếp thêm động lực cho hành vi trêu chọc.",
      "Sau tiết học, chủ động hỏi thăm bạn bằng giọng bình tĩnh, tôn trọng.",
      "Nếu sự việc lặp lại nhiều ngày, cùng bạn trao đổi với giáo viên chủ nhiệm.",
    ],
  },
  {
    id: "video-2",
    tag: "Tình huống 02 · Môi trường số",
    title: "Một tin nhắn trong nhóm chat lớp",
    summary: "Nhận biết tác động dây chuyền khi một bức ảnh hoặc tin đồn bị chuyển tiếp chỉ trong vài giây.",
    youtubeUrl: "",
    question: "Làm thế nào để giữ an toàn cho bản thân và giúp bạn khi thấy bình luận công kích trên mạng?",
    guidance: [
      "Dừng bấm thích, dừng bình luận và không chuyển tiếp sang nhóm khác.",
      "Chụp lại màn hình phần tin nhắn/tài khoản làm bằng chứng nếu việc đó an toàn.",
      "Nhắn riêng cho bạn để bạn biết mình không cô độc và nhờ cha mẹ, thầy cô can thiệp.",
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
