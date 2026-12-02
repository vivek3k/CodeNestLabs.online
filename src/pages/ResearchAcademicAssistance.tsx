import { useCallback, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Hammer,
  MessageSquareText,
  Search,
  SearchCheck,
  Send,
  Quote,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/research/Reveal";
import ResearchEnquiryForm from "@/components/research/ResearchEnquiryForm";
import WhatsAppIcon from "@/components/research/WhatsAppIcon";
import {
  IMAGES,
  SERVICE_INTERNSHIPS,
  SERVICE_TRAINING,
  audienceTags,
  audiences,
  internshipDomains,
  internshipFeatures,
  learningSteps,
  researchServices,
  trainingHighlights,
  trainingPrograms,
  testimonials,
  whyChoose,
} from "@/components/research/data";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { whatsappUrl } from "@/lib/contact";

const PAGE_TITLE = "Research & Academic Assistance | CodeNestLabs";
const PAGE_DESCRIPTION =
  "CodeNestLabs provides research assistance, academic project guidance, thesis support, AI and ML research guidance, technical internships and practical training programs for students and research scholars.";

const taglineIcons = [
  { word: "Research", icon: Search },
  { word: "Learn", icon: BookOpen },
  { word: "Build", icon: Hammer },
  { word: "Grow", icon: TrendingUp },
];

const WHATSAPP_MESSAGE = "Hello CodeNestLabs, I would like to know more about your Research & Academic Assistance services.";

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
};

/** Thin decorative backdrop shared by the hero, matching other CodeNestLabs page heroes. */
const GridBackdrop = () => (
  <>
    <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-primary/4 dark:opacity-[0.08]" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[400px] bg-primary/6 rounded-full blur-[100px] dark:opacity-[0.08]" />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(79,70,229,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.03)_1px,transparent_1px)] bg-[size:50px_50px] dark:opacity-[0.07]" />
  </>
);

const CheckItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2.5 text-sm">
    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
    <span className="text-foreground/80">{children}</span>
  </li>
);

