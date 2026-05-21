"use client";

import React, { useState } from "react";
import Login from "../login/page";
import Signup from "../signup/page";

type RegisterProps = {
  showAuth: boolean;
  displayAuthPage: () => void;
};

const Register = ({ showAuth, displayAuthPage }: RegisterProps) => {
  const [activeTab, setActiveTab] = useState("Login");
  const [direction, setDirection] = useState("right");

  const handleTabSwitch = (tab : 'signup' | 'signin') => {
    if (tab === activeTab) return;

    setDirection(tab === "signup" ? "left" : "right");
    setActiveTab(tab);
  };

  return (
    <>
      <div className="fixed flex inset-0 z-50 items-center justify-center min-h-screen">
        <div
          onClick={displayAuthPage}
          className={`h-screen w-full fixed bg-black/50 inset-0 z-40 transition-opacity
         duration-500 ${
           showAuth ? "opacity-100" : "opacity-0 pointer-events-none"
         }`}
        ></div>

        <div
          className={`w-full relative max-w-xl z-50 bg-white border border-[#ffffff]/50 p-8 rounded-2xl shadow-2xl ${
            showAuth
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-90 translate-y-4 pointer-events-none"
          }`}
        >
          {/* Tabs */}
          <div className="flex items-center justify-between mb-8 border-b border-black/40">
            <button
              onClick={() => handleTabSwitch("Login")}
              className={`w-1/2 py-3 text-center font-semibold text-base sm:text-lg transition-all 
            ${
              activeTab === "Login"
                ? "text-black border-b-2 border-black"
                : "text-gray-500"
            }`}
            >
              Login
            </button>

            <button
              onClick={() => handleTabSwitch("signup")}
              className={`w-1/2 py-3 text-center font-semibold text-base sm:text-lg transition-all 
            ${
              activeTab === "signup"
                ? "text-black border-b-2 border-black"
                : "text-gray-500"
            }`}
            >
              Sign Up
            </button>
          </div>

          <button
            className="absolute top-[2%] right-[5%] cursor-pointer hover:text-red-700"
            onClick={displayAuthPage}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="text-red-500 w-6 h-6 mt-1"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          {/* Forms */}
          <div
            key={activeTab} // important for animation reset
            className={`${
              direction === "left" ? "animate-slideLeft" : "animate-slideRight"
            }`}
          >
            {activeTab === "Login" && <Login />}
            {activeTab === "signup" && <Signup />}
          </div>
          {/* </div> */}
        </div>
      </div>
    </>
  );
};

export default Register;
