import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-50 w-full bg-white px-6 md:px-10 py-3 flex items-center justify-between shadow-sm">
      
      {/* Logo */}
     <img
  src="/logo.png"
  alt="Elomaze Logo"
 className="h-12 md:h-16 scale-190 object-contain"
/>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
        <a href="#home" className="hover:text-indigo-900">Home</a>
        <a href="#how-it-works" className="hover:text-indigo-900">How it works</a>
        <a href="#community" className="hover:text-indigo-900">Community</a>
        <a href="#agents" className="hover:text-indigo-900">For Agents</a>
        <a href="#marketplace" className="hover:text-indigo-900">Marketplace</a>
        <a href="#waitlist" className="hover:text-indigo-900">Waitlist</a>
      </div>

      {/* Desktop Button */}
      <a
        href="#waitlist"
        className="hidden md:inline-block bg-indigo-900 text-white px-5 py-2 rounded-full"
      >
        Join Waitlist
      </a>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl text-gray-800"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-full left-0 z-50 w-full bg-white shadow-lg flex flex-col items-center gap-6 py-6 md:hidden">
          <a onClick={() => setOpen(false)} href="#home">Home</a>
          <a onClick={() => setOpen(false)} href="#how-it-works">How it works</a>
          <a onClick={() => setOpen(false)} href="#community">Community</a>
          <a onClick={() => setOpen(false)} href="#agents">For Agents</a>
          <a onClick={() => setOpen(false)} href="#waitlist">Waitlist</a>

          <a
            onClick={() => setOpen(false)}
            href="#waitlist"
            className="bg-indigo-900 text-white px-6 py-3 rounded-full"
          >
            Join Waitlist
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;