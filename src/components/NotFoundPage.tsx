import Cubes from "./Cubes";

const GRID_SIZE = 15;
const CENTER = Math.floor(GRID_SIZE / 2);

const LABELS = [
  { row: CENTER, col: CENTER - 1, text: "4", color: "#ffffff" },
  { row: CENTER, col: CENTER, text: "0", color: "#00F0FF" },
  { row: CENTER, col: CENTER + 1, text: "4", color: "#ffffff" },
  { row: CENTER + 1, col: CENTER - 1, text: "page", color: "#e4e4e7" },
  { row: CENTER + 1, col: CENTER, text: "not", color: "#00F0FF" },
  { row: CENTER + 1, col: CENTER + 1, text: "found", color: "#e4e4e7" },
];

export function NotFoundPage() {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0">
        <Cubes
          gridSize={GRID_SIZE}
          gap={0.12}
          faceColor="#0a0a0a"
          edgeColor="#ffffff"
          maxAngle={45}
          radius={4.5}
          rippleColor="#00F0FF"
          cover
          dpr={2}
          labels={LABELS}
        />
      </div>
    </main>
  );
}
