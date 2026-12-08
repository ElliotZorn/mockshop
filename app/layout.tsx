import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mockshop",
  description: "A Next.js shop backed by PostgreSQL",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
