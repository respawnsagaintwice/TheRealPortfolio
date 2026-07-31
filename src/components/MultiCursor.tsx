import { useEffect, useState, useRef } from 'react';

const CURSORS = [
  { name: 'Habit', color: '#FF3E00', label: 'Curious' },
  { name: 'Passion', color: '#0ACF83', label: 'Artist' },
  { name: 'Designer', color: '#A259FF', label: 'Developer' },
];

interface Cursor {
  id: number;
  x: number;
  y: number;
  name: string;
  color: string;
  label: string;
  visible: boolean;
}

export default function MultiCursor() {
  const [cursors, setCursors] = useState<Cursor[]>([]);
  const timeoutRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const jitter = () => (Math.random() - 0.5) * 120;
      const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

      const spawnCursors = async () => {
        for (let i = 0; i < CURSORS.length; i++) {
          await delay(i * 200);
          const c = CURSORS[i];
          setCursors((prev) => {
            const existing = prev.find((p) => p.id === i);
            if (existing) {
              return prev.map((p) =>
                p.id === i
                  ? { ...p, x: e.clientX + jitter(), y: e.clientY + jitter(), visible: true }
                  : p
              );
            }
            return [
              ...prev,
              {
                id: i,
                x: e.clientX + jitter(),
                y: e.clientY + jitter(),
                name: c.name,
                color: c.color,
                label: c.label,
                visible: true,
              },
            ];
          });

          const t = setTimeout(() => {
            setCursors((prev) =>
              prev.map((p) => (p.id === i ? { ...p, visible: false } : p))
            );
          }, 1800);
          timeoutRefs.current.push(t);
        }
      };

      spawnCursors();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      timeoutRefs.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <>
      {cursors.map((c) => (
        <div
          key={c.id}
          className="fixed pointer-events-none z-50 transition-all duration-300"
          style={{
            left: c.x,
            top: c.y,
            opacity: c.visible ? 1 : 0,
            transform: 'translate(-2px, -2px)',
          }}
        >
          {/* Arrow cursor */}
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
            <path
              d="M0 0L0 16L4.5 12L7.5 19L9.5 18L6.5 11L12 11Z"
              fill={c.color}
              stroke="black"
              strokeWidth="1.5"
            />
          </svg>
          {/* Label badge */}
          <div
            className="absolute top-4 left-4 px-2 py-0.5 text-white border border-black text-xs whitespace-nowrap"
            style={{
              backgroundColor: c.color,
              fontFamily: 'Space Mono, monospace',
              fontSize: 10,
              boxShadow: '2px 2px 0px 0px rgba(0,0,0,1)',
            }}
          >
            {c.label}
          </div>
        </div>
      ))}
    </>
  );
}
