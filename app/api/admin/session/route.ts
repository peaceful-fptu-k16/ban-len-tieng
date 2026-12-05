import {
  buildClearSessionCookie,
  buildSessionCookie,
  createAdminSessionToken,
  isAdminAuthenticated,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authenticated = await isAdminAuthenticated(request);
  return Response.json({ authenticated });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
  const password = typeof body?.password === "string" ? body.password : "";

  if (!password) {
    return Response.json({ error: "Vui lòng nhập mật khẩu quản trị." }, { status: 400 });
  }

  const valid = await verifyAdminPassword(password);
  if (!valid) {
    return Response.json({ error: "Mật khẩu quản trị chưa chính xác." }, { status: 401 });
  }

  const token = await createAdminSessionToken();
  return Response.json(
    { ok: true, authenticated: true },
    {
      status: 200,
      headers: {
        "Set-Cookie": buildSessionCookie(token, request),
      },
    },
  );
}

export async function DELETE(request: Request) {
  return Response.json(
    { ok: true, authenticated: false },
    {
      status: 200,
      headers: {
        "Set-Cookie": buildClearSessionCookie(request),
      },
    },
  );
}
