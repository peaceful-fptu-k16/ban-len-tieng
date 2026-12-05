"use client";

import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Cloud,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MessageSquareReply,
  Pin,
  PinOff,
  RefreshCw,
  Search,
  ShieldCheck,
  Star,
  Trash2,
} from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  REVIEW_ROLES,
  formatReviewDate,
  type AdminCounts,
  type AdminReview,
  type AdminReviewsResponse,
  type ReviewStats,
  type ReviewStatus,
} from "@/lib/reviews-shared";
import { Link } from "./layout-chrome";

type StatusFilter = "all" | ReviewStatus | "flagged";

const EMPTY_COUNTS: AdminCounts = {
  all: 0,
  pending: 0,
  approved: 0,
  hidden: 0,
  flagged: 0,
};

const EMPTY_STATS: ReviewStats = {
  total: 0,
  average: 0,
  distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
};

const STATUS_LABEL: Record<ReviewStatus, string> = {
  pending: "Chờ duyệt",
  approved: "Đã duyệt",
  hidden: "Đã ẩn",
};

export function AdminReviewsScreen() {
  const [authChecking, setAuthChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [counts, setCounts] = useState<AdminCounts>(EMPTY_COUNTS);
  const [stats, setStats] = useState<ReviewStats>(EMPTY_STATS);
  const [requireModeration, setRequireModeration] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [busyId, setBusyId] = useState<number | null>(null);
  const [settingsBusy, setSettingsBusy] = useState(false);
  const [replyOpenId, setReplyOpenId] = useState<number | null>(null);
  const [replyDraft, setReplyDraft] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const fetchAdminData = useCallback(async (): Promise<AdminReviewsResponse | null> => {
    const params = new URLSearchParams();
    params.set("status", statusFilter);
    params.set("rating", ratingFilter);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());

    const res = await fetch(`/api/admin/reviews?${params.toString()}`, {
      cache: "no-store",
    });
    if (res.status === 401) {
      return null;
    }
    const data = (await res.json()) as Partial<AdminReviewsResponse> & { error?: string };
    if (!res.ok) {
      throw new Error(data.error || "Không thể tải danh sách bình luận.");
    }
    return {
      reviews: Array.isArray(data.reviews) ? data.reviews : [],
      counts: data.counts ?? EMPTY_COUNTS,
      stats: data.stats ?? EMPTY_STATS,
      requireModeration: typeof data.requireModeration === "boolean" ? data.requireModeration : true,
    };
  }, [statusFilter, ratingFilter, searchQuery]);

  const applyAdminData = useCallback((data: AdminReviewsResponse | null) => {
    if (!data) {
      setAuthenticated(false);
      return;
    }
    setReviews(data.reviews);
    setCounts(data.counts);
    setStats(data.stats);
    setRequireModeration(data.requireModeration);
    setDataError(null);
  }, []);

  const loadAdminReviews = useCallback(async () => {
    setDataLoading(true);
    setDataError(null);
    try {
      const data = await fetchAdminData();
      applyAdminData(data);
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Đã có lỗi xảy ra.");
    } finally {
      setDataLoading(false);
    }
  }, [fetchAdminData, applyAdminData]);

  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" })
      .then((res) => res.json() as Promise<{ authenticated?: boolean }>)
      .then((data) => {
        setAuthenticated(Boolean(data.authenticated));
      })
      .catch(() => {
        setAuthenticated(false);
      })
      .finally(() => {
        setAuthChecking(false);
      });
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;
    fetchAdminData()
      .then((data) => {
        if (!cancelled) applyAdminData(data);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setDataError(error instanceof Error ? error.message : "Đã có lỗi xảy ra.");
        }
      })
      .finally(() => {
        if (!cancelled) setDataLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [authenticated, fetchAdminData, applyAdminData]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { authenticated?: boolean; error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Đăng nhập không thành công.");
      }
      setAuthenticated(true);
      setPassword("");
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Không thể đăng nhập.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setReviews([]);
  };

  const toggleModerationMode = async () => {
    setSettingsBusy(true);
    try {
      const next = !requireModeration;
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requireModeration: next }),
      });
      const data = (await res.json()) as { requireModeration?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error || "Không thể đổi chế độ duyệt.");
      if (typeof data.requireModeration === "boolean") {
        setRequireModeration(data.requireModeration);
      }
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Không thể lưu cài đặt.");
    } finally {
      setSettingsBusy(false);
    }
  };

  const patchReview = async (
    id: number,
    payload: { status?: ReviewStatus; isPinned?: boolean; adminReply?: string },
  ) => {
    setBusyId(id);
    setDataError(null);
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Không thể cập nhật bình luận.");
      await loadAdminReviews();
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Không thể cập nhật.");
    } finally {
      setBusyId(null);
    }
  };

  const deleteReview = async (id: number) => {
    setBusyId(id);
    setDataError(null);
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Không thể xóa bình luận.");
      setConfirmDeleteId(null);
      await loadAdminReviews();
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Không thể xóa.");
    } finally {
      setBusyId(null);
    }
  };

  const openReplyBox = (item: AdminReview) => {
    if (replyOpenId === item.id) {
      setReplyOpenId(null);
      setReplyDraft("");
    } else {
      setReplyOpenId(item.id);
      setReplyDraft(item.adminReply || "");
    }
  };

  return (
    <div className="cw-root cw-admin-root">
      <header className="cw-admin-topbar">
        <div className="cw-shell cw-admin-topbar__inner">
          <Link className="cw-brand" href="/">
            <span className="cw-brand__cloud">
              <Cloud />
            </span>
            <span>
              <strong>Bạn ơi, lên tiếng!</strong>
              <small>Khu vực quản trị bình luận</small>
            </span>
          </Link>
          <div className="cw-admin-topbar__actions">
            <Link className="cw-button cw-button--white" href="/goc-ho-tro#danh-gia">
              Xem Góc hỗ trợ <ExternalLink />
            </Link>
            {authenticated && (
              <button type="button" className="cw-button cw-button--soft" onClick={handleLogout}>
                <LogOut /> Đăng xuất
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="cw-shell cw-admin-shell">
        {authChecking ? (
          <div className="cw-admin-login">
            <p>Đang kiểm tra phiên đăng nhập quản trị...</p>
          </div>
        ) : !authenticated ? (
          <div className="cw-admin-login">
            <span className="cw-kicker">
              <Lock /> Khu vực dành cho Ban quản trị
            </span>
            <h1>Đăng nhập kiểm duyệt bình luận</h1>
            <p>
              Nhập mật khẩu quản trị để xem bình luận chờ duyệt, phê duyệt, phản hồi học sinh hoặc xóa nội dung không
              phù hợp.
            </p>
            <form onSubmit={handleLogin}>
              <label htmlFor="cw-admin-password">Mật khẩu quản trị</label>
              <div className="cw-admin-password-wrap">
                <input
                  id="cw-admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Nhập mật khẩu..."
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
              {loginError && (
                <div className="cw-review-alert cw-review-alert--error" role="alert">
                  <AlertTriangle />
                  <span>{loginError}</span>
                </div>
              )}
              <button type="submit" className="cw-button cw-button--primary" disabled={loginLoading}>
                <ShieldCheck /> {loginLoading ? "Đang xác thực..." : "Đăng nhập quản trị"}
              </button>
            </form>
            <Link className="cw-admin-back" href="/">
              <ArrowLeft /> Quay lại trang chủ
            </Link>
          </div>
        ) : (
          <div className="cw-admin-dashboard">
            <div className="cw-admin-mode">
              <div>
                <span className="cw-kicker">
                  <ShieldCheck /> Chế độ kiểm duyệt
                </span>
                <h2>
                  {requireModeration
                    ? "Đang bật: Duyệt trước khi hiển thị công khai"
                    : "Đang tắt: Bình luận mới sẽ hiển thị ngay (trừ nội dung bị gắn cờ)"}
                </h2>
                <p>
                  Khuyên dùng chế độ <strong>Duyệt trước</strong> để bảo vệ học sinh khỏi tin nhắn trêu chọc hoặc spam.
                </p>
              </div>
              <button
                type="button"
                className={`cw-admin-switch ${requireModeration ? "is-on" : ""}`}
                onClick={toggleModerationMode}
                disabled={settingsBusy}
                aria-pressed={requireModeration}
              >
                <span />
                <strong>{requireModeration ? "Duyệt trước: BẬT" : "Duyệt trước: TẮT"}</strong>
              </button>
            </div>

            <div className="cw-admin-kpis">
              <article>
                <small>Tổng bình luận</small>
                <strong>{counts.all}</strong>
              </article>
              <article>
                <small>Điểm trung bình</small>
                <strong>
                  {stats.total > 0 ? `${stats.average.toFixed(1)} ★` : "—"}
                </strong>
              </article>
              <article className="is-pending">
                <small>Đang chờ duyệt</small>
                <strong>{counts.pending}</strong>
              </article>
              <article className="is-approved">
                <small>Đã duyệt / Đã ẩn</small>
                <strong>
                  {counts.approved} / {counts.hidden}
                </strong>
              </article>
            </div>

            <div className="cw-admin-filters">
              <div className="cw-admin-tabs" role="tablist" aria-label="Lọc theo trạng thái">
                {(
                  [
                    ["all", `Tất cả (${counts.all})`],
                    ["pending", `Chờ duyệt (${counts.pending})`],
                    ["approved", `Đã duyệt (${counts.approved})`],
                    ["hidden", `Đã ẩn (${counts.hidden})`],
                    ["flagged", `Cần chú ý (${counts.flagged})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    type="button"
                    key={key}
                    className={statusFilter === key ? "is-active" : ""}
                    onClick={() => setStatusFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="cw-admin-tools">
                <label className="cw-admin-search">
                  <Search />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Tìm tên hoặc nội dung..."
                  />
                </label>

                <select
                  aria-label="Lọc theo số sao"
                  value={ratingFilter}
                  onChange={(event) => setRatingFilter(event.target.value)}
                >
                  <option value="all">Tất cả số sao</option>
                  <option value="5">5 sao</option>
                  <option value="4">4 sao</option>
                  <option value="3">3 sao</option>
                  <option value="2">2 sao</option>
                  <option value="1">1 sao</option>
                </select>

                <button
                  type="button"
                  className="cw-admin-refresh"
                  onClick={() => void loadAdminReviews()}
                  disabled={dataLoading}
                >
                  <RefreshCw /> Làm mới
                </button>
              </div>
            </div>

            {dataError && (
              <div className="cw-review-alert cw-review-alert--error" role="alert">
                <AlertTriangle />
                <span>{dataError}</span>
              </div>
            )}

            {dataLoading ? (
              <div className="cw-review-empty">Đang tải danh sách bình luận...</div>
            ) : reviews.length === 0 ? (
              <div className="cw-review-empty">Không có bình luận nào khớp với bộ lọc hiện tại.</div>
            ) : (
              <div className="cw-admin-list">
                {reviews.map((item) => {
                  const busy = busyId === item.id;
                  return (
                    <article
                      className={`cw-admin-card cw-admin-card--${item.status}`}
                      key={item.id}
                    >
                      <div className="cw-admin-card__head">
                        <div className="cw-admin-card__who">
                          <strong>{item.authorName}</strong>
                          <span>{REVIEW_ROLES[item.authorRole]}</span>
                          <small>{formatReviewDate(item.createdAt)}</small>
                        </div>
                        <div className="cw-admin-card__flags">
                          {item.flagged && (
                            <span className="cw-admin-badge cw-admin-badge--flag">
                              <AlertTriangle /> Từ nhạy cảm
                            </span>
                          )}
                          {item.isPinned && (
                            <span className="cw-admin-badge cw-admin-badge--pin">
                              <Pin /> Đã ghim
                            </span>
                          )}
                          <span className={`cw-admin-badge cw-admin-badge--${item.status}`}>
                            {STATUS_LABEL[item.status]}
                          </span>
                          <div className="cw-review-stars">
                            {[1, 2, 3, 4, 5].map((value) => (
                              <Star key={value} className={value <= item.rating ? "is-filled" : ""} />
                            ))}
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

                      <p className="cw-admin-card__text">{item.content}</p>

                      {item.adminReply && (
                        <div className="cw-review-reply">
                          <strong>
                            <ShieldCheck /> Phản hồi đã lưu
                          </strong>
                          <p>{item.adminReply}</p>
                        </div>
                      )}

                      <div className="cw-admin-actions">
                        {item.status !== "approved" && (
                          <button
                            type="button"
                            className="is-approve"
                            disabled={busy}
                            onClick={() => void patchReview(item.id, { status: "approved" })}
                          >
                            <Check /> Duyệt hiển thị
                          </button>
                        )}
                        {item.status !== "hidden" && (
                          <button
                            type="button"
                            className="is-hide"
                            disabled={busy}
                            onClick={() => void patchReview(item.id, { status: "hidden" })}
                          >
                            <EyeOff /> Ẩn
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void patchReview(item.id, { isPinned: !item.isPinned })}
                        >
                          {item.isPinned ? <PinOff /> : <Pin />}
                          {item.isPinned ? "Bỏ ghim" : "Ghim nổi bật"}
                        </button>
                        <button type="button" disabled={busy} onClick={() => openReplyBox(item)}>
                          <MessageSquareReply /> {item.adminReply ? "Sửa phản hồi" : "Phản hồi"}
                        </button>

                        {confirmDeleteId === item.id ? (
                          <div className="cw-admin-confirm">
                            <button
                              type="button"
                              className="is-danger"
                              disabled={busy}
                              onClick={() => void deleteReview(item.id)}
                            >
                              Xác nhận xóa
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setConfirmDeleteId(null)}
                            >
                              Hủy
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="is-danger-outline"
                            disabled={busy}
                            onClick={() => setConfirmDeleteId(item.id)}
                          >
                            <Trash2 /> Xóa
                          </button>
                        )}
                      </div>

                      {replyOpenId === item.id && (
                        <div className="cw-admin-reply-box">
                          <textarea
                            rows={2}
                            value={replyDraft}
                            onChange={(event) => setReplyDraft(event.target.value)}
                            placeholder="Nhập phản hồi chính thức từ Nhóm “Bạn Lên Tiếng”..."
                            maxLength={600}
                          />
                          <div>
                            <button
                              type="button"
                              className="cw-button cw-button--primary"
                              disabled={busy}
                              onClick={async () => {
                                await patchReview(item.id, { adminReply: replyDraft });
                                setReplyOpenId(null);
                              }}
                            >
                              Lưu phản hồi
                            </button>
                            {item.adminReply && (
                              <button
                                type="button"
                                className="cw-button cw-button--soft"
                                disabled={busy}
                                onClick={async () => {
                                  await patchReview(item.id, { adminReply: "" });
                                  setReplyOpenId(null);
                                }}
                              >
                                Xóa phản hồi
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
