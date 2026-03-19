import "./globals.css";

export const metadata = {
  title: "API Integration",
  description: "SPA integrada con un back en Spring Boot"
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
