import React from "react";

const steps = [
  {
    number: "01",
    title: "Sign Up",
    description: "Create your free Elomaze account in seconds.",
  },
  {
    number: "02",
    title: "Browse Lodges",
    description:
      "Search verified student accommodations based on your budget and location.",
  },
  {
    number: "03",
    title: "Connect & Move In",
    description:
      "Contact Agents directly, secure your accommodation, and settle in.",
  },
];

const Work = () => {
  return (
    <section id="how-it-works" className="bg-white font-sans">
      {/* HOW IT WORKS SECTION */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest text-secondary uppercase mb-4">
            How It Works
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            From Searching To Moving In
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl font-bold text-secondary mb-4">
                {step.number}
              </div>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {step.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* EXISTING WORK SECTION */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <span className="text-secondary font-semibold uppercase tracking-wider">
              Why Students Choose Elomaze
            </span>

            <h1 className="text-4xl md:text-5xl font-semibold text-primary leading-tight">
              Find Verified Student Accommodation Without Stress
            </h1>

            <p className="text-slate-600 text-lg leading-relaxed">
              Elomaze simplifies the process of finding student housing by
              connecting students directly with verified Agents. No unnecessary middlemen, no hidden fees, and no endless
              searching.
            </p>

            <ul className="space-y-4">
              {[
                "Browse verified lodges near your campus",
                "Filter properties by budget and location",
                "Connect directly with agents",
                "Receive digital receipts and booking records",
                "Request maintenance and support through the platform",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center text-slate-700 font-medium"
                >
                  <span className="mr-3 text-secondary text-xl">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <button className="bg-secondary hover:bg-[#0a4355] text-white px-8 py-4 rounded-full flex items-center gap-2 transition-all duration-300">
              Explore Available Lodges
              <span>↗</span>
            </button>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-1/2 h-72 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="/property-6.jpg"
                  alt="Student Lodge"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-1/2 h-72 rounded-3xl overflow-hidden mt-10 shadow-xl">
                <img
                  src="/pic1.jpg"
                  alt="Student Housing"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
              <h3 className="text-xl font-semibold text-primary mb-3">
                Trusted by Students
              </h3>

              <p className="text-slate-600 leading-relaxed">
                Elomaze helps students discover available lodges, compare
                options, and secure accommodation before arriving on campus.
                Making student housing transparent, reliable, and affordable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
