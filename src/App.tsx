import { useState, useEffect } from 'react';
import CanvasGrid from '@/components/CanvasGrid';
import MultiCursor from '@/components/MultiCursor';
import SkillPill from '@/components/SkillPill';
import TagBadge from '@/components/TagBadge';
import ProjectCard, { type Project } from '@/components/ProjectCard';
import { Github, Mail, ArrowDown, Layers, MousePointer2, Zap, Star, Phone } from 'lucide-react';

const PROJECTS: Project[] = [
  {
    id: 'meeting-intelligence',
    title: 'Meeting Intelligence',
    category: 'AI Automation / Python',
    year: '2026',
    description:
      'AI meeting automation platform that records audio, transcribes discussions, parses tasks and deadlines via Groq LLM, and dispatches personalized follow-up emails to each participant.',
    imageUrl: '/Thumbnails/MeetingAi.png',
    tags: ['Python', 'AI/ML', 'Groq API'],
    rotate: -1.5,
    accent: 'bg-yellow-300',
  },
  {
    id: 'cortex',
    title: 'Cortex',
    category: 'Full-Stack / Django',
    year: '2026',
    description:
      'RPG-gamified productivity suite with dynamic task routing via Django ORM and Google Gemini 2.5 for adaptive, context-aware recommendations — built to help users overcome executive dysfunction.',
    imageUrl: '/Thumbnails/Cortex1.png',
    tags: ['Django', 'Python', 'AI/ML'],
    rotate: 1.2,
    accent: 'bg-teal-400',
  },
  {
    id: 'waste-management',
    title: 'Waste Management Service',
    category: 'Web Platform / Sustainability',
    year: '2025',
    description:
      'Online platform for scheduling home pickup of recyclable items — full end-to-end flow with user registration, pickup scheduling, and real-time status tracking.',
    imageUrl: '/Thumbnails/WasteManagement1.png',
    tags: ['Full-Stack', 'Python', 'Django'],
    rotate: -0.8,
    accent: 'bg-fuchsia-400',
  },
  {
    id: 'Nikki-Ai',
    title: 'Nikki-Ai',
    category: 'AI Automation',
    year: '2026',
    description:
      'Ai-Powered Google Review Generater, which generates Google reviews for businesses using AI and automates the process of posting them on Google Maps.',
    imageUrl: '/Thumbnails/NikkiAi2.png',
    tags: ['AI/ML'],
    rotate: -1.5,
    accent: 'bg-pink-300',
  }
];

const SKILLS = [
  { label: 'Python', color: 'yellow' as const },
  { label: 'Django', color: 'teal' as const },
  { label: 'JavaScript', color: 'magenta' as const },
  { label: 'Java', color: 'cream' as const },
  { label: 'Docker', color: 'lime' as const },
  { label: 'AWS', color: 'yellow' as const },
  { label: 'AI/ML', color: 'teal' as const },
  { label: 'REST APIs', color: 'magenta' as const },
  { label: 'SEO', color: 'cream' as const },
];

const EDUCATION = {
  degree: 'Bachelor of Engineering — Computer Engineering',
  school: 'Zeal College of Engineering and Research, Pune',
  period: '2023 — 2027',
  detail: 'SGPA: 8.6 / 10.0',
};

const EXPERIENCE = [
  {
    role: 'Backend Developer Intern',
    company: 'Athenura',
    period: 'July 2026 — Present',
    location: 'Remote',
    desc: 'Contributing to the backend of an enterprise Smart Hospital Management System — building modules across clinical, financial, and patient care domains.',
  },
  {
    role: 'AWS Python Training',
    company: 'Symbiosis Open Education Society',
    period: 'July 2026 — Present',
    location: 'Pune',
    desc: 'Hands-on training in Python development and AWS cloud services as part of a structured upskilling program.',
  },
  {
    role: 'AI Automation & Intelligent Solutions Intern',
    company: 'IBM SkillsBuild / BharatCares (CSRBOX Group) — AICTE',
    period: 'June 2026 — July 2026',
    location: 'Virtual',
    desc: '6-week internship on Agentic AI and Intelligent Automation. Built a real-world AI project aligned with UN SDGs using ML, data analytics, and AI implementation.',
  },
];

