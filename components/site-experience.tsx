"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Copy,
  Eye,
  HeartHandshake,
  HelpCircle,
  Home,
  Lightbulb,
  Menu,
  MessageCircle,
  MousePointerClick,
  RotateCcw,
  School,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

type Screen = "home" | "recognition" | "safety" | "scenarios" | "support";

const navItems = [
  { href: "/nhan-dien", label: "Nhận diện", screen: "recognition" as Screen },
  { href: "/ung-xu-an-toan", label: "Ứng xử an toàn", screen: "safety" as Screen },
  { href: "/tinh-huong", label: "Tình huống", screen: "scenarios" as Screen },
];

const quickCards = [
  {
    href: "/nhan-dien",
    icon: Search,
    index: "01",
    title: "Nhận diện bắt nạt",
    copy: "Phân biệt bắt nạt trực tiếp, trực tuyến và mâu thuẫn thông thường.",
    color: "blue",
  },
  {
    href: "/ung-xu-an-toan",
    icon: ShieldCheck,
    index: "02",
    title: "Ứng xử an toàn",
    copy: "Biết từng bước nên làm khi em hoặc một người bạn cần giúp đỡ.",
    color: "green",
  },
  {
    href: "/tinh-huong",
    icon: BookOpen,
    index: "03",
    title: "Luyện tập tình huống",
    copy: "Thử lựa chọn cách ứng xử và nhận phản hồi nhẹ nhàng từ Bara.",
    color: "yellow",
  },
  {
    href: "/tim-ho-tro",
    icon: HeartHandshake,
    index: "04",
    title: "Tìm người hỗ trợ",
    copy: "Chuẩn bị điều cần nói và tìm một người lớn em tin cậy.",
    color: "coral",
  },
];

function Mascot({ mood = "wave", compact = false }: { mood?: string; compact?: boolean }) {
  return (
    <div className={`mascot ${compact ? "mascot--compact" : ""}`} data-mood={mood}>
      <div className="mascot__halo" aria-hidden="true" />
      {/* Generated specifically for this project with ImageGen. */}
      <img src="/assets/bara-mascot.png" alt="Bara, bạn capybara đeo huy hiệu bảo vệ đang vẫy tay" />
      <span className="mascot__spark mascot__spark--one" aria-hidden="true">✦</span>
      <span className="mascot__spark mascot__spark--two" aria-hidden="true">✦</span>
    </div>
  );
}

function Header({ screen }: { screen: Screen }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="Về trang chủ">
          <span className="brand__mark"><ShieldCheck size={21} strokeWidth={2.7} /></span>
          <span><strong>BẠN LÊN TIẾNG</strong><small>Trường học an toàn</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <Link className={screen === item.screen ? "is-active" : ""} href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="support-pill desktop-support" href="/tim-ho-tro">
          <HeartHandshake size={18} /> Tìm hỗ trợ
        </Link>
        <button className="menu-button" aria-expanded={open} aria-label="Mở menu" onClick={() => setOpen(true)}>
          <Menu />
        </button>
      </div>
      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu điều hướng">
          <div className="mobile-menu__top">
            <span className="brand"><span className="brand__mark"><ShieldCheck /></span><strong>BẠN LÊN TIẾNG</strong></span>
            <button className="menu-button" aria-label="Đóng menu" onClick={() => setOpen(false)}><X /></button>
          </div>
          <nav>
            <Link href="/" onClick={() => setOpen(false)}><Home /> Trang chủ</Link>
            {navItems.map((item) => (
              <Link href={item.href} key={item.href} onClick={() => setOpen(false)}><ChevronRight /> {item.label}</Link>
            ))}
            <Link className="mobile-menu__support" href="/tim-ho-tro" onClick={() => setOpen(false)}><HeartHandshake /> Tìm hỗ trợ ngay</Link>
          </nav>
          <Mascot compact />
        </div>
      )}
    </header>
  );
}

