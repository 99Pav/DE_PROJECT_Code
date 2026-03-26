import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import DashboardScores from "./pages/DashboardScores";
import DashboardDraws from "./pages/DashboardDraws";
import DashboardCharity from "./pages/DashboardCharity";
import DashboardWinnings from "./pages/DashboardWinnings";
import DashboardSettings from "./pages/DashboardSettings";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminDraws from "./pages/AdminDraws";
import AdminCharities from "./pages/AdminCharities";
import AdminWinners from "./pages/AdminWinners";
import AdminAnalytics from "./pages/AdminAnalytics";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/scores" element={<DashboardScores />} />
          <Route path="/dashboard/draws" element={<DashboardDraws />} />
          <Route path="/dashboard/charity" element={<DashboardCharity />} />
          <Route path="/dashboard/winnings" element={<DashboardWinnings />} />
          <Route path="/dashboard/settings" element={<DashboardSettings />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/draws" element={<AdminDraws />} />
          <Route path="/admin/charities" element={<AdminCharities />} />
          <Route path="/admin/winners" element={<AdminWinners />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
