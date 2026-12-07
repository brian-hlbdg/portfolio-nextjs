import { Reveal } from '@/components/ui/Reveal';

const stats = [
  { figure: 'Research', label: 'Understanding people, business processes and technical constraints before deciding what to build.' },
  { figure: 'Lead', label: 'Bringing people together, communicating ideas and helping teams make informed decisions.' },
  { figure: 'Engineer', label: 'Turning ideas into working software through design, development and applied intelligence.' },
];

export function ProofStrip() {
  return (
    <div className="border-t-[1.5px] border-ink border-b border-black/10">
      <div className="col">
        <div className="grid grid-cols-1 min-[560px]:grid-cols-3 divide-y min-[560px]:divide-y-0 min-[560px]:divide-x divide-black/10">
          {stats.map(({ figure, label }, i) => (
            <Reveal key={figure} delay={i * 110} className="py-6 min-[560px]:px-8 first:pl-0 last:pr-0">
              <div
                className="font-mono font-bold text-brass mb-1"
                style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
              >
                {figure}
              </div>
              <div className="text-[13px] text-ink/60 leading-snug">{label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
