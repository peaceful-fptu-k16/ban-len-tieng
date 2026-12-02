"use client";

import { BookOpen, Check, Clipboard, MessageCircleHeart, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { handbookChapters } from "@/lib/content";
import { Link, MascotSticker, PageHero, SquadMascot } from "./layout-chrome";

const chapterIcons = {
  recognize: BookOpen,
  safe: ShieldCheck,
  save: Clipboard,
  speak: MessageCircleHeart,
} as const;

export function HandbookScreen() {
  const [openChapter, setOpenChapter] = useState(0);

  return (
    <>
      <PageHero
        number="04"
        label="Mang theo khi cần"
        title="Cẩm nang bạn lên tiếng"
        copy="Một bộ ghi nhớ ngắn gọn giúp bạn biết nên làm gì trước, trong và sau khi gặp hành vi bắt nạt."
        tone="lavender"
      />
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
    </>
  );
}
