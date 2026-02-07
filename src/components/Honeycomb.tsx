import './Honeycomb.css';

interface HoneycombProps {
  letters: string[];
  onSwap: (index: number) => void;
}

export default function Honeycomb({ letters, onSwap }: HoneycombProps) {
  // Layout positions for 7 hexagons in flower pattern:
  //     [1] [2]
  //   [3] [0] [4]
  //     [5] [6]
  const positions = [
    { row: 1, col: 1 }, // 0: center
    { row: 0, col: 0.5 }, // 1: top-left
    { row: 0, col: 1.5 }, // 2: top-right
    { row: 1, col: 0 }, // 3: mid-left
    { row: 1, col: 2 }, // 4: mid-right
    { row: 2, col: 0.5 }, // 5: bottom-left
    { row: 2, col: 1.5 }, // 6: bottom-right
  ];

  const hexW = 72;
  const hexH = 80;
  const gapX = 4;
  const gapY = -18;

  return (
    <div
      className="honeycomb"
      style={{
        width: positions.reduce((max, p) => Math.max(max, p.col), 0) * (hexW + gapX) + hexW + 20,
        height: positions.reduce((max, p) => Math.max(max, p.row), 0) * (hexH + gapY) + hexH + 20,
        position: 'relative',
      }}
    >
      {letters.map((letter, i) => {
        const pos = positions[i];
        const x = pos.col * (hexW + gapX) + 10;
        const y = pos.row * (hexH + gapY) + 10;
        const isCenter = i === 0;

        return (
          <button
            key={i}
            className={`hex ${isCenter ? 'hex-center' : 'hex-outer'}`}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: hexW,
              height: hexH,
            }}
            onClick={() => {
              if (!isCenter) onSwap(i);
            }}
            title={isCenter ? 'Center letter (required)' : 'Click to make center letter'}
          >
            {letter.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
