import { get, put } from "@vercel/blob";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  normalizeRole,
  normalizeStatus,
  type AdminCounts,
  type AdminReview,
  type AdminReviewsResponse,
  type PublicReview,
  type ReviewRole,
  type ReviewStats,
  type ReviewStatus,
  type ReviewsPublicResponse,
} from "./reviews-shared";

const BLOB_PATHNAME = "reviews-store.json";
const LOCAL_STORE_PATH = path.join(process.cwd(), ".data", "reviews-store.json");
const STORE_CACHE_TTL_MS = 30_000;

interface ReviewsStoreData {
  nextId: number;
  requireModeration: boolean;
  reviews: AdminReview[];
}

let cachedStore: { data: ReviewsStoreData; expiresAt: number } | null = null;

function defaultStore(): ReviewsStoreData {
  return {
    nextId: 1,
    requireModeration: true,
    reviews: [],
  };
}

function sanitizeStore(raw: unknown): ReviewsStoreData {
  if (!raw || typeof raw !== "object") return defaultStore();
  const obj = raw as Record<string, unknown>;
  const list = Array.isArray(obj.reviews) ? obj.reviews : [];
  const reviews: AdminReview[] = list
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((item, idx) => ({
      id: typeof item.id === "number" && Number.isInteger(item.id) ? item.id : idx + 1,
      authorName: typeof item.authorName === "string" ? item.authorName : "Bạn học sinh",
      authorRole: normalizeRole(typeof item.authorRole === "string" ? item.authorRole : "student"),
      rating:
        typeof item.rating === "number" ? Math.min(5, Math.max(1, Math.trunc(item.rating))) : 5,
      tags: Array.isArray(item.tags)
        ? item.tags.filter((t): t is string => typeof t === "string").slice(0, 4)
        : [],
      content: typeof item.content === "string" ? item.content : "",
      isPinned: Boolean(item.isPinned),
      adminReply: typeof item.adminReply === "string" ? item.adminReply : "",
      repliedAt: typeof item.repliedAt === "string" ? item.repliedAt : null,
      createdAt: typeof item.createdAt === "string" ? item.createdAt : new Date().toISOString(),
      status: normalizeStatus(typeof item.status === "string" ? item.status : "pending"),
      flagged: Boolean(item.flagged),
    }));

  const maxId = reviews.reduce((acc, item) => Math.max(acc, item.id), 0);
  const nextId =
    typeof obj.nextId === "number" && obj.nextId > maxId ? Math.trunc(obj.nextId) : maxId + 1;

  return {
    nextId,
    requireModeration: typeof obj.requireModeration === "boolean" ? obj.requireModeration : true,
    reviews,
  };
}

function usesVercelBlob(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

async function readStore(options?: { forceFresh?: boolean }): Promise<ReviewsStoreData> {
  if (!options?.forceFresh && cachedStore && cachedStore.expiresAt > Date.now()) {
    return cachedStore.data;
  }

  let loaded: ReviewsStoreData;
  if (usesVercelBlob()) {
    const result = await get(BLOB_PATHNAME, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) {
      loaded = defaultStore();
    } else {
      try {
        const text = await new Response(result.stream).text();
        loaded = sanitizeStore(JSON.parse(text));
      } catch {
        loaded = defaultStore();
      }
    }
  } else {
    try {
      const text = await readFile(LOCAL_STORE_PATH, "utf8");
      loaded = sanitizeStore(JSON.parse(text));
    } catch {
      loaded = defaultStore();
    }
  }

  cachedStore = { data: loaded, expiresAt: Date.now() + STORE_CACHE_TTL_MS };
  return loaded;
}

async function writeStore(store: ReviewsStoreData): Promise<void> {
  const payload = JSON.stringify(store, null, 2);
  if (usesVercelBlob()) {
    await put(BLOB_PATHNAME, payload, {
      access: "private",
      allowOverwrite: true,
      contentType: "application/json",
    });
  } else {
    await mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
    await writeFile(LOCAL_STORE_PATH, payload, "utf8");
  }
  cachedStore = { data: store, expiresAt: Date.now() + STORE_CACHE_TTL_MS };
}

export function sortReviews(items: AdminReview[]): AdminReview[] {
  return [...items].sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
    const timeDiff = Date.parse(b.createdAt) - Date.parse(a.createdAt);
    if (Number.isFinite(timeDiff) && timeDiff !== 0) return timeDiff;
    return b.id - a.id;
  });
}

