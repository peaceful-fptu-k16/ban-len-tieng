import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listAdminReviews } from "@/lib/reviews-db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated(request))) {
    return Response.json({ error: "Vui lòng đăng nhập quản trị." }, { status: 401 });
  }

  try {
    const url = new URL(request.url);
    const statusFilter = url.searchParams.get("status") ?? "all";
    const ratingFilter = url.searchParams.get("rating") ?? "all";
    const query = url.searchParams.get("q") ?? "";

    const data = await listAdminReviews({ statusFilter, ratingFilter, query });
    return Response.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể tải danh sách quản trị.";
    return Response.json({ error: message }, { status: 500 });
  }
}
