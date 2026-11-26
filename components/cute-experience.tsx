"use client";

import {
  ArrowLeft,
  ArrowRight,
  BookHeart,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clipboard,
  Cloud,
  Heart,
  HeartHandshake,
  Home,
  Menu,
  MessageCircleHeart,
  Phone,
  RotateCcw,
  School,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { useEffect, useState, type AnchorHTMLAttributes } from "react";

type SiteLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

// Dùng thẻ neo thật để mọi điều hướng hoạt động ổn định cả khi Site chạy
// sau lớp xác thực riêng tư. Runtime trước đó đã giữ URL ở trang hiện tại.
function Link({ href, ...props }: SiteLinkProps) {
  return <a href={href} {...props} />;
}

type Screen = "home" | "recognize" | "challenge" | "voice" | "handbook" | "safety";

const navigation = [
  { href: "/", label: "Trang chủ", short: "Nhà", icon: Home, screen: "home" as Screen },
  { href: "/nhan-dien", label: "Nhận diện", short: "Hiểu", icon: BookOpen, screen: "recognize" as Screen },
  { href: "/biet-cach-giup-ban", label: "Biết cách giúp bạn", short: "Giúp bạn", icon: HeartHandshake, screen: "challenge" as Screen },
  { href: "/luyen-tap-tinh-huong", label: "Luyện tập tình huống", short: "Luyện tập", icon: Star, screen: "voice" as Screen },
  { href: "/cam-nang-ban-len-tieng", label: "Cẩm nang bạn lên tiếng", short: "Cẩm nang", icon: BookHeart, screen: "handbook" as Screen },
  { href: "/goc-ho-tro", label: "Góc hỗ trợ", short: "Hỗ trợ", icon: ShieldCheck, screen: "safety" as Screen },
];

const mascotLines = [
  "Mình ở đây để lắng nghe bạn!",
  "Lên tiếng không phải là mách lẻo đâu.",
  "Bạn không cần giải quyết mọi chuyện một mình.",
  "Một hành động nhỏ cũng có thể giúp một người bạn.",
];

function SquadMascot({ compact = false, listening = false }: { compact?: boolean; listening?: boolean }) {
  const [line, setLine] = useState(0);
  const [waving, setWaving] = useState(false);
  const talk = () => {
    setLine((current) => (current + 1) % mascotLines.length);
    setWaving(true);
    window.setTimeout(() => setWaving(false), 700);
  };
  return (
    <button
      className={`cw-mascot ${compact ? "cw-mascot--compact" : ""} ${listening ? "cw-mascot--listening" : ""} ${waving ? "is-waving" : ""}`}
      onClick={talk}
      aria-label="Chạm để nghe lời nhắn từ Mây và Sao"
    >
      {!compact && <span className="cw-mascot__bubble">{listening ? "Cứ từ từ kể nhé, mình đang lắng nghe." : mascotLines[line]}</span>}
      <img src="/assets/may-sao-mascots.png" alt="Mây và Sao, hai người bạn đồng hành của Biệt đội Lên Tiếng" />
      <span className="cw-mascot__spark cw-mascot__spark--a" aria-hidden="true"><Sparkles /></span>
      <span className="cw-mascot__spark cw-mascot__spark--b" aria-hidden="true"><Star /></span>
    </button>
  );
}

function Header({ screen }: { screen: Screen }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="cw-header">
        <div className="cw-shell cw-header__inner">
          <Link className="cw-brand" href="/" aria-label="Về trang chủ">
            <span className="cw-brand__cloud"><Cloud /></span>
            <span><strong>Bạn ơi, lên tiếng!</strong><small>Biệt đội trường học an toàn</small></span>
          </Link>
          <nav className="cw-nav" aria-label="Điều hướng chính">
            {navigation.slice(1).map((item) => <Link className={screen === item.screen ? "is-active" : ""} href={item.href} key={item.href}>{item.label}</Link>)}
          </nav>
          <Link className="cw-help-button" href="/goc-ho-tro"><ShieldCheck /> Mình cần giúp</Link>
          <button className="cw-menu-button" onClick={() => setOpen(true)} aria-label="Mở menu"><Menu /></button>
        </div>
      </header>
      {open && (
        <div className="cw-menu" role="dialog" aria-modal="true" aria-label="Menu điều hướng">
          <div className="cw-menu__head"><span>Đi đâu tiếp nhỉ?</span><button onClick={() => setOpen(false)} aria-label="Đóng menu"><X /></button></div>
          <nav>{navigation.map((item) => { const Icon = item.icon; return <Link href={item.href} key={item.href} onClick={() => setOpen(false)}><span><Icon /></span><b>{item.label}</b><ChevronRight /></Link>; })}</nav>
          <SquadMascot compact />
        </div>
      )}
    </>
  );
}

