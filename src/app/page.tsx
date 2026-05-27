"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import {
  Camera,
  Dumbbell,
  Globe2,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Video,
  X,
  Zap,
} from "lucide-react";

const navItems = ["About", "Equipment", "Gallery", "Trainers", "Plans", "Contact"];

const heroStats = [
  ["25+", "Years Experience"],
  ["74+", "Positive Reviews"],
  ["Pro", "Professional Trainers"],
  ["Elite", "Premium Equipment"],
];

const featureCards = [
  ["Hygiene", "Sanitized floors, clean changing rooms, and a fresh workout space."],
  ["Parking", "Easy access near Emerson Company with practical parking support."],
  ["Trainers", "Experienced coaches for fat loss, strength, and bodybuilding goals."],
  ["Equipment", "Separate cardio and strength zones with well-maintained machines."],
  ["Flexible Timings", "Training windows built for students, professionals, and athletes."],
];

const equipment = [
  {
    name: "Treadmill",
    image:
      "https://images.unsplash.com/photo-1570829460005-c840387bb1ca?auto=format&fit=crop&w=1200&q=80",
    desc: "Precision cardio for endurance, fat loss, and warm-up sessions.",
    details:
      "A premium treadmill setup supports walking, incline runs, interval training, and steady-state cardio with controlled speed and intensity.",
    benefits: ["Improves stamina", "Burns calories", "Strengthens heart health"],
    muscles: "Calves, quads, hamstrings, glutes, core",
    usage: "Start with a 5 minute warm-up, increase speed gradually, and use incline for added intensity.",
    safety: "Use the safety clip, avoid sudden jumps in speed, and keep posture tall.",
  },
  {
    name: "Bench Press",
    image:
      "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=1200&q=80",
    desc: "Classic upper-body strength station for serious pressing power.",
    details:
      "The bench press station builds foundational pushing strength with barbell and dumbbell variations for progressive overload.",
    benefits: ["Builds chest mass", "Improves pressing strength", "Supports athletic power"],
    muscles: "Chest, triceps, front delts, upper back stabilizers",
    usage: "Set shoulder blades tight, keep feet planted, and lower the bar with control.",
    safety: "Use collars, train with a spotter for heavy sets, and avoid bouncing the bar.",
  },
  {
    name: "Dumbbells",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
    desc: "Versatile free weights for strength, symmetry, and muscle control.",
    details:
      "Dumbbells unlock unilateral training, accessory work, and full-body movement patterns for every fitness level.",
    benefits: ["Fixes imbalances", "Improves coordination", "Adds training variety"],
    muscles: "Full body depending on movement selection",
    usage: "Choose a weight you can control through full range without swinging.",
    safety: "Rack weights carefully and keep wrists neutral during presses and curls.",
  },
  {
    name: "Cable Machine",
    image:
      "https://images.unsplash.com/photo-1517963628607-235ccdd5476c?auto=format&fit=crop&w=1200&q=80",
    desc: "Constant-tension training for sculpting, isolation, and control.",
    details:
      "Cable machines keep tension through the entire range of motion, making them ideal for isolation and functional movement.",
    benefits: ["Smooth resistance", "Joint-friendly angles", "Excellent muscle isolation"],
    muscles: "Back, chest, shoulders, arms, core",
    usage: "Set pulley height, brace your body, and move slowly through the full range.",
    safety: "Check pin placement and keep cables aligned before each set.",
  },
  {
    name: "Leg Press",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    desc: "Lower-body power machine for controlled quad and glute loading.",
    details:
      "The leg press lets members safely load the lower body while keeping the torso supported and movement controlled.",
    benefits: ["Builds leg strength", "Loads quads and glutes", "Great for volume training"],
    muscles: "Quads, glutes, hamstrings, calves",
    usage: "Place feet shoulder-width, unlock the sled, and lower until knees track cleanly.",
    safety: "Do not lock knees hard at the top and keep lower back against the pad.",
  },
  {
    name: "Smith Machine",
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80",
    desc: "Guided barbell training for controlled squats, presses, and rows.",
    details:
      "A Smith machine provides a fixed bar path, useful for controlled strength work and focused muscle loading.",
    benefits: ["Stable bar path", "Good for hypertrophy", "Useful for controlled reps"],
    muscles: "Chest, shoulders, quads, glutes, traps",
    usage: "Position yourself under the bar path and keep tempo deliberate.",
    safety: "Set safety stops before working sets and rotate hooks fully when racking.",
  },
  {
    name: "Squat Rack",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80",
    desc: "The strength centerpiece for squats, pulls, and barbell work.",
    details:
      "The squat rack supports compound training that builds full-body strength, stability, and confidence under load.",
    benefits: ["Builds total strength", "Improves athletic power", "Supports progressive overload"],
    muscles: "Quads, glutes, hamstrings, core, upper back",
    usage: "Set J-hooks at chest height, brace deeply, and keep the bar path balanced.",
    safety: "Use safety arms and train within a load you can control.",
  },
  {
    name: "Lat Pulldown",
    image:
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80",
    desc: "Back-building machine for width, posture, and pulling strength.",
    details:
      "Lat pulldowns strengthen the upper back and teach clean vertical pulling mechanics for beginners and athletes.",
    benefits: ["Builds V-taper", "Improves posture", "Strengthens pulling pattern"],
    muscles: "Lats, biceps, rear delts, traps",
    usage: "Pull elbows down toward ribs, pause briefly, and return slowly.",
    safety: "Avoid pulling behind the neck and keep the torso stable.",
  },
  {
    name: "Cardio Bikes",
    image:
      "https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=1200&q=80",
    desc: "Low-impact cardio machines for conditioning and recovery.",
    details:
      "Cardio bikes are ideal for interval conditioning, warm-ups, and joint-friendly fat-loss sessions.",
    benefits: ["Low impact", "Great for intervals", "Supports active recovery"],
    muscles: "Quads, glutes, hamstrings, calves",
    usage: "Adjust seat height, keep cadence smooth, and alternate resistance levels.",
    safety: "Keep knees aligned and avoid leaning heavily on the handles.",
  },
];

