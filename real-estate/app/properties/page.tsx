"use client";

import Image from "next/image";
import React from "react";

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
  return (
    <div className="w-full bg-[#ffffff]/95 py-16 px-4">
      {/* Heading */}
      <div className="mb-16">
        <h2 className="text-black text-center font-bold text-[28px]">
          Properties
        </h2>
        <div className="w-[120px] h-[5px] rounded-full bg-black mx-auto"></div>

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
            className="bg-white w-full max-w-[330px] rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            {/* Image */}
            <Image
              src={property.image}
              alt={property.title}
              width={350}
              height={200}
              className="w-full h-[200px] object-cover rounded-t-lg"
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
    </div>
  );
};

export default Properties;

// "use client";

// import Image from "next/image";
// import React from "react";

// const Properties = () => {
//   return (
//     <div className="w-full bg-[#ffffff]/95 py-12 px-4">
//       <div className="mb-12 lg:mb-16">
//         <h2 className="text-black text-center font-bold text-[24px]">
//           Properties
//         </h2>
//         <div className="w-full max-w-[100px] h-[5px] rounded-full bg-black mx-auto"></div>
//       </div>

//       {/* property details */}
//       <div className="w-full flex flex-wrap flex-col lg:flex-row gap-y-6 items-center lg:max-w-5xl mx-auto">
//         {/* Single property */}
//         <div className=" bg-white w-full max-w-[320px] mx-auto shadow-sm rounded-lg">
//           {/* Property Image */}
//           <Image
//             src="/propertyOne.jpg"
//             alt="property image"
//             width={150}
//             height={150}
//             className=" w-full rounded-t-lg"
//           />
//           <div className="p-2.5">
//             <h3 className="text-[14px] lg:text-[16px] font-medium text-[#000000]">
//               Spacious 3-Bedroom Flat featuring an elegant master bedroom with
//               modern décor, large windows for natural lighting, fully
//               air-conditioned rooms, swimming pool and a serene environment.
//             </h3>
//             <h4 className="font-bold py-2 text-black text-[20px]">$450,000</h4>

//             <button className="bg-[#FFD700] px-4 py-2.5 rounded-3xl h-12 text-black font-bold text-[16px]">
//               Learn More
//             </button>
//           </div>
//         </div>
//         {/* End of single property */}
//         {/* Single property */}
//         <div className=" bg-white w-full max-w-[320px] mx-auto shadow-sm rounded-lg">
//           {/* Property Image */}
//           <Image
//             src="/propertyOne.jpg"
//             alt="property image"
//             width={150}
//             height={150}
//             className="w-full rounded-t-lg"
//           />
//           <div className="p-2.5">
//             <h3 className="text-[14px] lg:text-[16px] font-medium text-[#000000]">
//               Spacious 3-Bedroom Flat featuring an elegant master bedroom with
//               modern décor, large windows for natural lighting, fully
//               air-conditioned rooms, swimming pool and a serene environment.
//             </h3>
//             <h4 className="font-bold py-2 text-black text-[20px]">$450,000</h4>

//             <button className="bg-[#FFD700] px-4 py-2.5 rounded-3xl h-12 text-black font-bold text-[16px]">
//               Learn More
//             </button>
//           </div>
//         </div>
//         {/* End of single property */}
//         {/* Single property */}
//         <div className=" bg-white w-full max-w-[320px] mx-auto shadow-sm rounded-lg">
//           {/* Property Image */}
//           <Image
//             src="/propertyOne.jpg"
//             alt="property image"
//             width={150}
//             height={150}
//             className="w-full rounded-t-lg"
//           />
//           <div className="p-2.5">
//             <h3 className="text-[14px] lg:text-[16px] font-medium text-[#000000]">
//               Spacious 3-Bedroom Flat featuring an elegant master bedroom with
//               modern décor, large windows for natural lighting, fully
//               air-conditioned rooms, swimming pool and a serene environment.
//             </h3>
//             <h4 className="font-bold py-2 text-black text-[20px]">$450,000</h4>

//             <button className="bg-[#FFD700] px-4 py-2.5 rounded-3xl h-12 text-black font-bold text-[16px]">
//               Learn More
//             </button>
//           </div>
//         </div>
//         {/* End of single property */}
//       </div>
//       {/* End of property details */}
//     </div>
//   );
// };

// export default Properties;