function BottomNav({ screen }: { screen: Screen }) {
  return <nav className="cw-bottom-nav" aria-label="Điều hướng mobile">{navigation.map((item) => { const Icon = item.icon; return <Link className={screen === item.screen ? "is-active" : ""} href={item.href} key={item.href}><Icon /><span>{item.short}</span></Link>; })}</nav>;
}

function PageHero({ number, label, title, copy, tone = "lavender" }: { number: string; label: string; title: string; copy: string; tone?: string }) {
  return (
    <section className={`cw-page-hero cw-page-hero--${tone}`}>
      <span className="cw-float-shape cw-float-shape--one" aria-hidden="true" />
      <span className="cw-float-shape cw-float-shape--two" aria-hidden="true" />
      <div className="cw-shell cw-page-hero__inner">
        <div><span className="cw-kicker"><b>{number}</b>{label}</span><h1>{title}</h1><p>{copy}</p></div>
        <div className="cw-page-hero__mini"><SquadMascot compact /></div>
      </div>
    </section>
  );
}

const stories = [
  { tag: "Trong lớp", title: "Một biệt danh không vui", text: "An cười gượng khi cả nhóm gọi bạn bằng cái tên bạn không thích. Nếu là bạn ngồi cạnh, bạn sẽ làm gì?", color: "pink" },
  { tag: "Nhóm chat", title: "Tin nhắn bị chia sẻ", text: "Một ảnh chế về Minh xuất hiện trong nhóm lớp. Minh im lặng và rời nhóm ngay sau đó.", color: "lavender" },
  { tag: "Giờ ra chơi", title: "Chiếc ghế còn trống", text: "Mai nhiều lần bị nhóm bạn bảo rằng bàn đã hết chỗ, dù bên cạnh vẫn còn ghế trống.", color: "mint" },
];

