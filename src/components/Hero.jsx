import React from "react";

const Hero = () => {
  return (
    <div
      id="home"
      className="min-h-[500px] sm:min-h-[500px] md:min-h-[500px] lg:min-h-[600px] w-full overflow-hidden rounded-[2.5rem] bg-[#94A3B8] text-white flex mt-6 flex-col justify-between font-sans relative"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-lagos.jpg"
          alt="coming soon"
          className="w-full h-full object-cover object-center opacity-50"
        />
      </div>

      {/* Content */}
      <main className="flex flex-col justify-center items-center text-center z-10 flex-1 relative px-4 py-12">
        <h1 className="font-bold leading-none tracking-tighter text-6xl sm:text-7xl md:text-8xl lg:text-[10rem]">
          Coming <span className="text-secondary">Soon</span>
        </h1>

        <p className="mt-4 text-base sm:text-lg md:text-xl text-white/80 max-w-md">
          Find verified student accommodation with ease across Nigerian campuses
        </p>

        {/* BUTTON */}
        <a
          href="#waitlist"
          className="mt-8 bg-primary hover:bg-[#0a4355] text-white px-8 py-4 rounded-full font-semibold transition flex items-center gap-2"
        >
          Join Waitlist →
        </a>
      </main>
    </div>
  );
};

export default Hero;