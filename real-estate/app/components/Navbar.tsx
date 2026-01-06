import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import MenuBar from "./menuBar";
import Register from "../auth/register/page";

const Navbar = () => {
  const [showNavHeader, setShowNavHeader] = useState(true);
  const [open, setOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const removeNavHeader = () => {
    setShowNavHeader(false);
  };

  const showMenu = () => {
    setOpen((open) => !open);
  };

  const displayAuthPage = () => {
    setShowAuth((showAuth) => !showAuth);
  };

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  useEffect(() => {
    if (showAuth) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto"; // cleanup
    };
  }, [showAuth]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <div className="w-full lg:hidden fixed top-0 left-0 right-0 z-1000 shadow-[0_4px_4px_#0a0a0a]  transition-all bg-black duration-300 ease-in-out backdrop-blur-md">
        {showNavHeader && (
          <div className="w-full flex justify-center items-center bg-black/80 text-black">
            <div className="flex justify-between gap-x-8 items-center py-4">
              <p className="text-center font-medium text-white/50 text-[14px]">
                <i>
                  To explore our <b>properties</b>...{" "}
                </i>
                <Link
                  href="/auth/register"
                  className="underline cursor-pointer"
                >
                  Sign up now
                </Link>
              </p>

              <button>
                <svg
                  onClick={removeNavHeader}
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
            </div>
          </div>
        )}

        {/* Logo */}
        <div className="flex items-center justify-between px-4 -mt-4">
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
          <button onClick={showMenu}>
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
          </button>
        </div>

        {open && <MenuBar open={open} showMenu={showMenu} />}
      </div>

      {/* Desktop Navigation links */}
      <div
        className={`w-full hidden lg:flex items-center justify-center gap-x-40 lg:fixed lg:top-0 lg:left-0 lg:right-0 lg:z-50 lg:bg-none ${
          scrolled
            ? "lg:bg-black/90 lg:backdrop-blur-md shadow-md"
            : "bg-transparent"
        }`}
      >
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
                href="#Home"
                className="text-white hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#About"
                className="text-white/50 cursor-pointer hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="#properties"
                className="text-white/50 cursor-pointer hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                href="#Agents"
                className="text-white/50 cursor-pointer hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                Agents
              </Link>
            </li>
            <li>
              <Link
                href="#Contact"
                className="text-white/50 cursor-pointer hover:text-[#FFD700] text-[16px] font-medium transition duration-300 ease-in-out"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* Nav button */}
        <div>
          <button
            className="bg-[#FFD700] hover:bg-[#FFD700]/90 cursor-pointer text-[#000000] px-3 h-16 w-40 rounded-[62px] py-2.5 hover:scale-105 transition duration-300 ease-in-out"
            onClick={displayAuthPage}
          >
            Get started
          </button>
        </div>
      </div>
      {showAuth && (
        <Register showAuth={showAuth} displayAuthPage={displayAuthPage} />
      )}
    </div>
  );
};

export default Navbar;
