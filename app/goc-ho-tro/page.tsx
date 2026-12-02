import type { Metadata } from "next";
import { CuteExperience } from "@/components/cute-experience";

export const metadata: Metadata = {
  title: "Góc hỗ trợ & Tổng đài 111",
  description: "Các bước hành động ngay, câu mở lời theo đối tượng, vòng tròn an toàn và Tổng đài Quốc gia 111.",
};

export default function SupportCornerPage() {
  return <CuteExperience screen="safety" />;
}
