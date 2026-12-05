"use client";

import {
  AlertCircle,
  CheckCircle2,
  EyeOff,
  MessageSquareHeart,
  Pin,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  RATING_LABELS,
  REVIEW_QUICK_TAGS,
  REVIEW_ROLE_LIST,
  REVIEW_ROLES,
  formatReviewDate,
  type PublicReview,
  type ReviewRole,
  type ReviewStats,
  type ReviewsPublicResponse,
} from "@/lib/reviews-shared";

const INITIAL_STATS: ReviewStats = {
  total: 0,
  average: 0,
  distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
};

const PAGE_LIMIT = 8;

function renderStars(count: number) {
  return [1, 2, 3, 4, 5].map((value) => (
    <Star
      key={value}
      className={value <= count ? "is-filled" : ""}
      aria-hidden="true"
    />
  ));
}

export function ReviewSection() {
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [stats, setStats] = useState<ReviewStats>(INITIAL_STATS);
  const [hasMore, setHasMore] = useState(false);
  const [requireModeration, setRequireModeration] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [authorName, setAuthorName] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [authorRole, setAuthorRole] = useState<ReviewRole>("student");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [content, setContent] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitNotice, setSubmitNotice] = useState<{ status: string; message: string } | null>(null);

  const fetchReviews = useCallback(async (offset: number, append: boolean) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setLoadError(null);
      const res = await fetch(`/api/reviews?limit=${PAGE_LIMIT}&offset=${offset}`, {
        cache: "no-store",
      });
      const data = (await res.json()) as Partial<ReviewsPublicResponse> & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Không thể tải đánh giá.");
      }
      const nextReviews = Array.isArray(data.reviews) ? data.reviews : [];
      setReviews((prev) => (append ? [...prev, ...nextReviews] : nextReviews));
      if (data.stats) setStats(data.stats);
      setHasMore(Boolean(data.hasMore));
      if (typeof data.requireModeration === "boolean") {
        setRequireModeration(data.requireModeration);
      }
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Không thể tải danh sách đánh giá.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/reviews?limit=${PAGE_LIMIT}&offset=0`, { cache: "no-store" })
      .then(async (res) => {
        const data = (await res.json()) as Partial<ReviewsPublicResponse> & { error?: string };
        if (!res.ok) {
          throw new Error(data.error || "Không thể tải đánh giá.");
        }
        return data;
      })
      .then((data) => {
        if (cancelled) return;
        setReviews(Array.isArray(data.reviews) ? data.reviews : []);
        if (data.stats) setStats(data.stats);
        setHasMore(Boolean(data.hasMore));
        if (typeof data.requireModeration === "boolean") {
          setRequireModeration(data.requireModeration);
        }
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setLoadError(error instanceof Error ? error.message : "Không thể tải danh sách đánh giá.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleAnonymous = () => {
    setIsAnonymous((prev) => {
      const next = !prev;
      if (next) {
        setAuthorName("Bạn học sinh ẩn danh");
      } else if (authorName === "Bạn học sinh ẩn danh") {
        setAuthorName("");
      }
      return next;
    });
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => {
      if (prev.includes(tag)) return prev.filter((item) => item !== tag);
      if (prev.length >= 4) return prev;
      return [...prev, tag];
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSubmitNotice(null);

    const finalName = isAnonymous ? "Bạn học sinh ẩn danh" : authorName.trim();
    if (!finalName) {
      setSubmitError("Vui lòng nhập tên hoặc bấm nút Ẩn danh.");
      return;
    }
    if (content.trim().length < 5) {
      setSubmitError("Bạn viết thêm một chút cảm nhận nhé (ít nhất 5 ký tự).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: finalName,
          authorRole,
          rating,
          tags: selectedTags,
          content: content.trim(),
          website,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        status?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Chưa thể gửi đánh giá lúc này.");
      }

      setSubmitNotice({
        status: data.status ?? "pending",
        message:
          data.message ??
          "Cảm ơn bạn! Đánh giá đã được gửi tới Ban quản trị để duyệt trước khi hiển thị.",
      });
      setContent("");
      setSelectedTags([]);
      setRating(5);
      if (!isAnonymous) setAuthorName("");

      if (data.status === "approved") {
        await fetchReviews(0, false);
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Không thể gửi đánh giá.");
    } finally {
      setSubmitting(false);
    }
  };

  const activeStar = hoverRating || rating;

  return (
    <section className="cw-section cw-shell cw-review-section" id="danh-gia">
      <div className="cw-section-title cw-section-title--center">
        <span>Góc cảm nhận · Đánh giá</span>
        <h2>Bạn thấy “Bạn ơi, lên tiếng!” thế nào?</h2>
        <p>
          Để lại vài dòng góp ý hoặc đánh giá sao để Nhóm “Bạn Lên Tiếng” ngày càng hoàn thiện hơn nhé.
        </p>
      </div>

      <div className="cw-review-notice">
        <ShieldCheck />
        <p>
          <strong>Lưu ý an toàn:</strong> Bình luận tại đây sẽ hiển thị công khai{" "}
          {requireModeration ? "sau khi Ban quản trị duyệt" : "sau khi gửi"}. Nếu cần kể chuyện riêng tư hoặc nhờ hỗ trợ
          gấp, hãy dùng <a href="#hop-thu-so">Hộp thư số ở phía trên</a>.
        </p>
      </div>

      <div className="cw-review-top">
        <aside className="cw-review-summary" aria-label="Tổng quan đánh giá sao">
          <span className="cw-review-summary__badge">
            <Sparkles /> Cảm nhận cộng đồng
          </span>
          <div className="cw-review-summary__score">
            <strong>{stats.total > 0 ? stats.average.toFixed(1) : "—"}</strong>
            <div>
              <div className="cw-review-stars" aria-label={`Trung bình ${stats.average} trên 5 sao`}>
                {renderStars(Math.round(stats.average))}
              </div>
              <span>
                {stats.total > 0
                  ? `${stats.total} lượt đánh giá đã duyệt`
                  : "Hãy là người đầu tiên gửi đánh giá!"}
              </span>
            </div>
          </div>

          <div className="cw-review-bars">
            {([5, 4, 3, 2, 1] as const).map((star) => {
              const count = stats.distribution[star];
              const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              return (
                <div className="cw-review-bar-row" key={star}>
                  <span>{star} ★</span>
                  <div className="cw-review-bar-track" aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <small>{count}</small>
                </div>
              );
            })}
          </div>
        </aside>

        <form className="cw-review-form" onSubmit={handleSubmit} noValidate>
          <div className="cw-review-form__head">
            <h3>Gửi đánh giá &amp; bình luận của bạn</h3>
            <span>{requireModeration ? "Duyệt trước khi hiển thị" : "Đăng trực tiếp"}</span>
          </div>

          <div className="cw-review-field">
            <label>Mức độ hài lòng (1–5 sao)</label>
            <div className="cw-star-picker-wrap">
              <div className="cw-star-picker" role="radiogroup" aria-label="Chọn số sao từ 1 đến 5">
                {[1, 2, 3, 4, 5].map((value) => {
                  const active = value <= activeStar;
                  return (
                    <button
                      type="button"
                      key={value}
                      className={active ? "is-active" : ""}
                      onClick={() => setRating(value)}
                      onMouseEnter={() => setHoverRating(value)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`${value} sao — ${RATING_LABELS[value]}`}
                      aria-pressed={rating === value}
                    >
                      <Star />
                    </button>
                  );
                })}
              </div>
              <span className="cw-star-picker__label">
                {activeStar}/5 · {RATING_LABELS[activeStar]}
              </span>
            </div>
          </div>

          <div className="cw-review-field">
            <div className="cw-review-field__label-row">
              <label htmlFor="cw-review-author">Tên hoặc biệt danh</label>
              <button
                type="button"
                className={`cw-anon-toggle ${isAnonymous ? "is-active" : ""}`}
                onClick={toggleAnonymous}
                aria-pressed={isAnonymous}
              >
                <EyeOff /> {isAnonymous ? "Đang ẩn danh" : "Ẩn danh"}
              </button>
            </div>
            <input
              id="cw-review-author"
              type="text"
              value={authorName}
              onChange={(event) => {
                setAuthorName(event.target.value);
                if (isAnonymous) setIsAnonymous(false);
              }}
              placeholder="Ví dụ: Minh Anh 7A hoặc biệt danh..."
              maxLength={60}
              disabled={isAnonymous || submitting}
              required
            />
          </div>

          <div className="cw-review-field">
            <label>Bạn là</label>
            <div className="cw-review-roles">
              {REVIEW_ROLE_LIST.map((role) => (
                <button
                  type="button"
                  key={role.value}
                  className={authorRole === role.value ? "is-active" : ""}
                  onClick={() => setAuthorRole(role.value)}
                  disabled={submitting}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          <div className="cw-review-field">
            <label>Điều bạn thích nhất (chọn tối đa 4 thẻ, không bắt buộc)</label>
            <div className="cw-review-tags">
              {REVIEW_QUICK_TAGS.map((tag) => {
                const selected = selectedTags.includes(tag);
                return (
                  <button
                    type="button"
                    key={tag}
                    className={selected ? "is-active" : ""}
                    onClick={() => toggleTag(tag)}
                    aria-pressed={selected}
                    disabled={submitting}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cw-review-field">
            <div className="cw-review-field__label-row">
              <label htmlFor="cw-review-content">Cảm nhận hoặc góp ý của bạn</label>
              <small>{content.length}/600</small>
            </div>
            <textarea
              id="cw-review-content"
              rows={3}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Chia sẻ điều bạn thấy hữu ích hoặc mong muốn trang web có thêm gì..."
              maxLength={600}
              disabled={submitting}
              required
            />
          </div>

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="cw-review-website">Website</label>
            <input
              id="cw-review-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          {submitError && (
            <div className="cw-review-alert cw-review-alert--error" role="alert">
              <AlertCircle />
              <span>{submitError}</span>
            </div>
          )}

          {submitNotice && (
            <div className="cw-review-alert cw-review-alert--success" role="status">
              <CheckCircle2 />
              <span>{submitNotice.message}</span>
            </div>
          )}

          <button type="submit" className="cw-button cw-button--primary cw-review-submit" disabled={submitting}>
            <Send /> {submitting ? "Đang gửi đánh giá..." : "Gửi đánh giá"}
          </button>
        </form>
      </div>

      <div className="cw-review-list-wrap">
        <div className="cw-review-list-head">
          <h3>
            <MessageSquareHeart /> Các chia sẻ đã được duyệt ({stats.total})
          </h3>
        </div>

        {loading ? (
          <div className="cw-review-empty">Đang tải những chia sẻ mới nhất...</div>
        ) : loadError ? (
          <div className="cw-review-empty cw-review-empty--error">{loadError}</div>
        ) : reviews.length === 0 ? (
          <div className="cw-review-empty">
            Chưa có bình luận công khai nào. Hãy viết vài dòng cảm nhận đầu tiên ở khung phía trên nhé!
          </div>
        ) : (
          <div className="cw-review-list">
            {reviews.map((item) => (
              <article className={`cw-review-card ${item.isPinned ? "is-pinned" : ""}`} key={item.id}>
                <div className="cw-review-card__top">
                  <div className="cw-review-card__author">
                    <span className="cw-review-avatar" aria-hidden="true">
                      {item.authorName.trim().charAt(0).toUpperCase() || "B"}
                    </span>
                    <div>
                      <strong>{item.authorName}</strong>
                      <div className="cw-review-card__meta">
                        <span>{REVIEW_ROLES[item.authorRole]}</span>
                        <small>{formatReviewDate(item.createdAt)}</small>
                      </div>
                    </div>
                  </div>
                  <div className="cw-review-card__badges">
                    {item.isPinned && (
                      <span className="cw-review-pin">
                        <Pin /> Nổi bật
                      </span>
                    )}
                    <div className="cw-review-stars" aria-label={`${item.rating} trên 5 sao`}>
                      {renderStars(item.rating)}
                    </div>
                  </div>
                </div>

                {item.tags.length > 0 && (
                  <div className="cw-review-card__tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}

                <p className="cw-review-card__text">{item.content}</p>

                {item.adminReply && (
                  <div className="cw-review-reply">
                    <strong>
                      <ShieldCheck /> Phản hồi từ Nhóm “Bạn Lên Tiếng”
                    </strong>
                    <p>{item.adminReply}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="cw-review-more">
            <button
              type="button"
              className="cw-button cw-button--soft"
              onClick={() => void fetchReviews(reviews.length, true)}
              disabled={loadingMore}
            >
              {loadingMore ? "Đang tải thêm..." : "Xem thêm đánh giá"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
