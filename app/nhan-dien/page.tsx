import type { Metadata } from "next";
import { CuteShell } from "@/components/cute-experience";
import { RecognizeScreen } from "@/components/cute/recognize-screen";

export const metadata: Metadata = {
  title: "Nhận diện hành vi bắt nạt",
  description: "Xem 12 dấu hiệu nhận diện bắt nạt trực tiếp và trực tuyến qua hai infographic dễ hiểu.",
};

export default function RecognitionPage() {
  return (
    <CuteShell screen="recognize">
      <RecognizeScreen />
    </CuteShell>
  );
}
