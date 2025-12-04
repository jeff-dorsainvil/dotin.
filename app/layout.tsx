import type React from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GeistSans } from "geist/font/sans";
import "../app/globals.css";
import { EnvironmentProvider } from "@/lib/contexts/EnvironmentContext";
import { AuthProvider } from '@/lib/contexts/AuthContext';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} scroll-smooth`}>
      <head />
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <EnvironmentProvider>
            <AuthProvider>
              <TooltipProvider>{children}</TooltipProvider>
            </AuthProvider>
          </EnvironmentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