const gallery = [
  ["Workout Area", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"],
  ["Equipment", "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1200&q=80"],
  ["Trainers", "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80"],
  ["Cardio Zone", "https://images.unsplash.com/photo-1590487988256-9ed24133863e?auto=format&fit=crop&w=1200&q=80"],
  ["Strength Area", "https://images.unsplash.com/photo-1596357395217-80de13130e92?auto=format&fit=crop&w=1200&q=80"],
  ["Training", "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80"],
  ["Lifestyle", "https://images.unsplash.com/photo-1517344368193-41552b6ad3f5?auto=format&fit=crop&w=1200&q=80"],
];

const trainers = [
  ["Arjun Patil", "Strength & Conditioning", "9 Years", "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80"],
  ["Neha Deshmukh", "Fat Loss Coaching", "7 Years", "https://images.unsplash.com/photo-1609899464726-209befaac5bc?auto=format&fit=crop&w=900&q=80"],
  ["Rohan Jadhav", "Bodybuilding", "11 Years", "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?auto=format&fit=crop&w=900&q=80"],
];

const plans = [
  ["Monthly", "Flexible start", ["Gym floor access", "Cardio and strength zone", "Basic trainer guidance"], "Join Monthly"],
  ["Quarterly", "Most popular", ["Everything in Monthly", "Progress check-ins", "Workout split support", "Priority trainer slots"], "Choose Quarterly"],
  ["Annual", "Elite commitment", ["Everything in Quarterly", "Body transformation roadmap", "Premium coaching support", "Best value membership"], "Go Annual"],
];

const reviews = [
  "Friendly staff and a very motivating atmosphere. Training feels professional every day.",
  "Good equipment, clean environment, and enough space for proper workouts.",
  "Trainers guide well and the gym has a strong positive energy.",
  "Parking is convenient and the workout sections are well maintained.",
];

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="mx-auto mb-10 max-w-3xl text-center md:mb-14"
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.38em] text-amber-300">{eyebrow}</p>
      <h2 className="text-3xl font-black uppercase leading-tight text-white sm:text-4xl md:text-6xl">{title}</h2>
      {copy ? <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">{copy}</p> : null}
    </motion.div>
  );
}

