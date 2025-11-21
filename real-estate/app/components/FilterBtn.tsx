"use client";

import React, { useState } from "react";

const FilterBtn = () => {
  const [type, setType] = useState("rent");
  const [open, setOpen] = useState(false);

  return (
    <div>
      {" "}
      {/* Hero search/filter */}
      <form className="w-full flex items-center justify-between bg-white rounded-[15px] px-3 py-2.5 lg:max-w-[480px] mx-auto mb-6">
        {/* Rent / Sale toggle */}
        <div className="lg:pr-16 border-r pr-4 border-black/50">
          <button
            className="text-black flex items-center gap-x-1 cursor-pointer text-[18px]"
            onClick={() => setOpen((prev) => !prev)}
          >
            {type === "rent" ? "For Rent" : "For Sale"}
            <span>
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
                className={`transition-transform duration-200 ${
                  open ? "rotate-180" : "rotate-0"
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </button>
        </div>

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
          <button className="text-black font-normal text-[18px]">Lagos</button>
        </div>
        {/* search main button */}
        <button className="text-[18px] rounded-3xl bg-[#FFD700] text-black font-medium h-12 px-4 py-2">
          Search
        </button>
      </form>
      {/* End of hero search button */}
    </div>
  );
};

export default FilterBtn;
