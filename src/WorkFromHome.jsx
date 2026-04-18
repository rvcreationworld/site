import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import proofImage1 from "./assets/payment-proof-1.jpeg";
import proofImage2 from "./assets/payment-proof-2.jpeg";
import {
  ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Clock,
  GraduationCap, Heart, Home, Laptop, Shield,
  Sparkles, TrendingUp, Users, Zap, BookOpen, Globe,
  Briefcase, UserCheck, Timer, BadgeCheck, Menu, X,
  IndianRupee, Send, Lock, Smartphone, Target, Rocket, Layers
} from "lucide-react";

const TG = "https://t.me/Shruti2622";

/* ─── data arrays ─── */
const trustStrip = [
  { icon: Shield, t: "Free to Join" },
  { icon: Lock, t: "No Hidden Charges" },
  { icon: BookOpen, t: "Beginner Friendly" },
  { icon: Clock, t: "Flexible Schedule" },
  { icon: Send, t: "Telegram Support" },
  { icon: Zap, t: "Fast Onboarding" },
];

const features = [
  { icon: Shield, title: "No Investment Required", desc: "Join completely free — no fees, no deposits, no hidden costs at any stage." },
  { icon: IndianRupee, title: "Earn ₹300–₹1000 Per Referral", desc: "Each successful referral earns you a reward. The more you refer, the more you earn." },
  { icon: Globe, title: "Work Anytime, Anywhere", desc: "No fixed hours. Work from your phone or laptop, from any location that suits you." },
  { icon: GraduationCap, title: "Full Training & Support", desc: "Step-by-step guidance and mentorship to help you get started from day one." },
  { icon: Sparkles, title: "Beginner-Friendly System", desc: "Designed for people with zero experience. Simple process, clear instructions." },
  { icon: TrendingUp, title: "Unlimited Earning Potential", desc: "No cap on referrals. Your effort determines your earning — grow at your pace." },
];

const extraValue = [
  { icon: CheckCircle2, t: "Simple and transparent process" },
  { icon: Zap, t: "Fast onboarding through Telegram" },
  { icon: Sparkles, t: "Easy to start even for complete beginners" },
  { icon: Smartphone, t: "Mobile-friendly workflow" },
  { icon: Heart, t: "Helpful support and guidance" },
  { icon: Send, t: "Easy-to-share referral model" },
  { icon: Users, t: "Great for students, homemakers & freelancers" },
  { icon: BookOpen, t: "No technical skills required" },
  { icon: Home, t: "Can be managed entirely from home" },
  { icon: Clock, t: "Flexible daily routine compatibility" },
];

const steps = [
  { num: "01", icon: Target, title: "Click Apply Now", desc: "Tap the Apply button on this page to begin your journey." },
  { num: "02", icon: Send, title: "Join Telegram", desc: "You'll be redirected to our Telegram channel for onboarding." },
  { num: "03", icon: Layers, title: "Get Referral System", desc: "Receive your unique referral setup with full training and guidance." },
  { num: "04", icon: IndianRupee, title: "Start Earning", desc: "Share your referral link and earn ₹300–₹1000 per successful referral." },
];

const eligibility = [
  { icon: UserCheck, title: "18+ Age", desc: "Must be 18 years or older" },
  { icon: GraduationCap, title: "Min. 10th Pass", desc: "Basic education is sufficient" },
  { icon: Globe, title: "Hindi / English", desc: "Communicate in either language" },
  { icon: Laptop, title: "No Tech Skills", desc: "Zero technical knowledge needed" },
];

const earnings = [
  { refs: 5, low: 1500, high: 5000, label: "Part-Time Start" },
  { refs: 10, low: 3000, high: 10000, label: "Consistent Effort" },
  { refs: 20, low: 6000, high: 20000, label: "Dedicated Work" },
];

const audience = [
  { icon: GraduationCap, title: "Students", desc: "Earn while you learn" },
  { icon: Home, title: "Homemakers", desc: "Flexible income from home" },
  { icon: Laptop, title: "Freelancers", desc: "Add a revenue stream" },
  { icon: Clock, title: "Part-Time Workers", desc: "Fits any schedule" },
  { icon: Briefcase, title: "Job Seekers", desc: "Earn while you search" },
  { icon: Heart, title: "Side Income Seekers", desc: "Simple extra earnings" },
];

