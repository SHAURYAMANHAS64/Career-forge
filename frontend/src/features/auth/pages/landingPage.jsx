import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronDown,
  FileCheck2,
  FileText,
  Menu,
  MessageSquareText,
  ScanSearch,
  Sparkles,
  Target,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: FileCheck2,
    number: '01',
    title: 'AI resume analysis',
    description:
      'Understand your resume beyond the keywords. Extract skills, surface strengths, and see where your experience can tell a stronger story.',
    accent: 'violet',
  },
  {
    icon: ScanSearch,
    number: '02',
    title: 'Skill gap detection',
    description:
      'Compare your resume with a target job description and identify the skills and qualifications worth focusing on next.',
    accent: 'blue',
  },
  {
    icon: MessageSquareText,
    number: '03',
    title: 'AI interview preparation',
    description:
      'Generate role-specific interview questions from your resume and target role, so your practice feels relevant—not random.',
    accent: 'amber',
  },
  {
    icon: FileText,
    number: '04',
    title: 'ATS-friendly resumes',
    description:
      'Create a clean, job-focused resume draft and export a polished PDF while keeping your experience accurate and authentic.',
    accent: 'green',
  },
];

const steps = [
  ['Upload your resume', 'Start with the experience, projects, and skills you already have.'],
  ['Choose a target role', 'Add a job description to make your preparation specific.'],
  ['Find your next steps', 'See matching skills, improvement areas, and tailored questions.'],
  ['Prepare with purpose', 'Refine your resume and practice with a clearer plan.'],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    ['Features', '#features'],
    ['How it works', '#how-it-works'],
    ['Why CareerForge', '#why-careerforge'],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#0b0b10]/75 px-4 py-3 shadow-[0_12px_45px_rgba(0,0,0,0.22)] backdrop-blur-2xl sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-600 text-white shadow-lg shadow-violet-950/40">
            <Sparkles size={18} />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-white sm:text-base">
            CareerForge <span className="text-violet-300">AI</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-white/55 transition hover:text-white">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="px-3 py-2 text-sm font-medium text-white/70 transition hover:text-white">
            Log in
          </Link>
          <Link to="/register" className="group inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#111116] transition hover:bg-violet-100">
            Get started <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex size-10 items-center justify-center rounded-xl border border-white/10 text-white md:hidden"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-[#101016]/95 p-3 shadow-xl backdrop-blur-2xl md:hidden">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white">
              {label}
            </a>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            <Link to="/login" onClick={() => setMenuOpen(false)} className="rounded-xl border border-white/15 px-4 py-3 text-center text-sm text-white/80">Log in</Link>
            <Link to="/register" onClick={() => setMenuOpen(false)} className="rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-black">Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[570px]">
      <div className="absolute -inset-8 rounded-[3rem] bg-violet-500/15 blur-3xl" />
      <div className="absolute -right-3 top-10 h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="relative rotate-[1.5deg] rounded-[28px] border border-white/15 bg-white/[0.075] p-3 shadow-[0_35px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-4">
        <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#111117]">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300"><Sparkles size={16} /></span>
              <div><p className="text-xs font-semibold text-white">Your career roadmap</p><p className="mt-0.5 text-[10px] text-white/35">SAMPLE PREVIEW · ILLUSTRATIVE DATA</p></div>
            </div>
            <span className="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-medium text-emerald-200">Analysis ready</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 p-4 sm:gap-3 sm:p-6">
            {[
              ['Resume match', '87%', 'text-violet-300', 'w-[87%]'],
              ['Skills matched', '12', 'text-cyan-300', 'w-[72%]'],
              ['Focus areas', '4', 'text-amber-200', 'w-[42%]'],
            ].map(([label, value, color, width]) => (
              <div key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3 sm:p-4">
                <p className="text-[9px] leading-4 text-white/40 sm:text-[11px]">{label}</p>
                <p className={`mt-2 text-xl font-semibold tracking-tight sm:text-2xl ${color}`}>{value}</p>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full bg-current ${color} ${width}`} /></div>
              </div>
            ))}
          </div>

          <div className="grid gap-3 px-4 pb-4 sm:grid-cols-[1.05fr_0.95fr] sm:px-6 sm:pb-6">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
              <div className="mb-4 flex items-center justify-between"><p className="text-xs font-semibold text-white/85">Skill alignment</p><Target size={15} className="text-violet-300" /></div>
              {[
                ['React', 'Matched', 'bg-emerald-300'],
                ['Node.js', 'Matched', 'bg-emerald-300'],
                ['System design', 'Improve', 'bg-amber-300'],
              ].map(([skill, status, color]) => (
                <div key={skill} className="mb-3 flex items-center justify-between gap-2 last:mb-0">
                  <span className="text-[11px] text-white/65">{skill}</span>
                  <span className="flex items-center gap-1.5 text-[10px] text-white/45"><span className={`size-1.5 rounded-full ${color}`} />{status}</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-violet-300/15 bg-violet-400/[0.07] p-4">
              <div className="mb-3 flex items-center gap-2"><BrainCircuit size={15} className="text-violet-300" /><p className="text-xs font-semibold text-white/85">Your next best step</p></div>
              <p className="text-xs leading-5 text-white/55">Practice system design questions for your target role.</p>
              <div className="mt-4 flex items-center gap-2 text-[10px] font-medium text-violet-200"><Zap size={12} /> Personalized practice</div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#191820]/90 px-4 py-3 shadow-2xl backdrop-blur-xl sm:-right-5">
        <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-200"><TrendingUp size={18} /></span>
        <div><p className="text-sm font-semibold text-white">A clearer next step</p><p className="mt-0.5 text-[10px] text-white/40">From insights to action</p></div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden px-5 pb-24 pt-36 sm:px-8 sm:pb-28 sm:pt-44 lg:px-10 lg:pb-32 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_38%,rgba(111,76,255,0.18),transparent_38%),radial-gradient(ellipse_at_15%_85%,rgba(45,128,255,0.09),transparent_35%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60 sm:text-xs">
            <Sparkles size={13} className="text-violet-300" /> Your AI-powered career companion
          </div>
          <h1 className="max-w-3xl text-[clamp(3.4rem,8vw,7.25rem)] font-semibold leading-[0.91] tracking-[-0.075em] text-white">
            Your career,<br />
            <span className="bg-gradient-to-r from-violet-300 via-indigo-300 to-cyan-200 bg-clip-text text-transparent">forged with AI.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
            Turn your resume into a roadmap. Uncover skill gaps, prepare for role-specific interviews, and build a stronger application—with one focused workspace.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/register" className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#0b0b10] transition duration-300 hover:-translate-y-0.5 hover:bg-violet-100 hover:shadow-[0_12px_35px_rgba(139,92,246,0.18)]">
              Start preparing free <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#features" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.035] px-5 py-3.5 text-sm font-medium text-white/80 transition hover:border-white/25 hover:bg-white/[0.07]">
              Explore features <ChevronDown size={15} />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/40">
            <span className="flex items-center gap-1.5"><Check size={13} className="text-emerald-300" /> Resume insights</span>
            <span className="flex items-center gap-1.5"><Check size={13} className="text-emerald-300" /> Role-specific practice</span>
            <span className="flex items-center gap-1.5"><Check size={13} className="text-emerald-300" /> PDF-ready resumes</span>
          </div>
        </div>
        <div className="lg:pl-2"><ProductPreview /></div>
      </div>
      <div className="mx-auto mt-24 max-w-7xl border-t border-white/[0.08] pt-6 sm:mt-32">
        <p className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-white/30 sm:text-xs">One platform for your next career move</p>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Everything in one place</p><h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">Prepare smarter.<br /><span className="text-white/40">Not harder.</span></h2></div>
          <p className="max-w-md text-sm leading-6 text-white/50 sm:text-base sm:leading-7">From the first resume scan to your final interview practice, focus your effort on what can move you forward.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, number, title, description, accent }) => (
            <article key={number} className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.055] sm:p-8">
              <div className={`pointer-events-none absolute -right-16 -top-16 size-48 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${accent === 'violet' ? 'bg-violet-500/10' : accent === 'blue' ? 'bg-blue-500/10' : accent === 'amber' ? 'bg-amber-400/10' : 'bg-emerald-400/10'} opacity-50`} />
              <div className="relative flex items-start justify-between"><span className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.055] text-violet-200"><Icon size={21} strokeWidth={1.7} /></span><span className="text-xs font-medium tracking-widest text-white/25">{number}</span></div>
              <h3 className="relative mt-8 text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h3>
              <p className="relative mt-3 max-w-lg text-sm leading-6 text-white/50">{description}</p>
              <div className="relative mt-7 flex items-center gap-2 text-xs font-medium text-white/55 transition group-hover:text-violet-200">Explore capability <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-28 border-y border-white/[0.07] bg-white/[0.018] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">A clear process</p><h2 className="text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl">From “where do I start?”<br /><span className="text-white/40">to a plan you can follow.</span></h2></div>
        <div className="grid gap-8 md:grid-cols-4 md:gap-5">
          {steps.map(([title, description], index) => (
            <div key={title} className="relative border-l border-white/10 pl-5 md:border-l-0 md:pl-0">
              <div className="mb-6 flex size-10 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-400/10 text-sm font-semibold text-violet-200">0{index + 1}</div>
              {index < steps.length - 1 && <div className="absolute left-10 top-5 hidden h-px w-[calc(100%-1.5rem)] bg-gradient-to-r from-violet-300/35 to-white/5 md:block" />}
              <h3 className="text-base font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/45">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyCareerForge() {
  return (
    <section id="why-careerforge" className="scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Built around your goals</p><h2 className="text-4xl font-semibold leading-tight tracking-[-0.055em] text-white sm:text-5xl">Less guesswork.<br /><span className="text-white/40">More intentional progress.</span></h2><p className="mt-6 max-w-lg text-sm leading-7 text-white/50 sm:text-base">CareerForge AI brings your resume, target role, skill gaps, and interview practice into one workflow—so you can spend less time wondering what to do next.</p></div>
        <div className="space-y-3">
          {[
            ['01', 'Preparation that fits the role', 'Connect your resume to the requirements of the opportunity you want.'],
            ['02', 'Insights you can act on', 'Turn analysis into practical areas to improve and questions to practice.'],
            ['03', 'Your experience, clearly presented', 'Create a structured resume draft without inventing qualifications or achievements.'],
          ].map(([n, title, desc]) => <div key={n} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6"><span className="pt-0.5 text-xs font-semibold text-violet-300">{n}</span><div><h3 className="text-sm font-semibold text-white sm:text-base">{title}</h3><p className="mt-2 text-sm leading-6 text-white/45">{desc}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#111018] px-6 py-16 text-center sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,0.23),transparent_55%)]" />
        <div className="relative mx-auto max-w-2xl"><span className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><Sparkles size={21} /></span><h2 className="mt-6 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">Your next opportunity deserves your best preparation.</h2><p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-base">Start with your resume. Leave with a clearer plan for what comes next.</p><Link to="/register" className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-violet-100">Get started free <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link><p className="mt-4 text-xs text-white/35">Already have an account? <Link to="/login" className="text-white/65 underline decoration-white/20 underline-offset-4 hover:text-white">Log in</Link></p></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-white"><span className="flex size-7 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300"><Sparkles size={14} /></span>CareerForge <span className="-ml-2 text-violet-300">AI</span></Link>
        <p className="text-xs text-white/30">AI-assisted preparation. Your experience and achievements remain your own.</p>
        <div className="flex gap-5 text-xs text-white/45"><a href="#features" className="hover:text-white">Features</a><a href="#how-it-works" className="hover:text-white">How it works</a><Link to="/login" className="hover:text-white">Login</Link></div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08080b] font-sans text-white selection:bg-violet-400/30 selection:text-white">
      <div className="pointer-events-none fixed inset-0 -z-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      <div className="relative z-10"><Navbar /><Hero /><Features /><HowItWorks /><WhyCareerForge /><CTA /><Footer /></div>
    </main>
  );
}
