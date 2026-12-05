import type { Metadata } from "next";
import { AdminReviewsScreen } from "@/components/cute/admin-reviews-screen";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quản trị bình luận & đánh giá",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminReviewsPage() {
  return <AdminReviewsScreen />;
}
