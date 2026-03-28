import { useEffect, useRef } from 'react';
import type { Flashcard } from '../data/flashcards';

interface CardModalProps {
  card: Flashcard;
  accentColor: string;
  lessonLabel: string;
  onClose: () => void;
}

// Render inline `backtick code` in explanation text
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          const code = part.slice(1, -1);
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 rounded font-mono text-[0.82em]"
              style={{ background: 'rgba(0,0,0,0.08)', color: '#1A1208', fontFamily: "'Fira Mono', monospace" }}
            >
              {code}
            </code>
          );
        }
        // Handle **bold**
        const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
        return boldParts.map((bp, j) => {
          if (bp.startsWith('**') && bp.endsWith('**')) {
            return <strong key={`${i}-${j}`}>{bp.slice(2, -2)}</strong>;
          }
          return <span key={`${i}-${j}`}>{bp}</span>;
        });
      })}
    </>
  );
}

export default function CardModal({ card, accentColor, lessonLabel, onClose }: CardModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Click outside to close
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-0 md:p-6"
      style={{ background: 'rgba(26, 18, 8, 0.75)', backdropFilter: 'blur(4px)' }}
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="relative w-full md:max-w-2xl max-h-[92vh] md:max-h-[88vh] overflow-y-auto ink-border"
        style={{
          background: '#F0EBD8',
          borderRadius: '24px 24px 0 0',
          animation: 'slideUp 0.3s cubic-bezier(0.32, 0.72, 0, 1) forwards',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Drag handle (mobile) */}
        <div className="flex justify-center pt-3 pb-1 md:hidden">
          <div className="w-10 h-1 rounded-full" style={{ background: '#bbb' }} />
        </div>

        {/* Header */}
        <div
          className="sticky top-0 z-10 flex items-start justify-between px-6 py-4 border-b-2"
          style={{ background: '#F0EBD8', borderColor: '#1A1208' }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-mono font-bold tracking-widest px-2 py-0.5 rounded-full"
                style={{ background: '#1A1208', color: accentColor }}
              >
                {lessonLabel}
              </span>
            </div>
            <h2 className="font-display font-black text-2xl leading-tight" style={{ color: '#1A1208' }}>
              {card.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 w-9 h-9 flex items-center justify-center ink-border rounded-full transition-all hover:bg-ink hover:text-cream ml-4 mt-1"
            style={{ background: '#1A1208', color: '#F0EBD8' }}
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-6">

          {/* Summary */}
            <div
              className="p-4 rounded-2xl border-2"
              style={{ background: `${accentColor}18`, borderColor: `${accentColor}44` }}
            >
              <p className="text-sm font-sans leading-relaxed" style={{ color: '#1A1208' }}>
              <InlineText text={card.explanation.summary} />
              </p>
            </div>

          {/* Quick code */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-4 rounded-full" style={{ background: accentColor }} />
              <span className="text-xs font-mono font-bold tracking-widest" style={{ color: '#888' }}>QUICK SYNTAX</span>
            </div>
            <pre
              className="rounded-2xl p-4 text-xs leading-relaxed overflow-x-auto ink-border"
              style={{
                background: '#1A1208',
                color: accentColor,
                fontFamily: "'Fira Mono', monospace",
              }}
            >
              {card.code}
            </pre>
          </div>

          {/* Detail bullets */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-4 rounded-full" style={{ background: accentColor }} />
                <span className="text-xs font-mono font-bold tracking-widest" style={{ color: '#888' }}>BREAKDOWN</span>
              </div>
              <ul className="space-y-3">
              {card.explanation.details.map((detail, i) => (
                  <li key={i} className="flex gap-3">
                    <span
                      className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full flex items-center justify-center text-xs font-black"
                      style={{ background: accentColor, color: '#1A1208' }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-sm font-sans leading-relaxed" style={{ color: '#2a1c0e' }}>
                      <InlineText text={detail} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>

          {/* Real example */}
          {card.explanation.example && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1 h-4 rounded-full" style={{ background: accentColor }} />
                <span className="text-xs font-mono font-bold tracking-widest" style={{ color: '#888' }}>
                  {card.explanation.exampleLabel ?? 'EXAMPLE'}
                </span>
              </div>
              <pre
                className="rounded-2xl p-4 text-xs leading-relaxed overflow-x-auto ink-border"
                style={{
                  background: '#1A1208',
                  color: '#F0EBD8',
                  fontFamily: "'Fira Mono', monospace",
                  lineHeight: 1.7,
                }}
              >
                {card.explanation.example}
              </pre>
            </div>
          )}

          {/* Gotcha */}
          {card.explanation.gotcha && (
            <div
              className="p-4 rounded-2xl flex gap-3 border-2"
              style={{ background: '#FFF3E0', borderColor: '#FF6B35' }}
            >
              <span className="text-xl flex-shrink-0">⚠️</span>
              <div>
                <p className="text-xs font-mono font-bold tracking-wider mb-1" style={{ color: '#FF6B35' }}>
                  WATCH OUT
                </p>
                <p className="text-sm font-sans leading-relaxed" style={{ color: '#2a1c0e' }}>
                  <InlineText text={card.explanation.gotcha} />
                </p>
              </div>
            </div>
          )}

          {/* Tip */}
          {card.tip && (
            <div
              className="p-4 rounded-2xl flex gap-3 border-2"
              style={{ background: '#E8FFF9', borderColor: '#00FFCC' }}
            >
              <span className="text-xl flex-shrink-0">💡</span>
              <p className="text-sm font-sans leading-relaxed" style={{ color: '#2a1c0e' }}>
                <InlineText text={card.tip} />
              </p>
            </div>
          )}

          {/* Bottom padding */}
          <div className="h-4" />
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}