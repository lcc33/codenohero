const items = [
  '⚔️ HTML BASICS', '✦', '🎨 CSS STYLING', '✦',
  '⚡ JAVASCRIPT', '✦', 'LEVEL UP YOUR CODE', '✦',
  '🏗️ SEMANTIC HTML', '✦', '📐 FLEXBOX & GRID', '✦',
  '🔥 ARROW FUNCTIONS', '✦', '🎯 DOM MASTERY', '✦',
];

export default function MarqueeTicker() {
  const doubled = [...items, ...items];
  return (
    <div
      className="w-full overflow-hidden py-2.5"
      style={{ background: '#1A1208', borderTop: '2px solid #1A1208', borderBottom: '2px solid #1A1208' }}
    >
      <div className="anim-marquee flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="mx-4 text-xs font-mono font-bold tracking-widest"
            style={{ color: item === '✦' ? '#00FFCC' : '#F0EBD8' }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
