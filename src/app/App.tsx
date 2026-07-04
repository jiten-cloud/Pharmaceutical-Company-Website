import { useState, useEffect } from "react";
import {
  Menu, X, ArrowRight, ChevronRight,
  Microscope, Shield, Factory, Globe,
  Users, Briefcase, Leaf,
  Phone, Mail, MapPin, Award, Check,
  FlaskConical, Atom, TrendingUp,
  Heart,
} from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "research", label: "Research" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "quality", label: "Quality" },
  { id: "services", label: "Services" },
  { id: "careers", label: "Careers" },
  { id: "news", label: "News" },
  { id: "csr", label: "Sustainability" },
  { id: "contact", label: "Contact" },
];

function SectionTag({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="font-mono text-xs text-accent tracking-widest">{number}</span>
      <div className="h-px w-8 bg-accent" />
      <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">{label}</span>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">

      {/* ─── NAVIGATION ─── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-sm border-b border-border"
          : "bg-primary/80 backdrop-blur-sm"
      }`}>
        <div className="max-w-screen-xl mx-auto px-6 flex items-center justify-between h-16">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 bg-accent flex items-center justify-center">
              <Atom className="w-4 h-4 text-white" />
            </div>
            <span className={`font-display font-bold text-lg tracking-tight transition-colors ${scrolled ? "text-foreground" : "text-white"}`}>
              Alisha<span className="text-accent">Pharma</span>
            </span>
          </button>

          <div className="hidden xl:flex items-center gap-0.5">
            {NAV_LINKS.slice(1, -1).map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded transition-colors whitespace-nowrap ${
                  activeSection === link.id
                    ? "text-accent"
                    : scrolled
                    ? "text-foreground/65 hover:text-foreground"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo("contact")}
              className={`hidden xl:flex items-center gap-2 text-sm font-semibold px-4 py-2 transition-colors ${
                scrolled
                  ? "bg-primary text-white hover:bg-primary/90"
                  : "bg-accent text-white hover:bg-accent/90"
              }`}
            >
              Contact Us
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`xl:hidden p-2 transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-border shadow-lg">
            <div className="max-w-screen-xl mx-auto px-6 py-4 grid grid-cols-2 gap-1">
              {NAV_LINKS.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`text-left px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? "text-accent"
                      : "text-foreground hover:text-accent"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main>

        {/* ─── 1. HOME / HERO ─── */}
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-primary">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1920&h=1080&fit=crop&auto=format"
              alt="Advanced pharmaceutical research laboratory"
              className="w-full h-full object-cover opacity-30"
            />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                backgroundSize: "80px 80px",
              }}
            />
          </div>

          <div className="relative max-w-screen-xl mx-auto px-6 pt-28 pb-20 w-full">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-12 bg-accent" />
                <span className="font-mono text-xs text-accent/80 tracking-widest uppercase">Est. 2024 · A New Vision for Global Health</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.04] mb-6 tracking-tight">
                Advancing<br />
                Human Health<br />
                <span className="text-accent">Through Science</span>
              </h1>
              <p className="text-white/65 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
                Alisha Pharmaceuticals is a global leader in the discovery, development, and
                manufacturing of innovative medicines that improve lives across 60+ countries.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollTo("products")}
                  className="flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 hover:bg-accent/90 transition-colors"
                >
                  Explore Our Products <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollTo("research")}
                  className="flex items-center gap-2 border border-white/25 text-white font-medium px-6 py-3 hover:bg-white/10 transition-colors"
                >
                  Our Research Pipeline
                </button>
              </div>
            </div>

            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
              {[
                { value: "60+", label: "Countries Served" },
                { value: "12,400", label: "Global Employees" },
                { value: "340+", label: "Products Portfolio" },
                { value: "$2.8B", label: "Annual Revenue" },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="font-display text-3xl md:text-4xl font-bold text-accent">{stat.value}</div>
                  <div className="text-white/50 text-sm mt-1 font-mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 2. ABOUT US ─── */}
        <section id="about" className="py-24 bg-background">
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <SectionTag number="01" label="About Us" />
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                  A New Era of<br />Scientific Excellence
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-5">
                  Founded in 2024, Alisha Pharmaceuticals was built from day one to challenge the status quo.
                  Born from a team of seasoned pharmaceutical scientists and industry leaders, we are
                  on a mission to accelerate access to safe, effective, and affordable medicines worldwide.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  We operate across the full pharmaceutical value chain — from drug discovery through clinical
                  development, regulatory approval, manufacturing, and global distribution. Though newly
                  launched, our founding team brings 200+ combined years of industry expertise and a clear
                  mandate: put patients first, always.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Award, text: "200+ Patents Held" },
                    { icon: Globe, text: "60+ Countries" },
                    { icon: FlaskConical, text: "18 Active Clinical Trials" },
                    { icon: Factory, text: "7 Manufacturing Sites" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3 p-3 border border-border">
                      <Icon className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="text-sm font-medium text-foreground">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&h=620&fit=crop&auto=format"
                  alt="Alisha Pharmaceuticals research team"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 hidden lg:block">
                  <div className="font-display text-5xl font-bold text-accent leading-none">2024</div>
                  <div className="text-xs text-white/70 mt-2 font-mono uppercase tracking-widest">Founded<br />Basel, CH</div>
                </div>
              </div>
            </div>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-px bg-border">
              {[
                {
                  icon: Heart,
                  title: "Patient-First",
                  desc: "Every decision we make begins with the patient. We measure our success by the lives we improve.",
                },
                {
                  icon: Microscope,
                  title: "Scientific Rigor",
                  desc: "We uphold the highest standards of scientific integrity in every experiment, trial, and submission.",
                },
                {
                  icon: Shield,
                  title: "Quality & Safety",
                  desc: "Our quality systems exceed regulatory requirements — because patients deserve nothing less.",
                },
                {
                  icon: Globe,
                  title: "Global Equity",
                  desc: "We are committed to expanding access to essential medicines in underserved markets worldwide.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-background p-8 hover:bg-secondary transition-colors group">
                  <Icon className="w-7 h-7 text-accent mb-4" />
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 3. PRODUCTS ─── */}
        <section id="products" className="py-24 bg-secondary/50">
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <SectionTag number="02" label="Our Products" />
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  340+ Products Across<br />6 Therapeutic Areas
                </h2>
              </div>
              <p className="text-muted-foreground md:max-w-xs text-sm leading-relaxed">
                A diversified portfolio spanning life-critical categories, with 18 new molecular entities
                in active development.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
              {[
                {
                  area: "Cardiovascular",
                  count: "68 products",
                  desc: "Antihypertensives, statins, anticoagulants, and heart failure therapies for primary and secondary prevention.",
                  flagship: "Cardivex® (atorvastatin 40 mg)",
                  dot: "bg-red-400",
                },
                {
                  area: "Oncology",
                  count: "42 products",
                  desc: "Targeted therapies, immunomodulators, and supportive care agents across solid tumors and haematology.",
                  flagship: "OncaClear® (pembrolizumab biosimilar)",
                  dot: "bg-purple-400",
                },
                {
                  area: "Neurology",
                  count: "55 products",
                  desc: "CNS disorders, epilepsy, Parkinson's disease, migraine management, and multiple sclerosis.",
                  flagship: "NeuroShield® (levetiracetam XR 1000 mg)",
                  dot: "bg-blue-400",
                },
                {
                  area: "Respiratory",
                  count: "48 products",
                  desc: "Asthma, COPD, pulmonary fibrosis, and respiratory syncytial virus (RSV) treatments.",
                  flagship: "RespiFlow® (budesonide/formoterol inhaler)",
                  dot: "bg-teal-400",
                },
                {
                  area: "Infectious Disease",
                  count: "72 products",
                  desc: "Broad-spectrum antibiotics, antivirals, antifungals, and WHO-essential vaccines.",
                  flagship: "InfectoGuard® (meropenem 1 g IV)",
                  dot: "bg-orange-400",
                },
                {
                  area: "Pediatrics",
                  count: "55 products",
                  desc: "Age-appropriate formulations designed and validated for children from birth through 17 years.",
                  flagship: "PediaRx® (amoxicillin oral suspension)",
                  dot: "bg-green-400",
                },
              ].map(product => (
                <div key={product.area} className="bg-card p-8 group hover:shadow-md transition-all cursor-pointer">
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-2 h-2 rounded-full ${product.dot}`} />
                    <span className="font-mono text-xs text-muted-foreground">{product.count}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-3">{product.area}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{product.desc}</p>
                  <div className="pt-4 border-t border-border">
                    <div className="text-xs text-muted-foreground font-mono mb-1 uppercase tracking-widest">Flagship</div>
                    <div className="text-sm font-medium text-foreground">{product.flagship}</div>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    View Full Portfolio <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 4. RESEARCH & INNOVATION ─── */}
        <section id="research" className="py-24 bg-primary text-white overflow-hidden">
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <SectionTag number="03" label="Research & Innovation" />
                <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
                  Pioneering Tomorrow's<br />
                  <span className="text-accent">Medicines Today</span>
                </h2>
                <p className="text-white/65 leading-relaxed mb-8">
                  We invest 18% of annual revenue — approximately $504 million — into R&D. Our research
                  spans computational biology, CRISPR-based therapeutics, RNA medicines, and precision
                  oncology. We operate four dedicated research centres across Switzerland, the United
                  States, Japan, and Singapore.
                </p>
                <div className="space-y-3 mb-10">
                  {[
                    "AI-assisted drug discovery platform launched Q1 2022",
                    "Strategic partnership with MIT on bioelectronic medicine",
                    "MPX-2241: 67% objective response rate in Phase III ARROW trial",
                    "First-in-class PROTAC molecule entering Phase I (Q3 2024)",
                    "Novel mRNA vaccine platform licensed from BioVista AG",
                  ].map(item => (
                    <div key={item} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-white/75 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: "18", label: "Active Trials" },
                    { value: "$504M", label: "R&D Investment" },
                    { value: "840+", label: "Scientists" },
                  ].map(s => (
                    <div key={s.label} className="bg-white/5 border border-white/10 p-4 text-center">
                      <div className="font-display text-2xl font-bold text-accent">{s.value}</div>
                      <div className="font-mono text-xs text-white/45 mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="bg-white/5 border border-white/10 p-6">
                  <div className="font-mono text-xs text-white/40 uppercase tracking-widest mb-6">
                    Clinical Pipeline — Q2 2024
                  </div>
                  {[
                    { compound: "MPX-2241", indication: "Non-small cell lung cancer", phase: "Phase III", progress: 85, phaseColor: "text-accent border-accent/50" },
                    { compound: "MPX-1874", indication: "Alzheimer's disease (early-onset)", phase: "Phase II", progress: 55, phaseColor: "text-blue-400 border-blue-400/50" },
                    { compound: "MPX-3309", indication: "Ulcerative colitis", phase: "Phase II", progress: 48, phaseColor: "text-blue-400 border-blue-400/50" },
                    { compound: "MPX-0912", indication: "Pulmonary arterial hypertension", phase: "Phase I", progress: 25, phaseColor: "text-purple-400 border-purple-400/50" },
                    { compound: "MPX-4401", indication: "KRAS G12C solid tumors", phase: "Phase I", progress: 18, phaseColor: "text-purple-400 border-purple-400/50" },
                    { compound: "MPX-5520", indication: "Type 2 diabetes (novel MOA)", phase: "Preclinical", progress: 8, phaseColor: "text-white/40 border-white/20" },
                  ].map(({ compound, indication, phase, progress, phaseColor }) => (
                    <div key={compound} className="mb-5 last:mb-0">
                      <div className="flex justify-between items-baseline mb-1.5">
                        <div className="flex items-baseline gap-2 min-w-0">
                          <span className="font-mono text-sm font-medium text-white flex-shrink-0">{compound}</span>
                          <span className="text-white/40 text-xs truncate">{indication}</span>
                        </div>
                        <span className={`font-mono text-xs px-2 py-0.5 border flex-shrink-0 ml-2 ${phaseColor}`}>{phase}</span>
                      </div>
                      <div className="h-1 bg-white/8 rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 5. MANUFACTURING ─── */}
        <section id="manufacturing" className="py-24 bg-background">
          <div className="max-w-screen-xl mx-auto px-6">
            <SectionTag number="04" label="Manufacturing" />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
                World-Class Manufacturing<br />at Global Scale
              </h2>
              <p className="text-muted-foreground md:max-w-xs text-sm leading-relaxed">
                Seven FDA-approved, EU-GMP certified facilities across four continents, producing over
                18 billion doses annually.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-14">
              {[
                {
                  site: "Basel — Switzerland",
                  type: "API Manufacturing",
                  capacity: "2,400 tonnes / year",
                  certified: ["FDA", "EMA", "WHO"],
                  img: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=600&h=400&fit=crop&auto=format",
                },
                {
                  site: "Hyderabad — India",
                  type: "Solid Dose / Generics",
                  capacity: "8.2 B tablets / year",
                  certified: ["FDA", "EMA", "TGA"],
                  img: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&h=400&fit=crop&auto=format",
                },
                {
                  site: "São Paulo — Brazil",
                  type: "Injectable / Sterile",
                  capacity: "320 M vials / year",
                  certified: ["FDA", "ANVISA", "WHO"],
                  img: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=400&fit=crop&auto=format",
                },
              ].map(facility => (
                <div key={facility.site} className="border border-border overflow-hidden group">
                  <div className="relative h-52 overflow-hidden bg-secondary">
                    <img
                      src={facility.img}
                      alt={`${facility.site} manufacturing facility`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-primary/35" />
                  </div>
                  <div className="p-6">
                    <div className="font-mono text-xs text-accent tracking-widest uppercase mb-1">{facility.type}</div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">{facility.site}</h3>
                    <div className="text-muted-foreground text-sm mb-4 font-mono">{facility.capacity}</div>
                    <div className="flex gap-2">
                      {facility.certified.map(cert => (
                        <span key={cert} className="font-mono text-xs bg-accent/10 text-accent px-2 py-0.5">{cert}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-border">
              {[
                { value: "18B+", label: "Doses Per Year" },
                { value: "7", label: "Global Facilities" },
                { value: "99.8%", label: "Batch Success Rate" },
                { value: "0", label: "FDA Warning Letters (5 yrs)" },
              ].map(s => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-bold text-primary">{s.value}</div>
                  <div className="text-muted-foreground text-sm mt-1 font-mono">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 6. QUALITY ASSURANCE ─── */}
        <section id="quality" className="py-24 bg-secondary/50">
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <SectionTag number="05" label="Quality Assurance" />
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                  Quality Is<br />Non-Negotiable
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-5">
                  Our Quality Management System (QMS) is the backbone of everything we do. We operate
                  under current Good Manufacturing Practice (cGMP) guidelines and hold multiple
                  international certifications that affirm our commitment to excellence.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Every batch undergoes rigorous analytical testing — HPLC, dissolution, sterility, and
                  stability — before release. Our pharmacovigilance team monitors product safety
                  post-market across all geographies in real time.
                </p>
                <div className="space-y-3">
                  {[
                    "21 CFR Part 11 compliant electronic batch records",
                    "EU Annex 11 validated computerised systems",
                    "ICH Q10 Pharmaceutical Quality System implemented",
                    "Annual product quality reviews for all marketed products",
                    "Global pharmacovigilance and ICSR reporting (≤15-day SLAs)",
                    "Risk-based supplier qualification and audit programme",
                  ].map(item => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-foreground text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { cert: "ISO 9001:2015", body: "Quality Management System", year: "2003" },
                    { cert: "ISO 14001:2015", body: "Environmental Management", year: "2010" },
                    { cert: "ISO 45001:2018", body: "Occupational Health & Safety", year: "2019" },
                    { cert: "ICH Q7 GMP", body: "Active Pharmaceutical Ingredients", year: "2001" },
                    { cert: "EU GMP Annex 1", body: "Sterile Manufacturing", year: "2006" },
                    { cert: "WHO Prequalification", body: "Essential Medicines Distribution", year: "2008" },
                  ].map(({ cert, body, year }) => (
                    <div key={cert} className="bg-card border border-border p-4">
                      <div className="flex items-start justify-between mb-2">
                        <Award className="w-4 h-4 text-accent" />
                        <span className="font-mono text-xs text-muted-foreground">Since {year}</span>
                      </div>
                      <div className="font-mono text-sm font-medium text-foreground">{cert}</div>
                      <div className="text-muted-foreground text-xs mt-0.5">{body}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-primary text-white p-6">
                  <div className="font-mono text-xs text-accent/70 uppercase tracking-widest mb-3">
                    Last FDA Inspection Result
                  </div>
                  <div className="font-display text-3xl font-bold mb-2">No Action Indicated</div>
                  <div className="text-white/55 text-sm leading-relaxed">
                    Basel & Hyderabad facilities, November 2023. Zero observations across 12
                    systems reviewed over 8 days of inspection.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 7. SERVICES ─── */}
        <section id="services" className="py-24 bg-background">
          <div className="max-w-screen-xl mx-auto px-6">
            <SectionTag number="06" label="Services" />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
                End-to-End Pharmaceutical<br />Services for Partners
              </h2>
              <button
                onClick={() => scrollTo("contact")}
                className="flex items-center gap-2 text-accent font-medium text-sm self-start md:self-auto"
              >
                Request a Partnership <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
              {[
                {
                  icon: Factory,
                  title: "Contract Manufacturing",
                  desc: "GMP-compliant manufacturing for APIs, solid dosage, sterile injectables, and biologics. Flexible batch sizes from clinical to commercial scale.",
                },
                {
                  icon: Microscope,
                  title: "Contract Research (CRO)",
                  desc: "Full-service clinical research from IND-enabling studies through Phase III, including regulatory strategy and biostatistics.",
                },
                {
                  icon: Globe,
                  title: "Regulatory Affairs",
                  desc: "NDA/ANDA, EU CTD, WHO PQ filings, and post-approval change management across 60+ regulatory agencies.",
                },
                {
                  icon: TrendingUp,
                  title: "Technology Licensing",
                  desc: "License our proprietary platforms: oral films, nanosuspensions, and extended-release pellet systems.",
                },
                {
                  icon: Briefcase,
                  title: "Distribution & Logistics",
                  desc: "Cold-chain and ambient distribution across 60+ countries. GDP-compliant warehousing and track-and-trace serialisation.",
                },
                {
                  icon: Shield,
                  title: "Pharmacovigilance",
                  desc: "Signal detection, ICSR processing, PSUR/PBRER authoring, and REMS programme management.",
                },
                {
                  icon: Users,
                  title: "GMP Training & Audits",
                  desc: "Internal and supplier audits, quality system gap assessments, and regulatory inspection readiness programmes.",
                },
                {
                  icon: FlaskConical,
                  title: "Analytical Testing",
                  desc: "ICH-validated methods for stability studies, impurity profiling, dissolution testing, and bioanalytical assay development.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-card p-7 group hover:bg-accent/5 transition-colors cursor-pointer">
                  <Icon className="w-6 h-6 text-accent mb-4" />
                  <h3 className="font-display font-semibold text-foreground mb-2">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 8. CAREERS ─── */}
        <section id="careers" className="py-24 bg-secondary/50">
          <div className="max-w-screen-xl mx-auto px-6">
            <SectionTag number="07" label="Careers" />
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                  Build a Career<br />That Matters
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  At Alisha, we believe the best science comes from diverse, empowered teams. We offer
                  competitive compensation, meaningful work, and a culture built on trust, inclusion, and
                  continuous learning.
                </p>
                <div className="grid grid-cols-2 gap-2.5 mb-8">
                  {[
                    "Competitive salary + equity",
                    "4 weeks PTO + company holidays",
                    "Comprehensive health & dental",
                    "Education reimbursement ($10k/yr)",
                    "Flexible hybrid work policy",
                    "Global mobility opportunities",
                  ].map(benefit => (
                    <div key={benefit} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                      {benefit}
                    </div>
                  ))}
                </div>
                <div className="relative h-56 overflow-hidden bg-secondary">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop&auto=format"
                    alt="Alisha team collaborating in a modern research environment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">
                  Featured Openings — 47 Roles
                </div>
                <div className="space-y-2">
                  {[
                    { title: "Principal Scientist, Oncology Drug Discovery", location: "Basel, Switzerland", dept: "R&D" },
                    { title: "Director, Regulatory Affairs (US)", location: "New Jersey, USA", dept: "Regulatory" },
                    { title: "Senior QA Specialist, Sterile Manufacturing", location: "Hyderabad, India", dept: "Quality" },
                    { title: "Clinical Operations Manager", location: "London, UK · Hybrid", dept: "Clinical" },
                    { title: "Biostatistician II", location: "Remote (US / EU)", dept: "Biostatistics" },
                    { title: "Supply Chain Analyst, APAC", location: "Singapore", dept: "Operations" },
                  ].map(job => (
                    <div
                      key={job.title}
                      className="bg-card border border-border p-4 flex items-center justify-between gap-4 group hover:border-accent/40 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-foreground text-sm group-hover:text-accent transition-colors">{job.title}</div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="font-mono text-xs text-muted-foreground">{job.location}</span>
                          <span className="font-mono text-xs bg-secondary text-muted-foreground px-2 py-0.5">{job.dept}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full border border-border py-3 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors">
                  View All 47 Open Roles →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 9. NEWS & MEDIA ─── */}
        <section id="news" className="py-24 bg-background">
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="flex items-end justify-between mb-14">
              <div>
                <SectionTag number="08" label="News & Media" />
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Latest from Alisha
                </h2>
              </div>
              <button className="hidden md:flex items-center gap-2 text-accent font-medium text-sm">
                All News <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  tag: "Clinical Trial",
                  date: "Jun 18, 2024",
                  title: "MPX-2241 Achieves Primary Endpoint in Phase III ARROW Trial",
                  excerpt: "Our lead oncology candidate demonstrated statistically significant improvement in progression-free survival versus standard of care across 847 patients.",
                  img: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&h=400&fit=crop&auto=format",
                },
                {
                  tag: "Partnership",
                  date: "May 30, 2024",
                  title: "Alisha Signs Strategic Alliance with GenomeFirst for CRISPR Therapeutics",
                  excerpt: "The multi-year collaboration will co-develop next-generation gene editing therapies targeting rare metabolic and haematologic disorders.",
                  img: "https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=600&h=400&fit=crop&auto=format",
                },
                {
                  tag: "Manufacturing",
                  date: "May 12, 2024",
                  title: "New Hyderabad API Facility Receives US FDA Approval",
                  excerpt: "The 120,000 sq. ft. greenfield facility expands our solid-state chemistry capabilities with zero critical or major observations.",
                  img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop&auto=format",
                },
                {
                  tag: "Sustainability",
                  date: "Apr 28, 2024",
                  title: "Alisha Achieves Carbon Neutral Status at Basel Headquarters",
                  excerpt: "Backed by a 100% renewable energy procurement agreement and $12 M in efficiency upgrades, our Swiss campus reaches net-zero Scope 1 and 2 emissions.",
                  img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=400&fit=crop&auto=format",
                },
              ].map(news => (
                <article key={news.title} className="group cursor-pointer">
                  <div className="relative h-48 overflow-hidden bg-secondary mb-4">
                    <img
                      src={news.img}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white font-mono text-xs text-accent px-2 py-1 uppercase tracking-wider">
                      {news.tag}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground mb-2">{news.date}</div>
                  <h3 className="font-display font-semibold text-foreground leading-snug mb-2 group-hover:text-accent transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{news.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 10. CSR & SUSTAINABILITY ─── */}
        <section id="csr" className="py-24 bg-[#072A1A] text-white relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop&auto=format"
              alt=""
              className="w-full h-full object-cover opacity-20"
              aria-hidden="true"
            />
          </div>
          <div className="relative max-w-screen-xl mx-auto px-6">
            <SectionTag number="09" label="CSR & Sustainability" />
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
                  Committed to a<br />
                  <span className="text-[#52D07A]">Healthier Planet</span>
                </h2>
                <p className="text-white/65 leading-relaxed mb-8">
                  We believe improving human health and protecting the planet are inseparable goals.
                  Our 2030 ESG roadmap sets science-based targets across carbon reduction, water
                  stewardship, supply chain transparency, and health access initiatives.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { target: "Net Zero by 2035", progress: 38, label: "38% Scope 1+2 reduction" },
                    { target: "50% Renewable Energy", progress: 62, label: "Currently 62%" },
                    { target: "Zero Waste to Landfill", progress: 71, label: "71% of sites achieved" },
                    { target: "2M Patients Reached", progress: 54, label: "Access programmes" },
                  ].map(({ target, progress, label }) => (
                    <div key={target} className="bg-white/5 border border-white/10 p-4">
                      <div className="font-mono text-xs text-[#52D07A] mb-2 uppercase tracking-widest">{target}</div>
                      <div className="h-1 bg-white/10 rounded-full mb-2 overflow-hidden">
                        <div className="h-full bg-[#52D07A] rounded-full" style={{ width: `${progress}%` }} />
                      </div>
                      <div className="text-white/45 text-xs font-mono">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    icon: Leaf,
                    title: "Environmental Stewardship",
                    items: [
                      "38% reduction in Scope 1+2 emissions vs. 2019 baseline",
                      "Water recycling at 91% efficiency across Hyderabad plant",
                      "Zero single-use plastics in all laboratory operations by 2025",
                    ],
                  },
                  {
                    icon: Heart,
                    title: "Access to Medicine",
                    items: [
                      "1.1 M antibiotic courses donated to WHO emergency response",
                      "Tiered pricing in 40 low- and middle-income countries",
                      "Mobile health clinics serving 320,000 patients in Sub-Saharan Africa",
                    ],
                  },
                  {
                    icon: Users,
                    title: "Social Impact & Governance",
                    items: [
                      "42% women in senior leadership — target 50% by 2026",
                      "Zero-tolerance human rights audit programme across supply chain",
                      "$18 M invested in STEM education near our global sites",
                    ],
                  },
                ].map(({ icon: Icon, title, items }) => (
                  <div key={title} className="bg-white/5 border border-white/10 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-5 h-5 text-[#52D07A]" />
                      <span className="font-display font-semibold text-white">{title}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {items.map(item => (
                        <li key={item} className="text-white/55 text-sm flex items-start gap-2">
                          <span className="text-[#52D07A] flex-shrink-0 mt-0.5">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── 11. CONTACT US ─── */}
        <section id="contact" className="py-24 bg-background">
          <div className="max-w-screen-xl mx-auto px-6">
            <SectionTag number="10" label="Contact Us" />
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                  Let's Start<br />a Conversation
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Whether you're a healthcare provider, potential partner, investor, or patient, we'd
                  love to hear from you. Our team typically responds within one business day.
                </p>
                <div className="space-y-5 mb-10">
                  {[
                    {
                      icon: MapPin,
                      label: "Headquarters",
                      value: "Alisha Pharmaceuticals Pvt. Ltd.\nRheingasse 14, 4058 Basel\nSwitzerland",
                    },
                    {
                      icon: Mail,
                      label: "Email",
                      value: "info@alishapharma.com\npartnerships@alishapharma.com",
                    },
                    {
                      icon: Phone,
                      label: "Phone",
                      value: "+41 61 228 4400\n+41 61 228 4401 (Medical Affairs)",
                    },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex gap-4">
                      <div className="w-9 h-9 bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">{label}</div>
                        <div className="text-foreground text-sm whitespace-pre-line leading-relaxed">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-6">
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Other Offices</div>
                  <div className="grid grid-cols-2 gap-2">
                    {["New Jersey, USA", "London, UK", "Hyderabad, India", "Singapore", "São Paulo, Brazil", "Tokyo, Japan"].map(city => (
                      <div key={city} className="flex items-center gap-2 text-sm text-foreground">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        {city}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                {submitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-16 border border-border">
                    <div className="w-12 h-12 bg-accent flex items-center justify-center mb-4">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-foreground mb-2">Message Sent</h3>
                    <p className="text-muted-foreground text-sm">
                      Thank you for reaching out. A member of our team will respond within one business day.
                    </p>
                  </div>
                ) : (
                  <form
                    className="space-y-4"
                    onSubmit={e => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Dr. Sarah Chen"
                          className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                          value={formData.name}
                          onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="sarah@hospital.org"
                          className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                          value={formData.email}
                          onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-2">
                        Organization
                      </label>
                      <input
                        type="text"
                        placeholder="University Medical Center"
                        className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                        value={formData.company}
                        onChange={e => setFormData(p => ({ ...p, company: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-2">
                        Inquiry Type
                      </label>
                      <select className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors appearance-none">
                        <option>Medical / Scientific Inquiry</option>
                        <option>Partnership & Licensing</option>
                        <option>Contract Manufacturing</option>
                        <option>Investor Relations</option>
                        <option>Media & Press</option>
                        <option>Career Opportunities</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-2">
                        Message *
                      </label>
                      <textarea
                        rows={5}
                        required
                        placeholder="Please describe your inquiry in detail..."
                        className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                        value={formData.message}
                        onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-primary text-white font-semibold py-4 hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                    >
                      Send Message <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-muted-foreground text-xs text-center">
                      By submitting this form you agree to our Privacy Policy. We do not sell personal data.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ─── FOOTER ─── */}
      <footer className="bg-primary text-white pt-16 pb-8">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-14">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-accent flex items-center justify-center">
                  <Atom className="w-4 h-4 text-white" />
                </div>
                <span className="font-display font-bold text-lg">
                  Alisha<span className="text-accent">Pharma</span>
                </span>
              </div>
              <p className="text-white/45 text-xs leading-relaxed mb-4 max-w-xs">
                Advancing human health through science. Launched 2024, headquartered in Basel, Switzerland.
                Serving patients in 60+ countries.
              </p>
              <div className="flex gap-3">
                {["LinkedIn", "Twitter", "YouTube"].map(s => (
                  <a
                    key={s}
                    href="#"
                    className="font-mono text-xs text-white/40 hover:text-white transition-colors border border-white/10 px-2 py-1"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: "Company", links: ["About Us", "Leadership", "Our History", "Investor Relations", "Press & Media"] },
              { title: "Science", links: ["Products", "Research", "Clinical Pipeline", "Publications"] },
              { title: "Operations", links: ["Manufacturing", "Quality Assurance", "Services", "Supply Chain"] },
              { title: "Connect", links: ["Careers", "News", "Sustainability", "Contact Us"] },
            ].map(col => (
              <div key={col.title}>
                <div className="font-mono text-xs uppercase tracking-widest text-white/35 mb-4">{col.title}</div>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-white/55 text-sm hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/35 text-xs font-mono">
            <span>© 2024 Alisha Pharmaceuticals Pvt. Ltd. All rights reserved.</span>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
              <a href="#" className="hover:text-white transition-colors">Pharmacovigilance</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
