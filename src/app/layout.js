import "./globals.css";

export const metadata = {
  title: "Maily - Branding Portfolio",
  description: "Branding that you need indeed.",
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
