"use client";

import Image from "next/image";
import Link from "next/link";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div className="h-screen w-full">
      <Navbar />
      <Hero />
    </div>
  );
};

export default Home;
