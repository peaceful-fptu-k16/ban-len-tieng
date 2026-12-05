import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { setRequireModeration } from "@/lib/reviews-db";

export const dynamic = "force-dynamic";

const settingsSchema = z.object({
  requireModeration: z.boolean(),
});

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated(request))) {
    return Response.json({ error: "Vui lòng đăng nhập quản trị." }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json({ error: "Thiết lập chưa hợp lệ." }, { status: 400 });
    }

    const updated = await setRequireModeration(parsed.data.requireModeration);
    return Response.json({ ok: true, requireModeration: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể lưu cài đặt.";
    return Response.json({ error: message }, { status: 500 });
  }
}
