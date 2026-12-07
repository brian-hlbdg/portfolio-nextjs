import { Footer } from '@/components/layout/Footer';
import { earlierCareersData } from '@/data/earlierCareers';

export const metadata = {
  title: 'Experience | Brian Hall',
  description: 'My experience bringing people, design and technology together across logistics, finance and enterprise software.',
};

const roles = [
  {
    "company": "AHEAD",
    "period": "2026",
    "role": "Senior Software Developer & UX Designer",
    "description": "My work brought design and software development together across proprietary, internally developed enterprise applications, connecting operational needs with interfaces, application logic and production delivery.",
    "contributions": [
      "Translated business requirements into user-facing interfaces, data models and connected workflows across enterprise applications.",
      "Used contextual inquiry and task analysis to understand operational needs before designing solutions.",
      "Collaborated with engineers through architectural and code reviews to improve database design, security and query structure.",
      "Developed, tested and delivered features across application layers, contributing to reusable components and documentation.",
      "Applied AI-assisted engineering to explore implementation approaches, troubleshoot software, review code and support delivery.",
      "Took responsibility for features from the data model and API through the LiveView or React interface, testing and release.",
      "Worked through code reviews with other engineers, using their feedback to improve database design, security and how we retrieve data.",
      "Used contextual inquiry and task analysis to understand the problem before designing the data model, helping reduce rework.",
      "Contributed to reusable components, engineering standards and documentation that other teams can build on."
    ],
    "tags": [
      "React",
      "TypeScript",
      "Elixir",
      "Phoenix LiveView",
      "PostgreSQL",
      "Applied AI"
    ]
  },
  {
    "company": "NFI Industries",
    "period": "2017 – 2025",
    "role": "UX Designer",
    "description": "I worked across research, design and frontend engineering for transportation management software, learning about logistics from the people doing the work.",
    "contributions": [
      "Conducted contextual research and communicated usability findings to C-suite stakeholders to inform product decisions.",
      "Translated complex operational workflows into interface designs and frontend implementations.",
      "Facilitated event storming and cross-functional collaboration among engineering, product and operations.",
      "Contributed to component architecture, Storybook, design systems, accessibility and frontend modernization, supporting shared development standards.",
      "Used AI-assisted exploration and development to support design and frontend work.",
      "Led feature development for the transportation management system, from research and design through frontend implementation. Our work helped reduce operational workload for coordinators by 50%.",
      "Built a component library in LiveView and Tailwind that became the shared foundation for TMS modules and new features.",
      "Worked with and mentored engineers on component design, accessibility and shared standards. Design critiques and code reviews helped us build more consistently across teams.",
      "Facilitated more than 20 event storming workshops, bringing engineering, product and operations together to understand workflows before deciding how to build them.",
      "Made WCAG accessibility standards part of our design and development practices, including engineering reviews.",
      "Worked on two generations of a transportation management platform used by more than 120 people daily."
    ],
    "tags": [
      "React",
      "TypeScript",
      "Design Systems",
      "Storybook",
      "Elixir",
      "Phoenix LiveView",
      "Tailwind CSS",
      "Accessibility",
      "Applied AI"
    ]
  },
  {
    "company": "Calamos Investments",
    "period": "2015 – 2017",
    "role": "Web Developer, Financial Services",
    "description": "I worked on the corporate website in a regulated financial services environment, balancing design, technical requirements and business needs.",
    "contributions": [
      "Developed and maintained public-facing website pages and sections.",
      "Contributed to the migration to Bootstrap, supporting responsive and consistent frontend patterns.",
      "Delivered targeted redesigns and Sitecore content integration.",
      "Supported marketing and editorial needs within compliance requirements.",
      "Built an interactive dashboard to help individual and institutional investors navigate complex portfolio information.",
      "Rebuilt the corporate website while working through compliance and legal reviews. User engagement improved by 35% and bounce rate fell by 28%.",
      "Created Sitecore templates that helped editorial and marketing teams manage content more efficiently, reducing content operations time by 60%.",
      "Built campaign microsites and landing pages, working within compliance requirements to support lead generation."
    ],
    "tags": [
      "JavaScript",
      "Sitecore CMS",
      "Bootstrap",
      "Financial Services UI"
    ]
  },
  {
    company: 'GKIC · PMall',
    period: '2010 – 2014',
    role: 'Web Designer & UX',
    description: 'My time at PMall and GKIC helped me understand the relationship between design, customer behavior and business needs. At PMall I worked on product customization. At GKIC I helped build and maintain websites as the business expanded its digital presence.',
    contributions: [
      'Used research findings to redesign the PMall product customization experience, increasing completed orders by 22%.',
      'Talked with users and conducted usability tests to understand where the experience could be improved.',
      'Created three new GKIC websites and redesigned four existing sites that customers used regularly.',
      'Designed landing pages that contributed to a 25% increase in lead generation.',
    ],
    tags: ['UI Design', 'User Research', 'E-commerce', 'JavaScript', 'HTML/CSS', 'Usability Testing'],
  },
];

