"use client";

import Image from "next/image";
import React from "react";
// import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Preloader from "../components/Preloader";

const propertiesData = [
  {
    id: 1,
    image: "/propertyOne.jpg",
    title:
      "Spacious 3-Bedroom Flat with modern décor, natural lighting, fully air-conditioned rooms, a swimming pool, and a serene environment.",
    price: "$450,000",
  },
  {
    id: 2,
    image: "/propertyTwo.jpg",
    title:
      "Luxury 4-Bedroom Duplex featuring a private lounge, balcony view, premium finishing, and top-tier security systems.",
    price: "$620,000",
  },
  {
    id: 3,
    image: "/propertyThree.jpg",
    title:
      "Elegant 2-Bedroom Apartment located in a peaceful estate with 24/7 electricity, spacious rooms, and modern kitchen fittings.",
    price: "$280,000",
  },
];

const Properties = () => {

      const [loading, setLoading] = useState(true);

      useEffect(() => {
        const timer = setTimeout(() => 
          setLoading(false), 2000
        );

        return () => clearTimeout(timer);
      }, []);

    if(loading)  return <Preloader/>

  return (
    <section
      className="scroll-mt-20 md:scroll-mt-24 w-full bg-[#ffffff]/95 pt-32 pb-16 px-4"
      id="properties"
    >
      {/* Heading */}
      <div className="mb-16">
        <h2 className="text-black text-center font-bold text-[28px]">
          Properties
        </h2>
        <div className="w-30 h-1.25 rounded-full bg-black mx-auto"></div>

        <p className="text-center text-gray-600 mt-4 max-w-lg mx-auto">
          Explore our top property listings, carefully selected to meet your
          lifestyle and investment needs.
        </p>
      </div>

      {/* Properties Grid */}
      <div className="w-full flex flex-wrap justify-center gap-10 lg:gap-14 mx-auto lg:max-w-6xl">
        {propertiesData.map((property) => (
          <div
            key={property.id}
            className="bg-white w-full max-w-82.5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            {/* Image */}
            <Image
              src={property.image}
              alt={property.title}
              width={350}
              height={200}
              className="w-full h-50 object-cover rounded-t-lg"
            />

            {/* Content */}
            <div className="p-4">
              <h3 className="text-[15px] lg:text-[16px] font-medium text-[#000000] leading-relaxed">
                {property.title}
              </h3>

              <h4 className="font-bold py-3 text-black text-[20px]">
                {property.price}
              </h4>

              <button className="bg-[#FFD700] w-full py-3 rounded-3xl text-black font-semibold text-[16px]">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* End of properties */}
    </section>
  );
};

export default Properties;
