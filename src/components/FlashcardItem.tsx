import { useState } from 'react';
import type { Flashcard } from '../data/flashcards';
import CardModal from './CardModal';

interface FlashcardItemProps {
  card: Flashcard;
  accentColor: string;
  lessonLabel: string;
  index: number;
}

export default function FlashcardItem({ card, accentColor, lessonLabel, index }: FlashcardItemProps) {
  const [flipped, setFlipped] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleViewMore = (e: React.MouseEvent) => {
    e.stopPropagation(); // Don't flip the card when clicking View More
    setModalOpen(true);
  };

  return (
    <>
      {/* Card */}
      <div
        className="flashcard-flip cursor-pointer"
        style={{ height: '230px' }}
        onClick={() => setFlipped(!flipped)}
      >
        <div className={`flashcard-inner ${flipped ? 'flipped' : ''}`}>

          {/* ── FRONT ── */}
          <div
            className="flashcard-face ink-border anime-shadow flex flex-col justify-between p-5"
            style={{ background: '#F0EBD8' }}
          >
            {/* Top row */}
            <div className="flex items-start justify-between">
              <span
                className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
                style={{ background: '#1A1208', color: accentColor, fontSize: '0.6rem', letterSpacing: '0.05em' }}
              >
                #{String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-xs font-sans" style={{ color: '#aaa' }}>tap to flip</span>
            </div>

            {/* Title + tip */}
            <div>
              <h3 className="font-display font-black text-xl leading-tight mb-1" style={{ color: '#1A1208' }}>
                {card.title}
              </h3>
              {card.tip && (
                <p className="text-xs font-sans leading-snug" style={{ color: '#666' }}>
                  💡 {card.tip}
                </p>
              )}
            </div>

            {/* Bottom accent line */}
            <div className="h-1 w-10 rounded-full" style={{ background: accentColor }} />
          </div>

          {/* ── BACK ── */}
          <div
            className="flashcard-face flashcard-back ink-border flex flex-col justify-between p-4"
            style={{ background: '#1A1208' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold truncate pr-2" style={{ color: accentColor }}>
                {card.title}
              </span>
              <span className="text-xs font-sans flex-shrink-0" style={{ color: '#555' }}>tap to flip</span>
            </div>

            {/* Code */}
            <pre
              className="flex-1 text-xs leading-relaxed overflow-hidden font-mono"
              style={{ color: accentColor, fontFamily: "'Fira Mono', monospace", whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
            >
              {card.code}
            </pre>

            {/* View More button */}
            <button
              onClick={handleViewMore}
              className="mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-mono font-bold tracking-wider transition-all hover:opacity-80 active:scale-95"
              style={{ background: accentColor, color: '#1A1208', border: 'none', cursor: 'pointer' }}
            >
              <span>VIEW MORE</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M1 6l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <CardModal
          card={card}
          accentColor={accentColor}
          lessonLabel={lessonLabel}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}