import { Sidebar } from "@/components/Sidebar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: Readonly<MainLayoutProps>) {
  return (
    <div className="flex min-h-screen bg-background-main">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 pb-24 text-text-primary ml-72">
        <div className="max-w-4xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
