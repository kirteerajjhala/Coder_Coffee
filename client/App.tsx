import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./components/site/Layout";
import Products from "./pages/Products";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const RoutePage = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 20 }}
    transition={{ duration: 0.35, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const AnimatedRouter = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      {/* Exit wipe */}
      <motion.div
        key={location.pathname + "-exit"}
        className="pointer-events-none fixed inset-0 z-40 bg-accent"
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 0 }}
        exit={{ scaleX: 1 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout><RoutePage><Index /></RoutePage></Layout>} />
        <Route path="/products" element={<Layout><RoutePage><Products /></RoutePage></Layout>} />
        <Route path="/contact" element={<Layout><RoutePage><Contact /></RoutePage></Layout>} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<RoutePage><NotFound /></RoutePage>} />
      </Routes>
      {/* Enter wipe */}
      <motion.div
        key={location.pathname + "-enter"}
        className="pointer-events-none fixed inset-0 z-40 bg-accent"
        initial={{ scaleX: 1, originX: 1 }}
        animate={{ scaleX: 0 }}
        exit={{ scaleX: 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      />
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AnimatedRouter />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
