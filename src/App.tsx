import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Volume2,
  VolumeX,
  ArrowRight,
  Menu,
  X,
  Mail,
  Zap,
  Copy,
  Check,
} from 'lucide-react';
import { PROJECTS, ProjectCase } from './data/siteData';
import { AnimatedCounter, SectionHeader } from './components/BlueprintHelpers';
import { LabSection } from './components/LabSection';
import { InteractivePipeline } from './components/InteractivePipeline';
import { VlogSection } from './components/VlogSection';
import { FaqSection } from './components/FaqSection';
import { ProjectModal } from './components/ProjectModal';
import { useAgenticStage, AgenticHeroControls, AgenticResponsePanel } from './components/agentic/AgenticStage';

const MINIMAL_SERVICES = [
  {
    id: 'produksjon',
    title: 'AI-Reklame & Produktfilm',
    oneLiner: 'Vi gjør vanlige mobilbilder av produktene dine om til ferdig reklamefilm.',
    metric: 'Levering på 3–7 dager',
  },
  {
    id: 'implementering',
    title: 'KI-Implementering',
    oneLiner: 'Skreddersydde KI-arbeidsflyter satt opp direkte i bedriftens egne systemer.',
    metric: 'Spar 10–20t i uken',
  },
  {
    id: 'workshop',
    title: 'Bedrifts-Workshop',
    oneLiner: 'Praktisk halvdags eller heldags trening der teamet bygger med egne caser.',
    metric: '100% hands-on',
  },
];

const PROJECT_CATEGORIES = [
  { label: 'Alle', matchId: null },
  { label: 'Møbler & Interiør', matchId: 'teakklinikken' },
  { label: 'Instruksjonsfilm', matchId: 'revira-promo' },
  { label: 'Virtuell Brand', matchId: 'real-karamel' },
  { label: 'Mote & Produkt', matchId: 'reborn-rebel' },
] as const;

const NAV_LINKS = [
  { href: '#showcase', label: 'Prosjekter' },
  { href: '#lab', label: 'Lab' },
  { href: '#pipeline', label: 'Metode' },
  { href: '#tjenester', label: 'Tjenester' },
  { href: '#vlog', label: 'Oppskrifter' },
  { href: '#faq', label: 'FAQ' },
];

