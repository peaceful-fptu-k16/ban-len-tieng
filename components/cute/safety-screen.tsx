"use client";

import {
  Check,
  Copy,
  ExternalLink,
  HeartHandshake,
  Home,
  Mail,
  Maximize2,
  MessageCircleHeart,
  RotateCcw,
  School,
  ShieldCheck,
  Users,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import {
  ASSETS,
  DIGITAL_MAILBOX_URL,
  safetyContacts,
  safetyPosters,
  safetyStepsFriend,
  safetyStepsMine,
  supportScripts,
} from "@/lib/content";
import { copyTextToClipboard } from "@/lib/utils";
import { MascotSticker, SquadMascot } from "./layout-chrome";
import { ReviewSection } from "./review-section";

const ImageModal = dynamic(() => import("./image-modal").then((mod) => mod.ImageModal), {
  ssr: false,
});

const contactIcons = {
  school: School,
  counselor: HeartHandshake,
  home: Home,
  trusted: Users,
} as const;

export function SafetyScreen() {
  const [checked, setChecked] = useState<number[]>([]);
  const [journey, setJourney] = useState<"mine" | "friend">("mine");
  const [supportRole, setSupportRole] = useState<"teacher" | "parent" | "counselor">("teacher");
  const [copiedSupport, setCopiedSupport] = useState(false);
  const [activePoster, setActivePoster] = useState<number | null>(null);

  const steps = journey === "mine" ? safetyStepsMine : safetyStepsFriend;

  const chooseJourney = (nextJourney: "mine" | "friend") => {
    setJourney(nextJourney);
    setChecked([]);
  };

  const copySupportScript = async () => {
    const copied = await copyTextToClipboard(supportScripts[supportRole]);
    if (copied) {
      setCopiedSupport(true);
      window.setTimeout(() => setCopiedSupport(false), 1800);
    }
  };

  const modalItems = [
    {
      src: ASSETS.safetyPosterModel.src,
      alt: ASSETS.safetyPosterModel.alt,
      title: "Mô hình “Bạn lên tiếng”",
      subtitle: "Cùng nhau nói không với bắt nạt!",
      width: ASSETS.safetyPosterModel.width,
      height: ASSETS.safetyPosterModel.height,
    },
    ...safetyPosters.map((poster) => ({
      src: poster.src,
      alt: poster.title,
      title: poster.title,
      subtitle: poster.badge,
      width: poster.width,
      height: poster.height,
    })),
  ];

  const allDone = checked.length === steps.length;

  return (
    <>
      <section className="cw-safety-hero">
        <div className="cw-shell cw-safety-hero__grid">
          <div className="cw-safety-hero__copy">
            <span className="cw-kicker">
              <b>05</b> Góc hỗ trợ · Mình ở đây!
            </span>
            <h1 className="sr-only">Mô hình Bạn lên tiếng — Em không cần giải quyết chuyện này một mình</h1>
            <button
              type="button"
              className="cw-home-banner cw-safety-banner"
              onClick={() => setActivePoster(0)}
              aria-label="Phóng to ảnh Mô hình Bạn lên tiếng"
            >
              <img
                src={ASSETS.safetyPosterModel.src}
                alt={ASSETS.safetyPosterModel.alt}
                width={ASSETS.safetyPosterModel.width}
                height={ASSETS.safetyPosterModel.height}
                decoding="async"
                fetchPriority="high"
              />
              <span className="cw-zoom-pill">
                <Maximize2 /> Xem lớn
              </span>
            </button>
            <p>
              Nếu bạn đang không an toàn hoặc chưa biết nên tìm ai, hãy bắt đầu từ một bước nhỏ: gửi Hộp thư số hoặc tìm
              người lớn gần nhất.
            </p>
            <div className="cw-safety-actions">
              <a className="cw-button cw-button--primary" href={DIGITAL_MAILBOX_URL} target="_blank" rel="noreferrer">
                <Mail /> Gửi Hộp thư số <ExternalLink />
              </a>
              <a className="cw-button cw-button--white" href="#mo-hinh-ho-tro">
                Xem quy trình &amp; thành viên
              </a>
            </div>
          </div>
          <SquadMascot listening priority />
        </div>
      </section>

      <section className="cw-section cw-shell cw-reveal" id="hop-thu-so" style={{ paddingBottom: 20 }}>
        <div className="cw-mailbox-card">
          <div className="cw-mailbox-card__icon">
            <Mail />
          </div>
          <div>
            <span className="cw-kicker">
              <ShieldCheck /> Kênh tiếp nhận 2 · Mình cần giúp
            </span>
            <h2>Hộp thư số “Bạn lên tiếng”</h2>
            <p>
              Khi gặp bắt nạt trực tuyến hoặc ngại viết giấy trực tiếp, bạn có thể gửi biểu mẫu chia sẻ an toàn tới
              Nhóm “Bạn Lên Tiếng” và thầy cô hỗ trợ.
            </p>
          </div>
          <a className="cw-button cw-button--primary" href={DIGITAL_MAILBOX_URL} target="_blank" rel="noreferrer">
            Mở Hộp thư số ngay <ExternalLink />
          </a>
        </div>
      </section>

      <section className="cw-section cw-shell cw-reveal" id="mo-hinh-ho-tro" style={{ paddingTop: 48, paddingBottom: 30 }}>
        <div className="cw-section-title cw-section-title--center">
          <span>Mô hình tại trường học</span>
          <h2>Quy trình hoạt động &amp; Danh sách thành viên</h2>
          <p>Chạm vào từng bảng thông tin để phóng to, xem rõ quy trình 3 bước và danh sách thành viên đồng hành.</p>
        </div>

        <div className="cw-help-posters cw-help-posters--two">
          {safetyPosters.map((poster, index) => (
            <article className={`cw-help-poster-card cw-help-poster-card--${poster.tone}`} key={poster.id}>
              <button
                type="button"
                className="cw-help-poster-card__media"
                onClick={() => setActivePoster(index + 1)}
                aria-label={`Xem lớn: ${poster.title}`}
              >
                <img
                  src={poster.src}
                  alt={poster.title}
                  width={poster.width}
                  height={poster.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="cw-zoom-pill">
                  <Maximize2 /> Xem lớn
                </span>
              </button>
              <div className="cw-help-poster-card__body">
                <span>{poster.badge}</span>
                <h3>{poster.title}</h3>
                <p>{poster.copy}</p>
                <button type="button" className="cw-poster-open" onClick={() => setActivePoster(index + 1)}>
                  Xem ảnh lớn
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cw-section cw-shell">
        <div className="cw-section-title">
          <span>Làm gì ngay bây giờ?</span>
          <h2>Chọn hành trình phù hợp với bạn</h2>
          <p>Mỗi hành trình có các bước ngắn, rõ ràng. Chạm vào từng bước khi bạn đã làm được; tiến trình không được lưu lại.</p>
        </div>

        <div className="cw-safety-journeys">
          <button
            type="button"
            className={journey === "mine" ? "is-active" : ""}
            onClick={() => chooseJourney("mine")}
          >
            <ShieldCheck />
            <span>
              <strong>Mình đang không an toàn</strong>
              <small>Ưu tiên rời khỏi nguy hiểm và tìm người lớn.</small>
            </span>
          </button>
          <button
            type="button"
            className={journey === "friend" ? "is-active" : ""}
            onClick={() => chooseJourney("friend")}
          >
            <HeartHandshake />
            <span>
              <strong>Mình muốn giúp một người bạn</strong>
              <small>Ở bên bạn mà không đặt bản thân vào nguy hiểm.</small>
            </span>
          </button>
        </div>

        <div className="cw-safety-steps">
          {steps.map((step, index) => {
            const done = checked.includes(index);
            return (
              <button
                type="button"
                className={done ? "is-done" : ""}
                onClick={() =>
                  setChecked((items) => (done ? items.filter((item) => item !== index) : [...items, index]))
                }
                aria-pressed={done}
                key={step}
              >
                <span>{done ? <Check /> : index + 1}</span>
                <strong>{step}</strong>
              </button>
            );
          })}
        </div>

        {checked.length > 0 && (
          <div className={`cw-safety-status ${allDone ? "is-all-done" : ""}`}>
            <span>
              {allDone
                ? "Bạn đã đánh dấu đủ 4 bước an toàn — hãy nhớ luôn có người lớn sẵn sàng lắng nghe bạn!"
                : `Đã đánh dấu ${checked.length}/${steps.length} bước.`}
            </span>
            <button type="button" onClick={() => setChecked([])}>
              <RotateCcw /> Đặt lại các bước
            </button>
          </div>
        )}

        <div className="cw-support-script">
          <MascotSticker label="Không biết mở lời cũng không sao" tone="yellow" pose="listen" />
          <div>
            <span className="cw-kicker">
              <MessageCircleHeart /> Chuẩn bị câu mở lời
            </span>
            <h2>Bạn muốn nói với ai trước?</h2>
            <div className="cw-support-role-tabs">
              <button
                type="button"
                className={supportRole === "teacher" ? "is-active" : ""}
                onClick={() => setSupportRole("teacher")}
              >
                Giáo viên
              </button>
              <button
                type="button"
                className={supportRole === "parent" ? "is-active" : ""}
                onClick={() => setSupportRole("parent")}
              >
                Cha mẹ
              </button>
              <button
                type="button"
                className={supportRole === "counselor" ? "is-active" : ""}
                onClick={() => setSupportRole("counselor")}
              >
                Tư vấn học đường
              </button>
            </div>
            <blockquote>“{supportScripts[supportRole]}”</blockquote>
            <button type="button" className="cw-copy-script" onClick={copySupportScript}>
              {copiedSupport ? <Check /> : <Copy />}
              {copiedSupport ? "Đã sao chép" : "Sao chép câu gợi ý"}
            </button>
          </div>
        </div>

        <div className="cw-section-title cw-section-title--center cw-contact-title">
          <span>Vòng tròn an toàn</span>
          <h2>Bạn có thể tìm đến ai?</h2>
        </div>

        <div className="cw-contact-grid">
          {safetyContacts.map((contact) => {
            const Icon = contactIcons[contact.iconKey];
            return (
              <article key={contact.title}>
                <span>
                  <Icon />
                </span>
                <h3>{contact.title}</h3>
                <p>{contact.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <ReviewSection />

      <ImageModal
        items={modalItems}
        activeIndex={activePoster}
        onClose={() => setActivePoster(null)}
        onChangeIndex={setActivePoster}
      />
    </>
  );
}
