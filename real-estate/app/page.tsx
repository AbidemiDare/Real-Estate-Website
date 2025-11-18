"use client";

import About from "./About/page";
import Agents from "./Agents/page";
import Contact from "./Contact/page";
import Home from "./Home/page";
import Footer from "./Footer/page";
import Properties from "./properties/page";

export default function Page() {
  return (
    <div>
      <Home />
      <About />
      <Properties />
      <Agents />
      <Contact />
      <Footer/>
    </div>
  );
}
