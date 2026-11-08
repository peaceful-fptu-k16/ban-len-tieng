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
  Copy,
  Heart,
  HeartHandshake,
  Home,
  LockKeyhole,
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

type Screen = "home" | "recognize" | "challenge" | "voice" | "safety";

const navigation = [
  { href: "/", label: "Trang chủ", short: "Nhà", icon: Home, screen: "home" as Screen },
  { href: "/nhan-dien", label: "Nhận diện", short: "Hiểu", icon: BookOpen, screen: "recognize" as Screen },
  { href: "/thu-thach", label: "Thử thách", short: "Thử", icon: Star, screen: "challenge" as Screen },
  { href: "/goc-len-tieng", label: "Góc lên tiếng", short: "Kể", icon: MessageCircleHeart, screen: "voice" as Screen },
  { href: "/tram-an-toan", label: "Trạm an toàn", short: "Giúp", icon: ShieldCheck, screen: "safety" as Screen },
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
          <Link className="cw-help-button" href="/tram-an-toan"><ShieldCheck /> Mình cần giúp</Link>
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
    { href: "/nhan-dien", icon: BookOpen, title: "Mình muốn tìm hiểu", copy: "Nhận ra dấu hiệu bắt nạt qua truyện tranh và thẻ lật.", color: "lavender" },
    { href: "/goc-len-tieng", icon: Heart, title: "Mình có chuyện khó nói", copy: "Sắp xếp cảm xúc và chuẩn bị lời để kể với người lớn.", color: "pink" },
    { href: "/thu-thach", icon: HeartHandshake, title: "Mình muốn giúp một người bạn", copy: "Thử chọn cách ứng xử an toàn qua những câu chuyện ngắn.", color: "mint" },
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
            <div className="cw-home-hero__actions"><Link className="cw-button cw-button--primary" href="#hom-nay">Bắt đầu khám phá <ArrowRight /></Link><Link className="cw-button cw-button--soft" href="/tram-an-toan"><ShieldCheck /> Đến Trạm an toàn</Link></div>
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
          <div className="cw-section-title cw-section-title--center"><span>Bản đồ kỹ năng</span><h2>Bốn trạm, một hành trình an toàn</h2><p>Mỗi trạm chỉ mất vài phút. Bạn có thể bắt đầu ở bất cứ đâu và quay lại bất cứ lúc nào.</p></div>
          <div className="cw-journey-map">
            <Link href="/nhan-dien"><span>01</span><BookOpen /><h3>Nhìn rõ</h3><p>Nhận biết dấu hiệu và ranh giới.</p></Link>
            <Link href="/thu-thach"><span>02</span><Star /><h3>Thử cách</h3><p>Luyện chọn hành động an toàn.</p></Link>
            <Link href="/goc-len-tieng"><span>03</span><MessageCircleHeart /><h3>Chuẩn bị lời</h3><p>Sắp xếp cảm xúc trước khi kể.</p></Link>
            <Link href="/tram-an-toan"><span>04</span><ShieldCheck /><h3>Tìm đồng đội</h3><p>Kết nối người lớn đáng tin cậy.</p></Link>
          </div>
          <div className="cw-daily-mission"><div><Sparkles /><span>Nhiệm vụ tử tế hôm nay</span></div><p>Hỏi một người bạn: <strong>“Hôm nay bạn ổn không?”</strong> rồi dành một phút để thật sự lắng nghe.</p><Link href="/thu-thach">Nhận thử thách <ArrowRight /></Link></div>
        </div>
      </section>

      <section className="cw-story-section cw-reveal">
        <div className="cw-shell cw-story-layout">
          <div className="cw-story-intro"><span className="cw-kicker"><BookHeart /> Câu chuyện nhỏ hôm nay</span><h2>Đọc một chút.<br />Nghĩ một chút.<br /><em>Rồi cùng hành động.</em></h2><div className="cw-story-controls"><button onClick={() => setStory((story - 1 + stories.length) % stories.length)} aria-label="Câu chuyện trước"><ArrowLeft /></button><span>{story + 1} / {stories.length}</span><button onClick={() => setStory((story + 1) % stories.length)} aria-label="Câu chuyện tiếp theo"><ArrowRight /></button></div></div>
          <article className={`cw-comic cw-comic--${stories[story].color}`} key={story}>
            <div className="cw-comic__scene"><span className="cw-comic__sun" /><span className="cw-comic__school"><School /></span><span className="cw-comic__cloud"><Cloud /></span><div className="cw-comic__people"><i /><i /><i /></div></div>
            <div className="cw-comic__body"><span>{stories[story].tag}</span><h3>{stories[story].title}</h3><p>{stories[story].text}</p><Link href="/thu-thach">Nếu là bạn thì sao? <ArrowRight /></Link></div>
          </article>
        </div>
      </section>

      <section className="cw-section cw-shell"><div className="cw-promise"><div><span className="cw-kicker"><Heart /> Lời nhắn từ Biệt đội</span><h2>Chuyện của bạn xứng đáng được lắng nghe.</h2><p>Bạn không có lỗi khi ai đó làm bạn tổn thương. Tìm người lớn tin cậy là một hành động dũng cảm.</p><Link className="cw-button cw-button--white" href="/goc-len-tieng">Mình muốn chuẩn bị lời để kể <ArrowRight /></Link></div><SquadMascot compact /></div></section>
    </>
  );
}

