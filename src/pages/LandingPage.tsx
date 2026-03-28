import { Link } from 'react-router-dom';
import MarqueeTicker from '../components/MarqueeTicker';

// Updated: Uses an external image/SVG asset for a high-quality kawaii look
function AnimeCharacterCard1() {
  return (
    <div
      className="relative overflow-hidden ink-border anime-shadow-lg group"
      style={{
        borderRadius: '20px',
        background: 'linear-gradient(135deg, #C8E6C9 0%, #A5D6A7 40%, #81C784 100%)',
        width: '100%',
        height: '100%',
        minHeight: '260px',
      }}
    >
      {/* Star decorations preserved from original layout */}
      <div className="absolute top-3 right-3 flex flex-col gap-1 z-10">
        {[0, 1].map(i => (
          <span key={i} className="text-yellow-500 text-lg anim-float" style={{ animationDelay: `${i * 0.2}s` }}>★</span>
        ))}
      </div>

      {/* NEW: High-quality Kawaii illustration placeholder.
        Replace SRC with your imported asset, e.g., src={myKawaiiHeroPng}
      */}
      <img 
        src="https://i.pinimg.com/1200x/a0/28/1f/a0281ff36fee13410737387c95c93a97.jpg" 
        alt="Kawaii Anime Coder"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-auto h-[100%] object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
      />

     
      {/* Arrow button bottom right */}
      <div
        className="absolute bottom-4 right-4 w-9 h-9 flex items-center justify-center ink-border rounded-full z-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        style={{ background: '#F0EBD8' }}
      >
        <span className="text-sm font-black text-ink">↑</span>
      </div>
    </div>
  );
}

// Updated: Uses an external image for the wider, two-character composition
function AnimeCharacterCard2() {
  return (
    <div
      className="relative overflow-hidden ink-border anime-shadow-lg group"
      style={{
        borderRadius: '20px',
        background: 'linear-gradient(160deg, #D7CCC8 0%, #B8A49A 50%, #8D6E63 100%)',
        width: '90%',
        height: '100%',
        minHeight: '180px',
      }}
    >
      {/* NEW: High-quality Kawaii duo illustration placeholder.
        This image should ideally show two characters interacting.
      */}
      <img 
        src="https://i.pinimg.com/736x/23/5f/30/235f307894112ed3851047b99127f2ee.jpg" 
        alt="Kawaii Anime Duo studying"
        className="absolute bottom-0 left-0 w-full h-[100%] object-fit object-bottom transition-transform duration-500 group-hover:scale-105"
      />

      {/* Study button recreated */}
      <div
        className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 ink-border rounded-full text-xs font-bold z-10"
        style={{ background: '#F0EBD8' }}
      >
        <span>🎴</span>
        <span className="font-mono text-ink" style={{ fontSize: '0.65rem' }}>STUDY GROUPS</span>
      </div>
    </div>
  );
}

// --- REST OF THE COMPONENT REMAINS EXACTLY THE SAME ---
// (Included for copy-paste completeness)