const paymentProofs = [
  { src: proofImage1, title: "Recent Payout Proof", desc: "Shared by member after successful process" },
  { src: proofImage2, title: "Member Payment Confirmation", desc: "Example of completed transaction screenshot" },
];

const faqs = [
  { q: "Is there any joining fee?", a: "No. Joining is completely free. There are no charges at any stage — no registration fee, no deposit, no hidden costs." },
  { q: "Do I need previous experience?", a: "Not at all. This is designed for beginners. You'll receive step-by-step training after joining." },
  { q: "Is training provided?", a: "Yes. Full training and guidance is provided through Telegram after you join. You'll be walked through every step." },
  { q: "How will I start after joining?", a: "After clicking the join button, you'll connect on Telegram where you'll receive onboarding instructions and your referral setup." },
  { q: "Who can apply?", a: "Anyone aged 18+ with basic education (10th pass or above) who can communicate in Hindi or English." },
  { q: "Is this beginner friendly?", a: "Absolutely. The system is built for people with no prior experience. Everything is explained in simple, clear steps." },
  { q: "How do I connect after clicking join?", a: "You'll be taken to Telegram where you can message directly and receive guidance to get started." },
  { q: "Can I do this from mobile?", a: "Yes. Everything can be managed from your smartphone — no laptop or computer required." },
  { q: "How much can I earn?", a: "You can earn ₹300–₹1000 per successful referral. Actual earnings depend on your effort, consistency, and successful referrals." },
  { q: "Is there any fixed salary?", a: "No, this is not a salaried position. It's a referral-based earning opportunity where your income depends on your performance and effort." },
];

/* ─── reusable components ─── */
const Section = ({ children, className = "", id }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      {children}
    </motion.section>
  );
};

const CTA = ({ text = "Apply Now", secondary, className = "" }) => (
  <a href={TG} target="_blank" rel="noopener noreferrer">
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`group inline-flex items-center gap-2 font-semibold transition-all duration-300 ${
        secondary
          ? "px-6 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm"
          : "px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/35 hover:brightness-110"
      } ${className}`}
    >
      {text}
      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
    </motion.button>
  </a>
);