const ResearchAcademicAssistance = () => {
  useDocumentMeta({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    canonicalUrl: "https://codenestlabs.in/research-academic-assistance",
  });

  const [presetService, setPresetService] = useState<{ value: string; nonce: number }>();

  const enquireAbout = useCallback((service: string) => {
    setPresetService({ value: service, nonce: Date.now() });
    scrollToId("enquiry");
  }, []);

  return (
    <main className="pt-16 bg-background page-enter overflow-x-clip">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section aria-labelledby="ra-hero-title" className="relative py-12 md:py-16 lg:py-20 overflow-hidden">
        <GridBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
            <span className="badge-primary mb-5 inline-flex">
              <GraduationCap className="w-3 h-3" />
              For Students &amp; Research Scholars
            </span>
            <h1
              id="ra-hero-title"
              className="text-4xl sm:text-5xl md:text-6xl font-display uppercase tracking-wider text-foreground mb-4 leading-[0.95]"
            >
              Research &amp; Academic
              <br />
              <span className="text-gradient glow-text">Assistance</span>
            </h1>
            <p className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-lg sm:text-xl font-semibold text-foreground/90 mb-5">
              {taglineIcons.map(({ word }, i) => (
                <span key={word} className="inline-flex items-center gap-3">
                  {word}.
                  {i < taglineIcons.length - 1 && <span className="w-1.5 h-1.5 rounded-full bg-primary/60" aria-hidden="true" />}
                </span>
              ))}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              Supporting students and research scholars through academic guidance, research assistance, technical
              internships and practical training. From research ideas to technical implementation and career-oriented
              learning, we help you move forward at every stage.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button size="lg" className="glow-box px-7" onClick={() => scrollToId("services")}>
                Explore Our Services <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-7 border-border/60 hover:border-primary/40"
                onClick={() => scrollToId("enquiry")}
              >
                Contact Us
              </Button>
            </div>

            <div className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-medium mb-3">Who we help</p>
              <ul className="flex flex-wrap gap-2 justify-center lg:justify-start" aria-label="Target audience">
                {audienceTags.map((tag) => (
                  <li key={tag} className="badge-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl aspect-[4/3]">
              <img
                src={IMAGES.hero}
                alt="Engineering students collaborating on laptops during a research and project session"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-transparent to-transparent mix-blend-multiply" />
            </div>

            {/* Floating journey card */}
            <div className="glass rounded-xl p-3 sm:p-4 absolute -bottom-6 left-3 right-3 sm:left-auto sm:right-[-0.75rem] sm:w-[22rem]">
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground font-medium mb-2.5">
                Your academic journey
              </p>
              <ol className="grid grid-cols-4 gap-2">
                {taglineIcons.map(({ word, icon: Icon }, i) => (
                  <li key={word} className="flex flex-col items-center gap-1.5 text-center">
                    <span className="relative w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span className="sr-only">Step {i + 1}:</span>
                    </span>
                    <span className="text-[11px] font-semibold text-foreground">{word}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. Research & Academic Support ───────────────────── */}
      <section id="services" aria-labelledby="ra-services-title" className="scroll-mt-20 pt-16 pb-14 md:pt-20 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="badge-primary mb-3 inline-flex">Research &amp; Academic Support</span>
            <h2 id="ra-services-title" className="section-title text-foreground mb-2">
              Guidance for Every Stage of Your Research
            </h2>
            <p className="section-subtitle mx-auto">
              Focused, practical assistance — from choosing a topic to publishing and presenting your work.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchServices.map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 80} as="article" className="h-full">
                <div className="group h-full tech-card overflow-hidden flex flex-col hover:-translate-y-1">
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                  </div>
                  <div className="relative px-5 pb-5 flex-1 flex flex-col">
                    <div className="-mt-6 mb-3 w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/25 ring-4 ring-card transition-transform duration-300 group-hover:scale-105">
                      <service.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-1.5">{service.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">{service.summary}</p>
                    <ul className="space-y-2">
                      {service.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="text-foreground/75">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Internships ───────────────────────────────────── */}
      <section id="internships" aria-labelledby="ra-internships-title" className="scroll-mt-20 py-14 md:py-20 bg-secondary/60 dark:bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-7 lg:order-2">
            <span className="badge-primary mb-4 inline-flex">Internships</span>
            <h2 id="ra-internships-title" className="section-title text-foreground mb-3">
              Gain Practical Experience Through Our Internship Programs
            </h2>
            <p className="section-subtitle max-w-2xl mb-7">
              Build your technical knowledge, work on practical assignments, explore real-world technologies and
              strengthen your professional skills through structured internship programs.
            </p>

            <h3 className="text-xs uppercase tracking-[0.14em] text-muted-foreground font-medium mb-3">Internship domains</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {internshipDomains.map(({ icon: Icon, name }) => (
                <li
                  key={name}
                  className="group flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2.5 transition-all duration-300 hover:border-primary/40 hover:-translate-y-0.5"
                >
                  <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-foreground leading-tight">{name}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="glow-box w-full sm:w-auto" onClick={() => enquireAbout(SERVICE_INTERNSHIPS)}>
              Explore Internship Opportunities <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:order-1" delay={100}>
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-lg aspect-[16/10] lg:aspect-[4/3]">
              <img
                src={IMAGES.internships}
                alt="Interns working together on laptops during a hands-on technical session"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
            </div>
            <div className="tech-card p-5 mt-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">What you'll gain</h3>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2.5">
                {internshipFeatures.map((f) => (
                  <CheckItem key={f}>{f}</CheckItem>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 3. Technical Training ────────────────────────────── */}
      <section id="training" aria-labelledby="ra-training-title" className="scroll-mt-20 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="badge-primary mb-3 inline-flex">Technical Training Programs</span>
            <h2 id="ra-training-title" className="section-title text-foreground mb-2">
              Learn Technology. Develop Skills. Build Your Future.
            </h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              We provide practical, technology-focused training programs designed to help students develop technical
              knowledge and gain confidence in applying their skills.
            </p>
          </Reveal>

          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
            {trainingPrograms.map(({ icon: Icon, name }, i) => (
              <Reveal as="li" key={name} delay={(i % 4) * 60}>
                <div className="group tech-card h-full p-4 sm:p-5 flex flex-col items-center text-center gap-3 hover:-translate-y-1">
                  <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xs sm:text-sm font-semibold text-foreground leading-snug">{name}</h3>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal>
            <div className="tech-card overflow-hidden grid md:grid-cols-5">
              <div className="relative md:col-span-2 h-48 md:h-auto">
                <img
                  src={IMAGES.training}
                  alt="Code editor showing a practical programming exercise from a training session"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-black/20 to-transparent" />
              </div>
              <div className="md:col-span-3 p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">How our training works</h3>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-7">
                  {trainingHighlights.map((h) => (
                    <CheckItem key={h}>{h}</CheckItem>
                  ))}
                </ul>
                <Button size="lg" className="glow-box w-full sm:w-auto" onClick={() => enquireAbout(SERVICE_TRAINING)}>
                  Enquire About Training <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 4. Hands-on Project Learning ─────────────────────── */}
      <section aria-labelledby="ra-steps-title" className="py-14 md:py-20 bg-secondary/60 dark:bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <span className="badge-primary mb-3 inline-flex">Hands-on Project Learning</span>
            <h2 id="ra-steps-title" className="section-title text-foreground mb-2">
              Learn by Building, Step by Step
            </h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              Practical projects turn concepts into real understanding. Here's how we guide you from first steps to
              confidently explaining your own implementation.
            </p>
          </Reveal>

          <div className="relative">
          {/* connectors */}
          <span aria-hidden="true" className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-px bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10" />
          <span aria-hidden="true" className="lg:hidden absolute top-2 bottom-2 left-7 w-px bg-gradient-to-b from-primary/10 via-primary/40 to-primary/10" />
          <ol className="relative grid gap-6 lg:grid-cols-6 lg:gap-4">

            {learningSteps.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 70} className="relative">
                <div className="group flex lg:flex-col items-start lg:items-center gap-4 lg:gap-3 lg:text-center">
                  <span className="relative z-10 w-14 h-14 flex-shrink-0 rounded-2xl bg-card border border-primary/30 text-primary flex items-center justify-center shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:-translate-y-0.5">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-[11px] font-semibold flex items-center justify-center ring-2 ring-background">
                      {i + 1}
                    </span>
                  </span>
                  <div className="pt-1 lg:pt-0">
                    <h3 className="text-sm font-semibold text-foreground mb-1">{title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* ── 5. Who Can Join ──────────────────────────────────── */}
      <section aria-labelledby="ra-audience-title" className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="badge-primary mb-3 inline-flex">Who Can Join Us?</span>
            <h2 id="ra-audience-title" className="section-title text-foreground mb-2">
              Built for Learners at Every Level
            </h2>
            <p className="section-subtitle mx-auto">
              Whether you're starting out or deep into your research, there's a way for us to help.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {audiences.map(({ icon: Icon, title, benefits }, i) => (
              <Reveal key={title} delay={i * 80} as="article" className="h-full">
                <div className="group tech-card h-full p-6 hover:-translate-y-1 relative overflow-hidden">
                  <span aria-hidden="true" className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-125" />
                  <span className="relative w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <h3 className="relative text-base font-semibold text-foreground mb-3">{title}</h3>
                  <ul className="relative space-y-2">
                    {benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-foreground/75">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Why Choose ────────────────────────────────────── */}
      <section aria-labelledby="ra-why-title" className="py-14 md:py-20 bg-secondary/60 dark:bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="badge-primary mb-3 inline-flex">Why CodeNestLabs</span>
            <h2 id="ra-why-title" className="section-title text-foreground mb-2">
              Why Choose CodeNestLabs?
            </h2>
            <p className="section-subtitle mx-auto">
              Practical, personalised support from a team that builds technology every day.
            </p>
          </Reveal>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChoose.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={(i % 4) * 60}>
                <div className="group tech-card h-full p-5 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-1 leading-snug">{title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────── */}
      <section id="testimonials" aria-labelledby="ra-testimonials-title" className="scroll-mt-20 py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="badge-primary mb-3 inline-flex">
              <Quote className="w-3 h-3" />
              Testimonials
            </span>
            <h2 id="ra-testimonials-title" className="section-title text-foreground mb-2">
              What Our Scholars Say
            </h2>
            <p className="section-subtitle mx-auto">
              Feedback from students and research scholars we've supported.
            </p>
          </Reveal>

          <div className="md:columns-2 gap-5">
            {testimonials.map(({ name, designation, quote }, i) => (
              <Reveal key={name} delay={(i % 2) * 80} className="break-inside-avoid mb-5">
                <figure className="tech-card p-6 sm:p-7">
                  <Quote className="w-7 h-7 text-primary/25 mb-3" aria-hidden="true" />
                  <blockquote className="space-y-3 text-sm text-foreground/80 leading-relaxed">
                    {quote.map((para) => (
                      <p key={para.slice(0, 24)}>{para}</p>
                    ))}
                  </blockquote>
                  <figcaption className="flex items-center gap-3 mt-5 pt-5 border-t border-border">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center flex-shrink-0"
                    >
                      {name
                        .split(" ")
                        .filter((w) => !w.endsWith("."))
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{name}</p>
                      {designation && <p className="text-xs text-muted-foreground">{designation}</p>}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Enquiry ───────────────────────────────────────── */}
      <section id="enquiry" aria-labelledby="ra-enquiry-title" className="scroll-mt-20 py-14 md:py-20 bg-secondary/60 dark:bg-muted/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-2 lg:sticky lg:top-24">
            <span className="badge-primary mb-4 inline-flex">
              <MessageSquareText className="w-3 h-3" />
              Enquiry
            </span>
            <h2 id="ra-enquiry-title" className="section-title text-foreground mb-3">
              Tell Us What You Need
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-7">
              Share a few details about your project, research, internship or training requirement and our team will
              get back to you to discuss how we can help.
            </p>

            <h3 className="text-xs uppercase tracking-[0.14em] text-muted-foreground font-medium mb-4">What happens next</h3>
            <ol className="space-y-4 mb-8">
              {[
                { icon: Send, title: "Submit your enquiry", text: "Fill in the form with your requirements." },
                { icon: SearchCheck, title: "We review your needs", text: "Our team looks at your domain and goals." },
                { icon: MessageSquareText, title: "We get in touch", text: "We contact you by email or WhatsApp." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{title}</p>
                    <p className="text-xs text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="tech-card p-5">
              <p className="text-sm font-semibold text-foreground mb-1">Prefer a quick chat?</p>
              <p className="text-xs text-muted-foreground mb-4">Message our team directly on WhatsApp.</p>
              <Button asChild className="w-full bg-[#25D366] hover:bg-[#1ebe5b] text-white">
                <a href={whatsappUrl(WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={100}>
            <ResearchEnquiryForm presetService={presetService} />
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default ResearchAcademicAssistance;
