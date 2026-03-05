import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import Index from "./pages/Index";
import Gallery from "./pages/Gallery";
import Event from "./pages/Event";
// import Winners from "./pages/Winners";
import NotFound from "./pages/NotFound";
import WebsiteDevTeam from "./pages/WebsiteDevTeam";
import EntryCaptchaGate from "./components/EntryCaptchaGate";

const queryClient = new QueryClient();
const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
const recaptchaAllowedDomains = (import.meta.env.VITE_RECAPTCHA_ALLOWED_DOMAINS ?? "")
  .split(",")
  .map((domain) => domain.trim().toLowerCase())
  .filter(Boolean);

const isRecaptchaDomainAllowed = () => {
  if (typeof window === "undefined") {
    return false;
  }

  if (recaptchaAllowedDomains.length === 0) {
    return true;
  }

  const currentHost = window.location.hostname.toLowerCase();
  return recaptchaAllowedDomains.some(
    (domain) => currentHost === domain || currentHost.endsWith(`.${domain}`),
  );
};

const AppContent = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <EntryCaptchaGate />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/event" element={<Event />} />
        {/* <Route path="/winners" element={<Winners />} /> */}
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/website-dev-team" element={<WebsiteDevTeam />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    {recaptchaSiteKey && isRecaptchaDomainAllowed() ? (
      <GoogleReCaptchaProvider reCaptchaKey={recaptchaSiteKey}>
        <AppContent />
      </GoogleReCaptchaProvider>
    ) : (
      <AppContent />
    )}
  </QueryClientProvider>
);

export default App;
