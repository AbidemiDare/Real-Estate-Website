"use client";

import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import About from "./About/page";
import Agents from "./Agents/page";
import Contact from "./Contact/page";
import Home from "./Home/page";
// import Properties from "./properties/page";

export default function Page() {
  return (
    <div>
      {/* <Login /> */}
      <ToastContainer />
      <Home />
      <About />
      {/* <Properties /> */}
      <Agents />
      <Contact/>
    </div>
  );
}
