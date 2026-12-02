import type { Metadata } from "next";
import { CuteExperience } from "@/components/cute-experience";

export const metadata: Metadata = {
  title: "Nhận diện hành vi bắt nạt",
  description: "Xem 12 dấu hiệu nhận diện bắt nạt trực tiếp và trực tuyến qua hai infographic dễ hiểu.",
};

export default function RecognitionPage() {
  return <CuteExperience screen="recognize" />;
}
