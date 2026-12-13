import { motion } from 'framer-motion';
import { Mountain } from 'lucide-react';
import { useState } from 'react';
import { VAYU_PROCESS } from '../../data/site';

interface CampCoordinate {
  camp: string;
  elevation: string;
  cx: number;
  cy: number;
}

const RIDGE_CAMPS: CampCoordinate[] = [
  { camp: 'Base Camp', elevation: '5,364m', cx: 110, cy: 205 },
  { camp: 'Camp I', elevation: '6,065m', cx: 295, cy: 162 },
  { camp: 'Camp II', elevation: '6,400m', cx: 485, cy: 132 },
  { camp: 'Camp IV', elevation: '7,950m', cx: 690, cy: 86 },
  { camp: 'Summit', elevation: '8,848m', cx: 885, cy: 40 },
];

export function EverestProcessRidge() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeStage = VAYU_PROCESS[activeIdx];
  const activeCoord = RIDGE_CAMPS[activeIdx];

  return (
    <div className="space-y-8">
      {/* Interactive SVG Mountain Ridge Elevation Map */}
      <div className="rounded-3xl bg-navy-elevated/85 border border-canvas/15 p-5 sm:p-8 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-canvas/75">
            <Mountain className="h-4 w-4 text-summit-gold" />
            <span>Interactive Ascent Route — Click any camp along the Everest ridge</span>
          </div>
          <span className="font-mono text-xs text-lime">
            {activeCoord.camp} · {activeCoord.elevation}
          </span>
        </div>

        <svg
          viewBox="0 0 1000 250"
          className="w-full h-auto max-h-[220px] select-none"
          role="img"
          aria-label="Interactive Mount Everest five-stage ascent process curve"
        >
          <defs>
            <linearGradient id="processRidgeArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#267B73" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0E1A24" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Subtle Altitude Grid Lines */}
          <line x1="20" y1="60" x2="980" y2="60" stroke="#F6F8F7" strokeOpacity="0.08" strokeDasharray="5 6" />
          <line x1="20" y1="130" x2="980" y2="130" stroke="#F6F8F7" strokeOpacity="0.08" strokeDasharray="5 6" />
          <line x1="20" y1="200" x2="980" y2="200" stroke="#F6F8F7" strokeOpacity="0.08" strokeDasharray="5 6" />

          {/* Mountain Profile Fill */}
          <path
            d="M20 232 L110 205 L210 185 L295 162 L390 150 L485 132 L595 108 L690 86 L795 66 L885 40 L980 120 L980 240 L20 240 Z"
            fill="url(#processRidgeArea)"
          />

          {/* Mountain Ridge Outline */}
          <path
            d="M20 232 L110 205 L210 185 L295 162 L390 150 L485 132 L595 108 L690 86 L795 66 L885 40 L980 120"
            fill="none"
            stroke="#59A39A"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Camp Beacons */}
          {RIDGE_CAMPS.map((pt, idx) => {
            const isSelected = idx === activeIdx;
            const stage = VAYU_PROCESS[idx];
            return (
              <g
                key={pt.camp}
                onClick={() => setActiveIdx(idx)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${stage.number} ${stage.title} — ${pt.camp} (${pt.elevation})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
              >
                {isSelected && (
                  <motion.circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={20}
                    fill="#D9F36A"
                    initial={{ opacity: 0.12, scale: 0.8 }}
                    animate={{ opacity: 0.25, scale: 1.15 }}
                    transition={{ duration: 0.35 }}
                  />
                )}
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r={isSelected ? 10 : 7}
                  fill={isSelected ? '#D9F36A' : '#0E1A24'}
                  stroke={isSelected ? '#0E1A24' : '#E6A94B'}
                  strokeWidth={isSelected ? 3 : 2.5}
                />
                <text
                  x={pt.cx}
                  y={pt.cy - 18}
                  textAnchor="middle"
                  fill={isSelected ? '#D9F36A' : '#CBD7DC'}
                  fontSize="12"
                  fontWeight={isSelected ? '700' : '500'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {stage.title}
                </text>
                <text
                  x={pt.cx}
                  y={pt.cy + 26}
                  textAnchor="middle"
                  fill="#8FA8B5"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {pt.elevation}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Friendly 5-Card Interactive Selector Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {VAYU_PROCESS.map((stage, idx) => {
          const isActive = idx === activeIdx;
          const meta = RIDGE_CAMPS[idx];
          return (
            <button
              key={stage.number}
              type="button"
              id={`process-stage-${stage.number}`}
              onClick={() => setActiveIdx(idx)}
              className={`text-left rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'bg-canvas text-navy border-canvas shadow-xl -translate-y-0.5'
                  : 'bg-navy-elevated/65 text-canvas border-canvas/15 hover:border-lime/50 hover:bg-navy-elevated'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      isActive
                        ? 'bg-vayu-teal text-canvas'
                        : 'bg-canvas/10 text-lime'
                    }`}
                  >
                    {stage.number} · {meta.camp}
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-muted' : 'text-canvas/50'
                    }`}
                  >
                    {meta.elevation}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{stage.title}</h3>
                <p
                  className={`text-xs sm:text-[13px] leading-relaxed ${
                    isActive ? 'text-muted' : 'text-canvas/72'
                  }`}
                >
                  {stage.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Concise Active Stage Summary Bar */}
      <div className="rounded-2xl bg-vayu-teal/20 border border-vayu-teal/40 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-lime" />
          <p className="text-sm text-canvas/90">
            <strong className="font-semibold text-lime">
              Stage {activeStage.number} ({activeStage.title}):
            </strong>{' '}
            {activeStage.description}
          </p>
        </div>
        <span className="font-mono text-xs text-summit-gold shrink-0">
          Altitude {activeCoord.elevation}
        </span>
      </div>
    </div>
  );
}
