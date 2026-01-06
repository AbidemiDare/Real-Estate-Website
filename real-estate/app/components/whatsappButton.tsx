"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Link
      href="https://wa.me/2348096950860"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-8 right-12 z-50
                 bg-green-500 hover:bg-green-600
                 text-white p-4 rounded-full
                 shadow-lg transition transform hover:scale-110 ${
                   scrolled ? "block" : "hidden"
                 }`}
    >
      <FaWhatsapp />
    </Link>
  );
};

export default WhatsAppButton;