function HomeScreen() {
  const [story, setStory] = useState(0);
  const needs = [
    { href: "/nhan-dien", icon: BookOpen, title: "Mình muốn nhận diện", copy: "Xem 12 dấu hiệu bắt nạt trực tiếp và trực tuyến bằng infographic.", color: "lavender" },
    { href: "/goc-ho-tro", icon: Heart, title: "Mình cần được hỗ trợ", copy: "Tìm người lớn đáng tin cậy và những bước an toàn nên làm ngay.", color: "pink" },
    { href: "/biet-cach-giup-ban", icon: HeartHandshake, title: "Mình muốn giúp một người bạn", copy: "Học cách ở bên bạn mà không khiến cả hai gặp thêm nguy hiểm.", color: "mint" },
  ];
  return (
    <>
      <section className="cw-home-hero">
        <div className="cw-sky-dots" aria-hidden="true" />
        <span className="cw-sticker cw-sticker--kind">Tử tế</span>
        <span className="cw-sticker cw-sticker--brave">Dũng cảm</span>
        <span className="cw-sticker cw-sticker--listen">Lắng nghe</span>
        <div className="cw-shell cw-home-hero__grid">
          <div className="cw-home-hero__copy">
            <span className="cw-kicker"><Sparkles /> Chào mừng đến Biệt đội Lên Tiếng</span>
            <h1>Một tiếng nói nhỏ,<br /><em>một thay đổi lớn!</em></h1>
            <p>“Bạn lên tiếng trước hành vi bắt nạt học đường” — một hành trình dễ thương để chúng mình hiểu, thử và biết tìm ai khi cần giúp đỡ.</p>
            <div className="cw-home-hero__actions"><Link className="cw-button cw-button--primary" href="#hom-nay">Bắt đầu khám phá <ArrowRight /></Link><Link className="cw-button cw-button--soft" href="/goc-ho-tro"><ShieldCheck /> Đến Góc hỗ trợ</Link></div>
          </div>
          <div className="cw-home-hero__visual"><div className="cw-blob" aria-hidden="true" /><SquadMascot /><span className="cw-tiny-note"><Heart /> Cùng xây dựng<br /><b>trường học an toàn</b></span></div>
        </div>
      </section>

      <section className="cw-section cw-shell cw-reveal" id="hom-nay">
        <div className="cw-section-title cw-section-title--center"><span>Hành trình của bạn</span><h2>Hôm nay, bạn cần điều gì?</h2><p>Không cần biết bắt đầu từ đâu. Chọn điều gần với bạn nhất nhé.</p></div>
        <div className="cw-needs">{needs.map((item) => { const Icon = item.icon; return <Link className={`cw-need-card cw-need-card--${item.color}`} href={item.href} key={item.title}><span className="cw-need-card__icon"><Icon /></span><h3>{item.title}</h3><p>{item.copy}</p><span className="cw-card-arrow"><ArrowRight /></span></Link>; })}</div>
      </section>

      <section className="cw-journey-section cw-reveal">
        <div className="cw-shell">
          <div className="cw-section-title cw-section-title--center"><span>Bản đồ kỹ năng</span><h2>Năm trạm, một hành trình an toàn</h2><p>Mỗi trạm chỉ mất vài phút. Bạn có thể bắt đầu ở bất cứ đâu và quay lại bất cứ lúc nào.</p></div>
          <div className="cw-journey-map">
            <Link href="/nhan-dien"><span>01</span><BookOpen /><h3>Nhìn rõ</h3><p>Nhận biết dấu hiệu và ranh giới.</p></Link>
            <Link href="/biet-cach-giup-ban"><span>02</span><HeartHandshake /><h3>Biết giúp bạn</h3><p>Ở bên bạn đúng cách và an toàn.</p></Link>
            <Link href="/luyen-tap-tinh-huong"><span>03</span><Star /><h3>Luyện tập</h3><p>Chọn hành động qua tình huống.</p></Link>
            <Link href="/cam-nang-ban-len-tieng"><span>04</span><BookHeart /><h3>Cẩm nang</h3><p>Ghi nhớ cách lên tiếng từng bước.</p></Link>
            <Link href="/goc-ho-tro"><span>05</span><ShieldCheck /><h3>Góc hỗ trợ</h3><p>Kết nối người lớn đáng tin cậy.</p></Link>
          </div>
          <div className="cw-daily-mission"><div><Sparkles /><span>Nhiệm vụ tử tế hôm nay</span></div><p>Hỏi một người bạn: <strong>“Hôm nay bạn ổn không?”</strong> rồi dành một phút để thật sự lắng nghe.</p><Link href="/luyen-tap-tinh-huong">Bắt đầu luyện tập <ArrowRight /></Link></div>
        </div>
      </section>

      <section className="cw-story-section cw-reveal">
        <div className="cw-shell cw-story-layout">
          <div className="cw-story-intro"><span className="cw-kicker"><BookHeart /> Câu chuyện nhỏ hôm nay</span><h2>Đọc một chút.<br />Nghĩ một chút.<br /><em>Rồi cùng hành động.</em></h2><div className="cw-story-controls"><button onClick={() => setStory((story - 1 + stories.length) % stories.length)} aria-label="Câu chuyện trước"><ArrowLeft /></button><span>{story + 1} / {stories.length}</span><button onClick={() => setStory((story + 1) % stories.length)} aria-label="Câu chuyện tiếp theo"><ArrowRight /></button></div></div>
          <article className={`cw-comic cw-comic--${stories[story].color}`} key={story}>
            <div className="cw-comic__scene"><span className="cw-comic__sun" /><span className="cw-comic__school"><School /></span><span className="cw-comic__cloud"><Cloud /></span><div className="cw-comic__people"><i /><i /><i /></div></div>
            <div className="cw-comic__body"><span>{stories[story].tag}</span><h3>{stories[story].title}</h3><p>{stories[story].text}</p><Link href="/luyen-tap-tinh-huong">Nếu là bạn thì sao? <ArrowRight /></Link></div>
          </article>
        </div>
      </section>

      <section className="cw-section cw-shell"><div className="cw-promise"><div><span className="cw-kicker"><Heart /> Lời nhắn từ Biệt đội</span><h2>Chuyện của bạn xứng đáng được lắng nghe.</h2><p>Bạn không có lỗi khi ai đó làm bạn tổn thương. Tìm người lớn tin cậy là một hành động dũng cảm.</p><Link className="cw-button cw-button--white" href="/goc-ho-tro">Mình muốn tìm người hỗ trợ <ArrowRight /></Link></div><SquadMascot compact /></div></section>
    </>
  );
}

