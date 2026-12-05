import type { Metadata } from "next";
import { CuteShell } from "@/components/cute-experience";
import { HelpFriendScreen } from "@/components/cute/help-friend-screen";

export const metadata: Metadata = {
  title: "Biết cách giúp bạn",
  description: "Áp dụng công thức 3B để ở bên, bảo vệ bạn đúng cách và kết nối người lớn đáng tin cậy.",
};

export default function HelpFriendPage() {
  return (
    <CuteShell screen="challenge">
      <HelpFriendScreen />
    </CuteShell>
  );
}
