import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { BottomNav } from "@/components/layout/BottomNav";
import { Container } from "@/components/layout/Container";
import { UIProvider } from "@/components/layout/UIContext";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Start - Onboarding de desenvolvedores",
  description:
    "Passo a passo e checklist para montar o ambiente de desenvolvimento.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
        <UIProvider>
          <Header />
          <MobileSidebar />
          <div className="flex min-h-[calc(100vh-3.5rem)]">
            <Sidebar />
            <main className="min-w-0 flex-1 pb-20 md:pb-0">
              <Container>{children}</Container>
            </main>
          </div>
          <BottomNav />
        </UIProvider>
      </body>
    </html>
  );
}
