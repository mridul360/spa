import React from 'react'
import Footer from './Footer'
const Home = () => {
  return (
    <div style={{ fontFamily: "'Jost', sans-serif" }} className="bg-white text-stone-800 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Jost:wght@300;400;500&display=swap');
        .display { font-family: 'Playfair Display', serif; }
        .btn-dark {
          display: inline-block;
          background: #3a5a3a;
          color: white;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 10px 22px;
          border-radius: 2px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-dark:hover { background: #2a4a2a; }
        .icon-box svg { width: 36px; height: 36px; }
      `}</style>

      {/* ── SECTION 1: Hero ── */}
      <section className="grid md:grid-cols-2 min-h-[520px]">
        {/* Left: text on olive/dark green */}
        <div className="bg-[#4a6741] flex flex-col justify-center px-12 py-16">
          <h1 className="display text-5xl md:text-6xl font-bold text-white leading-tight mb-5">
            A wellness<br />luxury spa<br />resort
          </h1>
          <p className="text-white/70 text-sm font-light leading-relaxed mb-8 max-w-xs">
            Indulge in the finest spa therapies, crafted to restore balance to your body and mind. A true escape from the everyday.
          </p>
          <a href="#" className="btn-dark self-start">Read More</a>
        </div>

        {/* Right: image collage */}
        <div className="relative grid grid-cols-2 grid-rows-2 gap-1 bg-[#c8b87a] min-h-[380px]">
          <div className="col-span-1 row-span-2 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=500&q=80"
              alt="Spa massage"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&q=80"
              alt="Spa candles"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=80"
              alt="Aromatherapy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Experience ── */}
      <section className="grid md:grid-cols-2 min-h-[380px]">
        {/* Left: sunflower image */}
        <div className="overflow-hidden min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&q=80"
            alt="Peaceful spa"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: text on light olive */}
        <div className="bg-[#b5a96e] flex flex-col justify-center px-12 py-14">
          <h2 className="display text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
            Experience gain<br />over 15 years
          </h2>
          <p className="text-white/80 text-sm font-light leading-relaxed mb-8 max-w-sm">
            Bring in the latest tech and touch and elevating to ensure an enriching experience of comfort and pleasure for the past 15 years. Our dedicated team of wellness experts are here to guide you every step of the way.
          </p>
          <a href="#" className="btn-dark self-start">Read More</a>
        </div>
      </section>

      {/* ── SECTION 3: Luxury Services ── */}
      <section className="bg-[#4a6741] py-16 px-10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-start mb-14">
          {/* Left heading */}
          <div>
            <h2 className="display text-4xl md:text-5xl font-bold text-white leading-tight">
              Luxury spa<br />services
            </h2>
          </div>
          {/* Right description */}
          <div>
            <p className="text-white/70 text-sm font-light leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. Our bespoke services are designed to provide the ultimate relaxation experience.
            </p>
          </div>
        </div>

        {/* Services icons grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              label: "Energy Therapy",
              desc: "Lorem ipsum dolor sit amet consectetur",
              svg: (
                <svg viewBox="0 0 36 36" fill="none" stroke="#c8d89a" strokeWidth="1.5">
                  <circle cx="18" cy="18" r="14"/>
                  <path d="M18 8v4M18 24v4M8 18h4M24 18h4" strokeLinecap="round"/>
                  <circle cx="18" cy="18" r="4" fill="#c8d89a" fillOpacity="0.3"/>
                </svg>
              ),
            },
            {
              label: "Massage Away",
              desc: "Lorem ipsum dolor sit amet consectetur",
              svg: (
                <svg viewBox="0 0 36 36" fill="none" stroke="#c8d89a" strokeWidth="1.5">
                  <path d="M10 26c2-4 4-8 8-10s8-1 10 3" strokeLinecap="round"/>
                  <path d="M14 18c1-2 3-4 6-4" strokeLinecap="round"/>
                  <circle cx="24" cy="12" r="3"/>
                </svg>
              ),
            },
            {
              label: "Body Treatment",
              desc: "Lorem ipsum dolor sit amet consectetur",
              svg: (
                <svg viewBox="0 0 36 36" fill="none" stroke="#c8d89a" strokeWidth="1.5">
                  <ellipse cx="18" cy="16" rx="6" ry="8"/>
                  <path d="M12 24c0 4 12 4 12 0" strokeLinecap="round"/>
                  <path d="M10 20h16" strokeLinecap="round"/>
                </svg>
              ),
            },
            {
              label: "Relaxation Spa",
              desc: "Lorem ipsum dolor sit amet consectetur",
              svg: (
                <svg viewBox="0 0 36 36" fill="none" stroke="#c8d89a" strokeWidth="1.5">
                  <path d="M8 22c2-6 6-10 10-10s8 4 10 10" strokeLinecap="round"/>
                  <path d="M6 26h24" strokeLinecap="round"/>
                  <path d="M14 14c0-3 4-6 4-6s4 3 4 6" strokeLinecap="round"/>
                </svg>
              ),
            },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center gap-4 icon-box">
              {s.svg}
              <div>
                <p className="text-white text-sm font-medium tracking-wide mb-1">{s.label}</p>
                <p className="text-white/50 text-xs font-light leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Home
