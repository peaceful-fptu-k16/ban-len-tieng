import type { Metadata } from "next";
import "./globals.css";
import "./cute.css";

export const metadata: Metadata = {
  title: "Bạn lên tiếng | Cùng xây dựng trường học an toàn",
  description:
    "Không gian tương tác giúp học sinh THCS nhận diện bắt nạt, ứng xử an toàn và tìm người lớn đáng tin cậy.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">{children}</body>
    </html>
  );
}
