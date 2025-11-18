"use client";

import Image from "next/image";
import React from "react";

const Home = () => {
  return (
    <div className="h-screen w-full">
      <div className="w-full lg:hidden flex items-center justify-between px-4">
        <Image src="/rapha.jpg" alt="rapha logo" width={120} height={120} />

        {/* Menu bar */}
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-9 w-9 text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </span>
      </div>

      {/* Desktop Navigation links */}
      <div className="w-full hidden lg:flex items-center justify-between lg:max-w-[1100px] mx-auto">
        <div>
          <Image src="/rapha.jpg" alt="rapha logo" width={120} height={120} />
        </div>

        <nav>
          <ul className="flex items-center gap-x-9">
            <li>
              <a href="#" className="text-white text-[16px] font-medium">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="text-white/50 text-[16px] font-medium">
                About
              </a>
            </li>
            <li>
              <a href="#" className="text-white/50 text-[16px] font-medium">
                Properties
              </a>
            </li>
            <li>
              <a href="#" className="text-white/50 text-[16px] font-medium">
                Agent
              </a>
            </li>
            <li>
              <a href="#" className="text-white/50 text-[16px] font-medium">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <button className="bg-[#FFD700] text-[#000000] px-3 h-16 w-40 rounded-[62px] py-2.5">
            Get started
          </button>
        </div>
      </div>

      {/* hero section */}
      <div className="w-full max-w-[320px] sm:max-w-[700px] mx-auto mt-[90px] lg:mt-[60px]">
        <div className="mb-16">
          {/* Hero header */}
          <div className="">
            <h1 className="text-[32px] lg:text-[48px] text-center leading-9 lg:leading-9 text-white font-bold">
              Find Your Dream Home Here
            </h1>
          </div>
          {/* Hero sub-header */}
          <div>
            <h3 className="w-full text-white/50 text-center font-normal max-w-[260px] mx-auto text-[16px] py-4 leading-6 lg:leading-8 lg:text-[24px] lg:max-w-[500px]">
              Browse thousands of houses, apartments, and lands for rent and
              sale
            </h3>
          </div>

          {/* Hero search/filter */}
          <div className="w-full flex items-center justify-between bg-white rounded-[15px] px-3 py-2.5 lg:max-w-[480px] mx-auto mb-6">
            {/* search for rent */}
            <button className="text-black text-[18px] lg:pr-16 border-r pr-4 border-black/50">
              For Rent
            </button>
            {/* search for location */}
            <div className="flex items-center gap-x-2 border-r lg:pr-16 pr-4 border-black/50">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 text-black h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
              </span>
              <button className="text-black font-normal text-[18px]">
                Lagos
              </button>
            </div>
            {/* search main button */}
            <button className="text-[18px] rounded-3xl bg-[#FFD700] text-black font-medium h-12 px-4 py-2">
              Search
            </button>
          </div>
          {/* End of hero search button */}

          <button className="w-full max-w-[180px] lg:max-w-[220px] grid place-items-center mx-auto font-medium text-[16px] bg-[#FFD700] rounded-lg text-black px-4 py-2 h-14">
            Explore properties
          </button>
        </div>

        {/* Hero extra */}
        <div>
          <p className="text-[18px] text-center text-white/50">
            Trusted by 5,000+ homeowners and investors across the world
          </p>
        </div>
      </div>
      {/* end of hero section */}
    </div>
  );
};

export default Home;
