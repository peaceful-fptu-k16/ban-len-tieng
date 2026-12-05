import type { Metadata } from "next";
import { CuteShell } from "@/components/cute-experience";
import { HandbookScreen } from "@/components/cute/handbook-screen";

export const metadata: Metadata = {
  title: "Cẩm nang bạn lên tiếng",
  description: "Bộ ghi nhớ bốn bước ngắn gọn và câu mở lời gợi ý giúp bạn lên tiếng an toàn.",
};

export default function HandbookPage() {
  return (
    <CuteShell screen="handbook">
      <HandbookScreen />
    </CuteShell>
  );
}