const recognizeTopics = [
  { icon: MessageCircleHeart, title: "Bằng lời nói", copy: "Chế giễu, gọi biệt danh gây buồn hoặc đe dọa.", color: "pink" },
  { icon: Users, title: "Bằng hành động", copy: "Xô đẩy, làm hỏng đồ hoặc ép buộc một bạn.", color: "yellow" },
  { icon: Heart, title: "Cô lập", copy: "Cố tình loại một bạn khỏi nhóm trong thời gian dài.", color: "mint" },
  { icon: Wifi, title: "Trên mạng", copy: "Đăng, gửi hoặc lan truyền nội dung làm người khác tổn thương.", color: "blue" },
];

function RecognizeScreen() {
  const [openCard, setOpenCard] = useState<number | null>(null);
  const [compare, setCompare] = useState<"joke" | "hurt">("joke");
  const [checkAnswer, setCheckAnswer] = useState<"yes" | "unsure" | null>(null);
  return (
    <>
      <PageHero number="02" label="Hiểu để bảo vệ mình" title="Bắt nạt trông như thế nào?" copy="Mở từng trang của cuốn comic này để nhận ra điều gì là đùa vui và điều gì đang làm một người tổn thương." tone="lavender" />
      <section className="cw-section cw-shell">
        <div className="cw-section-title"><span>4 kiểu thường gặp</span><h2>Chạm vào thẻ để Mây giải thích</h2></div>
        <div className="cw-topic-grid">{recognizeTopics.map((topic, index) => { const Icon = topic.icon; const active = openCard === index; return <button className={`cw-topic cw-topic--${topic.color} ${active ? "is-open" : ""}`} key={topic.title} onClick={() => setOpenCard(active ? null : index)} aria-expanded={active}><span className="cw-topic__icon"><Icon /></span><small>Chủ đề {index + 1}</small><h3>{topic.title}</h3><p>{active ? `${topic.copy} Nếu hành vi lặp lại, cố ý và khiến bạn khó tự bảo vệ, đó có thể là bắt nạt.` : topic.copy}</p><span>{active ? <X /> : <Sparkles />}</span></button>; })}</div>
      </section>

      <section className="cw-compare-section"><div className="cw-shell"><div className="cw-section-title cw-section-title--center"><span>Đùa vui hay làm tổn thương?</span><h2>Cảm xúc của người trong cuộc rất quan trọng</h2></div><div className="cw-compare-tabs"><button className={compare === "joke" ? "is-active" : ""} onClick={() => setCompare("joke")}>Đùa vui</button><button className={compare === "hurt" ? "is-active" : ""} onClick={() => setCompare("hurt")}>Làm tổn thương</button></div><article className={`cw-compare-card cw-compare-card--${compare}`}><div className="cw-compare-face" aria-hidden="true"><span>{compare === "joke" ? "◡" : "︵"}</span></div><div><span className="cw-kicker">Tình huống ở lớp</span><h3>{compare === "joke" ? "Cả hai cùng thấy vui và có thể dừng lại" : "Một bạn đã khó chịu nhưng biệt danh vẫn tiếp tục"}</h3><p>{compare === "joke" ? "Hai người có vị thế ngang nhau, cùng cười thật lòng và tôn trọng khi ai đó nói “dừng lại”." : "An cười gượng, tránh mọi người và đã nhiều lần đề nghị dừng. Đây không còn là chuyện đùa vui."}</p><strong>{compare === "joke" ? "Tôn trọng ranh giới của nhau." : "Hãy hỏi thăm An và báo người lớn tin cậy."}</strong></div></article></div></section>

      <section className="cw-section cw-shell cw-reveal">
        <div className="cw-quick-check"><div><span className="cw-kicker"><Sparkles /> Kiểm tra nhanh</span><h2>Việc này có thể là bắt nạt không?</h2><p>“Một bạn liên tục giấu cặp của Linh dù Linh đã nói dừng lại. Linh sợ đi học và khó tự bảo vệ mình.”</p></div><div className="cw-quick-check__choices"><button className={checkAnswer === "yes" ? "is-active" : ""} onClick={() => setCheckAnswer("yes")}><CheckCircle2 /> Có thể là bắt nạt</button><button className={checkAnswer === "unsure" ? "is-active" : ""} onClick={() => setCheckAnswer("unsure")}><Heart /> Mình chưa chắc</button>{checkAnswer && <p aria-live="polite">{checkAnswer === "yes" ? "Bạn đã nhận ra đủ ba dấu hiệu: cố ý, lặp lại và Linh khó tự bảo vệ." : "Chưa chắc cũng không sao. Khi một bạn đã nói dừng mà hành vi vẫn lặp lại, hãy hỏi thăm và báo người lớn tin cậy."}</p>}</div></div>
      </section>

      <section className="cw-section cw-shell"><div className="cw-mini-guide"><SquadMascot compact /><div><span>Mây nhắc nhỏ</span><h2>Ba câu hỏi để nhận ra</h2><ol><li><b>1</b>Việc này có cố ý làm ai đó buồn hoặc sợ không?</li><li><b>2</b>Nó có lặp lại hoặc dễ tiếp tục không?</li><li><b>3</b>Người bị nhắm tới có khó tự bảo vệ mình không?</li></ol></div></div><div className="cw-next"><span>Đã hiểu dấu hiệu?</span><Link className="cw-button cw-button--primary" href="/thu-thach">Thử một tình huống <ArrowRight /></Link></div></section>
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

function ChallengeScreen() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [learned, setLearned] = useState<number[]>([]);
  const chosen = answer === null ? null : challenges[step].answers[answer];
  const choose = (index: number) => { setAnswer(index); if (challenges[step].answers[index].safe) setLearned((items) => items.includes(step) ? items : [...items, step]); };
  const next = () => { setStep((step + 1) % challenges.length); setAnswer(null); };
  return (
    <>
      <PageHero number="03" label="Nếu là bạn thì sao?" title="Thử thách tình huống" copy="Không có điểm trừ hay xếp hạng. Bạn có thể thử nhiều cách và khám phá lựa chọn nào giúp mọi người an toàn hơn." tone="pink" />
      <section className="cw-section cw-shell"><div className="cw-challenge-progress"><div><span>Hành trình kỹ năng</span><strong>{learned.length} / {challenges.length} ngôi sao</strong></div><div>{challenges.map((_, index) => <i className={learned.includes(index) ? "is-done" : step === index ? "is-current" : ""} key={index}><Star /></i>)}</div></div>
        {learned.length === challenges.length && <div className="cw-skill-badge" aria-live="polite"><span><Star /></span><div><strong>Huy hiệu “Bạn đồng hành an toàn”</strong><p>Bạn đã luyện đủ ba kỹ năng: không hùa theo, ở bên người bị tổn thương và tìm người lớn hỗ trợ.</p></div></div>}
        <article className="cw-game"><div className="cw-game__art"><span className="cw-game__tag">Tình huống {step + 1}/{challenges.length} · {challenges[step].label}</span><div className="cw-game__scene"><span className="cw-game__window" /><span className="cw-game__desk" /><div className="cw-game__characters"><i /><i /><i /></div><span className="cw-game__bubble">Mình nên làm gì nhỉ?</span></div><SquadMascot compact /></div><div className="cw-game__content"><span className="cw-kicker"><Sparkles /> Chọn một cách ứng xử</span><h2>{challenges[step].scene}</h2><div className="cw-answer-list">{challenges[step].answers.map((item, index) => <button className={answer === index ? (item.safe ? "is-safe" : "is-think") : ""} onClick={() => choose(index)} key={item.text}><span>{String.fromCharCode(65 + index)}</span>{item.text}{answer === index && (item.safe ? <CheckCircle2 /> : <Heart />)}</button>)}</div>{chosen && <div className={`cw-feedback ${chosen.safe ? "cw-feedback--safe" : "cw-feedback--think"}`} aria-live="polite"><strong>{chosen.safe ? "Bạn vừa mở khóa một kỹ năng an toàn!" : "Mình cùng nghĩ thêm một chút nhé"}</strong><p>{chosen.feedback}</p><div><button onClick={() => setAnswer(null)}><RotateCcw /> Chọn lại</button>{chosen.safe && <button onClick={next}>Tình huống tiếp <ArrowRight /></button>}</div></div>}</div></article>
      </section>
    </>
  );
}

const emotions = ["Bối rối", "Buồn", "Lo lắng", "Tức giận", "Không chắc"];

function VoiceScreen() {
  const [mode, setMode] = useState<"mine" | "witness">("mine");
  const [emotion, setEmotion] = useState("Bối rối");
  const [story, setStory] = useState("");
  const [copied, setCopied] = useState(false);
  const script = mode === "mine" ? `Con/em đang cảm thấy ${emotion.toLowerCase()} vì một chuyện xảy ra ở trường. Con/em muốn kể và cần người lớn giúp đỡ.` : `Con/em đã chứng kiến một chuyện ở trường khiến con/em cảm thấy ${emotion.toLowerCase()}. Con/em lo cho một người bạn và cần người lớn giúp đỡ.`;
  const copy = async () => { try { await navigator.clipboard.writeText(script); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); } };
  return (
    <>
      <PageHero number="04" label="Điều mình muốn nói" title="Góc lên tiếng" copy="Một góc nhật ký nhẹ nhàng để bạn sắp xếp cảm xúc và chuẩn bị cách mở lời. Nội dung bạn gõ ở đây không được gửi hoặc lưu lại." tone="mint" />
      <section className="cw-section cw-shell"><div className="cw-voice-how"><div><span>1</span><strong>Chọn câu chuyện</strong><p>Chuyện của bạn hoặc điều bạn chứng kiến.</p></div><div><span>2</span><strong>Gọi tên cảm xúc</strong><p>Không có cảm xúc nào là “sai”.</p></div><div><span>3</span><strong>Chuẩn bị mở lời</strong><p>Sao chép câu gợi ý để kể với người lớn.</p></div></div><div className="cw-privacy-note"><LockKeyhole /><div><strong>Góc riêng tư trong phiên hiện tại</strong><span>Website không lưu câu chuyện bạn nhập và không có ai nhận được nội dung này.</span></div></div>
        <div className="cw-journal"><div className="cw-journal__spiral" aria-hidden="true">{Array.from({length: 10}).map((_, i) => <i key={i} />)}</div><div className="cw-journal__content"><div className="cw-journal__head"><div><span>Nhật ký của mình</span><h2>Mình muốn kể...</h2></div><SquadMascot compact listening /></div><div className="cw-mode"><button className={mode === "mine" ? "is-active" : ""} onClick={() => setMode("mine")}><Heart /> Chuyện của mình</button><button className={mode === "witness" ? "is-active" : ""} onClick={() => setMode("witness")}><Users /> Chuyện mình chứng kiến</button></div><label className="cw-label">Bây giờ bạn đang cảm thấy thế nào?</label><div className="cw-emotions">{emotions.map((item) => <button className={emotion === item ? "is-active" : ""} onClick={() => setEmotion(item)} key={item}>{item}</button>)}</div><label className="cw-label" htmlFor="voice-story">Bạn có thể ghi lại vài điều đang nghĩ</label><textarea id="voice-story" value={story} onChange={(event) => setStory(event.target.value)} maxLength={600} placeholder="Chuyện đã xảy ra như thế nào? Bạn đang mong điều gì xảy ra tiếp theo?" /><div className="cw-word-count">{story.length} / 600 · chỉ hiển thị trên thiết bị của bạn trong lúc này</div><div className="cw-script"><span><MessageCircleHeart /> Gợi ý mở lời</span><p>“{script}”</p><button onClick={copy}>{copied ? <Check /> : <Copy />}{copied ? "Đã sao chép" : "Sao chép câu gợi ý"}</button></div></div></div>
        <div className="cw-voice-next"><div><span>Đã sẵn sàng kể với ai đó?</span><h2>Chọn một người lớn khiến bạn cảm thấy an toàn.</h2></div><Link className="cw-button cw-button--primary" href="/tram-an-toan">Đến Trạm an toàn <ArrowRight /></Link></div>
      </section>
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
      <section className="cw-safety-hero"><div className="cw-shell cw-safety-hero__grid"><div><span className="cw-kicker"><ShieldCheck /> Trạm an toàn · Tớ ở đây!</span><h1>Bạn có đang cảm thấy<br /><em>không an toàn không?</em></h1><p>Nếu câu trả lời là “có” hoặc “mình không chắc”, hãy ưu tiên rời khỏi nơi nguy hiểm và tìm người lớn gần nhất.</p><div className="cw-safety-actions"><a className="cw-call" href="tel:111"><Phone /> Gọi 111 <span>Miễn phí · 24/7</span></a><a className="cw-button cw-button--white" href="https://tongdai111.vn/" target="_blank" rel="noreferrer">Xem Tổng đài 111 <ArrowRight /></a></div></div><SquadMascot listening /></div></section>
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

  return <div className="cw-root"><a className="cw-skip" href="#cute-main">Đi tới nội dung chính</a><Header screen={screen} /><main id="cute-main">{screen === "home" && <HomeScreen />}{screen === "recognize" && <RecognizeScreen />}{screen === "challenge" && <ChallengeScreen />}{screen === "voice" && <VoiceScreen />}{screen === "safety" && <SafetyScreen />}</main><Footer /><BottomNav screen={screen} /></div>;
}
