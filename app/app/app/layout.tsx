
import "./globals.css";

export const metadata = {
  title: "مطعمي السوداني",
  description: "نظام إدارة المطعم السوداني",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