function RecognizeScreen() {
  const [activePoster, setActivePoster] = useState<"direct" | "online" | null>(null);
  const posters = [
    { id: "direct" as const, title: "Bắt nạt trực tiếp", copy: "Nhận biết 6 dấu hiệu thường gặp ở lớp học, hành lang và sân trường.", src: "/assets/nhan-dien-bat-nat-truc-tiep.png" },
    { id: "online" as const, title: "Bắt nạt trực tuyến", copy: "Nhận biết 6 dấu hiệu có thể xuất hiện trong tin nhắn, mạng xã hội và nhóm chat.", src: "/assets/nhan-dien-bat-nat-truc-tuyen.png" },
  ];
  return (
    <>
      <PageHero number="02" label="Nhìn đúng để lên tiếng kịp thời" title="Nhận diện hành vi bắt nạt" copy="Hai infographic dưới đây giúp bạn nhận ra các dấu hiệu trực tiếp và trực tuyến. Chạm vào từng ảnh để xem lớn và đọc rõ hơn." tone="lavender" />
      <section className="cw-section cw-shell cw-reveal">
        <div className="cw-section-title cw-section-title--center"><span>12 dấu hiệu cần lưu ý</span><h2>Chọn một cẩm nang để xem</h2><p>Nếu một hành vi khiến ai đó sợ hãi, tổn thương, bị cô lập hoặc khó tự bảo vệ, hãy tìm người lớn đáng tin cậy.</p></div>
        <div className="cw-poster-grid">{posters.map((poster) => <article className={`cw-poster-card cw-poster-card--${poster.id}`} key={poster.id}><button onClick={() => setActivePoster(poster.id)} aria-label={`Xem lớn: ${poster.title}`}><img src={poster.src} alt={`Infographic 6 dấu hiệu nhận diện ${poster.title.toLowerCase()}`} /></button><div><span>{poster.id === "direct" ? "Ở trường học" : "Trên môi trường số"}</span><h2>{poster.title}</h2><p>{poster.copy}</p><button className="cw-poster-open" onClick={() => setActivePoster(poster.id)}>Xem ảnh lớn</button></div></article>)}</div>
        <div className="cw-recognize-note"><SquadMascot compact /><div><span>Mây nhắc nhỏ</span><h2>Nhận diện đúng – lên tiếng kịp thời</h2><p>Bạn không cần tự kết luận mọi chuyện. Hãy ghi nhớ điều đã xảy ra và kể với giáo viên, cha mẹ hoặc người lớn đáng tin cậy.</p></div><Link className="cw-button cw-button--primary" href="/biet-cach-giup-ban">Học cách giúp bạn</Link></div>
      </section>
      {activePoster && <div className="cw-poster-modal" role="dialog" aria-modal="true" aria-label="Xem infographic nhận diện"><button className="cw-poster-modal__close" onClick={() => setActivePoster(null)} aria-label="Đóng ảnh"><X /></button><img src={posters.find((poster) => poster.id === activePoster)?.src} alt="Infographic nhận diện bắt nạt phóng to" onClick={(event) => event.stopPropagation()} /></div>}
    </>
  );
}

