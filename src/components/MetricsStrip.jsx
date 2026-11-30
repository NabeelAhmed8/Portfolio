import { useMemo } from 'react';
import { Code2, Briefcase, Layers, Globe } from 'lucide-react';
import { defaultProjects } from '../data/projectsData';

export default function MetricsStrip() {
  const metrics = useMemo(() => {
    const startYear = 2026;
    const currentYear = new Date().getFullYear();
    const expYears = Math.max(1, currentYear - startYear);
    const totalProjects = defaultProjects?.length || 2;

    return [
      {
        code: '01',
        label: 'Specialty',
        value: 'Full Stack Developer',
        sub: 'React, Laravel, Node & DBs',
        icon: Code2,
      },
      {
        code: '02',
        label: 'Experience',
        value: `${expYears}+ Year${expYears > 1 ? 's' : ''} Active`,
        sub: '2026 — Present (Continuous)',
        icon: Briefcase,
      },
      {
        code: '03',
        label: 'Deliverables',
        value: `0${totalProjects} Production Works`,
        sub: 'Tested & deployed platforms',
        icon: Layers,
      },
      {
        code: '04',
        label: 'Location & Base',
        value: 'Multan, PK • Remote',
        sub: 'Available Worldwide (UTC+5)',
        icon: Globe,
        hasPulse: true,
      },
    ];
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-20 items-stretch">
      {metrics.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.code}
            className="group relative p-5 rounded-2xl border border-white/[0.07] bg-zinc-900/30 hover:bg-zinc-900/60 hover:border-white/[0.14] transition-all duration-200 flex flex-col justify-between h-full min-h-[110px]"
          >
            {/* Top Row: Tag / Label & Icon */}
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 uppercase tracking-wider mb-3">
              <span>{item.code} / {item.label}</span>
              <Icon className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300 transition-colors shrink-0" />
            </div>

            {/* Bottom Row: Value & Subtext */}
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-semibold text-zinc-100 tracking-tight flex items-center gap-2">
                {item.hasPulse && (
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                )}
                <span className="truncate">{item.value}</span>
              </div>
              <p className="text-xs text-zinc-400 font-normal leading-relaxed">
                {item.sub}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
