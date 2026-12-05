import type { Metadata } from "next";
import { CuteShell } from "@/components/cute-experience";
import { PracticeScreen } from "@/components/cute/practice-screen";

export const metadata: Metadata = {
  title: "Luyện tập tình huống",
  description: "Chơi trò chơi Wayground, lật 10 thẻ tình huống và xem video tình huống an toàn.",
};

export default function PracticeScenariosPage() {
  return (
    <CuteShell screen="voice">
      <PracticeScreen />
    </CuteShell>
  );
}