type Challenge = { label: string; scene: string; answers: { text: string; safe: boolean; feedback: string }[] };
const challenges: Challenge[] = [
  { label: "Trong lớp", scene: "Nếu thấy một bạn bị trêu chọc trong lớp, bạn sẽ làm gì?", answers: [
    { text: "Cười theo vì sợ bị chú ý", safe: false, feedback: "Cười theo có thể khiến bạn ấy thấy cô đơn hơn. Bạn có thể không tham gia và tìm người giúp." },
    { text: "Hỏi han bạn và báo người lớn tin cậy", safe: true, feedback: "Đúng hướng rồi! Bạn vừa ở bên người bị tổn thương và đưa sự việc đến người có thể giúp." },
    { text: "Tự mình đánh nhau để bảo vệ bạn", safe: false, feedback: "Ý muốn bảo vệ rất đáng quý, nhưng đánh nhau có thể khiến cả hai gặp nguy hiểm." },
  ]},
  { label: "Nhóm chat", scene: "Một ảnh chế khiến bạn cùng lớp xấu hổ đang bị chia sẻ. Bạn sẽ làm gì?", answers: [
    { text: "Dừng chia sẻ, lưu bằng chứng và hỏi thăm bạn", safe: true, feedback: "Lựa chọn an toàn! Bạn đã ngăn nội dung lan rộng và cho người bạn ấy biết họ không đơn độc." },
    { text: "Chia sẻ riêng cho bạn thân xem", safe: false, feedback: "Chia sẻ riêng vẫn làm nội dung tiếp tục lan truyền. Hãy dừng vòng chia sẻ tại bạn." },
    { text: "Bình luận xúc phạm người đăng", safe: false, feedback: "Tranh cãi gay gắt có thể làm sự việc leo thang. Hãy báo cáo nội dung và tìm người lớn." },
  ]},
  { label: "Giờ ra chơi", scene: "Một bạn thường xuyên bị cả nhóm cố tình bỏ lại một mình. Bạn sẽ làm gì?", answers: [
    { text: "Mời bạn tham gia và hỏi thăm riêng", safe: true, feedback: "Một lời mời chân thành có thể tạo khác biệt. Hãy tiếp tục lắng nghe và cùng bạn tìm hỗ trợ." },
    { text: "Kệ vì đó là chuyện của nhóm khác", safe: false, feedback: "Im lặng có thể khiến bạn ấy cô đơn hơn. Bạn không cần đối đầu, chỉ cần kết nối và tìm hỗ trợ." },
    { text: "Hỏi trước cả lớp vì sao bạn bị ghét", safe: false, feedback: "Hỏi công khai có thể khiến bạn ấy xấu hổ. Hãy chọn một nơi riêng tư và nhẹ nhàng." },
  ]},
];

function PracticeScreen() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [learned, setLearned] = useState<number[]>([]);
  const chosen = answer === null ? null : challenges[step].answers[answer];
  const choose = (index: number) => { setAnswer(index); if (challenges[step].answers[index].safe) setLearned((items) => items.includes(step) ? items : [...items, step]); };
  const next = () => { setStep((step + 1) % challenges.length); setAnswer(null); };
  return (
    <>
      <PageHero number="04" label="Nếu là bạn thì sao?" title="Luyện tập tình huống" copy="Chọn cách ứng xử, xem phản hồi và thử lại nếu muốn. Không có điểm trừ hay xếp hạng — mục tiêu là luyện phản xạ an toàn." tone="pink" />
      <section className="cw-section cw-shell"><div className="cw-challenge-progress"><div><span>Hành trình kỹ năng</span><strong>{learned.length} / {challenges.length} ngôi sao</strong></div><div>{challenges.map((_, index) => <i className={learned.includes(index) ? "is-done" : step === index ? "is-current" : ""} key={index}><Star /></i>)}</div></div>
        {learned.length === challenges.length && <div className="cw-skill-badge" aria-live="polite"><span><Star /></span><div><strong>Huy hiệu “Bạn đồng hành an toàn”</strong><p>Bạn đã luyện đủ ba kỹ năng: không hùa theo, ở bên người bị tổn thương và tìm người lớn hỗ trợ.</p></div></div>}
        <article className="cw-game"><div className="cw-game__art"><span className="cw-game__tag">Tình huống {step + 1}/{challenges.length} · {challenges[step].label}</span><div className="cw-game__scene"><span className="cw-game__window" /><span className="cw-game__desk" /><div className="cw-game__characters"><i /><i /><i /></div><span className="cw-game__bubble">Mình nên làm gì nhỉ?</span></div><SquadMascot compact /></div><div className="cw-game__content"><span className="cw-kicker"><Sparkles /> Chọn một cách ứng xử</span><h2>{challenges[step].scene}</h2><div className="cw-answer-list">{challenges[step].answers.map((item, index) => <button className={answer === index ? (item.safe ? "is-safe" : "is-think") : ""} onClick={() => choose(index)} key={item.text}><span>{String.fromCharCode(65 + index)}</span>{item.text}{answer === index && (item.safe ? <CheckCircle2 /> : <Heart />)}</button>)}</div>{chosen && <div className={`cw-feedback ${chosen.safe ? "cw-feedback--safe" : "cw-feedback--think"}`} aria-live="polite"><strong>{chosen.safe ? "Bạn vừa mở khóa một kỹ năng an toàn!" : "Mình cùng nghĩ thêm một chút nhé"}</strong><p>{chosen.feedback}</p><div><button onClick={() => setAnswer(null)}><RotateCcw /> Chọn lại</button>{chosen.safe && <button onClick={next}>Tình huống tiếp <ArrowRight /></button>}</div></div>}</div></article>
      </section>
    </>
  );
}

