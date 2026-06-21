import React, { useState } from "react";

const WaitList = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    school: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("https://script.google.com/macros/s/AKfycbwPWz6K6daiyDDXONQM7rL61RxqFADawUZ_CI-i35AnRAPz1czOJtfDpStitl4JvFcO/exec", {
  method: "POST",
  body: JSON.stringify(formData),
});
      alert("You're on the waitlist 🚀");

      setFormData({
        name: "",
        email: "",
        role: "",
        school: "",
      });
    } catch (error) {
      alert("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  return (
    <section id="waitlist" className="py-20 px-6 bg-slate-50 font-sans">
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
          Early Access
        </p>

        <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
          Join the early access waitlist
        </h2>

        <p className="text-slate-600 mb-2">
          Be among the first to use Elomaze when we launch on your campus.
        </p>

        <p className="text-secondary font-medium mb-10">
          Limited early access spots available
        </p>

        {/* Form Card */}
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100 max-w-2xl mx-auto">

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-6 text-left"
          >

            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                Name
              </label>
              <input
                name="name"
                value={formData.name}
                type="text"
                placeholder="Your full name"
                onChange={handleChange}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                name="email"
                value={formData.email}
                type="email"
                placeholder="you@school.edu.ng"
                onChange={handleChange}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>

            {/* Role */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                I am a...
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-3 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              >
                <option value="">Select role</option>
                <option value="Student">Student</option>
                <option value="Agent">Agent</option>
              </select>
            </div>

            {/* School */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                School <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                name="school"
                value={formData.school}
                type="text"
                placeholder="e.g. University of Lagos"
                onChange={handleChange}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="md:col-span-2 mt-4 bg-secondary text-white py-4 rounded-xl font-semibold hover:bg-[#0a4355] transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? "Joining..." : "Get Early Access →"}
            </button>

          </form>

          <p className="text-xs text-slate-400 mt-6">
            No spam. Only launch updates.
          </p>
        </div>

        <div className="mt-16 text-sm text-slate-500 font-semibold uppercase tracking-widest">
          Built for Nigerian students • Starting from campuses and growing to cities nationwide
        </div>

      </div>
    </section>
  );
};

export default WaitList;