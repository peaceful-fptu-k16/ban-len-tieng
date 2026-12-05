"use client";

import { CheckCircle2, Heart, Maximize2, MessageCircleHeart, School, ShieldCheck, Users, Wifi, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { helpDirectSteps, helpFriendPosters, helpFriendVideos, helpOnlineSteps } from "@/lib/content";
import { Link, MascotSticker, PageHero } from "./layout-chrome";
import { VideoPlaylist } from "./video-playlist";

const ImageModal = dynamic(() => import("./image-modal").then((mod) => mod.ImageModal), {
  ssr: false,
});

export function HelpFriendScreen() {
  const [path, setPath] = useState<"direct" | "online">("direct");
  const [activePoster, setActivePoster] = useState<number | null>(null);
  const steps = path === "direct" ? helpDirectSteps : helpOnlineSteps;

  const modalItems = helpFriendPosters.map((poster) => ({
    src: poster.src,
    alt: poster.title,
    title: poster.title,
    subtitle: poster.badge,
    width: poster.width,
    height: poster.height,
  }));

  return (
    <>
      <PageHero
        number="02"
        label="Ở bên bạn đúng cách"
        title="Biết cách giúp bạn"
        copy="Bạn không cần trở thành người hùng hay tự đối đầu. Một người bạn bình tĩnh, biết lắng nghe và tìm đúng người hỗ trợ đã tạo ra khác biệt lớn."
        tone="mint"
      />

      <section className="cw-section cw-shell cw-reveal">
        <div className="cw-section-title cw-section-title--center">
          <span>Cẩm nang hình ảnh</span>
          <h2>Xem nhanh 3 bước hiểu và giúp bạn</h2>
          <p>Chạm vào từng tranh minh họa để phóng to và đọc rõ mọi chi tiết.</p>
        </div>

        <div className="cw-help-posters">
          {helpFriendPosters.map((poster, index) => (
            <article className={`cw-help-poster-card cw-help-poster-card--${poster.tone}`} key={poster.id}>
              <button
                type="button"
                className="cw-help-poster-card__media"
                onClick={() => setActivePoster(index)}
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
                <button type="button" className="cw-poster-open" onClick={() => setActivePoster(index)}>
                  Xem ảnh lớn
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cw-help-videos-section cw-reveal">
        <div className="cw-shell">
          <div className="cw-section-title cw-section-title--center">
            <span>Video minh họa · 5 tập ngắn</span>
            <h2>Xem video để biết cách giúp bạn</h2>
            <p>Bấm vào từng video để xem trực tiếp — tải siêu nhẹ, không tự động phát tiếng.</p>
          </div>
          <VideoPlaylist videos={helpFriendVideos} accent="mint" showReflection />
        </div>
      </section>

      <section className="cw-section cw-shell cw-reveal">
        <div className="cw-section-title cw-section-title--center">
          <span>Công thức 3B</span>
          <h2>Ba việc nhỏ giúp bạn an toàn hơn</h2>
          <p>Hãy ưu tiên sự an toàn của cả bạn và người đang bị bắt nạt.</p>
        </div>
        <div className="cw-help-principles">
          <article>
            <span>
              <Heart />
            </span>
            <h3>Bên cạnh</h3>
            <p>Hỏi thăm riêng tư, lắng nghe và cho bạn biết rằng bạn không đơn độc.</p>
          </article>
          <article>
            <span>
              <ShieldCheck />
            </span>
            <h3>Bảo vệ</h3>
            <p>Rời khỏi nơi nguy hiểm, không dùng bạo lực và không làm sự việc lan rộng.</p>
          </article>
          <article>
            <span>
              <Users />
            </span>
            <h3>Báo người lớn</h3>
            <p>Cùng bạn tìm giáo viên, cha mẹ hoặc người lớn đáng tin cậy để được hỗ trợ.</p>
          </article>
        </div>
        <div className="cw-help-story">
          <MascotSticker label="Một câu hỏi nhỏ có thể mở ra sự giúp đỡ" tone="pink" pose="listen" />
          <div>
            <span className="cw-kicker">
              <MessageCircleHeart /> Thử nói với bạn như thế này
            </span>
            <h2>“Mình thấy chuyện vừa rồi làm bạn không vui. Bạn muốn mình ngồi cùng hay cùng đi tìm cô giáo không?”</h2>
            <p>Đừng ép bạn kể chi tiết. Hãy cho bạn quyền lựa chọn và tôn trọng điều bạn đang cảm thấy.</p>
          </div>
        </div>
      </section>
      <section className="cw-guide-section">
        <div className="cw-shell">
          <div className="cw-section-title">
            <span>Chọn tình huống</span>
            <h2>Bạn đang giúp bạn ở đâu?</h2>
          </div>
          <div className="cw-guide-tabs">
            <button
              type="button"
              className={path === "direct" ? "is-active" : ""}
              onClick={() => setPath("direct")}
            >
              <School /> Ở trường
            </button>
            <button
              type="button"
              className={path === "online" ? "is-active" : ""}
              onClick={() => setPath("online")}
            >
              <Wifi /> Trên mạng
            </button>
          </div>
          <div className="cw-guide-steps">
            {steps.map((step, index) => (
              <article key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
          <div className="cw-do-dont">
            <div>
              <strong>
                <CheckCircle2 /> Nên làm
              </strong>
              <p>Bình tĩnh, hỏi ý kiến của bạn và tìm người có trách nhiệm hỗ trợ.</p>
            </div>
            <div>
              <strong>
                <X /> Không nên làm
              </strong>
              <p>Đối đầu một mình, trả đũa, quay video hoặc đăng lại câu chuyện của bạn.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="cw-section cw-shell">
        <div className="cw-next">
          <span>Đã biết cách giúp bạn?</span>
          <Link className="cw-button cw-button--primary" href="/luyen-tap-tinh-huong">
            Luyện tập qua tình huống
          </Link>
        </div>
      </section>
      <ImageModal
        items={modalItems}
        activeIndex={activePoster}
        onClose={() => setActivePoster(null)}
        onChangeIndex={setActivePoster}
      />
    </>
  );
}
