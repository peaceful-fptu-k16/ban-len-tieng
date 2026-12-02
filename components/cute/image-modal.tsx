"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

export interface ModalImageItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  width?: number;
  height?: number;
}

export function ImageModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  items: ModalImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex?: (nextIndex: number) => void;
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;
  const hasGallery = items.length > 1 && Boolean(onChangeIndex);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (hasGallery && onChangeIndex && event.key === "ArrowLeft") {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (hasGallery && onChangeIndex && event.key === "ArrowRight") {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, hasGallery, items.length, onClose, onChangeIndex]);

  if (!current || activeIndex === null) return null;

  return (
    <div
      className="cw-poster-modal"
      role="dialog"
      aria-modal="true"
      aria-label={current.title ? `Xem ảnh lớn: ${current.title}` : "Xem ảnh lớn"}
      onClick={onClose}
    >
      <button type="button" className="cw-poster-modal__close" onClick={onClose} aria-label="Đóng ảnh">
        <X />
      </button>

      {hasGallery && onChangeIndex && (
        <button
          type="button"
          className="cw-poster-modal__nav cw-poster-modal__nav--prev"
          onClick={(event) => {
            event.stopPropagation();
            onChangeIndex((activeIndex - 1 + items.length) % items.length);
          }}
          aria-label="Ảnh trước"
        >
          <ChevronLeft />
        </button>
      )}

      <div className="cw-poster-modal__dialog" onClick={(event) => event.stopPropagation()}>
        {current.title && (
          <div className="cw-poster-modal__caption">
            {current.subtitle && <small>{current.subtitle}</small>}
            <strong>{current.title}</strong>
            {hasGallery && (
              <span>
                {activeIndex + 1} / {items.length}
              </span>
            )}
          </div>
        )}
        <img src={current.src} alt={current.alt} width={current.width} height={current.height} />
        <p className="cw-poster-modal__hint">
          {hasGallery
            ? "Dùng phím ← / → để chuyển ảnh · Nhấn ESC hoặc chạm nền tối để đóng"
            : "Nhấn phím ESC hoặc chạm ra vùng nền tối để đóng"}
        </p>
      </div>

      {hasGallery && onChangeIndex && (
        <button
          type="button"
          className="cw-poster-modal__nav cw-poster-modal__nav--next"
          onClick={(event) => {
            event.stopPropagation();
            onChangeIndex((activeIndex + 1) % items.length);
          }}
          aria-label="Ảnh tiếp theo"
        >
          <ChevronRight />
        </button>
      )}
    </div>
  );
}