function MagneticButton({ children, href = "#contact", variant = "primary" }: { children: React.ReactNode; href?: string; variant?: "primary" | "ghost" }) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={
        variant === "primary"
          ? "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 px-6 py-3 text-sm font-black uppercase text-black shadow-[0_0_36px_rgba(249,115,22,0.38)] transition"
          : "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/8 px-6 py-3 text-sm font-black uppercase text-white backdrop-blur-xl transition hover:border-amber-300/60 hover:bg-white/12"
      }
    >
      {children}
    </motion.a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeEquipment, setActiveEquipment] = useState<(typeof equipment)[number] | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.22], [0, 180]);

  const particles = useMemo(() => Array.from({ length: 22 }, (_, i) => i), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setReviewIndex((value) => (value + 1) % reviews.length), 3600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    gsap.to(".ambient-orbit", {
      rotate: 360,
      duration: 28,
      repeat: -1,
      ease: "none",
    });
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <motion.div className="fixed left-0 top-0 z-[100] h-1 origin-left bg-gradient-to-r from-amber-300 via-orange-500 to-red-600" style={{ scaleX: scrollYProgress }} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top_left,rgba(245,130,32,0.17),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(248,37,37,0.12),transparent_24%),linear-gradient(180deg,#050505,#101010_45%,#050505)]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.07] texture" />

      <nav className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-white/10 bg-black/55 shadow-2xl backdrop-blur-2xl" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl border border-amber-300/30 bg-amber-400/10 shadow-[0_0_28px_rgba(245,158,11,0.25)]">
              <Dumbbell className="h-5 w-5 text-amber-300" />
            </span>
            <span>
              <span className="block text-sm font-black uppercase tracking-[0.18em] text-white">Sanjay</span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.28em] text-amber-300">Health Club</span>
            </span>
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-300 transition hover:text-amber-300">
                {item}
              </a>
            ))}
          </div>
          <div className="hidden lg:block">
            <MagneticButton href="#contact">Join Now</MagneticButton>
          </div>
          <button onClick={() => setMenuOpen((value) => !value)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/8 lg:hidden" aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen ? (
            <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="mx-4 mb-4 rounded-3xl border border-white/10 bg-black/85 p-4 backdrop-blur-2xl lg:hidden">
              {navItems.map((item) => (
                <a key={item} onClick={() => setMenuOpen(false)} href={`#${item.toLowerCase()}`} className="block rounded-2xl px-4 py-3 text-sm font-bold uppercase tracking-[0.18em] text-zinc-200 hover:bg-white/10">
                  {item}
                </a>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>

      <section id="home" className="relative z-10 min-h-screen overflow-hidden px-4 pt-28 sm:px-6 lg:px-8">
        <motion.div style={{ y: heroY }} className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=2200&q=85"
            alt="Premium gym strength training interior"
            className="h-full w-full scale-105 object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88),rgba(0,0,0,0.48),rgba(0,0,0,0.82))]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent,rgba(0,0,0,0.72)_64%)]" />
        </motion.div>
        {particles.map((particle) => (
          <motion.span
            key={particle}
            className="absolute h-px w-16 rounded-full bg-gradient-to-r from-transparent via-amber-300/50 to-transparent"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: [0, 0.8, 0], x: ["0vw", "85vw"], y: [0, particle % 2 ? -34 : 24] }}
            transition={{ duration: 5 + (particle % 5), repeat: Infinity, delay: particle * 0.35 }}
            style={{ top: `${18 + ((particle * 7) % 68)}%`, left: `${(particle * 11) % 28}%` }}
          />
        ))}
        <div className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-7xl flex-col justify-center pb-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-amber-200 backdrop-blur-xl">
                <Sparkles className="h-4 w-4" /> Karad Premium Fitness
              </div>
              <h1 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] tracking-normal text-white sm:text-6xl md:text-8xl">
                Transform Your Body. Build Your Strength.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-xl">
                Sanjay Health Club - Premium Fitness Experience in Karad
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <MagneticButton href="#contact">
                  Join Now <Zap className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="#equipment" variant="ghost">
                  Explore Gym <Play className="h-4 w-4" />
                </MagneticButton>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {heroStats.map(([value, label], index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.12 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-xl"
                  >
                    <p className="text-2xl font-black text-amber-300">{value}</p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">{label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <div className="relative min-h-[430px] lg:min-h-[620px]">
              <div className="ambient-orbit absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-300/15" />
              {["Strength Zone", "Cardio Area", "Certified Trainers"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                  transition={{ delay: 0.5 + index * 0.18, y: { repeat: Infinity, duration: 4 + index } }}
                  className={`absolute rounded-3xl border border-white/12 bg-black/45 p-4 shadow-[0_0_40px_rgba(249,115,22,0.16)] backdrop-blur-2xl ${index === 0 ? "left-0 top-12" : index === 1 ? "right-2 top-36" : "bottom-16 left-8 sm:left-24"}`}
                >
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-white">{item}</p>
                  <p className="mt-1 text-xs text-zinc-400">Elite training environment</p>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="absolute bottom-0 right-0 h-[78%] w-[88%] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1300&q=85"
                  alt="Athlete training with battle ropes"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative z-10 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative min-h-[520px]">
            {[
              "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80",
            ].map((src, index) => (
              <motion.img
                key={src}
                whileHover={{ scale: 1.04, rotate: index === 1 ? -1 : 1 }}
                src={src}
                alt="Sanjay Health Club premium gym collage"
                className={`absolute rounded-[2rem] border border-white/10 object-cover shadow-2xl ${index === 0 ? "left-0 top-4 h-72 w-[72%]" : index === 1 ? "right-0 top-40 h-80 w-[70%]" : "bottom-0 left-8 h-56 w-[54%]"}`}
              />
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.36em] text-amber-300">About The Club</p>
            <h2 className="text-4xl font-black uppercase leading-tight text-white md:text-6xl">Trusted Fitness Destination in Karad</h2>
            <p className="mt-6 text-base leading-8 text-zinc-300">
              Sanjay Health Club has become one of the most trusted fitness destinations in Karad with professional guidance, premium equipment, and a motivating atmosphere.
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Expect a professional environment, friendly staff, experienced trainers, well-maintained gym zones, separate workout sections, clean changing rooms, and a positive energy that keeps every session focused.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {featureCards.map(([title, copy]) => (
                <motion.div key={title} whileHover={{ y: -5 }} className="rounded-3xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-xl hover:border-amber-300/35">
                  <ShieldCheck className="mb-4 h-5 w-5 text-amber-300" />
                  <h3 className="font-black uppercase tracking-[0.12em] text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{copy}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="equipment" className="relative z-10 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading eyebrow="Elite Equipment" title="Futuristic Training Floor" copy="Every machine is presented like a premium performance tool: strength, cardio, hypertrophy, conditioning, and safe progression." />
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: (index % 3) * 0.08 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.045] shadow-2xl backdrop-blur-xl transition hover:border-amber-300/40 hover:shadow-[0_0_42px_rgba(249,115,22,0.18)]"
            >
              <div className="relative h-60 overflow-hidden">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-2xl font-black uppercase text-white">{item.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-zinc-400">{item.desc}</p>
                <button onClick={() => setActiveEquipment(item)} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-5 text-xs font-black uppercase tracking-[0.16em] text-amber-200 transition hover:bg-amber-300 hover:text-black">
                  Know More <Sparkles className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="gallery" className="relative z-10 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading eyebrow="Cinematic Gallery" title="Inside The Energy" copy="Dark overlays, premium hover motion, and a fullscreen lightbox experience for every visual." />
        <div className="mx-auto columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 max-w-7xl">
          {gallery.map(([category, src], index) => (
            <motion.button
              key={src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightbox(index)}
              className="group relative block w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 text-left"
            >
              <img src={src} alt={category} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-110 ${index % 3 === 0 ? "h-80" : index % 3 === 1 ? "h-64" : "h-96"}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 transition group-hover:backdrop-blur-[2px]" />
              <span className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white backdrop-blur-xl">{category}</span>
            </motion.button>
          ))}
        </div>
      </section>

      <section id="trainers" className="relative z-10 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading eyebrow="Professional Coaches" title="Guidance With Presence" copy="Premium trainer cards with specialties, experience, and performance-focused coaching stats." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {trainers.map(([name, specialty, exp, src]) => (
            <motion.article key={name} whileHover={{ y: -10, rotateX: 2, rotateY: -2 }} className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.025] shadow-2xl backdrop-blur-xl hover:border-amber-300/45">
              <div className="relative h-80 overflow-hidden">
                <img src={src} alt={name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-black uppercase">{name}</h3>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-amber-300">{specialty}</p>
                <p className="mt-2 text-sm text-zinc-400">{exp} Experience</p>
                <div className="mt-5 flex gap-3 text-zinc-300">
                  <Camera className="h-5 w-5" />
                  <Globe2 className="h-5 w-5" />
                  <Video className="h-5 w-5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4">
          {["Fat Loss Coaching", "Strength Training", "Bodybuilding", "Functional Fitness"].map((stat) => (
            <motion.div key={stat} whileHover={{ y: -4 }} className="rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-center backdrop-blur-xl">
              <HeartPulse className="mx-auto mb-3 h-5 w-5 text-amber-300" />
              <p className="text-sm font-black uppercase tracking-[0.14em]">{stat}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="plans" className="relative z-10 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading eyebrow="Membership" title="Luxury Plans Built For Momentum" />
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-3">
          {plans.map(([name, tag, features, cta], index) => (
            <motion.article key={name as string} whileHover={{ y: -8 }} className={`rounded-[1.75rem] border p-6 backdrop-blur-xl ${index === 1 ? "border-amber-300/55 bg-amber-300/10 shadow-[0_0_60px_rgba(245,158,11,0.2)]" : "border-white/10 bg-white/[0.045]"}`}>
              <p className="text-xs font-black uppercase tracking-[0.26em] text-amber-300">{tag as string}</p>
              <h3 className="mt-4 text-4xl font-black uppercase">{name as string}</h3>
              <ul className="mt-6 space-y-4">
                {(features as string[]).map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-zinc-300">
                    <Star className="mt-0.5 h-4 w-4 shrink-0 fill-amber-300 text-amber-300" /> {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <MagneticButton href="#contact" variant={index === 1 ? "primary" : "ghost"}>{cta as string}</MagneticButton>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading eyebrow="Member Reviews" title="Karad Trains Here" copy="Inspired by real review themes: friendly staff, good equipment, clean environment, strong atmosphere, and parking convenience." />
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 text-center shadow-2xl backdrop-blur-xl md:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={reviewIndex} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45 }}>
              <div className="mb-6 flex justify-center gap-1 text-amber-300">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-5 w-5 fill-current" />)}</div>
              <p className="text-xl font-semibold leading-9 text-white md:text-3xl">&quot;{reviews[reviewIndex]}&quot;</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section id="contact" className="relative z-10 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.36em] text-amber-300">Contact</p>
            <h2 className="text-4xl font-black uppercase leading-tight md:text-6xl">Start Your Fitness Journey Today</h2>
            <div className="mt-8 space-y-4 text-zinc-300">
              <p className="flex gap-3"><Phone className="h-5 w-5 text-amber-300" /> 08180868508</p>
              <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-amber-300" /> EMERALD BUILDING, Karad - Dhebewadi Rd, near EMERSON COMPANY, Agashivnagar, Malkapur, Karad, Maharashtra 415539</p>
              <p className="flex gap-3"><Timer className="h-5 w-5 text-amber-300" /> Morning to Evening - flexible training hours</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href="tel:08180868508"><Phone className="h-4 w-4" /> Call Now</MagneticButton>
              <MagneticButton href="https://wa.me/918180868508" variant="ghost"><MessageCircle className="h-4 w-4" /> WhatsApp</MagneticButton>
            </div>
          </div>
          <form className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-5 shadow-2xl backdrop-blur-xl sm:p-8">
            {["Name", "Phone", "Fitness Goal"].map((field) => (
              <label key={field} className="mb-5 block">
                <span className="mb-2 block text-xs font-black uppercase tracking-[0.18em] text-zinc-400">{field}</span>
                <input className="h-14 w-full rounded-2xl border border-white/10 bg-black/45 px-4 text-white outline-none transition focus:border-amber-300/60" placeholder={field} />
              </label>
            ))}
            <label className="mb-6 block">
              <span className="mb-2 block text-xs font-black uppercase tracking-[0.18em] text-zinc-400">Message</span>
              <textarea className="min-h-32 w-full rounded-2xl border border-white/10 bg-black/45 p-4 text-white outline-none transition focus:border-amber-300/60" placeholder="Tell us what you want to achieve" />
            </label>
            <button className="min-h-14 w-full rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 text-sm font-black uppercase tracking-[0.18em] text-black shadow-[0_0_34px_rgba(249,115,22,0.35)]">Send Enquiry</button>
          </form>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-amber-300/20 bg-black/55 p-3 shadow-[0_0_55px_rgba(245,158,11,0.14)] backdrop-blur-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3810.116707223033!2d74.16211707516202!3d17.26158778360424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc182fba3ae9117%3A0xaf88e573ee392de3!2sSanjay%20Health%20Club!5e0!3m2!1sen!2sin!4v1779876152163!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[420px] w-full rounded-[1.5rem] grayscale invert-[0.88] hue-rotate-180"
          />
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Dumbbell className="h-7 w-7 text-amber-300" />
              <p className="text-xl font-black uppercase tracking-[0.18em]">Sanjay Health Club</p>
            </div>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">Discipline Creates Champions.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-bold uppercase tracking-[0.16em] text-zinc-400">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-amber-300">{item}</a>)}
          </div>
          <div className="flex gap-3 text-zinc-300">
            <Camera />
            <Globe2 />
            <Video />
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {activeEquipment ? (
          <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 24 }} className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-[2rem] border border-amber-300/25 bg-[#0b0b0b] shadow-[0_0_80px_rgba(249,115,22,0.2)]">
              <button onClick={() => setActiveEquipment(null)} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/70 text-white"><X /></button>
              <img src={activeEquipment.image} alt={activeEquipment.name} className="h-72 w-full object-cover" />
              <div className="p-6 md:p-8">
                <h3 className="text-4xl font-black uppercase">{activeEquipment.name}</h3>
                <p className="mt-4 text-zinc-300">{activeEquipment.details}</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                    <h4 className="font-black uppercase text-amber-300">Benefits</h4>
                    <ul className="mt-3 space-y-2 text-sm text-zinc-300">{activeEquipment.benefits.map((benefit) => <li key={benefit}>- {benefit}</li>)}</ul>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                    <h4 className="font-black uppercase text-amber-300">Muscle Groups</h4>
                    <p className="mt-3 text-sm text-zinc-300">{activeEquipment.muscles}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                    <h4 className="font-black uppercase text-amber-300">Usage Guidance</h4>
                    <p className="mt-3 text-sm text-zinc-300">{activeEquipment.usage}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                    <h4 className="font-black uppercase text-amber-300">Safety Tips</h4>
                    <p className="mt-3 text-sm text-zinc-300">{activeEquipment.safety}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {lightbox !== null ? (
          <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-black/90 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <button className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/10"><X /></button>
            <motion.img initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} src={gallery[lightbox][1]} alt={gallery[lightbox][0]} className="max-h-[82vh] w-full max-w-6xl rounded-[2rem] object-cover shadow-2xl" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