export function computeStatsFromList(items: AdminReview[]): ReviewStats {
  const approved = items.filter((item) => item.status === "approved");
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;

  for (const item of approved) {
    const rating = Math.min(5, Math.max(1, Math.trunc(item.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[rating] += 1;
    sum += rating;
  }

  const total = approved.length;
  const average = total > 0 ? Number((sum / total).toFixed(1)) : 0;
  return { total, average, distribution };
}

function toPublicReview(item: AdminReview): PublicReview {
  return {
    id: item.id,
    authorName: item.authorName,
    authorRole: item.authorRole,
    rating: item.rating,
    tags: item.tags,
    content: item.content,
    isPinned: item.isPinned,
    adminReply: item.adminReply,
    repliedAt: item.repliedAt,
    createdAt: item.createdAt,
  };
}

export async function listPublicReviews({
  limit,
  offset,
}: {
  limit: number;
  offset: number;
}): Promise<ReviewsPublicResponse> {
  const store = await readStore();
  const approved = sortReviews(store.reviews.filter((item) => item.status === "approved"));
  const sliced = approved.slice(offset, offset + limit);
  const hasMore = offset + limit < approved.length;
  return {
    reviews: sliced.map(toPublicReview),
    stats: computeStatsFromList(store.reviews),
    hasMore,
    requireModeration: store.requireModeration,
  };
}

export async function createGuestReview(input: {
  authorName: string;
  authorRole: ReviewRole;
  rating: number;
  tags: string[];
  content: string;
  flagged: boolean;
}): Promise<{ status: ReviewStatus; review: PublicReview }> {
  const store = await readStore({ forceFresh: true });
  const status: ReviewStatus = store.requireModeration || input.flagged ? "pending" : "approved";
  const created: AdminReview = {
    id: store.nextId,
    authorName: input.authorName,
    authorRole: input.authorRole,
    rating: input.rating,
    tags: input.tags,
    content: input.content,
    isPinned: false,
    adminReply: "",
    repliedAt: null,
    createdAt: new Date().toISOString(),
    status,
    flagged: input.flagged,
  };

  store.nextId += 1;
  store.reviews.unshift(created);
  await writeStore(store);

  return { status, review: toPublicReview(created) };
}

export async function listAdminReviews({
  statusFilter,
  ratingFilter,
  query,
}: {
  statusFilter: string;
  ratingFilter: string;
  query: string;
}): Promise<AdminReviewsResponse> {
  const store = await readStore({ forceFresh: true });
  const sorted = sortReviews(store.reviews);

  const counts: AdminCounts = {
    all: sorted.length,
    pending: sorted.filter((r) => r.status === "pending").length,
    approved: sorted.filter((r) => r.status === "approved").length,
    hidden: sorted.filter((r) => r.status === "hidden").length,
    flagged: sorted.filter((r) => r.flagged).length,
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = sorted.filter((item) => {
    if (statusFilter === "flagged") {
      if (!item.flagged) return false;
    } else if (statusFilter !== "all" && item.status !== statusFilter) {
      return false;
    }

    if (ratingFilter !== "all" && String(item.rating) !== ratingFilter) {
      return false;
    }

    if (normalizedQuery) {
      const haystack = `${item.authorName} ${item.content} ${item.adminReply} ${item.tags.join(" ")}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });

  return {
    reviews: filtered,
    counts,
    stats: computeStatsFromList(sorted),
    requireModeration: store.requireModeration,
  };
}

export async function updateAdminReview(
  id: number,
  patch: { status?: ReviewStatus; isPinned?: boolean; adminReply?: string },
): Promise<AdminReview | null> {
  const store = await readStore({ forceFresh: true });
  const target = store.reviews.find((item) => item.id === id);
  if (!target) return null;

  if (patch.status !== undefined) {
    target.status = patch.status;
  }
  if (patch.isPinned !== undefined) {
    target.isPinned = patch.isPinned;
  }
  if (patch.adminReply !== undefined) {
    const trimmed = patch.adminReply.trim();
    target.adminReply = trimmed;
    target.repliedAt = trimmed ? new Date().toISOString() : null;
  }

  await writeStore(store);
  return target;
}

export async function deleteAdminReview(id: number): Promise<boolean> {
  const store = await readStore({ forceFresh: true });
  const prevLen = store.reviews.length;
  store.reviews = store.reviews.filter((item) => item.id !== id);
  if (store.reviews.length === prevLen) return false;
  await writeStore(store);
  return true;
}

export async function setRequireModeration(value: boolean): Promise<boolean> {
  const store = await readStore({ forceFresh: true });
  store.requireModeration = value;
  await writeStore(store);
  return value;
}
