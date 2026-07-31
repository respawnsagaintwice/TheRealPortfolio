export default function CanvasGrid() {
  const rulerSize = 24;
  const tickSpacing = 40;

  const horizontalTicks = Array.from({ length: Math.ceil(3000 / tickSpacing) }, (_, i) => i);
  const verticalTicks = Array.from({ length: Math.ceil(3000 / tickSpacing) }, (_, i) => i);

  return (
    <>
      {/* Dot matrix grid */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `radial-gradient(circle, #00000022 1px, transparent 1px)`,
          backgroundSize: `${tickSpacing}px ${tickSpacing}px`,
          backgroundPosition: `${rulerSize}px ${rulerSize}px`,
        }}
      />

      {/* Top ruler */}
      <div
        className="fixed top-0 left-0 right-0 z-20 bg-[#F4F4F0] border-b border-black/20 overflow-hidden"
        style={{ height: rulerSize }}
      >
        <div className="flex items-end h-full" style={{ paddingLeft: rulerSize }}>
          {horizontalTicks.map((i) => (
            <div
              key={i}
              className="relative flex-shrink-0"
              style={{ width: tickSpacing }}
            >
              <div
                className="absolute bottom-0 left-0 bg-black/30"
                style={{
                  width: 1,
                  height: i % 5 === 0 ? 10 : 5,
                }}
              />
              {i % 5 === 0 && i > 0 && (
                <span
                  className="absolute text-black/40"
                  style={{
                    fontSize: 7,
                    bottom: 12,
                    left: 2,
                    fontFamily: 'Space Mono, monospace',
                  }}
                >
                  {i * tickSpacing}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Left ruler */}
      <div
        className="fixed top-0 left-0 bottom-0 z-20 bg-[#F4F4F0] border-r border-black/20 overflow-hidden"
        style={{ width: rulerSize }}
      >
        <div className="flex flex-col items-end w-full" style={{ paddingTop: rulerSize }}>
          {verticalTicks.map((i) => (
            <div
              key={i}
              className="relative flex-shrink-0 w-full"
              style={{ height: tickSpacing }}
            >
              <div
                className="absolute right-0 top-0 bg-black/30"
                style={{
                  height: 1,
                  width: i % 5 === 0 ? 10 : 5,
                }}
              />
              {i % 5 === 0 && i > 0 && (
                <span
                  className="absolute text-black/40"
                  style={{
                    fontSize: 7,
                    right: 12,
                    top: 2,
                    fontFamily: 'Space Mono, monospace',
                    writingMode: 'vertical-lr',
                    transform: 'rotate(180deg)',
                  }}
                >
                  {i * tickSpacing}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
