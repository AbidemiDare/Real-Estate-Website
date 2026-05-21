"use client";

import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Preloader from "../components/Preloader";
import WhatsAppButton from "../components/whatsappButton";

const Home = () => {
   const [loading, setLoading] = useState(true);
  
        useEffect(() => {
          const timer = setTimeout(() => 
            setLoading(false), 2000
          );
  
          return () => clearTimeout(timer);
        }, []);
  
      if(loading)  return <Preloader/>

  return (
    <section id="Home" className="min-h-screen relative w-full">
      <div className="absolute inset-0 w-full bg-linear-to-br from-black/80 via-black/50 bg-black lg:bg-[url('/real2.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="relative inset-0 bg-linear-to-br from-black/70 via-black/50 to-transparent">
          <Navbar />
          <Hero />
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
};

export default Home;
