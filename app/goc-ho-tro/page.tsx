import type { Metadata } from "next";
import { CuteExperience } from "@/components/cute-experience";

export const metadata: Metadata = {
  title: "Góc hỗ trợ & Hộp thư số",
  description: "Hộp thư số, mô hình “Bạn lên tiếng”, các bước hành động an toàn và vòng tròn người lớn đáng tin cậy.",
};

export default function SupportCornerPage() {
  return <CuteExperience screen="safety" />;
}