export function App() {
  const agentic = useAgenticStage();
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('Alle');
  const [isHeroMuted, setIsHeroMuted] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedServiceInquiry, setSelectedServiceInquiry] = useState(MINIMAL_SERVICES[0].title);
  const [companyName, setCompanyName] = useState('');
  const [inquiryNote, setInquiryNote] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState('E-post kopiert — imran.jobb@gmail.com');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id') || params.get('project');
    if (idParam) {
      const found = PROJECTS.find(
        (p) => p.id.toLowerCase() === idParam.toLowerCase()
      );
      if (found) {
        setSelectedProject(found);
      }
    }
  }, []);

  useEffect(() => {
    if (!emailCopied) return;
    const timer = window.setTimeout(() => setEmailCopied(false), 3200);
    return () => window.clearTimeout(timer);
  }, [emailCopied]);

  const openProject = (project: ProjectCase) => {
    setSelectedProject(project);
    const url = new URL(window.location.href);
    url.searchParams.set('id', project.id);
    window.history.pushState({}, '', url);
  };

  const closeProject = () => {
    setSelectedProject(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('id');
    url.searchParams.delete('project');
    window.history.pushState({}, '', url);
  };

  const handleServiceSelect = (serviceTitle: string) => {
    setSelectedServiceInquiry(serviceTitle);
    const el = document.getElementById('kontakt');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) openProject(found);
  };

  const handlePilotFromStage = (serviceTitle: string, prefilledNote: string) => {
    const matched =
      MINIMAL_SERVICES.find((s) => s.title.toLowerCase() === serviceTitle.toLowerCase())?.title ??
      MINIMAL_SERVICES[0].title;
    setSelectedServiceInquiry(matched);
    setInquiryNote(prefilledNote);
    document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('imran.jobb@gmail.com').catch(() => {});
    setToastMessage('E-post kopiert — imran.jobb@gmail.com');
    setEmailCopied(true);
  };

  const handleCopyInquiry = () => {
    const trimmedNote = inquiryNote.trim();
    const formatted = `Til: imran.jobb@gmail.com\nTjeneste: ${selectedServiceInquiry}\nBedrift: ${
      companyName || 'Ikke oppgitt'
    }\n${trimmedNote ? `Notat: ${trimmedNote}\n` : ''}`;
    navigator.clipboard?.writeText(formatted).catch(() => {});
    setToastMessage('E-post + forespørsel kopiert — lim inn i din e-post');
    setEmailCopied(true);
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(
      `KI-Prat via aiali.no: ${selectedServiceInquiry}${companyName ? ` (${companyName})` : ''}`
    );
    const trimmedNote = inquiryNote.trim();
    const noteLine = trimmedNote ? `Utfordring / mål: ${trimmedNote}\n` : '';
    const body = encodeURIComponent(
      `Hei Ali,\n\nVi ønsker en 20-minutters KI-prat om: ${selectedServiceInquiry}.\nBedrift: ${
        companyName || ''
      }\n${noteLine}\nMvh,\n`
    );
    return `mailto:imran.jobb@gmail.com?subject=${subject}&body=${body}`;
  };

  const activeCategory = PROJECT_CATEGORIES.find((cat) => cat.label === selectedCategory);
  const filteredProjects =
    activeCategory && activeCategory.matchId
      ? PROJECTS.filter((project) => project.id === activeCategory.matchId)
      : PROJECTS;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#26221E] font-sans antialiased selection:bg-[#EBF1EC] selection:text-[#36513F]">
      {/* ======================== STICKY FROSTED HEADER ======================== */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/90 border-b border-[#E6DFD3] backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <a
            href="#"
            className="font-serif text-xl font-semibold text-[#26221E] tracking-tight"
          >
            AI Ali
          </a>

          <nav
            aria-label="Hovedmeny"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C544B]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#26221E] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#kontakt"
              className="bg-[#4E6E58] hover:bg-[#3F5B48] text-[#FFFDF9] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold min-h-[40px] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Book KI-prat</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-[#E6DFD3] bg-[#FFFDF9] text-[#26221E] hover:bg-[#F2EDE4] transition-colors"
              aria-label="Meny"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobilmeny"
            className="md:hidden divide-y divide-[#E6DFD3] border-t border-[#E6DFD3] bg-[#FFFDF9] px-4"
          >
            {[...NAV_LINKS, { href: '#kontakt', label: 'Kontakt' }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3.5 text-sm font-medium text-[#26221E] hover:text-[#4E6E58] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ======================== MAIN EDITORIAL CONTAINER ======================== */}
      <main className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* ======================== EDITORIAL HERO ======================== */}
        <section className="pt-8 sm:pt-14 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#4E6E58] mb-2">
                  KI-KONSULENT & VISUELL SPESIALIST
                </p>

                <h1 className="font-sans tracking-[-0.015em] font-semibold text-xl sm:text-[1.375rem] text-[#26221E] max-w-lg leading-snug">
                  Fra vanlige produktbilder til ferdig reklamefilm – og faste KI-arbeidsflyter for
                  teamet ditt.
                </h1>
              </div>

              <div className="mt-5">
                <AgenticHeroControls controller={agentic} />
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full aspect-[16/10] sm:aspect-video lg:aspect-auto lg:h-full lg:min-h-[320px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E6DFD3] bg-[#F2EDE4] shadow-soft-card">
                <video
                  src="hero.mp4"
                  autoPlay
                  loop
                  playsInline
                  preload="metadata"
                  muted={isHeroMuted}
                  className="w-full h-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => setIsHeroMuted((prev) => !prev)}
                  className="absolute top-3 right-3 bg-[#FFFDF9]/90 backdrop-blur-md border border-[#E6DFD3] hover:border-[#D4CBB9] text-[#26221E] rounded-full px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                  aria-label={isHeroMuted ? 'Slå på lyd' : 'Demp lyd'}
                >
                  {isHeroMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-[#4E6E58]" />
                      <span>Lyd på</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#4E6E58]" />
                      <span>Lyd aktiv</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <AgenticResponsePanel
            controller={agentic}
            onOpenProjectById={openProjectById}
            onSelectPilot={handlePilotFromStage}
          />
        </section>

        {/* ======================== KEY METRICS STRIP ======================== */}
        <section aria-label="Nøkkeltall">
          <div className="border-y border-[#E6DFD3] py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { target: 22, suffix: 'M+', label: 'Visninger med KI' },
              { target: 85, suffix: '%', label: 'Raskere produksjon' },
              { target: 108, suffix: 'K+', label: 'Følgere bygget' },
              { target: 4, suffix: ' caser', label: 'Dokumenterte pipelines' },
            ].map((metric) => (
              <div key={metric.label}>
                <div className="font-serif text-2xl sm:text-3xl font-medium text-[#26221E] tabular-nums">
                  <AnimatedCounter target={metric.target} suffix={metric.suffix} />
                </div>
                <div className="text-xs sm:text-sm text-[#5C544B] mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== UTVALGTE PROSJEKTER ======================== */}
        <section id="showcase" className="scroll-mt-20 py-10 sm:py-14">
          <SectionHeader
            eyebrow="UTVALGTE ARBEIDER"
            title="Produksjoner & caser"
            subtitle="Trykk på et prosjekt for å se videoen og 3-stegs prosessen bak."
          />

          <div
            role="tablist"
            aria-label="Filtrer prosjekter etter kategori"
            className="flex flex-wrap items-center gap-1.5 mb-6"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.label;
              return (
                <button
                  key={category.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.label)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium min-h-[38px] transition-colors ${
                    isSelected
                      ? 'bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9]'
                      : 'bg-[#F2EDE4] text-[#5C544B] hover:bg-[#EAE3D7] border border-transparent'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-[#E6DFD3] border-y border-[#E6DFD3] sm:border-0 sm:divide-y-0 sm:grid sm:grid-cols-2 sm:gap-6">
            {filteredProjects.map((project) => {
              const isHovered = hoveredProjectId === project.id;
              const hasLocalVideo = Boolean(
                project.heroVideoUrl && !project.heroVideoUrl.includes('tiktok.com')
              );

              return (
                <article
                  key={project.id}
                  onClick={() => openProject(project)}
                  onMouseEnter={() => setHoveredProjectId(project.id)}
                  onMouseLeave={() => setHoveredProjectId(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Åpne case: ${project.title}`}
                  className="py-6 sm:p-4 bg-transparent sm:bg-[#FFFDF9] border-0 sm:border sm:border-[#E6DFD3] sm:hover:border-[#D4CBB9] rounded-none sm:rounded-3xl shadow-none sm:shadow-soft-card cursor-pointer group transition-all flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4E6E58]"
                >
                  <div>
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F2EDE4]">
                      {hasLocalVideo && isHovered ? (
                        <video
                          src={project.heroVideoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
                      <span className="text-xs font-medium text-[#665D53]">{project.company}</span>
                      <span className="bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                        {project.impactBadge}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#26221E] group-hover:text-[#4E6E58] transition-colors mt-2">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#5C544B] line-clamp-2 mt-1.5 leading-relaxed">
                      {project.pitch}
                    </p>
                  </div>

                  <div className="mt-3 text-sm font-semibold text-[#4E6E58] inline-flex items-center gap-1">
                    <span>Se case og prosess →</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ======================== LAB & INTERAKTIV METODE ======================== */}
        <LabSection />
        <InteractivePipeline />

        {/* ======================== TJENESTER ======================== */}
        <section id="tjenester" className="scroll-mt-20 py-10 sm:py-14">
          <SectionHeader
            eyebrow="TJENESTER"
            title="Slik hjelper jeg dere"
            subtitle="Ferdig produsert innhold eller praktisk opplæring av deres eget team."
          />

          <div className="divide-y divide-[#E6DFD3] border-y border-[#E6DFD3] sm:border-0 sm:divide-y-0 sm:grid lg:grid-cols-3 sm:gap-6">
            {MINIMAL_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="py-6 sm:p-6 bg-transparent sm:bg-[#FFFDF9] sm:border sm:border-[#E6DFD3] sm:rounded-3xl sm:shadow-soft-card flex flex-col justify-between"
              >
                <div>
                  <span className="bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] rounded-full px-3 py-1 text-xs font-medium inline-flex items-center gap-1.5 w-fit">
                    <Zap className="w-3.5 h-3.5 text-[#4E6E58]" />
                    <span>{srv.metric}</span>
                  </span>

                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#26221E] mt-4">
                    {srv.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5C544B] mt-2 leading-relaxed">
                    {srv.oneLiner}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleServiceSelect(srv.title)}
                  className="mt-6 w-full inline-flex items-center justify-between rounded-full bg-[#F2EDE4] hover:bg-[#4E6E58] text-[#26221E] hover:text-[#FFFDF9] border border-[#E6DFD3] px-5 py-3 text-xs sm:text-sm font-semibold min-h-[44px] transition-colors"
                >
                  <span>Velg {srv.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== OPPSKRIFTER / VLOG ======================== */}
        <VlogSection />

        {/* ======================== OFTE STILTE SPØRSMÅL (FAQ) ======================== */}
        <FaqSection />

        {/* ======================== KONTAKT ======================== */}
        <section id="kontakt" className="scroll-mt-20 py-12 sm:py-16 border-t border-[#E6DFD3]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#665D53] mb-3">
                KONTAKT
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#26221E] leading-tight">
                Klar for å sette KI i arbeid?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5C544B] max-w-md leading-relaxed">
                Book en uforpliktende 20-minutters kartlegging direkte med meg.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="bg-[#F2EDE4] hover:bg-[#EAE3D7] border border-[#E6DFD3] text-[#26221E] rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors min-h-[42px]"
                >
                  <Copy className="w-3.5 h-3.5 text-[#4E6E58]" />
                  <span>Kopier e-post</span>
                </button>

                <a
                  href="mailto:imran.jobb@gmail.com"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#36513F] hover:text-[#4E6E58] underline underline-offset-4 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>imran.jobb@gmail.com</span>
                </a>
              </div>

              <ul className="text-xs sm:text-sm text-[#5C544B] space-y-2 mt-6 pt-5 border-t border-[#E6DFD3]">
                {[
                  '«Den er kaos!» — Teakklinikken etter reklamefilm fra 14 lagerbilder',
                  'Fastpris avtalt på forhånd · Start gjerne med en pilot',
                  'Uforpliktende 20-min prat · Svar innen 24 timer',
                ].map((trustPoint) => (
                  <li key={trustPoint} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#4E6E58] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{trustPoint}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 bg-transparent sm:bg-[#FFFDF9] sm:border sm:border-[#E6DFD3] sm:rounded-3xl sm:p-8 sm:shadow-soft-card space-y-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {MINIMAL_SERVICES.map((srv) => srv.title).map((opt) => {
                  const active = selectedServiceInquiry === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedServiceInquiry(opt)}
                      className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium min-h-[40px] transition-colors ${
                        active
                          ? 'bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9]'
                          : 'bg-[#F2EDE4] hover:bg-[#EAE3D7] text-[#5C544B] border border-[#E6DFD3]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div>
                <label htmlFor="company-name" className="sr-only">
                  Bedriftsnavn (valgfritt)
                </label>
                <input
                  id="company-name"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Bedriftsnavn (valgfritt)"
                  className="bg-[#FAF7F2] sm:bg-[#FAF7F2] border border-[#E6DFD3] focus:border-[#4E6E58] rounded-2xl px-4 py-3.5 text-sm text-[#26221E] placeholder:text-[#665D53] outline-none w-full transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inquiry-note" className="sr-only">
                  Utfordring eller mål (valgfritt)
                </label>
                <textarea
                  id="inquiry-note"
                  rows={3}
                  value={inquiryNote}
                  onChange={(e) => setInquiryNote(e.target.value)}
                  placeholder="Kort om hva dere vil løse – f.eks. produktfilm, workshop eller arbeidsflyt (valgfritt)"
                  className="bg-[#FAF7F2] sm:bg-[#FAF7F2] border border-[#E6DFD3] focus:border-[#4E6E58] rounded-2xl px-4 py-3 text-sm text-[#26221E] placeholder:text-[#665D53] outline-none w-full transition-colors resize-none"
                />
              </div>

              <div className="space-y-2">
                <a
                  href={buildMailtoLink()}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#4E6E58] hover:bg-[#3F5B48] text-[#FFFDF9] rounded-full py-3.5 px-6 text-sm font-semibold min-h-[48px] transition-colors"
                >
                  <span>Send forespørsel (20-min KI-prat) →</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyInquiry}
                  className="w-full text-center text-xs font-medium text-[#5C544B] hover:text-[#26221E] py-1.5 transition-colors"
                >
                  Åpner ikke e-postklienten seg? Kopier ferdig forespørsel og e-post
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ======================== FOOTER ======================== */}
      <footer className="border-t border-[#E6DFD3] mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#665D53]">
          <div className="flex flex-wrap items-center gap-5">
            <a href="#showcase" className="hover:text-[#26221E] transition-colors">
              Prosjekter
            </a>
            <a href="#lab" className="hover:text-[#26221E] transition-colors">
              Lab
            </a>
            <a href="#tjenester" className="hover:text-[#26221E] transition-colors">
              Tjenester
            </a>
            <a href="#faq" className="hover:text-[#26221E] transition-colors">
              FAQ
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="hover:text-[#26221E] transition-colors font-medium text-[#5C544B]"
            >
              Kopier e-post
            </button>
          </div>
          <span>© 2026 Ali Anjum · aiali.no</span>
        </div>
      </footer>

      {/* ======================== FLOATING EMAIL TOAST ======================== */}
      {emailCopied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-4 z-50 max-w-[calc(100vw-2rem)] bg-[#FFFDF9] border border-[#C9DEC9] rounded-2xl px-4 py-3 shadow-floating flex items-center gap-3 text-sm text-[#26221E]"
        >
          <span className="h-2 w-2 rounded-full bg-[#4E6E58] shrink-0" />
          <span>{toastMessage}</span>
          <a
            href="mailto:imran.jobb@gmail.com"
            className="font-semibold text-[#36513F] whitespace-nowrap hover:underline"
          >
            Åpne e-post ↗
          </a>
          <button
            type="button"
            onClick={() => setEmailCopied(false)}
            aria-label="Lukk varsel"
            className="p-1 text-[#665D53] hover:text-[#26221E] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <ProjectModal project={selectedProject} onClose={closeProject} />
    </div>
  );
}

export default App;