function PageIntro({ eyebrow, title, copy, icon }: { eyebrow: string; title: string; copy: string; icon: React.ReactNode }) {
  return (
    <section className="page-intro">
      <div className="shell page-intro__grid">
        <div>
          <span className="eyebrow"><span>{icon}</span>{eyebrow}</span>
          <h1>{title}</h1>
          <p>{copy}</p>
        </div>
        <div className="page-intro__doodle" aria-hidden="true">
          <span>✦</span><span>○</span><span>↗</span>
        </div>
      </div>
    </section>
  );
}

function HomeScreen() {
  return (
    <>
      <section className="hero">
        <div className="hero__blob hero__blob--one" aria-hidden="true" />
        <div className="hero__blob hero__blob--two" aria-hidden="true" />
        <div className="shell hero__grid">
          <div className="hero__copy">
            <span className="hero__edition">Chiến dịch học đường / 2026</span>
            <h1><span>Bạn lên tiếng</span> trước hành vi<br />bắt nạt học đường</h1>
            <p className="hero__lead">Nhận ra điều không ổn. Chọn một hành động an toàn. Tìm đúng người để cùng giải quyết.</p>
            <div className="hero__actions">
              <Link className="button button--primary" href="/nhan-dien">Khám phá cách lên tiếng <ArrowRight /></Link>
              <Link className="button button--ghost" href="/tim-ho-tro"><HeartHandshake /> Em cần hỗ trợ</Link>
            </div>
            <div className="hero__route" aria-label="Ba bước sử dụng website">
              <span><b>01</b> Nhận ra</span>
              <i aria-hidden="true" />
              <span><b>02</b> Hành động</span>
              <i aria-hidden="true" />
              <span><b>03</b> Kết nối</span>
            </div>
          </div>
          <div className="hero__visual">
            <div className="speech-card speech-card--top"><span>Xin chào, mình là Bara!</span><small>Mình sẽ đồng hành cùng bạn.</small></div>
            <Mascot />
            <div className="speech-card speech-card--bottom"><ShieldCheck /><span><strong>Bình tĩnh</strong><small>Luôn có cách an toàn</small></span></div>
            <span className="sticker sticker--kind">DŨNG CẢM ✦</span>
          </div>
        </div>
        <a className="scroll-hint" href="#bat-dau"><span>Cuộn để bắt đầu</span><span className="scroll-hint__mouse">↓</span></a>
      </section>

      <section className="section shell" id="bat-dau">
        <div className="section-heading">
          <span className="section-index">01 / KHÁM PHÁ</span>
          <h2>Một nơi an toàn bắt đầu<br />từ điều em chọn làm tiếp theo.</h2>
          <p>Bốn lối đi ngắn, rõ ràng — từ nhận biết vấn đề đến tìm được một người sẵn sàng lắng nghe.</p>
        </div>
        <div className="quick-grid">
          {quickCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link className={`quick-card quick-card--${card.color}`} href={card.href} key={card.href}>
                <span className="quick-card__index">{card.index}</span>
                <span className="quick-card__icon"><Icon /></span>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
                <span className="quick-card__link">Khám phá <ArrowRight size={18} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="memory-section">
        <div className="shell memory-grid">
          <div className="memory-title">
            <span className="section-index">02 / LUÔN NHỚ</span>
            <h2>Ba điều quan trọng hơn mọi lời khuyên khác.</h2>
            <p>Khi mọi thứ trở nên rối, hãy quay về ba điểm tựa đơn giản này.</p>
          </div>
          <div className="notes-stack">
            <article className="note note--blue"><span>01</span><h3>Không phải lỗi của em</h3><p>Không ai đáng bị làm tổn thương hay chế giễu.</p></article>
            <article className="note note--yellow"><span>02</span><h3>Đừng đối mặt một mình</h3><p>Rời khỏi nơi nguy hiểm và ở gần người an toàn.</p></article>
            <article className="note note--green"><span>03</span><h3>Hãy kể cho người lớn</h3><p>Nói ra là một hành động dũng cảm, không phải mách lẻo.</p></article>
          </div>
        </div>
      </section>

      <section className="shell home-cta">
        <div><span className="section-index section-index--light">03 / BƯỚC TIẾP THEO</span><h2>Em không cần giải quyết chuyện này một mình.</h2></div>
        <Link className="button button--light" href="/tim-ho-tro">Tìm người lớn đáng tin cậy <ArrowRight /></Link>
      </section>
    </>
  );
}

const recognitionData = {
  direct: {
    label: "Bắt nạt trực tiếp",
    icon: Users,
    copy: "Xảy ra trực tiếp tại lớp học, sân trường hoặc trên đường đi học.",
    signs: ["Xô đẩy, đánh hoặc làm hỏng đồ", "Chế giễu, đặt biệt danh gây tổn thương", "Cố tình cô lập một bạn khỏi nhóm"],
    example: "Một nhóm bạn liên tục giấu cặp của Minh và cười khi Minh lo lắng.",
  },
  online: {
    label: "Bắt nạt trực tuyến",
    icon: Wifi,
    copy: "Xảy ra qua nhóm chat, mạng xã hội, trò chơi hoặc nền tảng trực tuyến.",
    signs: ["Đăng hoặc chia sẻ nội dung làm nhục", "Loại một bạn khỏi nhóm chat có chủ đích", "Dùng tài khoản giả để đe dọa, xúc phạm"],
    example: "Một ảnh chế về Lan bị gửi đi nhiều lần dù Lan đã yêu cầu dừng lại.",
  },
};

function RecognitionScreen() {
  const [tab, setTab] = useState<keyof typeof recognitionData>("direct");
  const [flipped, setFlipped] = useState<number[]>([]);
  const item = recognitionData[tab];
  const Icon = item.icon;
  const quiz = [
    { q: "Hai bạn tranh luận một lần rồi cùng xin lỗi.", a: "Chưa hẳn là bắt nạt", d: "Đây có thể là mâu thuẫn thông thường nếu không lặp lại và hai bên có vị thế tương đương." },
    { q: "Một nhóm liên tục loại một bạn khỏi bàn ăn và chế giễu bạn ấy.", a: "Có dấu hiệu bắt nạt", d: "Hành vi lặp lại, cố ý gây tổn thương và có chênh lệch sức mạnh nhóm." },
    { q: "Ai đó dùng tài khoản giả để gửi lời đe dọa nhiều ngày.", a: "Có dấu hiệu bắt nạt", d: "Đây là bắt nạt trực tuyến. Hãy lưu bằng chứng và báo người lớn đáng tin cậy." },
  ];
  return (
    <>
      <PageIntro eyebrow="Màn hình 02 • Nhận diện" title="Nhìn rõ để lên tiếng đúng lúc" copy="Không phải mọi mâu thuẫn đều là bắt nạt. Hãy cùng Bara nhận biết các dấu hiệu quan trọng." icon={<Eye size={17} />} />
      <section className="section shell recognition-layout">
        <div className="recognition-tabs" role="tablist" aria-label="Loại bắt nạt">
          {(Object.keys(recognitionData) as Array<keyof typeof recognitionData>).map((key) => {
            const TabIcon = recognitionData[key].icon;
            return <button key={key} role="tab" aria-selected={tab === key} className={tab === key ? "is-active" : ""} onClick={() => setTab(key)}><TabIcon />{recognitionData[key].label}</button>;
          })}
        </div>
        <div className="recognition-panel">
          <div className="recognition-panel__main">
            <span className="panel-icon"><Icon /></span><h2>{item.label}</h2><p>{item.copy}</p>
            <h3>Dấu hiệu dễ nhận biết</h3>
            <ul className="check-list">{item.signs.map((sign) => <li key={sign}><CheckCircle2 />{sign}</li>)}</ul>
          </div>
          <aside className="example-card"><span>Ví dụ gần gũi</span><p>“{item.example}”</p><small>Hãy chú ý: hành vi có lặp lại và khiến bạn ấy cảm thấy không an toàn không?</small></aside>
        </div>
      </section>

      <section className="three-signs">
        <div className="shell"><div className="section-heading section-heading--center"><span className="eyebrow"><ShieldCheck size={16} /> Công thức ghi nhớ</span><h2>3 dấu hiệu cốt lõi</h2></div>
          <div className="signs-grid">
            <article><span>1</span><strong>Cố ý</strong><p>Hành vi nhằm làm người khác tổn thương hoặc xấu hổ.</p></article>
            <b aria-hidden="true">＋</b>
            <article><span>2</span><strong>Lặp lại</strong><p>Xảy ra nhiều lần hoặc có nguy cơ tiếp tục xảy ra.</p></article>
            <b aria-hidden="true">＋</b>
            <article><span>3</span><strong>Chênh lệch</strong><p>Một bên khó tự bảo vệ mình vì sức mạnh, số đông hoặc vị thế.</p></article>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading"><span className="eyebrow"><HelpCircle size={16} /> Thử nhận diện</span><h2>Đây có phải bắt nạt không?</h2><p>Chạm vào từng thẻ để lật và xem cách Bara giải thích.</p></div>
        <div className="flip-grid">
          {quiz.map((card, index) => {
            const isFlipped = flipped.includes(index);
            return <button className={`flip-card ${isFlipped ? "is-flipped" : ""}`} key={card.q} onClick={() => setFlipped((current) => current.includes(index) ? current.filter((i) => i !== index) : [...current, index])} aria-pressed={isFlipped}>
              <span className="flip-card__num">Tình huống {String(index + 1).padStart(2, "0")}</span>
              {!isFlipped ? <><strong>{card.q}</strong><span className="flip-card__hint"><MousePointerClick /> Chạm để xem</span></> : <><span className="flip-card__answer">{card.a}</span><strong>{card.d}</strong><span className="flip-card__hint"><RotateCcw /> Lật lại</span></>}
            </button>;
          })}
        </div>
        <div className="next-card"><div><span>Tiếp theo</span><h3>Nếu em chứng kiến, em nên làm gì?</h3></div><Link className="button button--primary" href="/ung-xu-an-toan">Xem hướng dẫn <ArrowRight /></Link></div>
      </section>
    </>
  );
}

const guides = {
  target: {
    label: "Em đang bị bắt nạt",
    intro: "Em không có lỗi. Việc đầu tiên là đến nơi an toàn và tìm người có thể giúp.",
    steps: ["Rời khỏi nơi nguy hiểm và ở gần người an toàn", "Không đáp trả bằng bạo lực hoặc lời xúc phạm", "Lưu bằng chứng nếu việc đó an toàn", "Kể rõ sự việc cho người lớn đáng tin cậy", "Tiếp tục tìm người khác nếu chưa được lắng nghe"],
    do: ["Nói rõ: “Em cần thầy/cô giúp đỡ”", "Giữ lại tin nhắn hoặc ảnh chụp màn hình"],
    avoid: ["Tự mình hẹn gặp để giải quyết", "Xóa hết bằng chứng vì xấu hổ"],
  },
  witness: {
    label: "Em chứng kiến trực tiếp",
    intro: "Sự hiện diện của em có thể tạo khác biệt, nhưng em không cần đặt mình vào nguy hiểm.",
    steps: ["Đánh giá tình huống và gọi người lớn nếu có nguy hiểm", "Không cổ vũ, quay phim hoặc chia sẻ", "Nếu an toàn, rủ bạn bị bắt nạt rời đi cùng", "Hỏi thăm bạn ở nơi riêng tư", "Cùng bạn báo cho giáo viên hoặc người lớn"],
    do: ["Nói: “Đi cùng mình nhé”", "Tìm thêm một người bạn biết hỗ trợ"],
    avoid: ["Lao vào can ngăn khi có vũ khí hoặc đánh nhau", "Đăng clip với lý do ‘để mọi người biết’"],
  },
  online: {
    label: "Em chứng kiến trực tuyến",
    intro: "Đừng tiếp tay bằng lượt chia sẻ. Hãy lưu bằng chứng và hỗ trợ bạn một cách riêng tư.",
    steps: ["Không thích, bình luận hoặc chia sẻ nội dung gây hại", "Chụp màn hình, lưu đường dẫn và thời gian", "Báo cáo nội dung trên nền tảng", "Nhắn riêng để hỏi thăm người bị nhắm tới", "Báo người lớn đáng tin cậy"],
    do: ["Nhắn: “Mình thấy chuyện đó, bạn ổn không?”", "Báo cáo tài khoản hoặc bài đăng"],
    avoid: ["Tranh cãi dài với người đăng", "Chuyển tiếp nội dung cho nhóm khác"],
  },
};

function SafetyScreen() {
  const [role, setRole] = useState<keyof typeof guides>("target");
  const guide = guides[role];
  return (
    <>
      <PageIntro eyebrow="Màn hình 03 • Ứng xử an toàn" title="Bình tĩnh. An toàn. Tìm người giúp." copy="Mỗi tình huống cần một cách ứng xử khác nhau. Trước tiên, hãy chọn điều gần với em nhất." icon={<ShieldCheck size={17} />} />
      <section className="section shell">
        <div className="role-picker">
          <span>Em đang ở trong tình huống nào?</span>
          <div>
            {(Object.keys(guides) as Array<keyof typeof guides>).map((key, index) => <button className={role === key ? "is-active" : ""} key={key} onClick={() => setRole(key)}><span>{index + 1}</span>{guides[key].label}</button>)}
          </div>
        </div>
        <div className="guide-intro"><Mascot compact /><div><span>Bara nhắc nhỏ</span><p>{guide.intro}</p></div></div>
        <div className="timeline-wrap">
          <div className="section-heading"><span className="eyebrow"><ClipboardCheck size={16} /> 5 bước an toàn</span><h2>Làm từng bước, không cần vội</h2></div>
          <ol className="timeline">
            {guide.steps.map((step, index) => <li key={step} style={{ "--delay": `${index * 90}ms` } as React.CSSProperties}><span>{index + 1}</span><div><small>Bước {String(index + 1).padStart(2, "0")}</small><strong>{step}</strong></div></li>)}
          </ol>
        </div>
        <div className="do-dont-grid">
          <article className="do-card"><h3><CheckCircle2 /> Nên làm</h3><ul>{guide.do.map((item) => <li key={item}><Check />{item}</li>)}</ul></article>
          <article className="dont-card"><h3><X /> Cần tránh</h3><ul>{guide.avoid.map((item) => <li key={item}><X />{item}</li>)}</ul></article>
        </div>
        <div className="support-strip"><AlertTriangle /><div><strong>Nếu có nguy hiểm ngay lúc này</strong><span>Rời khỏi khu vực, đến nơi đông người và tìm người lớn gần nhất.</span></div><Link href="/tim-ho-tro">Tìm hỗ trợ <ArrowRight /></Link></div>
      </section>
    </>
  );
}

type Scenario = { id: number; category: string; tag: string; title: string; context: string; options: { text: string; safe: boolean; feedback: string }[] };
const scenarios: Scenario[] = [
  { id: 1, category: "Trực tuyến", tag: "Nhóm chat", title: "Tin nhắn chế giễu trong nhóm lớp", context: "Một bạn trong lớp liên tục bị chế giễu bằng tin nhắn và ảnh chế. Em chứng kiến sự việc. Em sẽ làm gì?", options: [
    { text: "Chia sẻ lại để nhiều bạn cùng biết", safe: false, feedback: "Chia sẻ tiếp có thể khiến tổn thương lan rộng. Hãy dừng vòng chia sẻ và lưu bằng chứng." },
    { text: "Hỏi thăm bạn và báo người lớn đáng tin cậy", safe: true, feedback: "Tuyệt vời! Em vừa hỗ trợ bạn mà không làm tình huống căng thẳng hơn." },
    { text: "Tranh cãi gay gắt với người đăng", safe: false, feedback: "Ý định bảo vệ bạn rất đáng quý, nhưng tranh cãi có thể làm tình hình leo thang." },
  ]},
  { id: 2, category: "Trong lớp", tag: "Đồ dùng", title: "Chiếc cặp bị giấu nhiều lần", context: "Một nhóm bạn thường xuyên giấu cặp của Nam và cười khi Nam lo lắng. Em đang ngồi gần đó. Em sẽ làm gì?", options: [
    { text: "Rủ Nam đi cùng và báo giáo viên", safe: true, feedback: "Đây là lựa chọn an toàn: đưa bạn ra khỏi tình huống và tìm người có trách nhiệm." },
    { text: "Cười theo để nhóm không quay sang mình", safe: false, feedback: "Điều này vô tình tiếp sức cho hành vi bắt nạt. Em có thể không tham gia và tìm người giúp." },
    { text: "Giấu lại đồ của nhóm kia để trả đũa", safe: false, feedback: "Trả đũa dễ khiến sự việc nghiêm trọng hơn và không giúp Nam cảm thấy an toàn." },
  ]},
  { id: 3, category: "Cô lập", tag: "Giờ nghỉ", title: "Một bạn luôn bị bỏ lại", context: "Trong nhiều tuần, Mai bị cả nhóm cố tình không cho tham gia hoạt động giờ nghỉ. Mai thường ngồi một mình. Em sẽ làm gì?", options: [
    { text: "Mời Mai tham gia và hỏi xem bạn có muốn chia sẻ", safe: true, feedback: "Một lời mời chân thành có thể giúp Mai bớt cô độc. Sau đó, hãy cùng bạn tìm người lớn." },
    { text: "Kệ vì đó là chuyện của nhóm khác", safe: false, feedback: "Im lặng có thể khiến Mai thấy mình đơn độc hơn. Em không cần đối đầu, chỉ cần kết nối và tìm hỗ trợ." },
    { text: "Hỏi Mai trước mặt cả lớp vì sao bị ghét", safe: false, feedback: "Câu hỏi công khai có thể làm Mai xấu hổ. Hãy hỏi thăm riêng tư và nhẹ nhàng." },
  ]},
];

function ScenariosScreen() {
  const [filter, setFilter] = useState("Tất cả");
  const [activeId, setActiveId] = useState(1);
  const [choice, setChoice] = useState<number | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);
  const categories = ["Tất cả", "Trực tuyến", "Trong lớp", "Cô lập"];
  const visible = useMemo(() => filter === "Tất cả" ? scenarios : scenarios.filter((item) => item.category === filter), [filter]);
  const active = visible.find((item) => item.id === activeId) ?? visible[0];
  const selected = choice === null ? null : active.options[choice];
  const selectOption = (index: number) => {
    setChoice(index);
    if (active.options[index].safe) setCompleted((current) => current.includes(active.id) ? current : [...current, active.id]);
  };
  return (
    <>
      <PageIntro eyebrow="Màn hình 04 • Thư viện tình huống" title="Luyện cách chọn hành động an toàn" copy="Đây là không gian luyện tập. Em có thể thử, xem giải thích và chọn lại — không ai chấm điểm em." icon={<BookOpen size={17} />} />
      <section className="section shell scenario-section">
        <div className="skill-bar"><div><span><Star /> Kỹ năng an toàn</span><strong>{completed.length * 25} điểm</strong></div><div className="skill-track"><span style={{ width: `${Math.min(100, completed.length * 25)}%` }} /></div><small>Mỗi lựa chọn an toàn giúp Bara sáng thêm một ngôi sao.</small></div>
        <div className="filters" aria-label="Lọc tình huống">{categories.map((category) => <button className={filter === category ? "is-active" : ""} key={category} onClick={() => { setFilter(category); setChoice(null); }}>{category}</button>)}</div>
        <div className="scenario-layout">
          <aside className="scenario-list">
            {visible.map((item) => <button key={item.id} className={active.id === item.id ? "is-active" : ""} onClick={() => { setActiveId(item.id); setChoice(null); }}><span>{String(item.id).padStart(2, "0")}</span><div><small>{item.category}</small><strong>{item.title}</strong></div>{completed.includes(item.id) && <CheckCircle2 />}</button>)}
          </aside>
          <article className={`scenario-card ${selected && !selected.safe ? "scenario-card--nudge" : ""}`}>
            <div className="scenario-card__top"><span>{active.tag}</span><span>Tình huống mẫu {String(active.id).padStart(2, "0")}</span></div>
            <h2>{active.context}</h2>
            <p>Hãy chọn cách ứng xử em cho là phù hợp nhất.</p>
            <div className="option-list">
              {active.options.map((option, index) => <button key={option.text} className={choice === index ? (option.safe ? "is-safe" : "is-nudge") : ""} onClick={() => selectOption(index)}><span>{String.fromCharCode(65 + index)}</span>{option.text}{choice === index && (option.safe ? <CheckCircle2 /> : <HelpCircle />)}</button>)}
            </div>
            {selected && <div className={`feedback ${selected.safe ? "feedback--safe" : "feedback--nudge"}`} aria-live="polite"><Mascot compact mood={selected.safe ? "celebrate" : "think"} /><div><strong>{selected.safe ? "Lựa chọn an toàn!" : "Mình cùng nghĩ thêm nhé"}</strong><p>{selected.feedback}</p><div className="feedback__actions"><button onClick={() => setChoice(null)}><RotateCcw /> Thử lại</button><Link href="/ung-xu-an-toan">Xem hướng dẫn</Link></div></div>{selected.safe && <span className="mini-confetti" aria-hidden="true">✦ · ✦ · ✦</span>}</div>}
          </article>
        </div>
        <div className="scenario-note"><ShieldCheck /><span><strong>Điểm số chỉ để động viên.</strong> Website không lưu kết quả, không xếp hạng và không yêu cầu đăng nhập.</span></div>
      </section>
    </>
  );
}

