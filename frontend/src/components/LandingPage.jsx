import { useState, useEffect } from "react";
import { LOGO_B64 } from "../assets/logo";


export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [dots, setDots] = useState(".");

  useEffect(() => {
    const id = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "." : d + "."));
    }, 600);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = () => {
    if (email.includes("@")) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div
      style={{ fontFamily: "'Georgia', serif", backgroundColor: "#f5f0e8" }}
      className="min-h-screen w-full flex flex-col"
    >
      {/* ── TOP STRIP ── */}
      <div style={{ backgroundColor: "#1b3d2a" }} className="w-full text-center py-2 px-4">
        <p style={{ color: "#c9a96e" }} className="text-xs font-bold tracking-widest uppercase">
          100% Vegetarian &nbsp;·&nbsp; Clean Ingredients &nbsp;·&nbsp; Fuel Your Strength
        </p>
      </div>

      {/* ── MAIN ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">

        {/* Bg decorative blobs */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "radial-gradient(circle at 15% 25%, rgba(45,106,64,0.08) 0%, transparent 55%), radial-gradient(circle at 85% 75%, rgba(201,169,110,0.12) 0%, transparent 55%)",
        }} />
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 rounded-full opacity-10 pointer-events-none"
          style={{ backgroundColor: "#2d6a40", transform: "translate(35%,-35%)" }} />
        <div className="absolute bottom-0 left-0 w-40 h-40 sm:w-64 sm:h-64 rounded-full opacity-10 pointer-events-none"
          style={{ backgroundColor: "#1b3d2a", transform: "translate(-35%,35%)" }} />

        <div className="relative z-10 w-full max-w-lg mx-auto text-center">

          {/* ── LOGO ── */}
          <div className="flex justify-center mb-8">
            <img
              src={LOGO_B64}
              alt="PROLINO – Fuel Your Strength"
              className="w-48 sm:w-64 md:w-72 h-auto object-contain"
              style={{ filter: "drop-shadow(0 2px 8px rgba(27,61,42,0.15))" }}
            />
          </div>

          {/* ── BADGE ── */}
          <div className="flex justify-center mb-7">
            <span style={{ backgroundColor: "#2d6a40", color: "#f5f0e8", border: "1.5px solid #1b3d2a" }}
              className="inline-flex items-center gap-2 text-xs font-bold px-5 py-2 rounded-full tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full animate-ping inline-block" style={{ backgroundColor: "#c9a96e" }} />
              Website Coming Soon
            </span>
          </div>

          {/* ── CARD ── */}
          <div style={{
            backgroundColor: "rgba(255,253,248,0.88)",
            border: "1.5px solid rgba(45,106,64,0.18)",
            backdropFilter: "blur(10px)",
          }} className="rounded-3xl px-6 sm:px-10 py-10 shadow-2xl">

            <h1 style={{ color: "#1b3d2a" }} className="text-2xl sm:text-3xl md:text-4xl font-black leading-snug mb-3">
              We're Building Something
              <br />
              <span style={{ color: "#2d6a40" }}>Great</span>
              <span style={{ color: "#c9a96e", display: "inline-block", minWidth: "2rem" }}>{dots}</span>
            </h1>

            <p style={{ color: "#4a5c4a" }} className="text-sm sm:text-base leading-relaxed mb-8 max-w-sm mx-auto">
              Our full website is on its way. We're working hard to bring you the best health experience at{" "}
              <strong style={{ color: "#2d6a40" }}>prolino.in</strong>. Stay tuned!
            </p>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-7">
              <div className="flex-1 h-px" style={{ backgroundColor: "rgba(45,106,64,0.2)" }} />
              <span style={{ color: "#c9a96e" }} className="text-xs font-bold tracking-widest uppercase">Notify Me</span>
              <div className="flex-1 h-px" style={{ backgroundColor: "rgba(45,106,64,0.2)" }} />
            </div>

            {/* Email capture */}
            {!submitted ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="your@email.com"
                  style={{ border: "1.5px solid rgba(45,106,64,0.3)", color: "#1b3d2a", backgroundColor: "#faf8f3" }}
                  className="flex-1 px-5 py-3.5 rounded-full outline-none text-sm font-medium"
                />
                <button
                  onClick={handleSubmit}
                  style={{ backgroundColor: "#1b3d2a", color: "#f5f0e8" }}
                  className="font-black px-7 py-3.5 rounded-full shadow-lg text-sm whitespace-nowrap hover:opacity-90 hover:scale-105 transition-all tracking-wide"
                >
                  Notify Me
                </button>
              </div>
            ) : (
              <div style={{
                backgroundColor: "rgba(45,106,64,0.1)",
                border: "1px solid rgba(45,106,64,0.3)",
                color: "#1b3d2a",
              }} className="font-semibold text-sm py-3.5 px-6 rounded-full text-center">
                ✅ You're on the list! We'll notify you at launch.
              </div>
            )}

            <p className="text-xs mt-3" style={{ color: "#8a9e8a" }}>No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: "#1b3d2a" }} className="w-full py-8 px-4">
        <div className="max-w-2xl mx-auto">

          {/* Footer logo text */}
          <div className="text-center mb-6">
            <p style={{ color: "#c9a96e", letterSpacing: "0.18em" }} className="text-xs font-bold uppercase">
              PROLINO · Fuel Your Strength
            </p>
          </div>

          {/* Contact links */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 mb-6">

            {/* Email */}
            <a href="mailto:prolinonutrients@gmail.com"
              className="flex items-center gap-2 group transition-all"
              target="_blank"
              style={{ color: "rgba(201,169,110,0.8)" }}>
              <svg className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              
              <span className="text-sm font-semibold group-hover:text-amber-300 transition-colors">prolinonutrients@gmail.com</span>
            </a>

            {/* Instagram */}
            <a href="https://instagram.com/prolino.in" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 group transition-all"
              style={{ color: "rgba(201,169,110,0.8)" }}>
              <svg className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              <span className="text-sm font-semibold group-hover:text-amber-300 transition-colors">@prolino.in</span>
            </a>

            {/* Phone */}
            <a href="tel:+918218825989"
              className="flex items-center gap-2 group transition-all"
              style={{ color: "rgba(201,169,110,0.8)" }}>
              <svg className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm font-semibold group-hover:text-amber-300 transition-colors">+91 8218825989</span>
            </a>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-5 text-center">
            <p style={{ color: "rgba(201,169,110,0.45)" }} className="text-xs">
              © 2025 Prolino. All rights reserved. · prolino.in
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}