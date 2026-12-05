import { z } from "zod";
import { createGuestReview, listPublicReviews } from "@/lib/reviews-db";
import { detectSensitiveContent, REVIEW_QUICK_TAGS } from "@/lib/reviews-shared";

export const dynamic = "force-dynamic";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

const createReviewSchema = z.object({
  authorName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên hoặc chọn Ẩn danh.")
    .max(60, "Tên tối đa 60 ký tự."),
  authorRole: z.enum(["student", "teacher", "parent", "guest"]).optional().default("student"),
  rating: z.coerce
    .number()
    .int()
    .min(1, "Vui lòng chọn số sao từ 1 đến 5.")
    .max(5, "Số sao tối đa là 5."),
  tags: z.array(z.string()).optional().default([]),
  content: z
    .string()
    .trim()
    .min(5, "Nội dung cảm nhận cần ít nhất 5 ký tự.")
    .max(600, "Nội dung cảm nhận tối đa 600 ký tự."),
  website: z.string().optional().default(""),
});

function getClientKey(request: Request): string {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";
  return ip;
}

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const existing = (rateBuckets.get(key) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (existing.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(key, existing);
    return false;
  }
  existing.push(now);
  rateBuckets.set(key, existing);
  return true;
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const featured = url.searchParams.get("featured") === "1";
    const rawLimit = Number(url.searchParams.get("limit") ?? (featured ? 3 : 12));
    const rawOffset = Number(url.searchParams.get("offset") ?? 0);

    const limit = Number.isFinite(rawLimit) ? Math.min(50, Math.max(1, Math.trunc(rawLimit))) : 12;
    const offset = Number.isFinite(rawOffset) ? Math.max(0, Math.trunc(rawOffset)) : 0;

    const data = await listPublicReviews({ limit, offset });
    return Response.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=15, stale-while-revalidate=60",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể tải danh sách đánh giá.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = createReviewSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Dữ liệu chưa hợp lệ.";
      return Response.json({ error: firstIssue }, { status: 400 });
    }

    const { authorName, authorRole, rating, tags, content, website } = parsed.data;

    // Silent drop for automated honeypot submissions.
    if (website.trim().length > 0) {
      return Response.json(
        {
          ok: true,
          status: "pending",
          message: "Cảm ơn bạn! Đánh giá đã được ghi nhận và đang chờ duyệt trước khi hiển thị.",
        },
        { status: 201 },
      );
    }

    if (!checkRateLimit(getClientKey(request))) {
      return Response.json(
        { error: "Bạn vừa gửi khá nhiều đánh giá liên tiếp. Hãy thử lại sau vài phút nhé!" },
        { status: 429 },
      );
    }

    const allowedTagSet = new Set<string>(REVIEW_QUICK_TAGS);
    const cleanTags = Array.from(new Set(tags.filter((tag) => allowedTagSet.has(tag)))).slice(0, 4);
    const flagged = detectSensitiveContent(`${authorName} ${content}`);

    const { status, review } = await createGuestReview({
      authorName,
      authorRole,
      rating,
      tags: cleanTags,
      content,
      flagged,
    });

    const message =
      status === "approved"
        ? "Cảm ơn bạn! Đánh giá của bạn đã được đăng công khai."
        : "Cảm ơn bạn! Đánh giá đã được gửi tới Ban quản trị để duyệt trước khi hiển thị.";

    return Response.json({ ok: true, status, message, review }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể gửi đánh giá lúc này.";
    return Response.json({ error: message }, { status: 500 });
  }
}
