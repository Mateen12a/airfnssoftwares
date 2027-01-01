import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import WhatWeDo from "./components/WhatWeDo";
import WhyAirFns from "./components/WhyAirFns";
import WorkAndProducts from "./components/WorkAndProducts";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import DayaInvite from "./pages/DayaInvite";
import DayaAdmin from "./pages/DayaAdmin";

const queryClient = new QueryClient();

function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <WhatWeDo />
      <WhyAirFns />
      <WorkAndProducts />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

/**
 * /pricing/ is its own static page. If the host sends /pricing to this app
 * instead, go to the real file, keeping campaign tags on the link.
 */
function ToPricing() {
  useEffect(() => {
    // The static page lives at /pricing/. If that address still lands here, name the file so it cannot loop.
    const page = window.location.pathname.endsWith("/") ? "/pricing/index.html" : "/pricing/";
    window.location.replace(`${page}${window.location.search}${window.location.hash}`);
  }, []);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/pricing" component={ToPricing} />
      <Route path="/daya-motive" component={DayaInvite} />
      <Route path="/daya-motive/admin" component={DayaAdmin} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
