"use client";

import Image from "next/image";
import React from "react";

const agentsData = [
  {
    id: 1,
    name: "Naphtali Douglas",
    role: "Real Estate Consultant",
    image: "/Naphtali.jpg",
    description:
      "Dedicated real estate professional with years of experience helping clients find their ideal properties and investment opportunities.",
  },
  {
    id: 2,
    name: "Lydia Williams",
    role: "Property Manager",
    image: "/Lydia.jpg",
    description:
      "Passionate about delivering excellent property management services with attention to detail and client satisfaction.",
  },
  {
    id: 3,
    name: "John Doe",
    role: "Sales Representative",
    image: "/John Doe.jpg",
    description:
      "Expert in guiding clients through property sales with professionalism, integrity, and market understanding.",
  },
];

const Agents = () => {
  return (
    <section
      className="scroll-mt-20 overflow-visible md:scroll-mt-24 w-full bg-white py-16 px-4"
      id="Agents"
    >
      {/* Heading */}
      <div className="mb-16">
        <h2 className="text-black text-center font-bold text-[28px]">
          Our Agents
        </h2>
        <div className="w-[120px] h-[5px] rounded-full bg-black mx-auto"></div>

        <p className="text-center text-gray-600 mt-4 max-w-lg mx-auto">
          Meet our team of qualified and experienced agents dedicated to helping
          you make the best real estate decisions.
        </p>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 gap-y-16 lg:w-6xl sm:grid-cols-2 lg:grid-cols-3 mx-auto items-stretch justify-items-center">
        {agentsData.map((agent) => (
          <div
            key={agent.id}
            className="relative w-full h-full max-w-[320px] bg-amber-100 p-6 pt-20 text-center rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {/* Floating Image */}
            <div className="absolute top-[-45px] left-1/2 transform -translate-x-1/2">
              <Image
                src={agent.image}
                alt={agent.name}
                width={120}
                height={120}
                className="rounded-full border-4 border-white shadow-md"
              />
            </div>

            {/* Agent Details */}
            <div className="mt-6">
              <h3 className="text-black font-bold text-lg">{agent.name}</h3>
              <h4 className="text-gray-700 text-sm mb-3">{agent.role}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {agent.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Agents;
