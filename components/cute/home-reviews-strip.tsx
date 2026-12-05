"use client";

import { ArrowRight, MessageSquareHeart, Pin, Star } from "lucide-react";
import { useEffect, useState } from "react";
import {
  REVIEW_ROLES,
  formatReviewDate,
  type PublicReview,
  type ReviewStats,
  type ReviewsPublicResponse,
} from "@/lib/reviews-shared";
import { Link } from "./layout-chrome";

export function HomeReviewsStrip() {
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [stats, setStats] = useState<ReviewStats>({
    total: 0,
    average: 0,
    distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/reviews?featured=1&limit=3", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<ReviewsPublicResponse>) : null))
      .then((data) => {
        if (cancelled || !data) return;
        setReviews(Array.isArray(data.reviews) ? data.reviews : []);
        if (data.stats) setStats(data.stats);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="cw-section cw-shell cw-home-reviews">
      <div className="cw-home-reviews__head">
        <div>
          <span className="cw-kicker">
            <MessageSquareHeart /> Tiếng nói từ học sinh &amp; thầy cô
          </span>
          <h2>Mọi người nói gì về “Bạn ơi, lên tiếng!”</h2>
        </div>
        <div className="cw-home-reviews__actions">
          {stats.total > 0 && (
            <span className="cw-home-reviews__pill">
              <Star className="is-filled" /> {stats.average.toFixed(1)}/5 ({stats.total} đánh giá)
            </span>
          )}
          <Link className="cw-button cw-button--soft" href="/goc-ho-tro#danh-gia">
            Xem &amp; gửi đánh giá <ArrowRight />
          </Link>
        </div>
      </div>

      {!loaded ? (
        <div className="cw-home-reviews__empty">Đang tải các cảm nhận mới nhất...</div>
      ) : reviews.length === 0 ? (
        <div className="cw-home-reviews__empty">
          <p>
            Hãy chia sẻ cảm nhận và đánh giá 1–5 sao của bạn sau khi trải nghiệm hành trình an toàn nhé!
          </p>
          <Link className="cw-button cw-button--primary" href="/goc-ho-tro#danh-gia">
            Gửi đánh giá đầu tiên <ArrowRight />
          </Link>
        </div>
      ) : (
        <div className="cw-home-reviews__grid">
          {reviews.map((item) => (
            <article className="cw-home-review-card" key={item.id}>
              <div className="cw-home-review-card__top">
                <div className="cw-review-stars" aria-label={`${item.rating} trên 5 sao`}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <Star key={value} className={value <= item.rating ? "is-filled" : ""} />
                  ))}
                </div>
                {item.isPinned && (
                  <span className="cw-review-pin">
                    <Pin /> Nổi bật
                  </span>
                )}
              </div>
              <p className="cw-home-review-card__text">“{item.content}”</p>
              <div className="cw-home-review-card__author">
                <strong>{item.authorName}</strong>
                <span>
                  {REVIEW_ROLES[item.authorRole]} · {formatReviewDate(item.createdAt)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
