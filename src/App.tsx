import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { AuthProvider } from "@/contexts/AuthContext";
import { AppLayout } from "@/components/layout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Requisitions from "./pages/Requisitions";
import PRList from "./pages/PRList";
import Consolidations from "./pages/Consolidations";
import ConsolidationReviewPage from "./pages/ConsolidationReviewPage";
import Approvals from "./pages/Approvals";
import Analytics from "./pages/Analytics";
import AuditTrail from "./pages/AuditTrail";
import RulesEngine from "./pages/RulesEngine";
import CreateRule from "./pages/CreateRule";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import Feedback from "./pages/Feedback";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="procuraiq-theme">
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route element={<AppLayout />}>
              <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/requisitions" element={<Requisitions />} />
                <Route path="/pr-list" element={<PRList />} />
                <Route path="/consolidations" element={<Consolidations />} />
                <Route path="/consolidation-review" element={<ConsolidationReviewPage />} />
                <Route path="/approvals" element={<Approvals />} />
                <Route path="/analytics" element={<Analytics />} />
              <Route path="/audit" element={<AuditTrail />} />
              <Route path="/rules-engine" element={<RulesEngine />} />
              <Route path="/rules-engine/new" element={<CreateRule />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/settings" element={<Settings />} />
                <Route path="/help" element={<Help />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
