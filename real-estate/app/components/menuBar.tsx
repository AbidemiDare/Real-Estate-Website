"use client";

import Link from "next/link";

type MenuProps = {
  open: boolean;
  showMenu: () => void;
};

const MenuBar = ({ open, showMenu }: MenuProps) => {
  return (
    <>
      {/* Dark overlay */}
      <div
        onClick={showMenu}
        className={`h-screen w-full fixed bg-black/50 inset-0 z-40 transition-opacity
         duration-500 ${
           open ? "opacity-100" : "opacity-0 pointer-events-none"
         }`}
      ></div>

      <div className="min-h-screen fixed top-0 right-0 w-[75%] max-w-[300px] bg-[#ffffff] shadow-xl transition-transform z-50 text-black ease-in-out duration-300 animate-fadeIn">
        <button className="absolute top-5 right-5" onClick={showMenu}>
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
            className="text-red-500 w-9 h-9 mt-1"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="h-screen flex justify-center items-center">
          <ul className="flex flex-col items-center gap-y-10">
            {/* Home */}
            <div>
              <li>
                <Link
                  href="#Home"
                  onClick={showMenu}
                  className="text-[16px] font-semibold text-black"
                >
                  Home
                </Link>
              </li>
            </div>
            {/* End of home link */}
            {/* About */}
            <div>
              <li>
                <Link
                  href="#About"
                  onClick={showMenu}
                  className="text-[16px] font-semibold text-black"
                >
                  About
                </Link>
              </li>
            </div>
            {/* End of about link */}
            {/* Properties */}
            <div>
              <li>
                <Link
                  href="#properties"
                  onClick={showMenu}
                  className="text-[16px] font-semibold text-black"
                >
                  Properties
                </Link>
              </li>
            </div>
            {/* End of properties link */}
            {/* Agents */}
            <div>
              <li>
                <Link
                  href="#Agents"
                  onClick={showMenu}
                  className="text-[16px] font-semibold text-black"
                >
                  Agents
                </Link>
              </li>
            </div>
            {/* End of agent link */}
            {/* Contact */}
            <div>
              <li>
                <Link
                  href="#Contact"
                  onClick={showMenu}
                  className="text-[16px] font-semibold text-black"
                >
                  Contact
                </Link>
              </li>
            </div>
            {/* End of contact link */}
          </ul>
        </div>
      </div>
    </>
  );
};

export default MenuBar;
