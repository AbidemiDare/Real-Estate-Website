"use client";

import Link from "next/link";
import React from "react";
// import FilterBtn from "./FilterBtn";

const Hero = () => {
  return (
    <div>
      {/* hero section */}
      <div className="w-full max-w-[320px] sm:max-w-175 mx-auto pt-56 lg:pt-56">
        <div className="mb-24">
          {/* Hero header */}
          <div className="">
            <h1 className="text-[32px] lg:text-[48px] text-center leading-9 lg:leading-11 text-white font-bold">
              Find Your Dream Home Here
            </h1>
          </div>
          {/* Hero sub-header */}
          <div>
            <h3 className="w-full text-white/50 text-center font-normal lg:mb-2 max-w-65 mx-auto text-[16px] py-2 leading-6 lg:leading-8 lg:text-[24px] lg:max-w-125">
              Browse thousands of houses, apartments, and lands for rent and
              sale
            </h3>
          </div>

          {/* <FilterBtn /> */}

        <Link href="/properties">
          <button className="w-full cursor-pointer max-w-45 lg:max-w-55 grid place-items-center mx-auto font-medium text-[16px] bg-[#FFD700] rounded-lg text-black px-4 py-2 h-14">
            Explore properties
          </button>
        </Link>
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

export default Hero;