function HelpFriendScreen() {
  const [path, setPath] = useState<"direct" | "online">("direct");
  const directSteps = ["Không cười theo hoặc cổ vũ hành vi bắt nạt", "Đến gần và hỏi nhỏ: “Bạn có ổn không?”", "Đưa bạn tới nơi an toàn hoặc người lớn tin cậy", "Kể đúng điều đã thấy, không thêm bớt hoặc lan truyền"];
  const onlineSteps = ["Không thích, bình luận hoặc chuyển tiếp nội dung", "Chụp lại bằng chứng nếu việc đó an toàn", "Nhắn riêng để bạn biết rằng bạn không đơn độc", "Báo cáo nội dung và cùng bạn tìm người lớn hỗ trợ"];
  const steps = path === "direct" ? directSteps : onlineSteps;
  return (
    <>
      <PageHero number="03" label="Ở bên bạn đúng cách" title="Biết cách giúp bạn" copy="Bạn không cần trở thành người hùng hay tự đối đầu. Một người bạn bình tĩnh, biết lắng nghe và tìm đúng người hỗ trợ đã tạo ra khác biệt lớn." tone="mint" />
      <section className="cw-section cw-shell cw-reveal">
        <div className="cw-section-title cw-section-title--center"><span>Công thức 3B</span><h2>Ba việc nhỏ giúp bạn an toàn hơn</h2><p>Hãy ưu tiên sự an toàn của cả bạn và người đang bị bắt nạt.</p></div>
        <div className="cw-help-principles"><article><span><Heart /></span><h3>Bên cạnh</h3><p>Hỏi thăm riêng tư, lắng nghe và cho bạn biết rằng bạn không đơn độc.</p></article><article><span><ShieldCheck /></span><h3>Bảo vệ</h3><p>Rời khỏi nơi nguy hiểm, không dùng bạo lực và không làm sự việc lan rộng.</p></article><article><span><Users /></span><h3>Báo người lớn</h3><p>Cùng bạn tìm giáo viên, cha mẹ hoặc người lớn đáng tin cậy để được hỗ trợ.</p></article></div>
      </section>
      <section className="cw-guide-section"><div className="cw-shell"><div className="cw-section-title"><span>Chọn tình huống</span><h2>Bạn đang giúp bạn ở đâu?</h2></div><div className="cw-guide-tabs"><button className={path === "direct" ? "is-active" : ""} onClick={() => setPath("direct")}><School /> Ở trường</button><button className={path === "online" ? "is-active" : ""} onClick={() => setPath("online")}><Wifi /> Trên mạng</button></div><div className="cw-guide-steps">{steps.map((step, index) => <article key={step}><span>{index + 1}</span><p>{step}</p></article>)}</div><div className="cw-do-dont"><div><strong><CheckCircle2 /> Nên làm</strong><p>Bình tĩnh, hỏi ý kiến của bạn và tìm người có trách nhiệm hỗ trợ.</p></div><div><strong><X /> Không nên làm</strong><p>Đối đầu một mình, trả đũa, quay video hoặc đăng lại câu chuyện của bạn.</p></div></div></div></section>
      <section className="cw-section cw-shell"><div className="cw-next"><span>Đã biết cách giúp bạn?</span><Link className="cw-button cw-button--primary" href="/luyen-tap-tinh-huong">Luyện tập qua tình huống</Link></div></section>
    </>
  );
}

