import Image from "next/image";

import logo1 from "../../../public/client-1.png";
import logo2 from "../../../public/client-2.png";
import logo3 from "../../../public/client-3.png";

const brands = [
  { id: 1, name: "Classy Bazar", image: logo1 },
  { id: 2, name: "Website Build Studio", image: logo2 },
  { id: 3, name: "Stdio BD", image: logo3 },
];

export default function ClientLogos() {
  return (
    <section className="bg-white py-10 sm:py-12 px-4 sm:px-6 md:px-12 w-full">
      <div className="max-w-7xl mx-auto border-y border-gray-200 py-8 sm:py-10">
        {/* Changed grid-cols-2 for mobile to keep them side-by-side */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
          {brands.map((brand, index) => (
            <div
              key={brand.id}
              // Added specific positioning for the 3rd item on mobile to keep it centered
              className={`relative w-32 sm:w-44 md:w-48 h-12 sm:h-16 md:h-20 flex items-center justify-center transition-transform hover:scale-105 duration-300 ${
                index === 2 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              {brand.image ? (
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  className="object-contain"
                />
              ) : (
                <span className="text-black font-bold text-base sm:text-xl tracking-tight text-center">
                  {brand.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}