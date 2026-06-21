import React from "react";
import { CheckCircle2, ArrowRight, Building2, Users } from "lucide-react";

const Agents = () => {
  return (
    <section id="agents" className="py-16 px-4">
      <div className="max-w-6xl mx-auto bg-white border border-gray-200 rounded-[28px] overflow-hidden">

        <div className="grid lg:grid-cols-2 gap-12 items-center p-8 md:p-12">

          {/* Left Content */}
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-secondary mb-5">
              For Agents
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-6">
              Get early access to student leads on Elomaze
            </h2>

            <p className="text-lg text-slate-500 leading-relaxed mb-8 max-w-lg">
              Join the agent waitlist and be among the first to list properties,
              connect with students, and receive verified housing requests when Elomaze launches.
            </p>

            <div className="space-y-4 mb-10">
              {[
                "Be first to list properties on Elomaze",
                "Get direct access to student housing demand",
                "Receive verified, high-intent student leads",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-secondary flex-shrink-0" />
                  <span className="text-slate-800">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#waitlist"
              className="inline-flex items-center gap-3 bg-[#0A2A8A] hover:bg-[#08206c] text-white font-semibold px-8 py-4 rounded-full transition"
            >
              Join Agent Waitlist
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Right Image */}
          <div className="relative">

            <div className="absolute -top-4 right-8 bg-white rounded-full px-5 py-2 shadow-lg flex items-center gap-2 z-20">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="font-medium text-slate-900">
                Early Agent Access
              </span>
            </div>

            <div className="relative rounded-[28px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop"
                alt="Student housing"
                className="w-full h-[430px] object-cover"
              />

              {/* Stats */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-[-20px] bg-white rounded-[22px] shadow-xl px-8 py-5 flex items-center gap-10">

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <Building2 size={22} className="text-indigo-600" />
                  </div>

                  <div>
                    <h4 className="font-bold text-2xl text-slate-900">
                      Early Access
                    </h4>
                    <p className="text-sm text-slate-500">Listings</p>
                  </div>
                </div>

                <div className="w-px h-12 bg-gray-200"></div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <Users size={22} className="text-indigo-600" />
                  </div>

                  <div>
                    <h4 className="font-bold text-2xl text-slate-900">
                      Growing
                    </h4>
                    <p className="text-sm text-slate-500">Students</p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Agents;