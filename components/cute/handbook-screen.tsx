"use client";

import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  Columns2,
  FileText,
  Maximize2,
  MessageCircleHeart,
  ShieldCheck,
  Square,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { handbookChapters, handbookPages } from "@/lib/content";
import { Link, MascotSticker, PageHero, SquadMascot } from "./layout-chrome";

const ImageModal = dynamic(() => import("./image-modal").then((mod) => mod.ImageModal), {
  ssr: false,
});

const preloadedHandbookPages = new Set<string>();

const chapterIcons = {
  recognize: BookOpen,
  safe: ShieldCheck,
  save: Clipboard,
  speak: MessageCircleHeart,
} as const;

export function HandbookScreen() {
  const [openChapter, setOpenChapter] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [spreadMode, setSpreadMode] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const totalPages = handbookPages.length;
  const leftIdx = spreadMode && pageIndex === totalPages - 1 && totalPages > 1 ? totalPages - 2 : pageIndex;
  const visibleIndices = spreadMode && leftIdx + 1 < totalPages ? [leftIdx, leftIdx + 1] : [leftIdx];
  const lastVisibleIdx = visibleIndices[visibleIndices.length - 1];
  const canPrev = leftIdx > 0;
  const canNext = lastVisibleIdx < totalPages - 1;

  const goPrev = () => {
    setPageIndex(Math.max(0, leftIdx - (spreadMode ? 2 : 1)));
  };

  const goNext = () => {
    setPageIndex(Math.min(totalPages - 1, leftIdx + (spreadMode ? 2 : 1)));
  };

  useEffect(() => {
    const candidates = [leftIdx - 1, lastVisibleIdx + 1, lastVisibleIdx + 2];
    for (const idx of candidates) {
      if (idx < 0 || idx >= totalPages) continue;
      const src = handbookPages[idx].src;
      if (preloadedHandbookPages.has(src)) continue;
      preloadedHandbookPages.add(src);
      const img = new window.Image();
      img.decoding = "async";
      img.src = src;
    }
  }, [leftIdx, lastVisibleIdx, totalPages]);

  useEffect(() => {
    if (modalIndex !== null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowLeft" && canPrev) {
        event.preventDefault();
        setPageIndex(Math.max(0, leftIdx - (spreadMode ? 2 : 1)));
      } else if (event.key === "ArrowRight" && canNext) {
        event.preventDefault();
        setPageIndex(Math.min(totalPages - 1, leftIdx + (spreadMode ? 2 : 1)));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalIndex, canPrev, canNext, leftIdx, spreadMode, totalPages]);

  const modalItems = handbookPages.map((item) => ({
    src: item.src,
    alt: item.alt,
    title: item.title,
    subtitle: `${item.page} / ${totalPages}`,
    width: item.width,
    height: item.height,
  }));

  const pageRangeLabel =
    visibleIndices.length > 1
      ? `Trang ${visibleIndices[0] + 1}–${visibleIndices[1] + 1} / ${totalPages}`
      : `Trang ${leftIdx + 1} / ${totalPages}`;
  const progressPercent = ((lastVisibleIdx + 1) / totalPages) * 100;

  return (
    <>
      <PageHero
        number="04"
        label="Mang theo khi cần"
        title="Cẩm nang bạn lên tiếng"
        copy="Một bộ ghi nhớ ngắn gọn giúp bạn biết nên làm gì trước, trong và sau khi gặp hành vi bắt nạt."
        tone="lavender"
      />

      <section className="cw-section cw-shell cw-reveal" id="doc-cam-nang" style={{ paddingBottom: 24 }}>
        <div className="cw-pdf-header">
          <div>
            <span className="cw-kicker">
              <FileText /> Bản đọc trực tuyến · {totalPages} trang
            </span>
            <h2>Đọc Cẩm nang Bạn lên tiếng</h2>
            <p>Lật từng trang trực tiếp trên web hoặc chạm vào từng trang để phóng to đọc rõ hơn.</p>
          </div>
          <div className="cw-pdf-actions">
            <button type="button" className="cw-button cw-button--primary" onClick={() => setModalIndex(leftIdx)}>
              <Maximize2 /> Đọc toàn màn hình
            </button>
          </div>
        </div>

        <div className="cw-book-reader" aria-label="Trình đọc Cẩm nang Bạn lên tiếng">
          <div className="cw-book-reader__bar">
            <span className="cw-book-reader__status">
              <BookOpen /> {pageRangeLabel}
            </span>
            <div className="cw-book-reader__tools">
              <button
                type="button"
                className={`cw-book-spread-btn ${spreadMode ? "is-active" : ""}`}
                onClick={() => setSpreadMode((prev) => !prev)}
                aria-pressed={spreadMode}
              >
                {spreadMode ? <Square /> : <Columns2 />}
                {spreadMode ? "Xem 1 trang" : "Mở 2 trang"}
              </button>
              <button
                type="button"
                className="cw-book-zoom-btn"
                onClick={() => setModalIndex(leftIdx)}
              >
                <Maximize2 /> Phóng to trang này
              </button>
            </div>
          </div>

          <div className="cw-book-reader__progress" aria-hidden="true">
            <span style={{ width: `${progressPercent}%` }} />
          </div>

          <div className={`cw-book-reader__stage ${visibleIndices.length > 1 ? "is-spread" : ""}`}>
            <button
              type="button"
              className="cw-book-reader__arrow cw-book-reader__arrow--prev"
              onClick={goPrev}
              disabled={!canPrev}
              aria-label="Trang trước"
            >
              <ChevronLeft />
            </button>

            <div className="cw-book-reader__pages">
              {visibleIndices.map((idx) => {
                const item = handbookPages[idx];
                return (
                  <button
                    type="button"
                    className="cw-book-page"
                    onClick={() => setModalIndex(idx)}
                    aria-label={`Phóng to ${item.title}`}
                    key={item.page}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      decoding="async"
                      fetchPriority="high"
                      draggable={false}
                      onContextMenu={(event) => event.preventDefault()}
                    />
                    <span className="cw-zoom-pill">
                      <Maximize2 /> Trang {item.page} · Phóng to
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="cw-book-reader__arrow cw-book-reader__arrow--next"
              onClick={goNext}
              disabled={!canNext}
              aria-label="Trang sau"
            >
              <ChevronRight />
            </button>
          </div>

          <div className="cw-book-reader__nav">
            <button type="button" onClick={goPrev} disabled={!canPrev}>
              <ChevronLeft /> Trang trước
            </button>
            <span>{pageRangeLabel}</span>
            <button type="button" onClick={goNext} disabled={!canNext} className="is-primary">
              Trang sau <ChevronRight />
            </button>
          </div>

          <div className="cw-book-thumbs" role="navigation" aria-label="Chọn nhanh trang cẩm nang">
            {handbookPages.map((item, idx) => {
              const active = visibleIndices.includes(idx);
              return (
                <button
                  type="button"
                  className={active ? "is-active" : ""}
                  onClick={() => setPageIndex(idx)}
                  aria-label={`Đến trang ${item.page}`}
                  aria-current={active ? "page" : undefined}
                  key={item.page}
                >
                  {item.page}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cw-section cw-shell cw-reveal">
        <div className="cw-section-title">
          <span>Bốn trang quan trọng</span>
          <h2>Mở từng thẻ để xem lời nhắc</h2>
          <p>Bạn có thể đọc theo thứ tự hoặc bắt đầu từ điều mình cần nhất lúc này.</p>
        </div>
        <div className="cw-handbook-grid">
          {handbookChapters.map((chapter, index) => {
            const Icon = chapterIcons[chapter.iconKey];
            const active = openChapter === index;
            return (
              <button
                type="button"
                className={`cw-handbook-card cw-handbook-card--${chapter.color} ${active ? "is-active" : ""}`}
                onClick={() => setOpenChapter(index)}
                key={chapter.title}
              >
                <span>
                  <Icon />
                </span>
                <small>Trang {index + 1}</small>
                <h3>{chapter.title}</h3>
                <p>{chapter.copy}</p>
                {active && <em>Hãy làm từng bước, không cần giải quyết mọi chuyện một mình.</em>}
              </button>
            );
          })}
        </div>
        <div className="cw-pocket-kit">
          <div>
            <span className="cw-kicker">
              <Clipboard /> Bộ dụng cụ bỏ túi
            </span>
            <h2>Trước khi kể với người lớn, mình có thể chuẩn bị gì?</h2>
            <p>Không cần có đủ mọi thứ mới được lên tiếng. Những gợi ý này chỉ giúp câu chuyện dễ hiểu hơn.</p>
          </div>
          <ul>
            <li>
              <Check /> Chuyện gì đã xảy ra?
            </li>
            <li>
              <Check /> Xảy ra ở đâu và khi nào?
            </li>
            <li>
              <Check /> Ai đã nhìn thấy hoặc biết chuyện?
            </li>
            <li>
              <Check /> Tin nhắn hoặc ảnh chụp nào đang có?
            </li>
          </ul>
          <MascotSticker label="Bạn chỉ cần bắt đầu từ điều mình nhớ" tone="mint" pose="think" />
        </div>
      </section>
      <section className="cw-handbook-script">
        <div className="cw-shell">
          <SquadMascot compact listening />
          <div>
            <span className="cw-kicker">
              <MessageCircleHeart /> Câu mở lời gợi ý
            </span>
            <h2>“Em có một chuyện ở trường khiến em không an toàn. Em muốn kể và cần người lớn giúp đỡ.”</h2>
            <p>Nếu người đầu tiên chưa lắng nghe, hãy tiếp tục tìm một người lớn khác mà bạn tin cậy.</p>
          </div>
        </div>
      </section>
      <section className="cw-section cw-shell">
        <div className="cw-next">
          <span>Bạn cần người hỗ trợ ngay?</span>
          <Link className="cw-button cw-button--primary" href="/goc-ho-tro">
            Đến Góc hỗ trợ
          </Link>
        </div>
      </section>

      <ImageModal
        items={modalItems}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onChangeIndex={setModalIndex}
      />
    </>
  );
}
