import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white py-16 px-6 border-t border-slate-100 font-sans">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
        {/* Brand Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">E</span>
            </div>
            <span className="text-xl font-bold text-slate-900">Elomaze</span>
          </div>

          <p className="text-slate-600 max-w-xs leading-relaxed">
            Helps you find comfortable homes, trusted agents, and local insights starting from your campus and growing across cities.
          </p>

          <p className="text-slate-600">hello@elomaze.com</p>
        </div>

        {/* Links Section */}
        <div>
          <h4 className="font-bold text-slate-900 mb-6">Product</h4>

        <ul className="space-y-4 text-slate-600">
  <li>
    <a href="#how-it-works" className="hover:text-indigo-700 transition">
      How it works
    </a>
  </li>

  <li>
    <a href="#community" className="hover:text-indigo-700 transition">
      Community
    </a>
  </li>

  <li>
    <a href="#agents" className="hover:text-indigo-700 transition">
      For Agents
    </a>
  </li>

  <li>
    <a href="#waitlist" className="hover:text-indigo-700 transition">
      Waitlist
    </a>
  </li>
</ul>
        </div>

        {/* Social Section (No icons, just text) */}
        <div>
          <h4 className="font-bold text-slate-900 mb-6">Follow</h4>

          <div className="flex gap-4 text-slate-600">
            <a href="#" className="hover:text-indigo-700 transition">
              Twitter
            </a>

            <a href="#" className="hover:text-indigo-700 transition">
              Instagram
            </a>

            <a href="#" className="hover:text-indigo-700 transition">
              LinkedIn
            </a>
          </div>

          <p className="mt-6 text-slate-600">
            Join the waitlist and be part of the future of student housing.
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-slate-100 text-sm text-slate-400">
        © 2026 Elomaze. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