const education = [
  {
    degree: 'M.S. Human-Computer Interaction',
    school: 'DePaul University',
    year: '2018',
    notes: 'Thesis on information architecture patterns in enterprise logistics software.',
  },
  {
    degree: 'B.A., emphasis in Design',
    school: 'Chicago State University',
    year: '2005',
    notes: null,
  },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-bone-50">
      <div className="col">

        {/* Page heading */}
        <div className="pt-12 pb-10 border-b border-black/[0.08]">
          <p className="font-mono text-[11px] tracking-[0.1em] text-brass uppercase mb-3">Experience</p>
          <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink mb-4">
            Different chapters. One curiosity.
          </h1>
          <p className="text-[17px] leading-[1.6] text-ink/60 max-w-[560px]">
            My career has taken me through different industries and disciplines, but what I enjoy has remained the same: understanding how things work and finding ways to make them better. Each role has taught me something about people, technology and how we work together.
          </p>
        </div>

        {/* Main roles */}
        <div className="divide-y divide-black/[0.07]">
          {roles.map((r, i) => (
            <div key={i} className="py-12 grid grid-cols-1 min-[760px]:grid-cols-[200px_1fr] gap-6 min-[760px]:gap-12">

              {/* Left: period + company */}
              <div className="min-[760px]:pt-1">
                <p className="font-mono text-[11px] tracking-[0.08em] text-ink/40 mb-1">{r.period}</p>
                <p className="text-[15px] font-bold text-ink">{r.company}</p>
              </div>

              {/* Right: detail */}
              <div>
                <h2 className="text-[22px] font-bold tracking-[-0.01em] text-ink mb-3">{r.role}</h2>
                <p className="text-[15px] leading-[1.7] text-ink/65 mb-6 max-w-[580px]">{r.description}</p>

                <ul className="space-y-3 mb-6">
                  {r.contributions.map((c, j) => (
                    <li key={j} className="flex gap-3 text-[14px] text-ink/65 leading-snug">
                      <span className="text-brass mt-0.5 shrink-0 font-mono text-[13px]" aria-hidden="true">—</span>
                      {c}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {r.tags.map(tag => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-ink/50 border border-ink/15 rounded-[2px] px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Earlier career */}
        <div className="border-t-[1.5px] border-ink pt-10 pb-12 mt-4">
          <p className="font-mono text-[11px] tracking-[0.1em] text-brass uppercase mb-6">Earlier career</p>
          <div className="divide-y divide-black/[0.06]">
            {earlierCareersData.map((e, i) => (
              <div key={i} className="py-5 flex flex-col min-[560px]:flex-row min-[560px]:items-baseline gap-1 min-[560px]:gap-8">
                <span className="font-mono text-[11px] text-ink/35 w-24 shrink-0">{e.period}</span>
                <div className="flex-1">
                  <span className="text-[14px] font-semibold text-ink">{e.company}</span>
                  <span className="text-ink/40 mx-2">·</span>
                  <span className="text-[14px] text-ink/60">{e.role}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 min-[560px]:justify-end">
                  {e.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="font-mono text-[10px] text-ink/40 border border-ink/10 rounded-[2px] px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="border-t border-black/[0.08] pt-10 pb-16">
          <p className="font-mono text-[11px] tracking-[0.1em] text-brass uppercase mb-6">Education</p>
          <div className="flex flex-col gap-6">
            {education.map((e, i) => (
              <div key={i} className="flex flex-col min-[560px]:flex-row min-[560px]:items-baseline gap-1 min-[560px]:gap-8">
                <span className="font-mono text-[11px] text-ink/35 w-24 shrink-0">{e.year}</span>
                <div>
                  <p className="text-[15px] font-bold text-ink">{e.degree}</p>
                  <p className="text-[14px] text-ink/55">{e.school}</p>
                  {e.notes && (
                    <p className="text-[13px] text-ink/40 mt-1 leading-snug">{e.notes}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
