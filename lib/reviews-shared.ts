export type ReviewRole = "student" | "teacher" | "parent" | "guest";
export type ReviewStatus = "pending" | "approved" | "hidden";

export const REVIEW_ROLES: Record<ReviewRole, string> = {
  student: "Học sinh",
  teacher: "Giáo viên",
  parent: "Phụ huynh",
  guest: "Khách ghé thăm",
};

export const REVIEW_ROLE_LIST: { value: ReviewRole; label: string }[] = [
  { value: "student", label: "Học sinh" },
  { value: "teacher", label: "Giáo viên" },
  { value: "parent", label: "Phụ huynh" },
  { value: "guest", label: "Khách ghé thăm" },
];

export const REVIEW_QUICK_TAGS = [
  "Dễ hiểu",
  "Giao diện dễ thương",
  "Video hữu ích",
  "Thẻ lật thú vị",
  "Cẩm nang rõ ràng",
  "Hỗ trợ ấm áp",
] as const;

export const RATING_LABELS: Record<number, string> = {
  1: "Cần cải thiện nhiều",
  2: "Tạm ổn, cần bổ sung thêm",
  3: "Khá hữu ích",
  4: "Rất thích & hữu ích",
  5: "Tuyệt vời, rất ý nghĩa!",
};

export interface PublicReview {
  id: number;
  authorName: string;
  authorRole: ReviewRole;
  rating: number;
  tags: string[];
  content: string;
  isPinned: boolean;
  adminReply: string;
  repliedAt: string | null;
  createdAt: string;
}

export interface AdminReview extends PublicReview {
  status: ReviewStatus;
  flagged: boolean;
}

export interface ReviewStats {
  total: number;
  average: number;
  distribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export interface ReviewsPublicResponse {
  reviews: PublicReview[];
  stats: ReviewStats;
  hasMore: boolean;
  requireModeration: boolean;
}

export interface AdminCounts {
  all: number;
  pending: number;
  approved: number;
  hidden: number;
  flagged: number;
}

export interface AdminReviewsResponse {
  reviews: AdminReview[];
  counts: AdminCounts;
  stats: ReviewStats;
  requireModeration: boolean;
}

export function normalizeRole(value: string): ReviewRole {
  if (value === "teacher" || value === "parent" || value === "guest") return value;
  return "student";
}

export function normalizeStatus(value: string): ReviewStatus {
  if (value === "approved" || value === "hidden") return value;
  return "pending";
}

export function parseTagsJson(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string" && item.trim().length > 0).slice(0, 4);
  } catch {
    return [];
  }
}

const SENSITIVE_PHRASES = [
  "dm",
  "đm",
  "vcl",
  "vl",
  "cmm",
  "clm",
  "dit",
  "địt",
  "lon",
  "lồn",
  "cac",
  "cặc",
  "buoi",
  "buồi",
  "óc chó",
  "oc cho",
  "chết đi",
  "chet di",
  "tự tử",
  "tu tu",
  "giết",
  "đồ rác",
  "con điên",
  "thằng điên",
  "ngu dốt",
  "ngu si",
  "đần độn",
];

/**
 * Flags potentially abusive or harmful words so moderators can inspect them easily.
 */
export function detectSensitiveContent(text: string): boolean {
  const normalized = ` ${text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
  if (normalized.length <= 2) return false;
  return SENSITIVE_PHRASES.some((phrase) => normalized.includes(` ${phrase} `));
}

export function formatReviewDate(raw: string): string {
  if (!raw) return "";
  // SQLite CURRENT_TIMESTAMP produces "YYYY-MM-DD HH:MM:SS" in UTC.
  const isoCandidate = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(raw)
    ? `${raw.replace(" ", "T")}Z`
    : raw;
  const date = new Date(isoCandidate);
  if (Number.isNaN(date.getTime())) return raw;
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}
