import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { deleteAdminReview, updateAdminReview } from "@/lib/reviews-db";

export const dynamic = "force-dynamic";

const patchReviewSchema = z.object({
  status: z.enum(["pending", "approved", "hidden"]).optional(),
  isPinned: z.boolean().optional(),
  adminReply: z.string().max(600, "Phản hồi tối đa 600 ký tự.").optional(),
});

function parseId(raw: string): number | null {
  const num = Number(raw);
  if (!Number.isInteger(num) || num <= 0) return null;
  return num;
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated(request))) {
    return Response.json({ error: "Vui lòng đăng nhập quản trị." }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return Response.json({ error: "ID bình luận không hợp lệ." }, { status: 400 });
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = patchReviewSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message ?? "Dữ liệu cập nhật chưa hợp lệ." },
        { status: 400 },
      );
    }

    if (
      parsed.data.status === undefined &&
      parsed.data.isPinned === undefined &&
      parsed.data.adminReply === undefined
    ) {
      return Response.json({ error: "Không có thay đổi nào được gửi lên." }, { status: 400 });
    }

    const updated = await updateAdminReview(id, parsed.data);
    if (!updated) {
      return Response.json({ error: "Không tìm thấy bình luận." }, { status: 404 });
    }

    return Response.json({ ok: true, review: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể cập nhật bình luận.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated(request))) {
    return Response.json({ error: "Vui lòng đăng nhập quản trị." }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return Response.json({ error: "ID bình luận không hợp lệ." }, { status: 400 });
  }

  try {
    const deleted = await deleteAdminReview(id);
    if (!deleted) {
      return Response.json({ error: "Không tìm thấy bình luận." }, { status: 404 });
    }

    return Response.json({ ok: true, deletedId: id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể xóa bình luận.";
    return Response.json({ error: message }, { status: 500 });
  }
}
