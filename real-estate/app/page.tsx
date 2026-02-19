"use client";

import About from "./About/page";
import Agents from "./Agents/page";
import Contact from "./Contact/page";
import Footer from "./Footer/page";
import Home from "./Home/page";
import Properties from "./properties/page";
// import { ToastContainer } from "react-toastify";

export default function Page() {
  return (
    <div>
      {/* <Login /> */}
      {/* <ToastContainer3 /> */}
      <Home />
      <About />
      <Properties />
      <Agents />
      <Contact />
      <Footer />
    </div>
  );
}
