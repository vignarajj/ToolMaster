import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useGlobalShortcuts } from "@/hooks/use-keyboard-shortcuts";

interface MainLayoutProps {
  icon: LucideIcon;
  title: string;
  description: string;
  children: React.ReactNode;
}

export function MainLayout({ icon: Icon, title, description, children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Enable global keyboard shortcuts
  useGlobalShortcuts();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Drawer for narrow screens */}
      <div className="xl:hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            {/* The section sign: the same pictogram as in the navigation. */}
            <div className="mb-6 border-b-[3px] border-primary pb-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h1 className="text-[27px] font-extrabold leading-[1.1] sm:text-[34px]">{title}</h1>
              </div>
              <p className="mt-3 text-muted-foreground">{description}</p>
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
