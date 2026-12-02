import type { Metadata } from "next";
import { CuteExperience } from "@/components/cute-experience";

export const metadata: Metadata = {
  title: "Biết cách giúp bạn",
  description: "Áp dụng công thức 3B để ở bên, bảo vệ bạn đúng cách và kết nối người lớn đáng tin cậy.",
};

export default function HelpFriendPage() {
  return <CuteExperience screen="challenge" />;
}
