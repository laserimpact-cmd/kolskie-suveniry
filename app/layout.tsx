// app/layout.tsx
import { RegionProvider } from "./context/RegionContext"; 
import Background from "@/app/components/Background";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen">
        <RegionProvider>
          <Background />
          <main className="relative z-10 w-full">
            {children}
          </main>
        </RegionProvider>
      </body>
    </html>
  );
}