import { useState, useEffect, useRef } from "react";

const TOTAL_SLIDES = 4;
const PETAL_CHARS = ["🌸", "🌺", "❀", "✿"];

const photos = [
  {  src: new URL('./image/Anni1.jpeg', import.meta.url).href },
  {  src: new URL('./image/Anni2.jpeg', import.meta.url).href },
  {  src: new URL('./image/Anni3.jpg', import.meta.url).href },
  { src: new URL('./image/Anni4.jpeg', import.meta.url).href },
];

export default function App() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [curSlide, setCurSlide] = useState(0);
  const [bubbles, setBubbles] = useState([]);
  const [floaters, setFloaters] = useState([]);
  const overlayRef = useRef(null);

  const petals = useRef(
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      char: PETAL_CHARS[i % 4],
      style: {
        left: `${Math.random() * 100}%`,
        animationDuration: `${9 + Math.random() * 13}s`,
        animationDelay: `${Math.random() * 12}s`,
        fontSize: `${11 + Math.random() * 16}px`,
      },
    }))
  ).current;

  const stars = useRef(
    Array.from({ length: 130 }, (_, i) => {
      const sz = Math.random() * 2.8 + 0.4;
      return {
        id: i,
        style: {
          width: sz, height: sz,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          "--d": `${2 + Math.random() * 4}s`,
          "--o": `${0.25 + Math.random() * 0.75}`,
          animationDelay: `${Math.random() * 6}s`,
        },
      };
    })
  ).current;

  const openSurprise = () => {
    setShowSurprise(true);
    const newBubbles = Array.from({ length: 35 }, (_, i) => {
      const sz = 18 + Math.random() * 65;
      return {
        id: `b-${Date.now()}-${i}`,
        style: {
          width: sz, height: sz,
          left: `${Math.random() * 100}%`,
          bottom: `${Math.random() * 15}%`,
          animationDuration: `${3 + Math.random() * 4.5}s`,
          animationDelay: `${i * 0.07}s`,
        },
      };
    });
    const newFloaters = Array.from({ length: 25 }, (_, i) => ({
      id: `r-${Date.now()}-${i}`,
      char: ["🌹", "🌸", "💕", "✨"][Math.floor(Math.random() * 4)],
      style: {
        fontSize: `${13 + Math.random() * 20}px`,
        left: `${Math.random() * 100}%`,
        bottom: 0,
        animationDuration: `${3 + Math.random() * 3.5}s`,
        animationDelay: `${i * 0.1}s`,
      },
    }));
    setBubbles(newBubbles);
    setFloaters(newFloaters);
    setTimeout(() => { setBubbles([]); setFloaters([]); }, 8000);
  };

  const goSlide = (n) => setCurSlide((n + TOTAL_SLIDES) % TOTAL_SLIDES);

  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 z-0"
        style={{ background: "radial-gradient(ellipse 90% 70% at 15% 15%,#4a0820 0%,transparent 55%),radial-gradient(ellipse 70% 90% at 85% 85%,#1a0535 0%,transparent 55%),radial-gradient(ellipse 60% 50% at 50% 100%,#2d0515 0%,transparent 60%),#060008" }} />

      {/* Stars */}
      <div className="fixed inset-0 z-[2] pointer-events-none">
        {stars.map((s) => (
          <div key={s.id} className="star absolute rounded-full bg-white" style={s.style} />
        ))}
      </div>

      {/* Petals */}
      {petals.map((p) => (
        <div key={p.id} className="petal fixed z-[2] pointer-events-none" style={p.style}>
          {p.char}
        </div>
      ))}

      {/* Hero */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-8 py-16">
        <p className="badge font-['Cinzel_Decorative'] tracking-[.35em] text-[#c9a84c] uppercase opacity-80 mb-5 text-[11px] sm:text-[13px] animate-fadeUp">
          ✦ A Special Surprise ✦
        </p>
        <div className="golden-line w-28 h-px mb-7" />
        <h1 className="main-title font-['Cinzel_Decorative'] text-[#f7e6b0] leading-snug tracking-wide animate-fadeUp"
          style={{ fontSize: "clamp(1.6rem,5.5vw,4rem)", textShadow: "0 0 60px rgba(201,168,76,.35)" }}>
          Happy Anniversary
        </h1>
        <p className="font-['Playfair_Display'] italic text-[#e8c4d8] mt-2 tracking-widest animate-fadeUp"
          style={{ fontSize: "clamp(1rem,2.8vw,1.8rem)" }}>
          First Year Together
        </p>
        <p className="font-['Playfair_Display'] italic text-[#fce8f3] mt-1 animate-fadeUp"
          style={{ fontSize: "clamp(1.5rem,4.5vw,3.2rem)", textShadow: "0 0 40px rgba(240,150,190,.45)" }}>
          Sajroddin &amp; Eram Aafrin
        </p>
        <div className="flex items-center gap-4 sm:gap-5 my-6">
          <span className="heart-icon text-[#e8608e] text-lg sm:text-xl">♥</span>
          <span className="font-['Cormorant_Garamond'] text-[#c9a84c] tracking-[.3em] uppercase"
            style={{ fontSize: "clamp(.85rem,2vw,1.25rem)" }}>
            23 April 2025
          </span>
          <span className="heart-icon text-[#e8608e] text-lg sm:text-xl">♥</span>
        </div>


{/* cards */}
<div className="max-w-[650px] w-full mx-auto mb-12 sm:mb-16 px-4">
  <div className="relative bg-[rgba(255,255,255,0.05)] border border-[rgba(201,168,76,.35)] rounded-2xl px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10 backdrop-blur-md shadow-xl">

    {/* top decorative line */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-[#c9a84c]" />

    <h3 className="text-[#f7e6b0] text-lg sm:text-xl mb-5 sm:mb-6 font-['Cinzel_Decorative']">
      💌 Anniversary Wishes
    </h3>

    <p className="text-[#fce8f3] leading-[1.8] text-[14px] sm:text-[16px] font-['Playfair_Display']">
      Happy Anniversary Bhaiya & Bhabhi,
      
      <br /><br />
      
      Aap dono ko dil se bahut bahut badhai. Allah kare aap dono hamesha khush rahein 
      aur aapki jodi hamesha salamat rahe. Aapke beech hamesha pyaar, respect aur 
      understanding bani rahe.

      <br /><br />

      I will pray of almighty for your good health, happiness and long life together. 
      Be happy together and keep spreading love and positivity around you. 
      Make sure this day becomes truly special for both of you and create beautiful memories together.

      <br /><br />

      Best wishes always.
    </p>

    {/* Signature */}
    <div className="mt-6 sm:mt-8 text-right">
      <p className="text-[#c9a84c] font-semibold tracking-wide">
        — Shahid Ali
      </p>
    </div>

  </div>
</div>
   


        <div className="flex items-center gap-3 mb-7">
          <div className="orn-line h-px w-16 sm:w-20" />
          <div className="w-[7px] h-[7px] bg-[#c9a84c] rotate-45" style={{ boxShadow: "0 0 8px rgba(201,168,76,.7)" }} />
          <div className="orn-line-r h-px w-16 sm:w-20" />
        </div>
        <button onClick={openSurprise}
  className="surprise-btn font-['Playfair_Display'] italic text-[#f7e6b0] border border-[rgba(201,168,76,.45)] px-8 sm:px-14 py-4 cursor-pointer transition-all duration-300 hover:border-[#c9a84c] hover:text-white rounded-full bg-[rgba(201,168,76,.1)] animate-fadeUp"
  style={{ fontSize: "clamp(.9rem,2vw,1.2rem)", letterSpacing: ".12em" }}>
  ✦ &nbsp; Click here There is something special for you &nbsp; ✦
</button>
        <p className="arr-down text-[11px] text-[rgba(201,168,76,.55)] tracking-[.35em] mt-3">▾ ▾ ▾</p>
      </div>

      {/* Overlay */}
      {showSurprise && (
        <div ref={overlayRef}
          className="fixed inset-0 z-[100] flex items-center justify-center flex-col"
          style={{ background: "rgba(4,0,10,.88)", backdropFilter: "blur(4px)", animation: "overlayIn .5s ease" }}
          onClick={(e) => e.target === overlayRef.current && setShowSurprise(false)}>

          {bubbles.map((b) => (
            <div key={b.id} className="bubble absolute rounded-full pointer-events-none" style={b.style} />
          ))}
          {floaters.map((f) => (
            <div key={f.id} className="rose-float absolute pointer-events-none z-[102]" style={f.style}>
              {f.char}
            </div>
          ))}

          <div className="relative z-[101] text-center px-4 sm:px-8 py-8 max-w-[92vw] sm:max-w-[560px]"
            style={{ animation: "cardPop .9s cubic-bezier(.175,.885,.32,1.275) .25s both" }}>

            {/* Ring SVG icon */}
            <svg className="mx-auto block" width="72" height="72" viewBox="0 0 72 72" fill="none"
              style={{ animation: "rotatePop 1.2s cubic-bezier(.175,.885,.32,1.275) .4s both" }}>
              <circle cx="36" cy="36" r="24" stroke="#c9a84c" strokeWidth="2.5" fill="none" />
              <circle cx="36" cy="36" r="18" stroke="rgba(201,168,76,0.4)" strokeWidth="1" fill="none" />
              <path d="M28 36 L32 32 L36 38 L40 30 L44 36" stroke="#e8608e" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="36" cy="20" r="4" fill="#e8608e" opacity="0.9" />
              <path d="M33.5 20 L34.8 17 L36 20.5 L37.2 17 L38.5 20" fill="#c9a84c" />
              <circle cx="36" cy="36" r="2.5" fill="#c9a84c" />
              <circle cx="12" cy="36" r="1.5" fill="#c9a84c" opacity="0.6" />
              <circle cx="60" cy="36" r="1.5" fill="#c9a84c" opacity="0.6" />
              <circle cx="36" cy="60" r="1.5" fill="#c9a84c" opacity="0.6" />
            </svg>

            <h2 className="font-['Cinzel_Decorative'] text-[#f7e6b0] mt-4 leading-snug"
              style={{ fontSize: "clamp(1.2rem,3.5vw,2rem)", textShadow: "0 0 25px rgba(201,168,76,.5)" }}>
              One Year of Love &amp; Magic
            </h2>
            <p className="font-['Playfair_Display'] italic text-[#f0c0d8] mt-2"
              style={{ fontSize: "clamp(.95rem,2.2vw,1.3rem)" }}>
              Sajroddin &amp; Eram Aafrin — Forever &amp; Always ♥
            </p>

            {/* Photo Carousel */}
            <div className="w-full max-w-[400px] mx-auto mt-5 sm:mt-7">
              <div className="relative rounded-[20px] overflow-hidden border border-[rgba(201,168,76,.35)]"
                style={{ aspectRatio: "4/3", background: "rgba(255,255,255,.04)", boxShadow: "0 8px 40px rgba(0,0,0,.5),0 0 0 1px rgba(201,168,76,.1),inset 0 1px 0 rgba(255,255,255,.06)" }}>
                {photos.map((photo, idx) => (
                  <div key={idx}
                    className={`absolute inset-0 flex flex-col items-center justify-center gap-2 transition-opacity duration-500 ${idx === curSlide ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                    style={{ color: "rgba(201,168,76,.45)", fontStyle: "italic", fontSize: "clamp(12px,2.5vw,15px)", letterSpacing: ".1em", fontFamily: "'Cormorant Garamond',serif" }}>
                    {/* Replace this div with your <img> tag */}
                    <img src={photo.src}  className="w-full h-full object-cover" />
                    <span>{photo.label}</span>
                  </div>
                ))}
              </div>

              {/* Controls */}
              <div className=" mt-6 flex items-center justify-center gap-4 sm:gap-5 mt-3">
                <button onClick={() => goSlide(curSlide - 1)}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[rgba(201,168,76,.35)] text-[#c9a84c] flex items-center justify-center cursor-pointer transition-all hover:border-[#c9a84c] hover:bg-[rgba(201,168,76,.12)] text-lg"
                  style={{ background: "rgba(255,255,255,.05)" }}>
                  ←
                </button>
                <div className="flex gap-[6px] items-center">
                  {photos.map((_, idx) => (
                    <div key={idx} onClick={() => goSlide(idx)}
                      className={`w-[7px] h-[7px] rounded-full cursor-pointer transition-all duration-300 ${idx === curSlide ? "scale-125 bg-[#c9a84c]" : "bg-[rgba(201,168,76,.3)]"}`}
                      style={{ boxShadow: idx === curSlide ? "0 0 8px rgba(201,168,76,.6)" : "none" }} />
                  ))}
                </div>
                <button onClick={() => goSlide(curSlide + 1)}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[rgba(201,168,76,.35)] text-[#c9a84c] flex items-center justify-center cursor-pointer transition-all hover:border-[#c9a84c] hover:bg-[rgba(201,168,76,.12)] text-lg"
                  style={{ background: "rgba(255,255,255,.05)" }}>
                  →
                </button>
              </div>
            </div>

            <button onClick={() => setShowSurprise(false)}
              className="sm:mt-5 border border-[rgba(255,255,255,.18)] text-[rgba(255,255,255,.55)] font-['Cormorant_Garamond'] text-[13px] tracking-[.25em] px-6 py-2 cursor-pointer rounded-full transition-all hover:border-[rgba(255,255,255,.45)] hover:text-white hover:bg-[rgba(255,255,255,.05)]"
              style={{ background: "none" }}>
              ✕ &nbsp; Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}