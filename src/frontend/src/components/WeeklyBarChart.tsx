import type { DayProgress } from "../hooks/useProgress";

interface Props {
  data: DayProgress[];
  height?: number;
}

export function WeeklyBarChart({ data, height = 160 }: Props) {
  const maxVal = 100;
  const barWidth = 20;
  const groupWidth = 52;
  const svgWidth = data.length * groupWidth;
  const chartHeight = height - 28; // reserve space for labels

  return (
    <div className="w-full overflow-x-auto">
      <svg
        role="img"
        aria-label="Weekly progress bar chart"
        width="100%"
        height={height}
        viewBox={`0 0 ${svgWidth} ${height}`}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((pct) => {
          const y = chartHeight - (pct / maxVal) * chartHeight;
          return (
            <line
              key={pct}
              x1={0}
              y1={y}
              x2={svgWidth}
              y2={y}
              stroke="currentColor"
              strokeOpacity={0.08}
              strokeWidth={1}
              className="text-foreground"
            />
          );
        })}

        {data.map((d, i) => {
          const x = i * groupWidth + (groupWidth - barWidth * 2 - 4) / 2;
          const hH = (d.habitPct / maxVal) * chartHeight;
          const fH = (d.fitnessPct / maxVal) * chartHeight;
          return (
            <g key={d.day}>
              {/* Habit bar */}
              <rect
                x={x}
                y={chartHeight - hH}
                width={barWidth}
                height={Math.max(hH, 2)}
                rx={4}
                fill="oklch(0.22 0.055 248)" // navy
                opacity={0.8}
              />
              {/* Fitness bar */}
              <rect
                x={x + barWidth + 4}
                y={chartHeight - fH}
                width={barWidth}
                height={Math.max(fH, 2)}
                rx={4}
                fill="oklch(0.66 0.17 158)" // green-fit
                opacity={0.9}
              />
              {/* Day label */}
              <text
                x={x + barWidth + 2}
                y={height - 4}
                textAnchor="middle"
                fontSize={10}
                fill="currentColor"
                opacity={0.5}
                className="text-foreground"
              >
                {d.day}
              </text>
            </g>
          );
        })}
      </svg>
      {/* Legend */}
      <div className="flex items-center gap-4 mt-2">
        <div className="flex items-center gap-1.5">
          <div
            className="w-3 h-3 rounded-sm"
            style={{ background: "oklch(0.22 0.055 248)" }}
          />
          <span className="text-xs text-muted-foreground">Habits</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className="w-3 h-3 rounded-sm"
            style={{ background: "oklch(0.66 0.17 158)" }}
          />
          <span className="text-xs text-muted-foreground">Fitness</span>
        </div>
      </div>
    </div>
  );
}