function useActiveSection() {
  const [active, setActive] = useState('work');
  useEffect(() => {
    const sections = ['about', 'work', 'skills', 'experience', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function App() {
  const [filter, setFilter] = useState<string | null>(null);
  const activeSection = useActiveSection();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const filteredProjects = filter
    ? PROJECTS.filter((p) => p.tags.some((t) => t.toLowerCase().includes(filter.toLowerCase())))
    : PROJECTS;

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="relative min-h-screen bg-[#F4F4F0] text-black" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
      <CanvasGrid />
      <MultiCursor />

      {/* Content wrapper - offset for rulers */}
      <div className="relative z-10" style={{ paddingTop: 24, paddingLeft: 24 }}>

        {/* Toolbar */}
        <header className="sticky top-6 z-30 px-4 md:px-8 py-3">
          <div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between px-4 py-2.5 max-w-6xl mx-auto">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-yellow-300 border-2 border-black flex items-center justify-center">
                <Star size={14} fill="black" stroke="black" strokeWidth={2} />
              </div>
              <span className="font-bold text-lg tracking-tight">YASH_THORAT</span>
              <span className="hidden sm:inline font-mono text-xs text-black/40 ml-1" style={{ fontFamily: 'Space Mono, monospace' }}>
                / portfolio_dev.tsx
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className={`px-3 py-1.5 font-mono text-sm border-2 transition-all ${
                    activeSection === n.id
                      ? 'bg-black text-white border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'border-transparent hover:border-black hover:bg-[#F4F4F0]'
                  }`}
                  style={{ fontFamily: 'Space Mono, monospace', fontSize: 13 }}
                >
                  {n.label}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              className="bg-black text-white border-2 border-black px-4 py-1.5 font-mono text-sm hover:bg-yellow-300 hover:text-black transition-colors"
              style={{ fontFamily: 'Space Mono, monospace', fontSize: 13 }}
            >
              HIRE ME
            </a>
          </div>
        </header>

        {/* HERO */}
        <section
          id="about"
          className="px-4 md:px-8 pt-12 pb-24 max-w-6xl mx-auto transition-all duration-700"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <div className="grid md:grid-cols-12 gap-6 items-start">
            {/* Name block */}
            <div className="md:col-span-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 bg-red-400 border border-black animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-widest text-black/60" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Live · Editing now
                </span>
              </div>
              <h1
                className="font-bold leading-[0.85] tracking-tighter"
                style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(4rem, 13vw, 11rem)' }}
              >
                YASH<br />THORAT
              </h1>
              <div className="flex flex-wrap gap-3 mt-6">
                <TagBadge rotate={-2}>FULL-STACK DEVELOPER</TagBadge>
                <TagBadge rotate={1}>PUNE, MAHARASHTRA</TagBadge>
                <TagBadge rotate={-1}>OPEN TO OPPORTUNITIES</TagBadge>
              </div>
              <p className="mt-6 text-lg md:text-xl max-w-xl leading-relaxed text-black/80">
                Computer Engineering undergraduate with hands-on experience in full-stack development, AI-integrated systems, and cloud deployment. Passionate about building intelligent, user-centric applications and solving real-world problems through technology.
              </p>
            </div>

            {/* Side panel - stats */}
            <div className="md:col-span-4 space-y-4 mt-4 md:mt-12">
              <div className="bg-yellow-300 border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4">
                <div className="font-mono text-xs uppercase mb-1" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Projects built
                </div>
                <div className="text-5xl font-bold" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  3
                </div>
              </div>
              <div className="bg-teal-400 border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4">
                <div className="font-mono text-xs uppercase mb-1" style={{ fontFamily: 'Space Mono, monospace' }}>
                  SGPA
                </div>
                <div className="text-5xl font-bold" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  8.6
                </div>
              </div>
              <div className="bg-fuchsia-400 border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4">
                <div className="font-mono text-xs uppercase mb-1" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Internships
                </div>
                <div className="text-5xl font-bold" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  3
                </div>
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="mt-16 flex items-center gap-2">
            <ArrowDown size={16} className="animate-bounce" />
            <span className="font-mono text-xs uppercase tracking-widest" style={{ fontFamily: 'Space Mono, monospace' }}>
              Scroll to explore
            </span>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="px-4 md:px-8 py-16 max-w-6xl mx-auto">
          <SectionHeader index="01" title="Selected Projects" icon={<Layers size={18} />} />

          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-10">
            <FilterButton label="All" active={!filter} onClick={() => setFilter(null)} />
            {['AI/ML', 'Python', 'Django', 'Full-Stack'].map((f) => (
              <FilterButton key={f} label={f} active={filter === f} onClick={() => setFilter(f)} />
            ))}
          </div>

          {/* Project grid */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-10">
            {filteredProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <div className="text-center py-16 font-mono text-black/50" style={{ fontFamily: 'Space Mono, monospace' }}>
              No projects match this filter — try another tag.
            </div>
          )}
        </section>

        {/* SKILLS */}
        <section id="skills" className="px-4 md:px-8 py-16 max-w-6xl mx-auto">
          <SectionHeader index="02" title="Toolkit & Skills" icon={<Zap size={18} />} />
          <div className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-black/50 mb-5" style={{ fontFamily: 'Space Mono, monospace' }}>
              Click a pill to filter projects →
            </p>
            <div className="flex flex-wrap gap-3">
              {SKILLS.map((s) => (
                <SkillPill
                  key={s.label}
                  label={s.label}
                  color={s.color}
                  onClick={() => {
                    setFilter(s.label);
                    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              ))}
            </div>

            {/* Divider */}
            <div className="my-8 border-t-2 border-dashed border-black/20" />

            {/* Technical breakdown */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { label: 'Languages', value: 'Python · Java · JavaScript · SQL' },
                { label: 'Frameworks & Tools', value: 'Django · Docker · Git/GitHub · REST APIs' },
                { label: 'Databases', value: 'MySQL · SQLite · DynamoDB' },
                { label: 'Cloud & DevOps', value: 'AWS (EC2, VPC, RDS, DynamoDB) · Multi-Tier Architecture' },
              ].map((item) => (
                <div key={item.label} className="bg-[#F4F4F0] border-2 border-black p-3">
                  <div className="font-mono text-xs uppercase text-black/50 mb-1" style={{ fontFamily: 'Space Mono, monospace' }}>
                    {item.label}
                  </div>
                  <div className="font-bold text-sm">{item.value}</div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-8 border-t-2 border-dashed border-black/20" />

            {/* Currently learning */}
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Currently learning', value: 'AWS Cloud Services & Python' },
                { label: 'Hackathons', value: 'Rhett Hackathon · DevClash' },
                { label: 'Interests', value: 'Chess · Crylyball · Painting' },
              ].map((item) => (
                <div key={item.label} className="bg-[#F4F4F0] border-2 border-black p-3">
                  <div className="font-mono text-xs uppercase text-black/50 mb-1" style={{ fontFamily: 'Space Mono, monospace' }}>
                    {item.label}
                  </div>
                  <div className="font-bold text-sm">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="px-4 md:px-8 py-16 max-w-6xl mx-auto">
          <SectionHeader index="03" title="Experience & Education" icon={<MousePointer2 size={18} />} />

          {/* Education */}
          <div className="group bg-yellow-300 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-200 p-5 md:p-6 mb-4">
            <div className="grid md:grid-cols-12 gap-3 items-baseline">
              <div className="md:col-span-3 font-mono text-xs uppercase tracking-widest text-black/60" style={{ fontFamily: 'Space Mono, monospace' }}>
                {EDUCATION.period}
              </div>
              <div className="md:col-span-6">
                <h3 className="text-2xl font-bold tracking-tight">{EDUCATION.degree}</h3>
                <p className="font-mono text-sm text-black/60" style={{ fontFamily: 'Space Mono, monospace' }}>
                  {EDUCATION.school}
                </p>
              </div>
              <div className="md:col-span-3 text-sm text-black/70 md:text-right font-bold">{EDUCATION.detail}</div>
            </div>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((exp, i) => (
              <div
                key={exp.company}
                className="group bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-200 p-5 md:p-6"
                style={{ marginLeft: i % 2 === 0 ? '0' : '1rem' }}
              >
                <div className="grid md:grid-cols-12 gap-3 items-baseline">
                  <div className="md:col-span-3 font-mono text-xs uppercase tracking-widest text-black/60" style={{ fontFamily: 'Space Mono, monospace' }}>
                    {exp.period}
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="text-2xl font-bold tracking-tight">{exp.role}</h3>
                    <p className="font-mono text-sm text-black/60" style={{ fontFamily: 'Space Mono, monospace' }}>
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <div className="md:col-span-3 text-sm text-black/70 md:text-right">{exp.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-4 md:px-8 py-16 pb-32 max-w-6xl mx-auto">
          <SectionHeader index="04" title="Get In Touch" icon={<Mail size={18} />} />
          <div className="grid md:grid-cols-2 gap-6">
            {/* CTA card */}
            <div className="bg-yellow-300 border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
              <h3 className="text-4xl md:text-5xl font-bold leading-none tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                LET'S BUILD<br />SOMETHING.
              </h3>
              <p className="mt-4 text-black/80 max-w-sm">
                Open to full-time roles, internships, and interesting projects. I respond within 24 hours.
              </p>
              <a
                href="mailto:work.yashthorat29@gmail.com"
                className="inline-flex items-center gap-2 mt-6 bg-black text-white border-2 border-black px-5 py-3 font-mono text-sm hover:bg-white hover:text-black transition-colors"
                style={{ fontFamily: 'Space Mono, monospace' }}
              >
                <Mail size={16} /> work.yashthorat29@gmail.com
              </a>
            </div>

            {/* Links card */}
            <div className="space-y-4">
              <ContactLink
                href="https://github.com/respawnsagaintwice"
                label="GitHub"
                value="@respawnsagaintwice"
                icon={<Github size={18} />}
                accent="bg-teal-400"
              />
              <ContactLink
                href="https://linkedin.com/in/yash-thorat-952235314"
                label="LinkedIn"
                value="in/yash-thorat"
                icon={<Star size={18} />}
                accent="bg-fuchsia-400"
              />
              <ContactLink
                href="tel:+918329464871"
                label="Phone"
                value="+91 8329464871"
                icon={<Phone size={18} />}
                accent="bg-lime-300"
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-4 md:px-8 py-6 border-t-2 border-black/20 max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-black/50" style={{ fontFamily: 'Space Mono, monospace' }}>
            <span>© 2026 YASH THORAT — Built with React & Tailwind.</span>
            <span>v1.0 · Pune, Maharashtra</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function SectionHeader({ index, title, icon }: { index: string; title: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <span
        className="bg-black text-white font-mono px-2 py-1 border-2 border-black"
        style={{ fontFamily: 'Space Mono, monospace', fontSize: 12 }}
      >
        {index}
      </span>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight flex items-center gap-3" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
        {title}
        <span className="text-black/30">{icon}</span>
      </h2>
      <div className="flex-1 border-t-2 border-dashed border-black/20" />
    </div>
  );
}

function FilterButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 border-2 border-black font-mono text-sm transition-all ${
        active
          ? 'bg-black text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
          : 'bg-white text-black hover:bg-[#F4F4F0] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
      }`}
      style={{ fontFamily: 'Space Mono, monospace', fontSize: 13 }}
    >
      {label}
    </button>
  );
}

function ContactLink({
  href,
  label,
  value,
  icon,
  accent,
}: {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
  accent: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-200 p-5"
    >
      <div className="flex items-center gap-3">
        <div className={`${accent} border-2 border-black w-10 h-10 flex items-center justify-center`}>
          {icon}
        </div>
        <div>
          <div className="font-mono text-xs uppercase text-black/50" style={{ fontFamily: 'Space Mono, monospace' }}>
            {label}
          </div>
          <div className="font-bold text-lg">{value}</div>
        </div>
      </div>
      <span className="font-mono text-black/40 group-hover:text-black transition-colors" style={{ fontFamily: 'Space Mono, monospace' }}>
        →
      </span>
    </a>
  );
}
