import { Switch, Route, Router } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Calculator, Code, Key, Palette, QrCode, RefreshCw, Shield } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import TextCounter from "@/pages/text-counter";
import TextConverter from "@/pages/text-converter";
import Base64 from "@/pages/base64";
import PasswordGenerator from "@/pages/password-generator";
import QRCode from "@/pages/qr-code";
import ColorPicker from "@/pages/color-picker";
import EncryptionExplorer from "@/pages/encryption-explorer";
import NotFound from "@/pages/not-found";

// Use Vite's BASE_URL which is set correctly in production
const basePath = import.meta.env.BASE_URL.replace(/\/$/, ''); // Remove trailing slash

function AppRouter() {
  return (
    <Switch>
      <Route path="/">
        <MainLayout icon={Calculator} title="Text Counter" description="Real-time text analysis and statistics">
          <TextCounter />
        </MainLayout>
      </Route>
      <Route path="/text-converter">
        <MainLayout icon={RefreshCw} title="Text Converter" description="Transform text with multiple case and formatting options">
          <TextConverter />
        </MainLayout>
      </Route>
      <Route path="/base64">
        <MainLayout icon={Code} title="Base64 Encoder/Decoder" description="Encode and decode Base64 strings">
          <Base64 />
        </MainLayout>
      </Route>
      <Route path="/password">
        <MainLayout icon={Key} title="Password Generator" description="Generate secure passwords with customizable options">
          <PasswordGenerator />
        </MainLayout>
      </Route>
      <Route path="/qr-code">
        <MainLayout icon={QrCode} title="QR Code Generator" description="Create QR codes for text, URLs, emails, and phone numbers">
          <QRCode />
        </MainLayout>
      </Route>
      <Route path="/color-picker">
        <MainLayout icon={Palette} title="Color Picker Manager" description="Pick colors and manage your color palette">
          <ColorPicker />
        </MainLayout>
      </Route>
      <Route path="/encryption-explorer">
        <MainLayout icon={Shield} title="Encryption Explorer" description="Interactive platform for experimenting with encryption methods">
          <EncryptionExplorer />
        </MainLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router base={basePath}>
            <AppRouter />
          </Router>
        </TooltipProvider>
      </QueryClientProvider>
  );
}

export default App;
