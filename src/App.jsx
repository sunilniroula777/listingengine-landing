import { useState } from "react";

// ============================================================
// SETUP: Replace this with your Formspree form ID
// 1. Go to https://formspree.io and create a free account
// 2. Create a new form
// 3. Copy the form ID (looks like: xwkgpqza)
// 4. Paste it below
// ============================================================
const FORMSPREE_ID = "mqeydpbe"; // <-- Replace this

export default function ListingEngineLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, plan: plan || "Not selected", source: "listingengine-landing" }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ fontFamily: "'DM Sans', 'Outfit', system-ui, sans-serif", background: "#FAFAF7", color: "#1A1A18", minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=DM+Serif+Display&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .fade-up { animation: fadeUp 0.7s ease-out both; }
        .fade-up-2 { animation: fadeUp 0.7s ease-out 0.15s both; }
        .fade-up-3 { animation: fadeUp 0.7s ease-out 0.3s both; }
        .fade-up-4 { animation: fadeUp 0.7s ease-out 0.45s both; }
        .cta-btn { transition: all 0.25s ease; cursor: pointer; }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(26,26,24,0.18); }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.08); }
        .gold-dot { width: 7px; height: 7px; border-radius: 50%; background: #C9A84C; display: inline-block; }
        @media (max-width: 768px) {
          .grid-3 { grid-template-columns: 1fr !important; }
          .grid-compare { grid-template-columns: 1fr !important; }
          .compare-arrow { transform: rotate(90deg); }
          .hero-title { font-size: 32px !important; }
          .section-pad { padding-left: 20px !important; padding-right: 20px !important; }
        }
      `}</style>

      {/* ===== NAV ===== */}
      <nav className="fade-up section-pad" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 32px", maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "#1B2A4A", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#C9A84C", fontWeight: 800, fontSize: 16, fontFamily: "Outfit" }}>L</span>
          </div>
          <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 18, color: "#1B2A4A", letterSpacing: -0.5 }}>ListingEngine</span>
        </div>
        <button onClick={() => scrollTo("waitlist")} className="cta-btn" style={{ background: "#1B2A4A", color: "#fff", border: "none", padding: "10px 22px", borderRadius: 8, fontSize: 14, fontWeight: 600, fontFamily: "Outfit" }}>
          Join the waitlist
        </button>
      </nav>

      {/* ===== HERO ===== */}
      <section className="section-pad" style={{ maxWidth: 1120, margin: "0 auto", padding: "60px 32px 40px", textAlign: "center" }}>
        <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#C9A84C18", border: "1px solid #C9A84C40", borderRadius: 100, padding: "6px 16px", marginBottom: 24 }}>
          <span className="gold-dot" />
          <span style={{ fontSize: 13, fontWeight: 600, color: "#8B7530", fontFamily: "Outfit" }}>Built by an Etsy seller, for Etsy sellers</span>
        </div>

        <h1 className="fade-up-2 hero-title" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px, 5.5vw, 58px)", lineHeight: 1.1, color: "#1B2A4A", maxWidth: 720, margin: "0 auto 20px", letterSpacing: -1 }}>
          Stop guessing keywords.<br />
          <span style={{ background: "linear-gradient(90deg, #C9A84C, #E8C860, #C9A84C)", backgroundSize: "200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "shimmer 4s ease-in-out infinite" }}>Start ranking.</span>
        </h1>

        <p className="fade-up-3" style={{ fontSize: 18, lineHeight: 1.65, color: "#5A5A56", maxWidth: 560, margin: "0 auto 36px", fontFamily: "DM Sans" }}>
          Generate SEO-optimized Etsy listings validated against real buyer search data — in 30 seconds, not 30 minutes. Titles, all 13 tags, descriptions, and alt text. Built for the 2026 algorithm.
        </p>

        <div className="fade-up-4" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => scrollTo("waitlist")} className="cta-btn" style={{ background: "#1B2A4A", color: "#fff", border: "none", padding: "14px 32px", borderRadius: 10, fontSize: 16, fontWeight: 700, fontFamily: "Outfit", letterSpacing: 0.3 }}>
            Get early access — it's free
          </button>
          <button onClick={() => scrollTo("how")} style={{ background: "transparent", color: "#1B2A4A", border: "1.5px solid #D4D4CE", padding: "14px 28px", borderRadius: 10, fontSize: 16, fontWeight: 600, fontFamily: "Outfit", cursor: "pointer", transition: "all 0.2s" }}>
            See how it works
          </button>
        </div>
      </section>

      {/* ===== BEFORE / AFTER ===== */}
      <section className="section-pad" style={{ maxWidth: 1120, margin: "0 auto", padding: "60px 32px" }}>
        <div className="grid-compare" style={{ display: "grid", gridTemplateColumns: "1fr 40px 1fr", gap: 0, alignItems: "stretch" }}>
          <div className="card-hover" style={{ background: "#FFF5F5", border: "1px solid #FED7D7", borderRadius: 16, padding: 28 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#C53030", letterSpacing: 2, marginBottom: 16, fontFamily: "Outfit" }}>THE OLD WAY</div>
            {["45 minutes per listing — manually", "3-4 separate tools for keyword research", "Guessing which tags buyers actually search", "Keyword-stuffed titles that kill rankings", "$55-90/month across eRank + Marmalead + EverBee", "Still no idea if your SEO actually works"].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                <span style={{ color: "#E53E3E", fontSize: 16, marginTop: 1, flexShrink: 0 }}>✕</span>
                <span style={{ fontSize: 14, color: "#744210", lineHeight: 1.5, fontFamily: "DM Sans" }}>{item}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div className="compare-arrow" style={{ width: 40, height: 40, borderRadius: 20, background: "#1B2A4A", display: "flex", alignItems: "center", justifyContent: "center", color: "#C9A84C", fontSize: 20, fontWeight: 700 }}>→</div>
          </div>

          <div className="card-hover" style={{ background: "#F0FFF4", border: "1px solid #C6F6D5", borderRadius: 16, padding: 28 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#276749", letterSpacing: 2, marginBottom: 16, fontFamily: "Outfit" }}>WITH LISTINGENGINE</div>
            {["Complete listing in 30 seconds", "One tool replaces your entire stack", "Tags validated against real Etsy search data", "Natural-language titles for the 2026 algorithm", "One price. Everything included.", "Market intel shows exactly what competitors do"].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                <span style={{ color: "#38A169", fontSize: 16, marginTop: 1, flexShrink: 0 }}>✓</span>
                <span style={{ fontSize: 14, color: "#22543D", lineHeight: 1.5, fontFamily: "DM Sans" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how" className="section-pad" style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 32px 60px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#1B2A4A", marginBottom: 8 }}>How it works</h2>
          <p style={{ fontSize: 15, color: "#5A5A56", fontFamily: "DM Sans" }}>Three steps. One output. Every listing optimized.</p>
        </div>
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {[
            { step: "01", title: "Describe your product", desc: "Type your design description, choose your product type, and add style or audience details. No keyword spreadsheets required.", icon: "✍" },
            { step: "02", title: "AI researches & generates", desc: "ListingEngine searches real Etsy data, analyzes competitor listings and buyer search terms, then generates your complete listing.", icon: "⚡" },
            { step: "03", title: "Copy, paste, publish", desc: "Get your optimized title, all 13 tags, full description, alt text, and pricing suggestion. Copy. Paste into Etsy. Done.", icon: "🚀" },
          ].map((item, i) => (
            <div key={i} className="card-hover" style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid #E8E8E4" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: i === 1 ? "#1B2A4A" : "#F5F5F0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                  {item.icon}
                </div>
                <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 13, color: "#C9A84C", letterSpacing: 1 }}>STEP {item.step}</span>
              </div>
              <h3 style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 18, color: "#1B2A4A", marginBottom: 8 }}>{item.title}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: "#6B6B66", fontFamily: "DM Sans" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section style={{ background: "#1B2A4A", padding: "60px 32px" }}>
        <div className="section-pad" style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#fff", marginBottom: 8 }}>Every listing, fully loaded</h2>
            <p style={{ fontSize: 15, color: "#9CA3AF", fontFamily: "DM Sans" }}>One generation. Everything you need to publish.</p>
          </div>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { label: "SEO title", desc: "Natural language, under 15 words, primary keyword first. Built for 2026.", color: "#C9A84C" },
              { label: "13 optimized tags", desc: "Exact match, synonyms, long-tail, occasion, and style tags — all validated.", color: "#48BB78" },
              { label: "Full description", desc: "Hook, product details, emotional positioning, care info, and trust signals.", color: "#63B3ED" },
              { label: "Alt text", desc: "Under 250 chars. Descriptive. Helps Google Image search find your products.", color: "#F6AD55" },
              { label: "Market intelligence", desc: "See real competitor titles, buyer search terms, and pricing in your niche.", color: "#FC8181" },
              { label: "SEO strategy notes", desc: "Strategic insights on why these keywords were chosen and how to differentiate.", color: "#B794F4" },
            ].map((item, i) => (
              <div key={i} style={{ background: "#232F47", borderRadius: 12, padding: 22, borderLeft: `3px solid ${item.color}` }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: item.color, marginBottom: 6, fontFamily: "Outfit" }}>{item.label}</div>
                <p style={{ fontSize: 13, lineHeight: 1.55, color: "#9CA3AF", fontFamily: "DM Sans" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CREDIBILITY ===== */}
      <section className="section-pad" style={{ maxWidth: 1120, margin: "0 auto", padding: "60px 32px", textAlign: "center" }}>
        <div style={{ background: "#C9A84C12", border: "1px solid #C9A84C30", borderRadius: 16, padding: "36px 40px", maxWidth: 680, margin: "0 auto" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#C9A84C", letterSpacing: 2, marginBottom: 12, fontFamily: "Outfit" }}>BUILT FROM EXPERIENCE</div>
          <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "#1B2A4A", lineHeight: 1.5, marginBottom: 16 }}>
            "I built this because I was spending 45 minutes per listing on my own Etsy shop. Now I spend 2 minutes — and my tags are validated against real search data, not guesses."
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <div style={{ width: 42, height: 42, borderRadius: 21, background: "#1B2A4A", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#C9A84C", fontFamily: "Outfit", fontWeight: 700, fontSize: 16 }}>BC</span>
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 14, color: "#1B2A4A" }}>BrillionCreations</div>
              <div style={{ fontSize: 13, color: "#6B6B66", fontFamily: "DM Sans" }}>Premium Etsy seller &bull; Print on demand</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section className="section-pad" style={{ maxWidth: 1120, margin: "0 auto", padding: "20px 32px 60px" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#1B2A4A", marginBottom: 8 }}>Simple pricing. No surprises.</h2>
          <p style={{ fontSize: 15, color: "#5A5A56", fontFamily: "DM Sans" }}>Launch pricing for early adopters — locked in forever.</p>
        </div>
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, maxWidth: 840, margin: "0 auto" }}>
          {[
            { name: "Starter", price: "$29", per: "/mo", desc: "For new sellers getting started", features: ["20 listings/month", "Real keyword validation", "All 13 tags optimized", "Copy-to-clipboard export"], popular: false },
            { name: "Pro", price: "$59", per: "/mo", desc: "For sellers scaling their shop", features: ["Unlimited listings", "Market intelligence reports", "Competitor analysis", "Priority generation speed", "Bulk generation (coming soon)"], popular: true },
            { name: "Agency", price: "$99", per: "/mo", desc: "For multi-shop operators", features: ["Everything in Pro", "Multiple shop profiles", "Team collaboration", "API access", "Custom brand voice training"], popular: false },
          ].map((tier, i) => (
            <div key={i} className="card-hover" onClick={() => { setPlan(tier.name); scrollTo("waitlist"); }} style={{ background: tier.popular ? "#1B2A4A" : "#fff", borderRadius: 14, padding: 28, border: tier.popular ? "2px solid #C9A84C" : "1px solid #E8E8E4", cursor: "pointer", position: "relative" }}>
              {tier.popular && (
                <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#C9A84C", color: "#1B2A4A", fontSize: 11, fontWeight: 700, padding: "4px 14px", borderRadius: 100, fontFamily: "Outfit", letterSpacing: 1 }}>MOST POPULAR</div>
              )}
              <div style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 14, color: tier.popular ? "#C9A84C" : "#6B6B66", marginBottom: 4 }}>{tier.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: 4 }}>
                <span style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 36, color: tier.popular ? "#fff" : "#1B2A4A" }}>{tier.price}</span>
                <span style={{ fontSize: 14, color: tier.popular ? "#9CA3AF" : "#6B6B66", fontFamily: "DM Sans" }}>{tier.per}</span>
              </div>
              <p style={{ fontSize: 13, color: tier.popular ? "#9CA3AF" : "#6B6B66", marginBottom: 20, fontFamily: "DM Sans" }}>{tier.desc}</p>
              {tier.features.map((f, j) => (
                <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span style={{ color: "#C9A84C", fontSize: 14 }}>✓</span>
                  <span style={{ fontSize: 13, color: tier.popular ? "#D1D5DB" : "#4A4A46", fontFamily: "DM Sans" }}>{f}</span>
                </div>
              ))}
              <button className="cta-btn" style={{ width: "100%", marginTop: 20, padding: "10px 0", background: tier.popular ? "#C9A84C" : "#1B2A4A", color: tier.popular ? "#1B2A4A" : "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700, fontFamily: "Outfit" }}>
                Join waitlist
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ===== WAITLIST ===== */}
      <section id="waitlist" style={{ background: "#1B2A4A", padding: "60px 32px" }}>
        <div style={{ maxWidth: 540, margin: "0 auto", textAlign: "center" }}>
          {!submitted ? (
            <>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#fff", marginBottom: 10 }}>Get early access</h2>
              <p style={{ fontSize: 15, color: "#9CA3AF", marginBottom: 8, fontFamily: "DM Sans" }}>
                First 50 signups get <strong style={{ color: "#C9A84C" }}>free beta access</strong> — generate unlimited listings before anyone else.
              </p>
              {plan && <p style={{ fontSize: 13, color: "#C9A84C", marginBottom: 16, fontFamily: "Outfit" }}>Selected plan: {plan}</p>}
              <form onSubmit={handleSubmit} style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  required
                  style={{ flex: 1, padding: "14px 16px", borderRadius: 10, border: "1px solid #3D4F6F", background: "#232F47", color: "#fff", fontSize: 15, fontFamily: "DM Sans", outline: "none" }}
                />
                <button type="submit" disabled={submitting} className="cta-btn" style={{ background: submitting ? "#8B7530" : "#C9A84C", color: "#1B2A4A", border: "none", padding: "14px 28px", borderRadius: 10, fontSize: 15, fontWeight: 700, fontFamily: "Outfit", whiteSpace: "nowrap" }}>
                  {submitting ? "Joining..." : "Join waitlist"}
                </button>
              </form>
              {error && <p style={{ fontSize: 13, color: "#FC8181", marginTop: 10, fontFamily: "DM Sans" }}>{error}</p>}
              <p style={{ fontSize: 12, color: "#6B7280", marginTop: 12, fontFamily: "DM Sans" }}>No spam. No card required. Just early access.</p>
            </>
          ) : (
            <div style={{ animation: "fadeUp 0.5s ease-out" }}>
              <div style={{ width: 56, height: 56, borderRadius: 28, background: "#C9A84C20", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 28 }}>✓</div>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#fff", marginBottom: 8 }}>You're on the list!</h2>
              <p style={{ fontSize: 15, color: "#9CA3AF", fontFamily: "DM Sans" }}>
                We'll email you when beta access opens. You're one of the first — that means free unlimited access during the beta period.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="section-pad" style={{ maxWidth: 1120, margin: "0 auto", padding: "24px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "#1B2A4A", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#C9A84C", fontWeight: 800, fontSize: 12, fontFamily: "Outfit" }}>L</span>
          </div>
          <span style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 14, color: "#1B2A4A" }}>ListingEngine</span>
        </div>
        <span style={{ fontSize: 12, color: "#9CA3AF", fontFamily: "DM Sans" }}>By BrillionCreations &bull; 2026</span>
      </footer>
    </div>
  );
}