const handbookChapters = [
  { icon: BookOpen, title: "Nhận ra điều đang xảy ra", copy: "Gọi tên hành vi, ghi nhớ thời gian, địa điểm và người liên quan.", color: "lavender" },
  { icon: ShieldCheck, title: "Giữ mình an toàn", copy: "Rời khỏi nơi nguy hiểm, không trả đũa và tìm chỗ có người lớn.", color: "mint" },
  { icon: Clipboard, title: "Lưu điều cần thiết", copy: "Giữ tin nhắn, ảnh chụp màn hình hoặc thông tin nhân chứng nếu an toàn.", color: "yellow" },
  { icon: MessageCircleHeart, title: "Lên tiếng với người lớn", copy: "Kể ngắn gọn chuyện gì đã xảy ra và nói rõ điều bạn đang cần.", color: "pink" },
];

function HandbookScreen() {
  const [openChapter, setOpenChapter] = useState(0);
  return (
    <>
      <PageHero number="05" label="Mang theo khi cần" title="Cẩm nang bạn lên tiếng" copy="Một bộ ghi nhớ ngắn gọn giúp bạn biết nên làm gì trước, trong và sau khi gặp hành vi bắt nạt." tone="lavender" />
      <section className="cw-section cw-shell cw-reveal"><div className="cw-section-title"><span>Bốn trang quan trọng</span><h2>Mở từng thẻ để xem lời nhắc</h2><p>Bạn có thể đọc theo thứ tự hoặc bắt đầu từ điều mình cần nhất lúc này.</p></div><div className="cw-handbook-grid">{handbookChapters.map((chapter, index) => { const Icon = chapter.icon; const active = openChapter === index; return <button className={`cw-handbook-card cw-handbook-card--${chapter.color} ${active ? "is-active" : ""}`} onClick={() => setOpenChapter(index)} key={chapter.title}><span><Icon /></span><small>Trang {index + 1}</small><h3>{chapter.title}</h3><p>{chapter.copy}</p>{active && <em>Hãy làm từng bước, không cần giải quyết mọi chuyện một mình.</em>}</button>; })}</div></section>
      <section className="cw-handbook-script"><div className="cw-shell"><SquadMascot compact listening /><div><span className="cw-kicker"><MessageCircleHeart /> Câu mở lời gợi ý</span><h2>“Em có một chuyện ở trường khiến em không an toàn. Em muốn kể và cần người lớn giúp đỡ.”</h2><p>Nếu người đầu tiên chưa lắng nghe, hãy tiếp tục tìm một người lớn khác mà bạn tin cậy.</p></div></div></section>
      <section className="cw-section cw-shell"><div className="cw-next"><span>Bạn cần người hỗ trợ ngay?</span><Link className="cw-button cw-button--primary" href="/goc-ho-tro">Đến Góc hỗ trợ</Link></div></section>
    </>
  );
}

