import { Mountain } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Waypoint {
  id: string;
  label: string;
  altitude: string;
}

const WAYPOINTS: Waypoint[] = [
  { id: 'section-hero', label: 'Base Camp', altitude: '5,364m' },
  { id: 'section-intro', label: 'Story', altitude: '5,900m' },
  { id: 'services-overview', label: 'Services', altitude: '6,500m' },
  { id: 'section-ventures', label: 'Ventures', altitude: '7,200m' },
  { id: 'section-process', label: 'Ascent', altitude: '8,000m' },
  { id: 'section-insights', label: 'Summit', altitude: '8,848m' },
];

export function EverestElevationRail() {
  const [activeId, setActiveId] = useState<string>('section-hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let current = WAYPOINTS[0].id;
      for (const wp of WAYPOINTS) {
        const el = document.getElementById(wp.id);
        if (el && el.offsetTop <= scrollMid) {
          current = wp.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentWaypoint = WAYPOINTS.find((w) => w.id === activeId) ?? WAYPOINTS[0];

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Everest scroll elevation guide"
      className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2 rounded-2xl bg-navy/85 backdrop-blur-md border border-canvas/15 px-3 py-3.5 shadow-xl"
    >
      <div className="flex items-center gap-1.5 pb-2 mb-1 border-b border-canvas/15 font-mono text-[10px] text-summit-gold">
        <Mountain className="h-3.5 w-3.5" />
        <span>{currentWaypoint.altitude}</span>
      </div>

      {WAYPOINTS.map((wp) => {
        const isActive = wp.id === activeId;
        return (
          <button
            key={wp.id}
            type="button"
            onClick={() => jumpTo(wp.id)}
            className="group flex items-center gap-2 py-0.5 cursor-pointer"
          >
            <span
              className={`text-[11px] font-medium transition-colors ${
                isActive ? 'text-lime' : 'text-canvas/55 group-hover:text-canvas'
              }`}
            >
              {wp.label}
            </span>
            <span
              className={`h-2 w-2 rounded-full transition-all ${
                isActive
                  ? 'bg-lime scale-125'
                  : 'bg-canvas/30 group-hover:bg-summit-gold'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