const Badge = ({ children, className = "" }) => (
  <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border backdrop-blur-md ${className}`}>
    {children}
  </span>
);

const Card = ({ children, className = "", hover = true }) => (
  <motion.div
    whileHover={hover ? { y: -4, scale: 1.01 } : {}}
    className={`relative rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all hover:shadow-xl hover:border-emerald-100 ${className}`}
  >
    {children}
  </motion.div>
);

const SectionHeader = ({ badge, title, subtitle }) => (
  <div className="text-center mb-14 max-w-2xl mx-auto">
    {badge && <Badge className="border-emerald-200 text-emerald-700 bg-emerald-50 mb-4">{badge}</Badge>}
    <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-gray-900 leading-tight mt-3">{title}</h2>
    {subtitle && <p className="mt-4 text-base text-gray-500 leading-relaxed">{subtitle}</p>}
  </div>
);

const FAQItem = ({ q, a, open, toggle }) => (
  <motion.div layout className="border border-gray-100 rounded-2xl overflow-hidden bg-white shadow-sm">
    <button onClick={toggle} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50/50 transition-colors">
      <span className="font-medium text-gray-900 pr-4">{q}</span>
      {open ? <ChevronUp size={20} className="text-emerald-600 shrink-0" /> : <ChevronDown size={20} className="text-gray-400 shrink-0" />}
    </button>
    <AnimatePresence>
      {open && (
        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
          <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">{a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

/* ─── main ─── */
export default function WorkFromHomeLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);
  const [seatCount] = useState(37);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navLinks = [
    { label: "Benefits", to: "#benefits" },
    { label: "How It Works", to: "#how" },
    { label: "Eligibility", to: "#eligibility" },
    { label: "FAQs", to: "#faq" },
  ];

  return (
    <div className="relative min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden scroll-smooth" style={{ fontFamily: "'DM Sans', 'Satoshi', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />

      {/* BG effects — soft light blobs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-emerald-100/60 rounded-full blur-[200px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-teal-100/40 rounded-full blur-[180px]" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan-50/50 rounded-full blur-[150px]" />
      </div>

      {/* ─── NAVBAR ─── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/80 backdrop-blur-2xl border-b border-gray-200/60 shadow-sm" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16 sm:h-[72px]">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Home size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>WorkFromHome</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => (
              <a key={l.label} href={l.to} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <CTA text="Join Telegram" className="hidden sm:inline-flex !py-2.5 !px-5 !text-sm" />
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-gray-500 hover:text-gray-900">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="md:hidden overflow-hidden bg-white/95 backdrop-blur-2xl border-b border-gray-200/60">
              <div className="px-5 py-4 flex flex-col gap-3">
                {navLinks.map(l => (
                  <a key={l.label} href={l.to} onClick={() => setMenuOpen(false)} className="text-sm text-gray-500 hover:text-gray-900 py-2">{l.label}</a>
                ))}
                <CTA text="Join Telegram" className="w-full justify-center mt-2" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-wrap gap-2.5 mb-6">
              <Badge className="border-amber-200 text-amber-700 bg-amber-50">
                <Timer size={13} /> Limited Slots Available
              </Badge>
              <Badge className="border-emerald-200 text-emerald-700 bg-emerald-50">
                <Shield size={13} /> No Investment Required
              </Badge>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              No Investment{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                Work From Home
              </span>{" "}
              Opportunity
            </h1>
            <p className="mt-5 text-lg text-gray-500 leading-relaxed max-w-xl">
              Start earning from home through a simple, guided referral-based system. Get full training, dedicated support, and a transparent process — no experience needed.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200">
              <IndianRupee size={18} className="text-emerald-600" />
              <span className="text-emerald-700 font-semibold text-lg">₹300 – ₹1,000</span>
              <span className="text-gray-500 text-sm">per referral</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA text="Apply Now" />
              <CTA text="Join on Telegram" secondary />
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {["Free Training", "Beginner Friendly", "Flexible Timing", "No Hidden Charges"].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                  {t}
                </div>
              ))}
            </div>
          </motion.div>

          {/* hero visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full max-w-md mx-auto">
              <Card hover={false} className="!p-8 !shadow-xl !border-gray-100">
                <div className="text-sm text-gray-400 mb-1">Your Earnings Dashboard</div>
                <div className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Space Grotesk'" }}>₹12,400</div>
                <div className="text-sm text-emerald-600 flex items-center gap-1 mt-1"><TrendingUp size={14} /> This month</div>
                <div className="mt-6 h-24 flex items-end gap-2">
                  {[35, 50, 40, 65, 80, 55, 90].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.5 + i * 0.08, duration: 0.6 }}
                      className="flex-1 rounded-md bg-gradient-to-t from-emerald-500 to-emerald-200"
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-gray-400">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => <span key={d}>{d}</span>)}
                </div>
              </Card>

              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute -top-6 -right-6">
                <Card hover={false} className="!p-4 !rounded-xl !shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Users size={14} className="text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">People Joined</div>
                      <div className="text-sm font-bold text-gray-900">2,847+</div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }} className="absolute -bottom-4 -left-8">
                <Card hover={false} className="!p-4 !rounded-xl !shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center">
                      <Timer size={14} className="text-amber-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Seats Left</div>
                      <div className="text-sm font-bold text-amber-600">{seatCount} remaining</div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }} className="absolute top-1/2 -left-12">
                <Card hover={false} className="!p-3 !rounded-xl !shadow-lg">
                  <div className="flex items-center gap-2">
                    <BadgeCheck size={16} className="text-emerald-500" />
                    <span className="text-xs text-gray-700 font-medium">Free Onboarding</span>
                  </div>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── TRUST STRIP ─── */}
      <Section className="py-6 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl border border-gray-100 bg-white/80 backdrop-blur-sm py-5 px-6 shadow-sm">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {trustStrip.map(({ icon: Icon, t }) => (
                <div key={t} className="flex items-center gap-2 text-sm text-gray-500">
                  <Icon size={15} className="text-emerald-500" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ─── FEATURES ─── */}
      <Section id="benefits" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Benefits" title="Why Choose This Opportunity" subtitle="A transparent, guided system designed to help you earn from home — with zero upfront investment and full support." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Card className="h-full">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-4">
                    <f.icon size={20} className="text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <CTA text="Start Earning Today" />
          </div>
        </div>
      </Section>

      {/* ─── EXTRA VALUE ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Why People Love It" title="Designed for Simplicity & Flexibility" subtitle="Everything about this opportunity is built to be accessible, transparent, and easy to follow." />
          <div className="grid sm:grid-cols-2 gap-3 max-w-4xl mx-auto">
            {extraValue.map((item, i) => (
              <motion.div
                key={item.t}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 px-5 py-4 rounded-xl border border-gray-100 bg-white hover:bg-emerald-50/50 hover:border-emerald-100 transition-colors shadow-sm"
              >
                <item.icon size={18} className="text-emerald-500 shrink-0" />
                <span className="text-sm text-gray-600">{item.t}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── HOW IT WORKS ─── */}
      <Section id="how" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Process" title="How It Works" subtitle="Four simple steps to get started — no complicated setup, no technical knowledge required." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <Card className="h-full text-center relative overflow-visible">
                  <div className="text-4xl font-bold text-emerald-100 absolute top-3 right-4" style={{ fontFamily: "'Space Grotesk'" }}>{s.num}</div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-50 border border-emerald-100 flex items-center justify-center mx-auto mb-4">
                    <s.icon size={22} className="text-emerald-600" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                  {i < 3 && (
                    <div className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 text-gray-300 z-10">
                      <ArrowRight size={20} />
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <CTA text="Apply Now" />
          </div>
        </div>
      </Section>

      {/* ─── ELIGIBILITY ─── */}
      <Section id="eligibility" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Eligibility" title="Who Can Apply" subtitle="Simple requirements — most people already qualify." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {eligibility.map((e, i) => (
              <motion.div key={e.title} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="text-center h-full">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-3">
                    <e.icon size={22} className="text-emerald-600" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">{e.title}</h3>
                  <p className="text-xs text-gray-400">{e.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── EARNINGS ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Earnings" title="Earning Potential" subtitle="Your earnings grow with your effort. Here's an illustrative breakdown based on successful referrals." />
          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {earnings.map((e, i) => (
              <motion.div key={e.refs} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className={`text-center h-full ${i === 2 ? "!border-emerald-200 !bg-emerald-50/50 ring-1 ring-emerald-100" : ""}`}>
                  {i === 2 && <Badge className="border-emerald-200 text-emerald-700 bg-emerald-50 mb-3 text-[10px]">Best Effort</Badge>}
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">{e.label}</div>
                  <div className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: "'Space Grotesk'" }}>{e.refs} Referrals</div>
                  <div className="text-emerald-600 font-semibold text-lg">₹{e.low.toLocaleString()} – ₹{e.high.toLocaleString()}</div>
                  <div className="text-[11px] text-gray-400 mt-2">Estimated range per month</div>
                </Card>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6 max-w-lg mx-auto">
            Earnings are illustrative and depend on successful referrals, individual effort, and participation. Results vary from person to person.
          </p>
          <div className="text-center mt-8">
            <CTA text="Claim Your Spot" />
          </div>
        </div>
      </Section>

      {/* ─── AUDIENCE ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="For You" title="Who Is This For?" subtitle="This opportunity is open to a wide range of people looking for flexible, home-based income." />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {audience.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <Card className="text-center h-full !p-5">
                  <a.icon size={24} className="text-emerald-500 mx-auto mb-2" />
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">{a.title}</h3>
                  <p className="text-xs text-gray-400">{a.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── PAYMENT PROOFS ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            badge="Verified Transactions" 
            title="Payment Proofs & Real Earnings" 
            subtitle="Screenshots shared by real users to show completed payouts and build transparency." 
          />
          <div className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {paymentProofs.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95, y: 20 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.5 }}>
                <div className="rounded-3xl border border-gray-100/50 bg-white/60 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden group hover:shadow-[0_20px_40px_rgb(16,185,129,0.12)] hover:-translate-y-2 transition-all duration-300">
                  <div className="overflow-hidden bg-gray-50/50 flex items-center justify-center relative p-3 sm:h-[500px]">
                    <img
                      src={p.src}
                      alt={p.title}
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-700 ease-in-out rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                  <div className="p-6 relative bg-white">
                    <div className="absolute -top-6 right-6 w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg text-white">
                      <BadgeCheck size={24} />
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Space Grotesk'" }}>{p.title}</div>
                    <div className="text-sm text-gray-500 flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> 
                      {p.desc}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-8 max-w-lg mx-auto flex items-center justify-center gap-1.5 cursor-default">
            <Shield size={14} className="text-gray-400" />
            Sensitive personal details may be partially hidden for privacy and safety.
          </p>
          <div className="text-center mt-10">
            <CTA text="Start Earning Today" />
          </div>
        </div>
      </Section>

      {/* ─── FAQ ─── */}
      <Section id="faq" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="FAQs" title="Frequently Asked Questions" subtitle="Clear answers to common questions about this opportunity." />
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {faqs.map((f, i) => (
              <FAQItem key={i} q={f.q} a={f.a} open={openFAQ === i} toggle={() => setOpenFAQ(openFAQ === i ? null : i)} />
            ))}
          </div>
        </div>
      </Section>

      {/* ─── URGENCY ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto rounded-3xl border border-amber-200 bg-gradient-to-b from-amber-50 to-white p-8 sm:p-12 text-center relative overflow-hidden shadow-lg">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-amber-100/60 rounded-full blur-[80px]" />
            <Badge className="border-amber-200 text-amber-700 bg-amber-50 mb-5 relative">
              <Timer size={13} /> Limited Seats Available
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 relative" style={{ fontFamily: "'Space Grotesk'" }}>
              Only {seatCount} Spots Remaining
            </h2>
            <p className="text-gray-500 mb-3 max-w-lg mx-auto relative">
              We onboard a limited number of new members to ensure everyone receives proper training and support. Don't miss your spot.
            </p>
            <div className="flex justify-center gap-4 mb-8 relative">
              {[seatCount, "Limited", "Closing Soon"].map((v, i) => (
                <div key={i} className="px-4 py-3 rounded-xl bg-white border border-gray-100 shadow-sm">
                  <div className={`text-xl font-bold ${i === 0 ? "text-amber-600" : "text-gray-900"}`} style={{ fontFamily: "'Space Grotesk'" }}>{v}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">{["Seats Left", "Batch Size", "Status"][i]}</div>
                </div>
              ))}
            </div>
            <CTA text="Claim Your Spot Now" className="relative" />
          </div>
        </div>
      </Section>

      {/* ─── FINAL CTA ─── */}
      <Section className="py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto text-center relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[300px] bg-emerald-100/60 rounded-full blur-[120px]" />
          </div>
          <Badge className="border-emerald-200 text-emerald-700 bg-emerald-50 mb-5 relative">
            <Rocket size={13} /> Get Started Today
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 relative" style={{ fontFamily: "'Space Grotesk'" }}>
            Ready to Start Your{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Earning Journey</span>?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto mb-4 relative">
            Join thousands of people who are already earning from home with a simple, guided referral system. No investment, full training, complete support.
          </p>
          <p className="text-sm text-gray-400 mb-8 relative">Limited seats available — get started today with guidance and support.</p>
          <div className="flex flex-wrap gap-3 justify-center relative">
            <CTA text="Join Now — It's Free" />
            <CTA text="Join on Telegram" secondary />
          </div>
          <div className="flex justify-center gap-6 mt-8 relative">
            {["Free Training", "Full Support", "No Hidden Charges"].map(t => (
              <div key={t} className="flex items-center gap-1.5 text-xs text-gray-400">
                <CheckCircle2 size={13} className="text-emerald-500" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-gray-200 bg-white py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Home size={14} className="text-white" />
              </div>
              <span className="font-bold text-sm text-gray-900" style={{ fontFamily: "'Space Grotesk'" }}>WorkFromHome</span>
            </div>
            <CTA text="Join Telegram" className="!py-2 !px-5 !text-sm" />
          </div>
          <p className="text-xs text-gray-400 text-center mt-8 max-w-2xl mx-auto leading-relaxed">
            This is a referral-based earning opportunity. Earnings depend on successful referrals, participation, and individual effort. This is not a job offer, salary-based employment, or guaranteed income program. Results vary based on individual performance.
          </p>
          <p className="text-xs text-gray-300 text-center mt-4">© {new Date().getFullYear()} WorkFromHome. All rights reserved.</p>
        </div>
      </footer>

      {/* ─── STICKY MOBILE CTA ─── */}
      <div className="fixed bottom-0 left-0 right-0 sm:hidden z-50 p-3 bg-white/80 backdrop-blur-2xl border-t border-gray-200">
        <a href={TG} target="_blank" rel="noopener noreferrer" className="w-full">
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
          >
            Join Now — Claim Your Spot
            <ArrowRight size={18} />
          </motion.button>
        </a>
      </div>

      <div className="h-16 sm:hidden" />
    </div>
  );
}
