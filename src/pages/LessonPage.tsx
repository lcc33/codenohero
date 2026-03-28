import { useState, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { lessons } from '../data/flashcards';
import FlashcardItem from '../components/FlashcardItem';

export default function LessonPage() {
  const { slug } = useParams<{ slug: string }>();
  const [search, setSearch] = useState('');

  const lesson = lessons.find(l => l.slug === slug);
  if (!lesson) return <Navigate to="/" replace />;

  const filtered = useMemo(() => {
    if (!search.trim()) return lesson.cards;
    const q = search.toLowerCase();
    return lesson.cards.filter(
      c =>
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        (c.tip?.toLowerCase().includes(q) ?? false)
    );
  }, [search, lesson]);

  const otherLessons = lessons.filter(l => l.slug !== slug);

  return (
    <div className="min-h-screen pt-16" style={{ background: '#F0EBD8' }}>

      {/* Header */}
      <div
        className="border-b-2"
        style={{ borderColor: '#1A1208', background: '#F0EBD8' }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono mb-4" style={{ color: '#888' }}>
            <Link to="/" className="hover:text-ink transition-colors" style={{ color: '#888' }}>
              HOME
            </Link>
            <span>›</span>
            <span style={{ color: '#1A1208' }}>{lesson.label.toUpperCase()}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-5xl">{lesson.emoji}</span>
                <div>
                  <span
                    className="text-xs font-mono font-bold tracking-widest block mb-1"
                    style={{ color: lesson.accentColor }}
                  >
                    ARC 0{lessons.indexOf(lesson) + 1}
                  </span>
                  <h1
                    className="font-display font-black leading-none"
                    style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#1A1208' }}
                  >
                    {lesson.label} Mastery
                  </h1>
                </div>
              </div>
              <p className="font-mono text-sm" style={{ color: '#666' }}>
                {lesson.tagline} · {lesson.cards.length} flashcards
              </p>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-2 ink-border px-4 py-2.5 rounded-full"
                style={{ background: '#fff', minWidth: '260px' }}
              >
                <span className="text-sm" style={{ color: '#888' }}>🔍</span>
                <input
                  type="text"
                  placeholder="Search flashcards..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="bg-transparent text-sm font-mono outline-none flex-1 placeholder-gray-400"
                  style={{ color: '#1A1208', fontFamily: "'Fira Mono', monospace" }}
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="text-xs font-mono hover:opacity-70"
                    style={{ color: '#888' }}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flashcards grid */}
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">🤔</p>
            <p className="font-display font-black text-2xl" style={{ color: '#1A1208' }}>
              No cards found
            </p>
            <p className="font-mono text-sm mt-2" style={{ color: '#888' }}>
              Try a different search term
            </p>
            <button
              onClick={() => setSearch('')}
              className="mt-5 px-5 py-2 ink-border rounded-full text-sm font-mono font-bold hover:opacity-80"
              style={{ background: '#1A1208', color: '#F0EBD8' }}
            >
              Clear search
            </button>
          </div>
        ) : (
          <>
            {search && (
              <p className="text-xs font-mono mb-6" style={{ color: '#888' }}>
                {filtered.length} card{filtered.length !== 1 ? 's' : ''} found for "{search}"
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((card, i) => (
                <FlashcardItem
                  key={card.id}
                  card={card}
                  accentColor={lesson.accentColor}
                  index={i}
                  lessonLabel={lesson.label}
                />
              ))}
            </div>
          </>
        )}

        {/* Tip */}
        <div
          className="mt-10 ink-border p-4 rounded-2xl flex items-center gap-3 text-sm font-mono"
          style={{ background: '#1A1208', color: '#F0EBD8', maxWidth: '400px' }}
        >
          <span className="text-2xl">💡</span>
          <span style={{ color: '#aaa' }}>
            Click any card to flip it and see the code!
          </span>
        </div>
      </div>

      {/* Next arc navigation */}
      <div
        className="border-t-2 py-10"
        style={{ borderColor: '#1A1208' }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <p className="text-xs font-mono font-bold tracking-widest mb-5" style={{ color: '#888' }}>
            — OTHER ARCS
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherLessons.map(other => (
              <Link
                key={other.slug}
                to={`/lessons/${other.slug}`}
                className="flex items-center gap-4 ink-border anime-shadow p-4 rounded-2xl transition-all hover:-translate-y-1"
                style={{ background: '#F0EBD8' }}
              >
                <span className="text-3xl">{other.emoji}</span>
                <div className="flex-1">
                  <div
                    className="text-xs font-mono font-bold"
                    style={{ color: other.accentColor }}
                  >
                    {other.label}
                  </div>
                  <div className="font-display font-black text-lg" style={{ color: '#1A1208' }}>
                    {other.tagline}
                  </div>
                </div>
                <span className="font-black text-xl" style={{ color: '#1A1208' }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
