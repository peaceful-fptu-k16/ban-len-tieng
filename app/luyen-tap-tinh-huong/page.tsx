import type { Metadata } from "next";
import { CuteExperience } from "@/components/cute-experience";

export const metadata: Metadata = {
  title: "Luyện tập tình huống",
  description: "Chơi trò chơi Wayground, thử xử lý nhanh, lật thẻ ghi nhớ và xem video tình huống an toàn.",
};

export default function PracticeScenariosPage() {
  return <CuteExperience screen="voice" />;
}
