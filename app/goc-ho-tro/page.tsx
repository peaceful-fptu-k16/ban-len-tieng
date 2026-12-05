import type { Metadata } from "next";
import { CuteShell } from "@/components/cute-experience";
import { SafetyScreen } from "@/components/cute/safety-screen";

export const metadata: Metadata = {
  title: "Góc hỗ trợ & Hộp thư số",
  description: "Hộp thư số, mô hình “Bạn lên tiếng”, các bước hành động an toàn và vòng tròn người lớn đáng tin cậy.",
};

export default function SupportCornerPage() {
  return (
    <CuteShell screen="safety">
      <SafetyScreen />
    </CuteShell>
  );
}
