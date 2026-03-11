import { useEffect, useState } from "react";
import { getApiUrl } from "@/config/api";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Accommodations from "@/components/Accommodations";
import Features from "@/components/Features";
import Sponsors from "@/components/Sponsors";
import Footer from "@/components/Footer";

const Index = () => {
  const [visitsTotal, setVisitsTotal] = useState<number | null>(null);

  useEffect(() => {
    const trackAndFetch = async () => {
      try {
        const today = new Date().toISOString().slice(0, 10);
        const storageKey = "ms_visit_tracked";
        const lastTracked = localStorage.getItem(storageKey);

        if (lastTracked !== today) {
          await fetch(getApiUrl("/visits/track"), { method: "POST" });
          localStorage.setItem(storageKey, today);
        }

        const res = await fetch(getApiUrl("/visits/total"));
        if (res.ok) {
          const data = await res.json();
          setVisitsTotal(data.total ?? 0);
        }
      } catch (err) {
        console.error("Visit tracking error:", err);
      }
    };

    trackAndFetch();
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      {visitsTotal !== null && (
        <div className="text-center text-sm text-gray-600 py-2">
          Visitas: <span className="font-semibold">{visitsTotal}</span>
        </div>
      )}
      <div id="about">
        <About />
      </div>
      <div id="packages">
        <Packages />
      </div>
      <div id="accommodations">
        <Accommodations />
      </div>
      <Features />
      <Sponsors />
      <div id="contact">
        <Footer />
      </div>
    </div>
  );
};

export default Index;
