import "./globals.css";

export const metadata = {
  title: "Andes Agro CRM",
  description: "Internal CRM dashboard and AI assistant for Andes Agro Global.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
