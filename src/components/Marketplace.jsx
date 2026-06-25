import React from "react";
import { Tag, ShoppingBag, Wrench } from "lucide-react";

const Marketplace = () => {
  const cards = [
    {
      icon: Tag,
      badge: "SELL",
      title: "Sell what you don't need",
      description:
        "Textbooks, fridges, fans, hostel furniture — turn your extras into cash.",
      tags: ["Textbooks", "Mini-fridge", "Hostel bed", "Standing fan"],
      bg: "bg-gradient-to-br from-slate-100 to-slate-200",
    },
    {
      icon: ShoppingBag,
      badge: "BUY",
      title: "Buy from fellow students",
      description:
        "Score great deals on essentials from people right on your campus.",
      tags: ["Laptops", "Cookware", "Sneakers", "Lab coats"],
      bg: "bg-gradient-to-br from-indigo-50 to-slate-100",
    },
    {
      icon: Wrench,
      badge: "SERVICES",
      title: "Offer or hire services",
      description:
        "Tutoring, hair, laundry, design, photography, delivery and more.",
      tags: ["Tutoring", "Hair stylist", "Laundry", "Graphic design"],
      bg: "bg-gradient-to-br from-cyan-50 to-emerald-50",
    },
  ];

  return (
    <section id="marketplace" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-secondary mb-4">
            Student Marketplace
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-primary leading-tight mb-6">
            Buy, sell & offer services on campus
          </h2>

          <p className="text-lg text-slate-500">
            One simple marketplace for student essentials right on your
            campus.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={index}
                className={`${card.bg} rounded-3xl p-6 border border-white/50 shadow-sm`}
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                    <Icon size={20} className="text-white" />
                  </div>

                  <span className="px-4 py-1.5 bg-white rounded-full text-xs font-semibold text-slate-600">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-primary mb-3">
                  {card.title}
                </h3>

                <p className="text-slate-500 leading-relaxed mb-6">
                  {card.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-white rounded-full text-sm text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-500 mb-6">
            Join the waitlist to be the first to list, buy or hire on Elomaze.
          </p>

         <a
  href="#waitlist"
  className="inline-flex items-center gap-2 bg-secondary hover:bg-[#0a4355] text-white px-5 py-3 rounded-full transition-all duration-300"
>
  Join Waitlist
  <span>↗</span>
</a>
        </div>
      </div>
    </section>
  );
};

export default Marketplace;