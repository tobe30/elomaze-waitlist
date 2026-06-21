import React from "react";

const Hero = () => {
  return (
    <div id="home" className="pt-6 min-h-[400px] md:min-h-[500px] lg:min-h-[600px] w-full overflow-hidden rounded-[2.5rem] bg-[#94A3B8] text-white p-6 md:p-8 flex mt-6 flex-col justify-between font-sans relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/hero-lagos.jpg"
          alt="coming soon"
          className="w-full h-full object-cover object-center opacity-50"
        />
      </div>

      {/* Content */}
      <main className="flex flex-col justify-center items-center text-center z-10 flex-1 relative">
        <h1 className="font-bold leading-none tracking-tighter text-4xl sm:text-6xl md:text-8xl lg:text-[10rem]">
          Coming <span className="text-primary"> Soon</span>
        </h1>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-white/80 max-w-md">
          Find verified student accommodation with ease across Nigerian campuses
        </p>
      </main>
    </div>
  );
};

export default Hero;