const openingLines = [
  "Em muốn kể một chuyện khiến em cảm thấy không an toàn ở trường.",
  "Em đang lo cho một người bạn và cần người lớn giúp đỡ.",
  "Chuyện này đã xảy ra nhiều lần. Em có thể kể cho thầy/cô nghe không?",
];

function SupportScreen() {
  const [copied, setCopied] = useState<number | null>(null);
  const copyLine = async (line: string, index: number) => {
    try { await navigator.clipboard.writeText(line); setCopied(index); setTimeout(() => setCopied(null), 1800); } catch { setCopied(null); }
  };
  const contacts = [
    { icon: School, title: "Giáo viên chủ nhiệm", copy: "Người hiểu lớp học và có thể can thiệp trực tiếp." },
    { icon: HeartHandshake, title: "Tư vấn học đường", copy: "Nơi lắng nghe riêng tư và hỗ trợ em lập kế hoạch an toàn." },
    { icon: Home, title: "Cha mẹ / người chăm sóc", copy: "Người có thể đồng hành và trao đổi với nhà trường." },
    { icon: Users, title: "Người lớn em tin cậy", copy: "Thầy cô khác, người thân hoặc phụ trách hoạt động." },
  ];
  return (
    <>
      <section className="support-hero">
        <div className="shell support-hero__grid"><div><span className="eyebrow eyebrow--light"><HeartHandshake size={16} /> Màn hình 05 • Tìm hỗ trợ</span><h1>Em không cần giải quyết chuyện này một mình.</h1><p>Nói ra là một hành động dũng cảm. Hãy chọn một người lớn khiến em cảm thấy an toàn và bắt đầu bằng một câu đơn giản.</p></div><Mascot /></div>
      </section>
      <section className="section shell">
        <div className="emergency-card"><AlertTriangle /><div><span>Nếu có nguy hiểm ngay lúc này</span><strong>Rời khỏi khu vực và tìm người lớn gần nhất.</strong><p>Đến phòng giáo viên, phòng bảo vệ, văn phòng nhà trường hoặc nơi đông người.</p></div></div>
        <div className="section-heading section-heading--center"><span className="eyebrow"><Users size={16} /> Vòng tròn an toàn</span><h2>Em có thể tìm đến ai?</h2><p>Chọn người em tin tưởng nhất. Nếu người đầu tiên chưa lắng nghe, hãy tiếp tục nói với người khác.</p></div>
        <div className="contact-grid">{contacts.map((contact) => { const Icon = contact.icon; return <article key={contact.title}><span><Icon /></span><h3>{contact.title}</h3><p>{contact.copy}</p><small>Thông tin liên hệ sẽ hiển thị khi được nhà trường xác minh.</small></article>; })}</div>

        <div className="support-tools">
          <section className="copy-panel"><span className="eyebrow"><MessageCircle size={16} /> Bắt đầu cuộc trò chuyện</span><h2>Nếu chưa biết nói gì...</h2><p>Em có thể dùng một trong các câu dưới đây. Nhấn để sao chép.</p><div>{openingLines.map((line, index) => <button key={line} onClick={() => copyLine(line, index)}><span>“{line}”</span>{copied === index ? <><Check /> Đã chép</> : <><Copy /> Sao chép</>}</button>)}</div></section>
          <section className="prep-panel"><span className="eyebrow"><ClipboardCheck size={16} /> Chuẩn bị trước</span><h2>4 điều giúp người lớn hiểu rõ</h2><ol><li><span>1</span><div><strong>Chuyện gì đã xảy ra?</strong><small>Kể bằng những điều em nhớ.</small></div></li><li><span>2</span><div><strong>Xảy ra ở đâu, khi nào?</strong><small>Không cần nhớ chính xác từng phút.</small></div></li><li><span>3</span><div><strong>Ai có liên quan?</strong><small>Gồm cả người chứng kiến.</small></div></li><li><span>4</span><div><strong>Em có bằng chứng nào?</strong><small>Chỉ lưu nếu việc đó an toàn.</small></div></li></ol></section>
        </div>
        <div className="coming-soon"><span><Sparkles /> Sắp ra mắt</span><div><strong>Kênh phản ánh của nhà trường</strong><p>Chỉ kích hoạt sau khi có quy trình tiếp nhận, bảo mật và người phụ trách được xác minh.</p></div><ShieldCheck /></div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer"><div className="shell footer-grid"><div className="footer-brand"><span className="brand__mark"><ShieldCheck /></span><div><strong>BẠN LÊN TIẾNG</strong><p>Cùng xây dựng trường học an toàn.</p></div></div><div className="footer-links"><Link href="/nhan-dien">Nhận diện</Link><Link href="/ung-xu-an-toan">Ứng xử an toàn</Link><Link href="/tinh-huong">Tình huống</Link><Link href="/tim-ho-tro">Tìm hỗ trợ</Link></div><p className="footer-note">Nội dung giáo dục cần được nhà trường và cán bộ chuyên môn phê duyệt trước khi sử dụng chính thức.</p></div></footer>
  );
}

export function SiteExperience({ screen }: { screen: Screen }) {
  return (
    <div className="site-root">
      <a className="skip-link" href="#main-content">Đi tới nội dung chính</a>
      <Header screen={screen} />
      <main id="main-content">
        {screen === "home" && <HomeScreen />}
        {screen === "recognition" && <RecognitionScreen />}
        {screen === "safety" && <SafetyScreen />}
        {screen === "scenarios" && <ScenariosScreen />}
        {screen === "support" && <SupportScreen />}
      </main>
      {screen !== "support" && <Link className="floating-help" href="/tim-ho-tro"><HeartHandshake /><span>Em cần hỗ trợ</span></Link>}
      <Footer />
    </div>
  );
}
