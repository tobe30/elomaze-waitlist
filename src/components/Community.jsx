import React from "react";
import { CheckCircle2, ThumbsUp, Bookmark, ArrowRight } from "lucide-react";

const features = [
  {
    title: "Ask campus-related questions",
    desc: "From directions to where to buy textbooks.",
  },
  {
    title: "Real community answers",
    desc: "Students and locals who actually know.",
  },
  {
    title: "Upvotes surface the best answers",
    desc: "Helpful answers float to the top.",
  },
  {
    title: "Verified contributors",
    desc: "Trust badges for top community members.",
  },
  { title: "Save useful answers", desc: "Bookmark answers you'll need later." },
  {
    title: "Future map integration",
    desc: "Get visual directions across campus.",
  },
];

const Community = () => {
  return (
    <section id="community" className="py-20 px-6 bg-white font-sans">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        {/* Left: Text Content */}
        <div className="flex-1 space-y-8">
          <div>
            <p className="text-sm font-bold tracking-widest text-secondary uppercase mb-2">
              Community Guidance
            </p>
            <h1 className="text-5xl font-extrabold text-primary leading-tight">
              Ask anything. Get answers from real students.
            </h1>
            <p className="text-lg text-slate-600 mt-4">
              A student-powered Q&A system for campus life, directions, safety
              and local knowledge.
            </p>
          </div>

          <div className="space-y-4">
            {features.map((item, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-primary">{item.title}</h4>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="bg-secondary text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-[#0a4355] transition">
            Join the community <ArrowRight size={18} />
          </button>
        </div>

        {/* Right: Mockup Card */}
        <div className="flex-1 w-full max-w-lg space-y-4">
          <div className="border border-slate-200 rounded-2xl p-6 shadow-sm bg-white">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-primary">
                A
              </div>
              <p className="text-xs text-slate-500">
                Asked by Amara • UNILAG • 2h ago
              </p>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              How do I get to off-campus from the school gate at night?
            </h3>
            <div className="flex gap-2 mb-4">
              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs">
                Safety
              </span>
              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs">
                Directions
              </span>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-teal-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                  T
                </div>
                <p className="text-xs font-bold text-slate-900">
                  Tobi • <span className="text-primary">Verified student</span>
                </p>
              </div>
              <p className="text-sm text-slate-700 mb-3">
                Take the keke at the second gate — it drops you right at Pako
                junction. Avoid the bush path after 8pm.
              </p>
              <div className="flex gap-4 text-slate-500">
                <button className="flex items-center gap-1 text-xs">
                  <ThumbsUp size={14} /> 124
                </button>
                <button className="flex items-center gap-1 text-xs">
                  <Bookmark size={14} /> Save
                </button>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-5 flex justify-between items-center shadow-sm">
            <div>
              <p className="text-xs text-slate-500">Trending question</p>
              <h4 className="font-bold text-slate-900">
                Which area is safest near campus?
              </h4>
              <p className="text-xs text-slate-500">18 answers</p>
            </div>
            <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold">
              <ThumbsUp size={14} /> 312 upvotes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
