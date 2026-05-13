import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import System from "./pages/System";
import Units from "./pages/Units";
import UnitDetail from "./pages/UnitDetail";
import Artists from "./pages/Artists";
import Releases from "./pages/Releases";
import Contact from "./pages/Contact";
import Credentials from "./pages/Credentials";
import EntryPlatform from "./pages/EntryPlatform";
import MediaKit from "./pages/MediaKit";
import WorkshipRecords from "./pages/WorkshipRecords";
import InnerCircle from "./pages/InnerCircle";
import NotFound from "./pages/NotFound";
import Signal from "./pages/Signal";
import Artera128 from "./pages/Artera128";
import NoSleep from "./pages/NoSleep";
import SensoryBeat from "./pages/SensoryBeat";
import VamoifyChatbot from "./components/VamoifyChatbot";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/system" element={<System />} />
          <Route path="/units" element={<Units />} />
          <Route path="/units/:unitId" element={<UnitDetail />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/releases" element={<Releases />} />
          <Route path="/inner-circle" element={<InnerCircle />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/credentials" element={<Credentials />} />
          <Route path="/entry-platform" element={<EntryPlatform />} />
          <Route path="/media-kit" element={<MediaKit />} />
          <Route path="/workship-records" element={<WorkshipRecords />} />
          <Route path="/signal" element={<Signal />} />
          <Route path="/artera-128" element={<Artera128 />} />
          <Route path="/no-sleep" element={<NoSleep />} />
          <Route path="/sensory-beat" element={<SensoryBeat />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <VamoifyChatbot />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
