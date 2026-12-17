import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import {
  Calculator,
  Code,
  Key,
  QrCode,
  Palette,
  RefreshCw,
  X,
  Shield
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const tools = [
  {
    category: "Text Tools",
    items: [
      { path: "/", icon: Calculator, label: "Text Counter" },
      { path: "/text-converter", icon: RefreshCw, label: "Text Converter" },
      { path: "/base64", icon: Code, label: "Base64 Encoder" },
      { path: "/encryption-explorer", icon: Shield, label: "Encryption Explorer" },
    ]
  },
  {
    category: "Security",
    items: [
      { path: "/password", icon: Key, label: "Password Generator" },
    ]
  },
  {
    category: "Visual Tools",
    items: [
      { path: "/qr-code", icon: QrCode, label: "QR Code Generator" },
      { path: "/color-picker", icon: Palette, label: "Color Picker" },
    ]
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [location] = useLocation();
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/70 xl:hidden"
          onClick={onClose}
          data-testid="mobile-overlay"
        />
      )}
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-sidebar border-r border-sidebar-border sidebar-transition transform ${
        isOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo Header */}
          <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
            <Link href="/" className="flex items-center space-x-3 group" onClick={onClose}>
              <Logo size={32} />
              <span className="text-xl font-extrabold text-sidebar-foreground">ToolMaster</span>
            </Link>
            <Button 
              variant="ghost" 
              size="sm"
              aria-label="Close navigation menu"
              onClick={onClose}
              data-testid="button-close-sidebar"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {tools.map((category) => (
              <div key={category.category} className="mb-6">
                <h2 className="mb-2 px-3 text-base font-bold text-lettering">
                  {category.category}
                </h2>
                <div className="space-y-1">
                  {category.items.map((item) => (
                    <Link key={item.path} href={item.path}>
                      <Button
                        variant={location === item.path ? "default" : "ghost"}
                        className="w-full justify-start gap-3"
                        aria-current={location === item.path ? "page" : undefined}
                        onClick={() => onClose()}
                        data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </Button>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
