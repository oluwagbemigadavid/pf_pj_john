import "./globals.css";

export const metadata = {
  title: "John - Brand Identity & Package Designer",
  description: "Portfolio of John, a Brand Identity & Package Designer based in Tokyo, specializing in bold visual identities and packaging.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="antialiased overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
