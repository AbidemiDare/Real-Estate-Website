import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div>
      <div className="w-full lg:hidden flex items-center justify-between px-4 fixed top-0 left-0 right-0 z-1000 shadow-[0_4px_4px_#0a0a0a] bg-[#0a0a0a] transition-all duration-300 ease-in-out backdrop-blur-md">
        {/* Logo */}
        <Link href="/" className="cursor-pointer">
          <Image
            src="/rapha.jpg"
            alt="rapha logo"
            width={120}
            height={120}
            className="cursor-pointer"
          />
        </Link>

        {/* Menu bar Icon */}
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
      <div className="w-full hidden lg:flex items-center justify-center gap-x-40 lg:fixed lg:top-0 lg:left-0 lg:right-0 lg:z-50 lg:bg-[#0a0a0a]">
        {/* Logo */}
        <div>
          <Link href="/">
            <Image src="/rapha.jpg" alt="rapha logo" width={120} height={120} />
          </Link>
        </div>

        {/* Navigation links */}
        <nav>
          <ul className="flex items-center gap-x-9">
            <li>
              <Link
                href="/"
                className="text-white hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/About"
                className="text-white/50 cursor-pointer hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/properties"
                className="text-white/50 cursor-pointer hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                href="/Agents"
                className="text-white/50 cursor-pointer hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                Agents
              </Link>
            </li>
            <li>
              <Link
                href="/Contact"
                className="text-white/50 cursor-pointer hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* Nav button */}
        <div>
          <button className="bg-[#FFD700] hover:bg-[#FFD700]/90 cursor-pointer text-[#000000] px-3 h-16 w-40 rounded-[62px] py-2.5 hover:scale-105 transition duration-300 ease-in-out">
            Get started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
