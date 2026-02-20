import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gog OAuth Helper – Policy",
  description: "Privacy Policy + Terms for a personal OAuth helper.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div style={{
          maxWidth: 860,
          margin: "0 auto",
          padding: "16px 20px",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
        }}>
          <nav style={{
            display: "flex",
            gap: 16,
            padding: "12px 0",
            borderBottom: "1px solid #eee",
            marginBottom: 24,
            fontSize: 14,
          }}>
            <a href="/" style={{ color: "#111", textDecoration: "none" }}>Privacy</a>
            <a href="/terms" style={{ color: "#111", textDecoration: "none" }}>Terms</a>
          </nav>
        </div>
        {children}
      </body>
    </html>
  );
}
