import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Heritage from "./pages/about/Heritage";
import Governance from "./pages/about/Governance";
import Vision2030Partnership from "./pages/about/Vision2030Partnership";
import Sectors from "./pages/Sectors";
import GlobalPartners from "./pages/GlobalPartners";
import Infrastructure from "./pages/sectors/Infrastructure";
import PPP from "./pages/sectors/PPP";
import Aviation from "./pages/sectors/Aviation";
import EnergyTechnology from "./pages/sectors/EnergyTechnology";
import RealEstate from "./pages/sectors/RealEstate";
import Healthcare from "./pages/sectors/Healthcare";
import StrategicApproach from "./pages/approach/StrategicApproach";
import InvestmentMethodology from "./pages/approach/InvestmentMethodology";
import FinancingSupport from "./pages/approach/FinancingSupport";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about/heritage" element={<Heritage />} />
          <Route path="/about/governance" element={<Governance />} />
          <Route path="/about/vision-2030" element={<Vision2030Partnership />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/partners" element={<GlobalPartners />} />
          <Route path="/sectors/infrastructure" element={<Infrastructure />} />
          <Route path="/sectors/ppp" element={<PPP />} />
          <Route path="/sectors/aviation" element={<Aviation />} />
          <Route path="/sectors/energy-technology" element={<EnergyTechnology />} />
          <Route path="/sectors/real-estate" element={<RealEstate />} />
          <Route path="/sectors/healthcare" element={<Healthcare />} />
          <Route path="/approach" element={<StrategicApproach />} />
          <Route path="/approach/investment-methodology" element={<InvestmentMethodology />} />
          <Route path="/approach/financing-support" element={<FinancingSupport />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