function InfoCard() {
  return (
    <div
      className="ink-border anime-shadow-lg p-5"
      style={{
        borderRadius: '20px',
        background: '#F0EBD8',
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-bold tracking-widest" style={{ color: '#1A1208' }}>
          LEARN WEB DEV
        </span>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full" style={{ background: '#FF6B35' }} />
          <div className="w-2 h-2 rounded-full" style={{ background: '#00FFCC' }} />
          <div className="w-2 h-2 rounded-full" style={{ background: '#F7DF1E' }} />
        </div>
      </div>
      <p className="text-xs font-sans leading-relaxed mb-4" style={{ color: '#4a3728' }}>
        Master HTML, CSS & JavaScript with anime-themed flashcards. No login. No fluff. Just the essentials, hero style.
      </p>
      <Link
        to="/lessons/html"
        className="flex items-center justify-between px-4 py-2 ink-border rounded-full text-xs font-bold font-mono transition-all hover:bg-ink hover:text-cream"
        style={{ background: '#1A1208', color: '#F0EBD8' }}
      >
        <span>START LEARNING</span>
        <span>⬇</span>
      </Link>
    </div>
  );
}

function RotatingBadge({ text, subtext }: { text: string; subtext: string }) {

  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      {/* Rotating text ring */}
      <svg
        className="absolute inset-0 anim-spin-slow"
        viewBox="0 0 120 120"
        width="112"
        height="112"
      >
        <defs>
          <path
            id="circle-path"
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          className="font-mono"
          style={{ fontSize: '9.5px', fill: '#1A1208', fontFamily: "'Fira Mono', monospace", fontWeight: 700, letterSpacing: '0.18em' }}
        >
          <textPath href="#circle-path">{text}</textPath>
        </text>
      </svg>

      {/* Center button */}
      <div
        className="z-10 w-16 h-16 flex flex-col items-center justify-center ink-border rounded-full text-center"
        style={{ background: '#1A1208' }}
      >
        <span className="text-xs font-black leading-none" style={{ color: '#00FFCC', fontFamily: "'Orbitron', sans-serif", fontSize: '0.55rem' }}>
          {subtext}
        </span>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: '#F0EBD8' }}>

      {/* Hero Section */}
      <section className="pt-20 pb-0">
        <div className="max-w-6xl mx-auto px-5 md:px-8">

          {/* Main editorial grid — matching reference layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start min-h-[75vh] pt-8">

            {/* LEFT COL — Big headline + badges */}
            <div className="lg:col-span-6 flex flex-col justify-between" style={{ minHeight: '480px' }}>

              {/* Big headline */}
              <div>
                <h1
                  className="font-display font-black leading-none tracking-tight anim-fade-up"
                  style={{
                    fontSize: 'clamp(3.2rem, 8vw, 6.5rem)',
                    color: '#1A1208',
                    lineHeight: 0.95,
                  }}
                >
                  Level Up<br />
                  Your Web<br />
                  <span
                    className="italic"
                    style={{
                      WebkitTextStroke: '2px #1A1208',
                      color: 'transparent',
                    }}
                  >
                    Skills!
                  </span>
                </h1>

                <p className="mt-5 text-base font-sans anim-fade-up delay-2" style={{ color: '#4a3728', maxWidth: '360px' }}>
                  Anime-themed flashcard cheat sheets for HTML, CSS & JavaScript. Flip cards. Learn fast. No BS.
                </p>
              </div>

              {/* Rotating badge + CTA row */}
              <div className="flex items-center gap-5 mt-8 anim-fade-up delay-3">
                <RotatingBadge
                  text="HTML · CSS · JAVASCRIPT · CODE · "
                  subtext={"START\nLEARN"}
                />
                <Link
                  to="/lessons/html"
                  className="flex-1 max-w-xs flex items-center justify-between px-6 py-4 ink-border anime-shadow text-sm font-black font-mono tracking-wider rounded-2xl transition-all hover:scale-105"
                  style={{ background: '#1A1208', color: '#00FFCC' }}
                >
                  <span>UNLOCK CHEATSHEETS</span>
                  <span className="ml-3 text-lg">→</span>
                </Link>
              </div>

              {/* Bottom character card (large) */}
              <div className="mt-5 anim-fade-up delay-4" style={{ height: '200px' }}>
                <AnimeCharacterCard2 />
              </div>
            </div>

            {/* RIGHT COL — cards stack */}
            <div className="lg:col-span-6 grid grid-cols-2 grid-rows-2 gap-4" style={{ height: '580px' }}>

              {/* Top: big character card */}
              <div className="col-span-1 row-span-1 anim-pop-in delay-2">
                <AnimeCharacterCard1 />
              </div>

              {/* Top right: XP / stats mini card */}
              <div
                className="col-span-1 row-span-1 ink-border anime-shadow flex flex-col justify-between p-4 anim-pop-in delay-3"
                style={{ borderRadius: '20px', background: '#1A1208', color: '#F0EBD8' }}
              >
                <div>
                  <div className="text-xs font-mono tracking-widest mb-3" style={{ color: '#00FFCC' }}>
                    HERO STATS
                  </div>
                  {[
                    { label: 'HTML Cards', val: '12', color: '#FF6B35' },
                    { label: 'CSS Cards', val: '12', color: '#00FFCC' },
                    { label: 'JS Cards', val: '13', color: '#F7DF1E' },
                  ].map(stat => (
                    <div key={stat.label} className="mb-2">
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span style={{ color: '#aaa' }}>{stat.label}</span>
                        <span style={{ color: stat.color }}>{stat.val}</span>
                      </div>
                      <div className="h-1.5 rounded-full" style={{ background: '#333' }}>
                        <div
                          className="h-full rounded-full"
                          style={{ background: stat.color, width: '80%' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {['HTML', 'CSS', 'JS'].map(tag => (
                    <span key={tag} className="text-xs font-mono px-2 py-0.5 rounded-full" style={{ background: '#2a2218', color: '#00FFCC', border: '1px solid #00FFCC44' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom left: info card */}
              <div className="col-span-1 row-span-1 anim-pop-in delay-4">
                <InfoCard />
              </div>

              {/* Bottom right: code preview card */}
              <div
                className="col-span-1 row-span-1 ink-border anime-shadow flex flex-col justify-between p-4 overflow-hidden anim-pop-in delay-5"
                style={{ borderRadius: '20px', background: '#F0EBD8' }}
              >
                <div className="text-xs font-mono font-bold tracking-widest mb-2" style={{ color: '#1A1208' }}>
                  QUICK PEEK ⚡
                </div>
                <pre
                  className="text-xs leading-relaxed flex-1 overflow-hidden font-mono"
                  style={{
                    fontFamily: "'Fira Mono', monospace",
                    color: '#1A1208',
                    fontSize: '0.7rem',
                  }}
                >
{`const hero = {
  name: "You",
  quirk: "Coding",
};

hero.quirk === "Coding"
  ? "Let's go! 🔥"
  : "Keep trying";`}
                </pre>
                <div className="h-1 rounded-full mt-2" style={{ background: '#00FFCC' }} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Marquee ticker */}
      <div className="mt-10">
        <MarqueeTicker />
      </div>

      {/* Lessons Section */}
      <section className="py-20 max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-xs font-mono font-bold tracking-widest mb-2" style={{ color: '#888' }}>
              — LESSONS
            </div>
            <h2
              className="font-display font-black leading-none"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#1A1208' }}
            >
              Choose Your<br />
              <span className="italic">Arc</span>
            </h2>
          </div>
          <p className="text-sm font-sans hidden md:block" style={{ color: '#888', maxWidth: '220px', textAlign: 'right' }}>
            Tap any card to flip it. Each arc covers the essentials you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              emoji: '🏗️',
              label: 'HTML',
              tagline: 'Structure of the Web',
              slug: 'html',
              accent: '#FF6B35',
              desc: '12 flashcards covering tags, forms, semantic HTML and more.',
              bg: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
            },
            {
              emoji: '🎨',
              label: 'CSS',
              tagline: 'Style Like a Hero',
              slug: 'css',
              accent: '#00FFCC',
              desc: '12 cards on selectors, flexbox, grid, animations and variables.',
              bg: 'linear-gradient(135deg, #E0F7F4, #B2EBE0)',
            },
            {
              emoji: '⚡',
              label: 'JavaScript',
              tagline: 'Unleash the Power',
              slug: 'js',
              accent: '#F7DF1E',
              desc: '13 cards on functions, arrays, DOM, events and modern JS.',
              bg: 'linear-gradient(135deg, #FFFDE7, #FFF9C4)',
            },
          ].map((lesson, i) => (
            <Link
              key={lesson.slug}
              to={`/lessons/${lesson.slug}`}
              className="group block ink-border anime-shadow-lg p-6 transition-all duration-200 hover:-translate-y-2 hover:scale-[1.02]"
              style={{
                borderRadius: '20px',
                background: lesson.bg,
                animationDelay: `${i * 0.12}s`,
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-4xl anim-float">{lesson.emoji}</span>
                <span
                  className="text-xs font-mono font-bold tracking-wider px-2 py-1 rounded-full"
                  style={{ background: '#1A1208', color: lesson.accent }}
                >
                  {lesson.label}
                </span>
              </div>
              <h3
                className="font-display font-black text-2xl mb-1"
                style={{ color: '#1A1208' }}
              >
                {lesson.label}
              </h3>
              <p className="text-xs font-mono mb-3" style={{ color: '#666' }}>
                {lesson.tagline}
              </p>
              <p className="text-sm font-sans mb-5" style={{ color: '#4a3728' }}>
                {lesson.desc}
              </p>
              <div
                className="flex items-center justify-between text-xs font-mono font-bold"
                style={{ color: '#1A1208' }}
              >
                <span>OPEN ARC →</span>
                <div
                  className="w-8 h-8 rounded-full ink-border flex items-center justify-center text-sm"
                  style={{ background: lesson.accent }}
                >
                  →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t-2 py-8 px-5"
        style={{ borderColor: '#1A1208' }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display font-black text-xl" style={{ color: '#1A1208' }}>
            Code<span style={{ color: '#00FFCC' }}>no</span>Hero
          </span>
         
          <div className="flex gap-4 text-xs font-mono" style={{ color: '#888' }}>
            <span>Open Source</span>
            <span>·</span>
            <span>MIT License</span>
          </div>
        </div>
      </footer>
    </div>
  );
}