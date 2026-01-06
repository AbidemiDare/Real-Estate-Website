"use client";

import Link from "next/link";
import React, { useState } from "react";

const Signup = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null; // Hide entire signup card when closed

  return (
    <form className="space-y-6">
      {/* Name */}
      <div className="relative">
        <input
          type="text"
          id="name"
          className="w-full p-3 bg-black/30 border border-[#ffffff]/40 
              rounded-xl outline-none text-black focus:ring-2 focus:ring-[#ffffff] 
              placeholder-transparent peer"
          placeholder="Your Name"
        />
        <label
          htmlFor="name"
          className="absolute left-3 top-2 text-white/60 transition-all 
              peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base 
              peer-placeholder-shown:text-white/50 peer-focus:top-0 
              peer-focus:text-sm peer-focus:text-[#ff5d00]"
        >
          Name
        </label>
      </div>

      {/* Email */}
      <div className="relative">
        <input
          type="email"
          id="email"
          className="w-full p-3 bg-black/30 text-black border border-[#ffffff]/40 
              rounded-xl outline-none focus:ring-2 focus:ring-[#fffff] 
              placeholder-transparent peer"
          placeholder="Your Email"
        />
        <label
          htmlFor="email"
          className="absolute left-3 top-2 text-white/60 transition-all 
              peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base 
              peer-placeholder-shown:text-white/50 peer-focus:top-0 
              peer-focus:text-sm peer-focus:text-[#ff5d00]"
        >
          Email
        </label>
      </div>

      {/* Password */}
      <div className="relative">
        <input
          type="password"
          id="password"
          className="w-full p-3 bg-black/30 text-black border border-[#ffffff]/40 
              rounded-xl outline-none focus:ring-2 focus:ring-[#ffffff] 
              placeholder-transparent peer"
          placeholder="Your Password"
        />
        <label
          htmlFor="password"
          className="absolute left-3 top-2 text-white/60 transition-all 
              peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base 
              peer-placeholder-shown:text-white/50 peer-focus:top-0 
              peer-focus:text-sm peer-focus:text-[#ff5d00]"
        >
          Password
        </label>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-indigo-600
            text-white font-semibold shadow-lg shadow-indigo-500 
            hover:shadow-indigo-700 transition duration-300 
            hover:scale-[1.02] active:scale-95 cursor-pointer"
      >
        Sign Up
      </button>

      <p className="text-center text-black mt-4">
        Already have an account?{" "}
        <span className="text-black font-semibold cursor-pointer hover:underline">
          <Link href="/auth/login">Log In</Link>
        </span>
      </p>
    </form>
  );
};

export default Signup;
