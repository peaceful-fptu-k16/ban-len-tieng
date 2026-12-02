"use client";

import {
  Check,
  Copy,
  HeartHandshake,
  Home,
  Maximize2,
  MessageCircleHeart,
  Phone,
  RotateCcw,
  School,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { ASSETS, safetyContacts, safetyStepsFriend, safetyStepsMine, supportScripts } from "@/lib/content";
import { copyTextToClipboard } from "@/lib/utils";
import { ImageModal } from "./image-modal";
import { MascotSticker, SquadMascot } from "./layout-chrome";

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
  const [bannerZoomOpen, setBannerZoomOpen] = useState(false);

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

  const allDone = checked.length === steps.length;

  return (
    <>
      <section className="cw-safety-hero">
        <div className="cw-shell cw-safety-hero__grid">
          <div className="cw-safety-hero__lead">
            <span className="cw-kicker">
              <b>05</b> Góc hỗ trợ · Mình ở đây!
            </span>
            <h1 className="sr-only">Em không cần giải quyết chuyện này một mình — Bạn lên tiếng trước hành vi bắt nạt học đường</h1>
            <button
              type="button"
              className="cw-safety-banner"
              onClick={() => setBannerZoomOpen(true)}
              aria-label="Phóng to ảnh Bạn lên tiếng trước hành vi bắt nạt học đường"
            >
              <img
                src={ASSETS.safetyBanner.src}
                alt={ASSETS.safetyBanner.alt}
                width={ASSETS.safetyBanner.width}
                height={ASSETS.safetyBanner.height}
              />
              <span className="cw-zoom-pill">
                <Maximize2 /> Xem lớn
              </span>
            </button>
            <div className="cw-safety-actions">
              <a className="cw-call" href="tel:111">
                <Phone /> Gọi 111 <span>Miễn phí · 24/7</span>
              </a>
              <a className="cw-button cw-button--white" href="https://tongdai111.vn/" target="_blank" rel="noreferrer">
                Xem thông tin Tổng đài 111
              </a>
            </div>
          </div>
          <SquadMascot listening priority />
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

        <div className="cw-111-note">
          <Phone />
          <div>
            <strong>Tổng đài Quốc gia Bảo vệ Trẻ em 111</strong>
            <p>Tiếp nhận tư vấn và hỗ trợ bảo vệ trẻ em trên toàn quốc, hoạt động miễn phí 24 giờ mỗi ngày.</p>
          </div>
          <a href="tel:111">Gọi ngay 111</a>
        </div>
      </section>

      <ImageModal
        items={[
          {
            src: ASSETS.safetyBanner.src,
            alt: ASSETS.safetyBanner.alt,
            title: "Bạn lên tiếng trước hành vi bắt nạt học đường",
            subtitle: "Góc hỗ trợ · Trường học an toàn",
            width: ASSETS.safetyBanner.width,
            height: ASSETS.safetyBanner.height,
          },
        ]}
        activeIndex={bannerZoomOpen ? 0 : null}
        onClose={() => setBannerZoomOpen(false)}
      />
    </>
  );
}
