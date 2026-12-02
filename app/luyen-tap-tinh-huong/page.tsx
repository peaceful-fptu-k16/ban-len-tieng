import type { Metadata } from "next";
import { CuteExperience } from "@/components/cute-experience";

export const metadata: Metadata = {
  title: "Luyện tập tình huống",
  description: "Chơi trò chơi Wayground, lật 10 thẻ tình huống và xem video tình huống an toàn.",
};

export default function PracticeScenariosPage() {
  return <CuteExperience screen="voice" />;
}
