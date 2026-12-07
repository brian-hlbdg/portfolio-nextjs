import { Footer } from '@/components/layout/Footer';

export const metadata = {
  title: 'About — Brian Hall',
  description: 'Chicago-based design and technology professional. Bringing human-computer interaction, design, software engineering and applied AI together.',
};

const workingStyle = [
  {
    "label": "Understand before solving",
    "note": "I want to understand what people are trying to accomplish before deciding what the solution should be."
  },
  {
    "label": "Connect perspectives",
    "note": "Research, design, engineering and business decisions benefit from shared understanding."
  },
  {
    "label": "Create with purpose",
    "note": "Technology should help us solve meaningful problems, not create unnecessary complexity."
  },
  {
    "label": "Apply intelligence",
    "note": "AI expands what I can explore, understand and create. It does not replace my responsibility for the work."
  },
  {
    "label": "Make the problem visible",
    "note": "People make better decisions when they understand the problem, the constraints and the available options."
  },
  {
    "label": "Clarity without stagnation",
    "note": "Conversation should move us toward understanding and action, not become an obstacle to progress."
  }
];

const passions = [
  {
    label: 'Street photography',
    description: "Chicago's architecture, neighborhoods, and the moments between moments. I shoot mostly on streets, in stations, and from rooftops.",
    image: '/images/passions/photography.jpg',
  },
  {
    label: 'Drone & aerial',
    description: 'Sending the drone up to find the shots that aren\'t visible from the ground. A different lens on familiar places.',
    image: '/images/passions/drone.jpg',
  },
  {
    label: 'Chicago sports',
    description: 'Bears, White Sox, Bulls, Hawks. Rate Field will always be Comiskey. The Bears are going to be good soon. I believe this.',
    image: '/images/passions/sports.jpg',
  },
];

const lookingFor = [
  {
    "title": "Design and technology leadership",
    "description": "I want to contribute to product direction, influence how problems are understood and help teams turn ideas into meaningful experiences."
  },
  {
    "title": "Complex domains worth understanding",
    "description": "I enjoy working through operational complexity in logistics, enterprise IT and finance."
  },
  {
    "title": "Responsible applied AI",
    "description": "I value teams that use emerging technology thoughtfully and take responsibility for the results."
  },
  {
    "title": "Engineering and design at the same table",
    "description": "I want to be part of the conversations that shape what we create, why we create it and how we make it possible."
  },
  {
    "title": "Remote or Chicago-based",
    "description": "I value clear communication, collaboration and meaningful outcomes, whether remote or hybrid in Chicago."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bone-50">
      <div className="col">

        {/* Page heading */}
        <div className="pt-12 pb-10 border-b border-black/[0.08]">
          <p className="font-mono text-[11px] tracking-[0.1em] text-brass uppercase mb-3">About</p>
          <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink mb-4">
            Curiosity drives me.<br />Creating drives my work.
          </h1>
          <p className="text-[17px] leading-[1.6] text-ink/60 max-w-[560px]">
            Bringing human-computer interaction, design, software engineering and applied AI together.
          </p>
        </div>

        {/* Bio + photo */}
        <div className="py-14 border-b border-black/[0.07] grid grid-cols-1 min-[760px]:grid-cols-[1fr_260px] gap-10 min-[760px]:gap-16 items-start">
          <div className="space-y-5">
            <p className="text-[16px] leading-[1.8] text-ink/70">
              Born and raised in Chicago — Rate Field (Comiskey, forever), Soldier Field, the whole thing. That city shapes how I think: direct, practical, not interested in work that doesn't connect to something real.
            </p>
            <p className="text-[16px] leading-[1.8] text-ink/70">
              My professional journey has taken me through information technology, design, human-computer interaction and software engineering. Each chapter has given me a different perspective on how people interact with technology and how businesses use it to solve problems.
            </p>
            <p className="text-[16px] leading-[1.8] text-ink/70">
              What interests me most is the space where these disciplines come together. At AHEAD, I worked across proprietary, internally developed enterprise applications, combining research, design and software development. At NFI, I communicated usability findings to executive leadership and collaborated with operations and engineering teams. At NFI, our work helped reduce end-user workload by more than 50%.
            </p>
            <p className="text-[16px] leading-[1.8] text-ink/70">
              AI has changed how I approach research, design and software development. I use ChatGPT, Codex, Claude Code and Cursor alongside prompt engineering, context engineering and agentic workflows. What interests me is what becomes possible when curiosity, experience and technology work together.
            </p>
          </div>

          <div className="min-[760px]:sticky min-[760px]:top-[80px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avatar.jpg"
              alt="Brian Hall"
              className="w-full rounded-[3px] aspect-square object-cover"
            />
          </div>
        </div>

        {/* How I work */}
        <div className="py-14 border-b border-black/[0.07]">
          <p className="font-mono text-[11px] tracking-[0.1em] text-brass uppercase mb-10">How I work</p>
          <div className="grid grid-cols-1 min-[560px]:grid-cols-2 min-[900px]:grid-cols-3 gap-x-10 gap-y-9">
            {workingStyle.map((item) => (
              <div key={item.label}>
                <p className="text-[14px] font-bold text-ink mb-2">{item.label}</p>
                <p className="text-[14px] leading-[1.7] text-ink/55">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Outside the work */}
        <div className="py-14 border-b border-black/[0.07]">
          <p className="font-mono text-[11px] tracking-[0.1em] text-brass uppercase mb-10">Outside the work</p>
          <div className="grid grid-cols-1 min-[560px]:grid-cols-3 gap-6">
            {passions.map((p) => (
              <div key={p.label}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.label}
                  className="w-full rounded-[3px] mb-4 object-cover"
                  style={{ aspectRatio: '4/3' }}
                />
                <p className="text-[14px] font-bold text-ink mb-1.5">{p.label}</p>
                <p className="text-[13px] leading-[1.7] text-ink/55">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What I'm looking for */}
        <div className="py-14 pb-20">
          <p className="font-mono text-[11px] tracking-[0.1em] text-brass uppercase mb-3">What I'm looking for</p>
          <p className="text-[17px] leading-[1.6] text-ink/60 max-w-[520px] mb-12">
            I'm interested in opportunities where I can contribute to the direction of a product and help teams create meaningful experiences.
          </p>
          <div className="divide-y divide-black/[0.06]">
            {lookingFor.map((item, i) => (
              <div
                key={i}
                className="py-6 grid grid-cols-1 min-[640px]:grid-cols-[220px_1fr] gap-2 min-[640px]:gap-12"
              >
                <p className="text-[15px] font-bold text-ink leading-snug">{item.title}</p>
                <p className="text-[14px] leading-[1.7] text-ink/60">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
