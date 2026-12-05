import type { Metadata } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import "./globals.css";
import "./cute.css";

export const metadata: Metadata = {
  title: {
    default: "Bạn ơi, lên tiếng! | Cùng xây dựng trường học an toàn",
    template: "%s | Bạn ơi, lên tiếng!",
  },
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
      <head>
        <link rel="preconnect" href="https://i.ytimg.com" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
