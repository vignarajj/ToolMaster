import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Logo } from "@/components/ui/logo";

interface HeaderProps {
  onMenuClick?: () => void;
}

const tools = [
  { path: "/", label: "Text Counter" },
  { path: "/text-converter", label: "Text Converter" },
  { path: "/base64", label: "Base64 Encoder" },
  { path: "/encryption-explorer", label: "Encryption Explorer" },
  { path: "/password", label: "Password Generator" },
  { path: "/qr-code", label: "QR Code Generator" },
  { path: "/color-picker", label: "Color Picker" },
];

export function Header({ onMenuClick }: HeaderProps) {
  const [location] = useLocation();

  return (
    <header className="border-b border-border bg-card px-4 py-3 md:px-6">
      <div className="flex w-full items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="xl:hidden"
            onClick={onMenuClick}
            data-testid="button-mobile-menu"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <Link href="/" className="flex items-center gap-2">
            <Logo size={32} />
            <span className="text-xl font-extrabold text-foreground">ToolMaster</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 xl:flex">
          {tools.map((item) => (
            <Link key={item.path} href={item.path}>
              <Button
                variant={location === item.path ? "default" : "ghost"}
                size="sm"
                aria-current={location === item.path ? "page" : undefined}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
