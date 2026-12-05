"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { recognizePosters } from "@/lib/content";
import { Link, PageHero, SquadMascot } from "./layout-chrome";

const ImageModal = dynamic(() => import("./image-modal").then((mod) => mod.ImageModal), {
  ssr: false,
});

export function RecognizeScreen() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const modalItems = recognizePosters.map((poster) => ({
    src: poster.src,
    alt: `Infographic ${poster.title} phóng to`,
    title: poster.title,
    subtitle: poster.badge,
    width: poster.width,
    height: poster.height,
  }));

  return (
    <>
      <PageHero
        number="01"
        label="Nhìn đúng để lên tiếng kịp thời"
        title="Nhận diện hành vi bắt nạt"
        copy="Hai infographic dưới đây giúp bạn nhận ra các dấu hiệu trực tiếp và trực tuyến. Chạm vào từng ảnh để xem lớn và đọc rõ hơn."
        tone="lavender"
      />
      <section className="cw-section cw-shell cw-reveal">
        <div className="cw-section-title cw-section-title--center">
          <span>12 dấu hiệu cần lưu ý</span>
          <h2>Chọn một cẩm nang để xem</h2>
          <p>Nếu một hành vi khiến ai đó sợ hãi, tổn thương, bị cô lập hoặc khó tự bảo vệ, hãy tìm người lớn đáng tin cậy.</p>
        </div>
        <div className="cw-poster-grid">
          {recognizePosters.map((poster, index) => (
            <article className={`cw-poster-card cw-poster-card--${poster.id}`} key={poster.id}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Xem lớn: ${poster.title}`}
              >
                <img
                  src={poster.src}
                  alt={`Infographic 6 dấu hiệu nhận diện ${poster.title.toLowerCase()}`}
                  width={poster.width}
                  height={poster.height}
                  decoding="async"
                />
              </button>
              <div>
                <span>{poster.badge}</span>
                <h2>{poster.title}</h2>
                <p>{poster.copy}</p>
                <button type="button" className="cw-poster-open" onClick={() => setActiveIndex(index)}>
                  Xem ảnh lớn
                </button>
              </div>
            </article>
          ))}
        </div>
        <div className="cw-recognize-note">
          <SquadMascot compact />
          <div>
            <span>Mây nhắc nhỏ</span>
            <h2>Nhận diện đúng – lên tiếng kịp thời</h2>
            <p>
              Bạn không cần tự kết luận mọi chuyện. Hãy ghi nhớ điều đã xảy ra và kể với giáo viên, cha mẹ hoặc người
              lớn đáng tin cậy.
            </p>
          </div>
          <Link className="cw-button cw-button--primary" href="/biet-cach-giup-ban">
            Học cách giúp bạn
          </Link>
        </div>
        <div className="cw-memory-strip">
          <article>
            <span>👀</span>
            <div>
              <strong>Nhìn</strong>
              <p>Điều gì đã xảy ra? Có ai đang buồn, sợ hoặc bị cô lập không?</p>
            </div>
          </article>
          <article>
            <span>🧠</span>
            <div>
              <strong>Nghĩ</strong>
              <p>Hành vi có cố ý, lặp lại hoặc khiến một bạn khó tự bảo vệ không?</p>
            </div>
          </article>
          <article>
            <span>💬</span>
            <div>
              <strong>Nói</strong>
              <p>Kể đúng sự việc với người lớn, không thêm bớt và không lan truyền.</p>
            </div>
          </article>
        </div>
      </section>
      <ImageModal
        items={modalItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
