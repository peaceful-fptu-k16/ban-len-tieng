import type { Metadata } from "next";
import { CuteExperience } from "@/components/cute-experience";

export const metadata: Metadata = {
  title: "Cẩm nang bạn lên tiếng",
  description: "Bộ ghi nhớ bốn bước ngắn gọn và câu mở lời gợi ý giúp bạn lên tiếng an toàn.",
};

export default function HandbookPage() {
  return <CuteExperience screen="handbook" />;
}
