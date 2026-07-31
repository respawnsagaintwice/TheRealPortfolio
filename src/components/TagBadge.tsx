interface TagBadgeProps {
  children: React.ReactNode;
  rotate?: number;
}

export default function TagBadge({ children, rotate = 0 }: TagBadgeProps) {
  return (
    <div
      className="inline-block bg-white border-2 border-black px-3 py-1.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
      style={{
        transform: `rotate(${rotate}deg)`,
        fontFamily: 'Space Mono, monospace',
        fontSize: 12,
      }}
    >
      {children}
    </div>
  );
}