function SafetyScreen() {
  const [checked, setChecked] = useState<number[]>([]);
  const [journey, setJourney] = useState<"mine" | "friend">("mine");
  const steps = journey === "mine"
    ? ["Rời khỏi nơi đang khiến bạn nguy hiểm", "Tìm một người lớn bạn tin cậy", "Lưu lại bằng chứng nếu việc đó an toàn", "Tiếp tục tìm người khác nếu chưa được lắng nghe"]
    : ["Ở bên bạn tại một nơi an toàn", "Lắng nghe, không trách móc hoặc ép bạn kể", "Cùng bạn tìm một người lớn đáng tin cậy", "Không tự đối đầu nếu có thể gặp nguy hiểm"];
  const chooseJourney = (nextJourney: "mine" | "friend") => {
    setJourney(nextJourney);
    setChecked([]);
  };
  const contacts = [
    { icon: School, title: "Giáo viên chủ nhiệm", copy: "Có thể can thiệp trực tiếp và hỗ trợ bạn ở trường." },
    { icon: HeartHandshake, title: "Tư vấn học đường", copy: "Lắng nghe riêng tư và cùng bạn lập kế hoạch an toàn." },
    { icon: Home, title: "Cha mẹ / người chăm sóc", copy: "Đồng hành và làm việc cùng nhà trường khi cần." },
    { icon: Users, title: "Người lớn bạn tin cậy", copy: "Thầy cô khác, người thân hoặc phụ trách hoạt động." },
  ];
  return (
    <>
      <section className="cw-safety-hero"><div className="cw-shell cw-safety-hero__grid"><div><span className="cw-kicker"><ShieldCheck /> Góc hỗ trợ · Mình ở đây!</span><h1>Em không cần giải quyết<br /><em>chuyện này một mình.</em></h1><p>Nếu bạn đang không an toàn hoặc chưa biết nên tìm ai, hãy bắt đầu từ một bước nhỏ: rời khỏi nơi nguy hiểm và tìm người lớn gần nhất.</p><div className="cw-safety-actions"><a className="cw-call" href="tel:111"><Phone /> Gọi 111 <span>Miễn phí · 24/7</span></a><a className="cw-button cw-button--white" href="https://tongdai111.vn/" target="_blank" rel="noreferrer">Xem thông tin Tổng đài 111</a></div></div><SquadMascot listening /></div></section>
      <section className="cw-section cw-shell"><div className="cw-section-title"><span>Làm gì ngay bây giờ?</span><h2>Chọn hành trình phù hợp với bạn</h2><p>Mỗi hành trình có các bước ngắn, rõ ràng. Chạm vào từng bước khi bạn đã làm được; tiến trình không được lưu lại.</p></div><div className="cw-safety-journeys"><button className={journey === "mine" ? "is-active" : ""} onClick={() => chooseJourney("mine")}><ShieldCheck /><span><strong>Mình đang không an toàn</strong><small>Ưu tiên rời khỏi nguy hiểm và tìm người lớn.</small></span></button><button className={journey === "friend" ? "is-active" : ""} onClick={() => chooseJourney("friend")}><HeartHandshake /><span><strong>Mình muốn giúp một người bạn</strong><small>Ở bên bạn mà không đặt bản thân vào nguy hiểm.</small></span></button></div><div className="cw-safety-steps">{steps.map((step, index) => { const done = checked.includes(index); return <button className={done ? "is-done" : ""} onClick={() => setChecked((items) => done ? items.filter((item) => item !== index) : [...items, index])} key={step}><span>{done ? <Check /> : index + 1}</span><strong>{step}</strong></button>; })}</div>
        <div className="cw-section-title cw-section-title--center cw-contact-title"><span>Vòng tròn an toàn</span><h2>Bạn có thể tìm đến ai?</h2></div><div className="cw-contact-grid">{contacts.map((contact) => { const Icon = contact.icon; return <article key={contact.title}><span><Icon /></span><h3>{contact.title}</h3><p>{contact.copy}</p></article>; })}</div><div className="cw-111-note"><Phone /><div><strong>Tổng đài Quốc gia Bảo vệ Trẻ em 111</strong><p>Tiếp nhận tư vấn và hỗ trợ bảo vệ trẻ em trên toàn quốc, hoạt động miễn phí 24 giờ mỗi ngày.</p></div><a href="tel:111">Gọi ngay 111</a></div>
      </section>
    </>
  );
}

function Footer() {
  return <footer className="cw-footer"><div className="cw-shell cw-footer__grid"><div className="cw-brand"><span className="cw-brand__cloud"><Cloud /></span><span><strong>Bạn ơi, lên tiếng!</strong><small>Cùng xây dựng trường học an toàn.</small></span></div><div><strong>Tên chính thức</strong><p>BẠN LÊN TIẾNG TRƯỚC HÀNH VI BẮT NẠT HỌC ĐƯỜNG</p></div><nav>{navigation.slice(1).map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</nav><p className="cw-footer__note">Nội dung giáo dục cần được nhà trường và người có chuyên môn duyệt trước khi sử dụng chính thức. Website không tiếp nhận phản ánh thật.</p></div></footer>;
}

export function CuteExperience({ screen }: { screen: Screen }) {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".cw-reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [screen]);

  return <div className="cw-root"><a className="cw-skip" href="#cute-main">Đi tới nội dung chính</a><Header screen={screen} /><main id="cute-main">{screen === "home" && <HomeScreen />}{screen === "recognize" && <RecognizeScreen />}{screen === "challenge" && <HelpFriendScreen />}{screen === "voice" && <PracticeScreen />}{screen === "handbook" && <HandbookScreen />}{screen === "safety" && <SafetyScreen />}</main><Footer /><BottomNav screen={screen} /></div>;
}
