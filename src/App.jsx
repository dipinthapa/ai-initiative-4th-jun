import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";

/* ─── PREMIUM PALETTE ───────────────────────────────────────────────────────
   Deep obsidian base • warm gold accent • dusty rose highlight • silver mid  */
const P = {
  bg:       "#08090d",
  bgCard:   "#0f1117",
  bgCard2:  "#13161f",
  gold:     "#c9a84c",
  goldSoft: "#e8c97a",
  goldDim:  "#8a6d2f",
  rose:     "#c47fa0",
  roseDim:  "#7a4a62",
  silver:   "#8899aa",
  silverLt: "#b8ccd8",
  white:    "#eef2f8",
  muted:    "#3d4758",
  border:   "#1e2535",
  borderGold:"#c9a84c44",
};

const NAV_LINKS = ["Services","About","Work","Team","Contact"];

const SERVICES = [
  { icon:"◈", title:"Cloud Architecture",  desc:"Resilient multi-cloud infrastructure designed for zero-downtime at any scale.",          color: P.gold,    delay:0    },
  { icon:"⬡", title:"AI & ML Solutions",   desc:"Custom pipelines that convert raw data into measurable, actionable intelligence.",       color: P.rose,    delay:0.08 },
  { icon:"⬟", title:"Cybersecurity",       desc:"Zero-trust frameworks, threat intelligence, and compliance built for regulated sectors.", color: P.goldSoft,delay:0.16 },
  { icon:"◉", title:"DevOps & CI/CD",      desc:"Automated deployment pipelines that ship faster and fail gracefully.",                   color: P.rose,    delay:0.24 },
  { icon:"⬢", title:"Data Engineering",    desc:"End-to-end data platforms with sub-second analytics at petabyte scale.",               color: P.gold,    delay:0.32 },
  { icon:"◈", title:"Product Design",      desc:"Design systems and UX research that make complex software feel effortless.",            color: P.rose,    delay:0.40 },
];

const STATS = [
  { value:"340+",  label:"Projects Shipped"   },
  { value:"98%",   label:"Client Retention"   },
  { value:"12ms",  label:"Avg Response Time"  },
  { value:"99.97%",label:"Uptime SLA"         },
];

const TEAM = [
  { name:"Aria Nakamura", role:"CEO & Founder",  initials:"AN", color: P.gold    },
  { name:"Dev Krishnan",  role:"CTO",            initials:"DK", color: P.rose    },
  { name:"Zoe Mercer",    role:"Head of AI",     initials:"ZM", color: P.goldSoft},
  { name:"Eli Santos",    role:"Security Lead",  initials:"ES", color: P.silver  },
];

const CLIENTS = ["Vertex AI","CloudNova","DeepStack","Quanta Labs","NeuralForge","ByteNexus","ArcSystem","Luminary"];

const TESTIMONIALS = [
  { text:"fztpl rebuilt our data infrastructure in 6 weeks. Query times dropped from 40 seconds to under 200ms.", author:"Sarah Chen",  co:"CTO, Vertex AI"     },
  { text:"The AI pipeline processes 2M events per second. No other team would tackle that complexity.",              author:"Marcus Obi",  co:"VP Eng, CloudNova"  },
  { text:"Security audit, remediation, and zero-trust rollout — done in one quarter. Absolute professionals.",       author:"Priya Lal",   co:"CISO, DeepStack"    },
];

/* ─── HOOKS ─────────────────────────────────────────────────────────────────*/
function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const check = () => setM(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return m;
}

/* ─── GLASS CARD ─────────────────────────────────────────────────────────────*/
function GlassCard({ children, style={}, accentColor=P.gold, hover=true, noAnim=false }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
      animate={!noAnim && hov ? { y:-5, scale:1.015 } : { y:0, scale:1 }}
      transition={{ type:"spring", stiffness:280, damping:22 }}
      style={{
        background: `linear-gradient(145deg, ${P.bgCard} 0%, ${P.bgCard2} 100%)`,
        border: `1px solid ${hov ? accentColor+"55" : P.border}`,
        borderRadius: 20,
        backdropFilter: "blur(16px)",
        boxShadow: hov
          ? `0 0 32px ${accentColor}18, 0 16px 48px #00000077`
          : `0 4px 20px #00000055`,
        transition: "border 0.3s, box-shadow 0.3s",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─── PREMIUM BUTTON ─────────────────────────────────────────────────────────*/
function PremiumButton({ children, variant="gold", onClick, full=false }) {
  const [hov, setHov] = useState(false);
  const isGold = variant === "gold";
  return (
    <motion.button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      whileTap={{ scale:0.97 }}
      style={{
        background: isGold
          ? hov ? `linear-gradient(135deg, ${P.goldSoft}, ${P.gold})` : `linear-gradient(135deg, ${P.gold}, ${P.goldDim})`
          : hov ? "rgba(200,168,76,0.12)" : "transparent",
        border: `1px solid ${isGold ? (hov ? P.goldSoft : P.gold) : P.goldDim}`,
        color: isGold ? P.bg : (hov ? P.goldSoft : P.silver),
        borderRadius: 10,
        padding: full ? "14px 0" : "13px 32px",
        width: full ? "100%" : "auto",
        fontSize: 14,
        fontWeight: 700,
        fontFamily:"'DM Mono', monospace",
        cursor:"pointer",
        letterSpacing:"0.06em",
        textTransform:"uppercase",
        boxShadow: isGold && hov ? `0 0 28px ${P.gold}44` : "none",
        transition:"all 0.25s",
      }}
    >
      {children}
    </motion.button>
  );
}

/* ─── ANIMATED COUNTER ───────────────────────────────────────────────────────*/
function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true });
  const num = parseInt(value.replace(/[^0-9]/g,""));
  const suffix = value.replace(/[0-9.]/g,"");
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let s = 0; const step = num/60;
    const t = setInterval(() => {
      s += step;
      if (s >= num) { setCount(num); clearInterval(t); }
      else setCount(Math.floor(s));
    }, 16);
    return () => clearInterval(t);
  }, [inView, num]);
  return <span ref={ref}>{inView ? count+suffix : "0"+suffix}</span>;
}

/* ─── SECTION HEADER ─────────────────────────────────────────────────────────*/
function SectionHeader({ tag, title, subtitle, accent=P.gold }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  return (
    <div ref={ref} style={{ textAlign:"center", marginBottom:"clamp(40px,6vw,64px)" }}>
      <motion.span
        initial={{ opacity:0, y:16 }}
        animate={inView ? { opacity:1, y:0 } : {}}
        transition={{ duration:0.5 }}
        style={{
          display:"inline-block",
          background:`${accent}10`,
          border:`1px solid ${accent}40`,
          color:accent,
          borderRadius:100,
          padding:"5px 18px",
          fontSize:"clamp(10px,2vw,12px)",
          fontFamily:"'DM Mono', monospace",
          letterSpacing:"0.18em",
          textTransform:"uppercase",
          marginBottom:20,
        }}
      >{tag}</motion.span>
      <motion.h2
        initial={{ opacity:0, y:24 }}
        animate={inView ? { opacity:1, y:0 } : {}}
        transition={{ duration:0.55, delay:0.1 }}
        style={{ fontSize:"clamp(1.8rem,5vw,3rem)", fontWeight:800, color:P.white, margin:"0 0 16px", lineHeight:1.15, fontFamily:"'Syne', sans-serif" }}
      >{title}</motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity:0, y:18 }}
          animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.5, delay:0.2 }}
          style={{ color:P.silver, fontSize:"clamp(15px,2vw,17px)", maxWidth:540, margin:"0 auto", lineHeight:1.75 }}
        >{subtitle}</motion.p>
      )}
    </div>
  );
}

/* ─── NAVBAR ─────────────────────────────────────────────────────────────────*/
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => { if (!isMobile) setOpen(false); }, [isMobile]);

  return (
    <>
      <motion.nav
        initial={{ y:-70 }}
        animate={{ y:0 }}
        transition={{ duration:0.7, ease:[0.16,1,0.3,1] }}
        style={{
          position:"fixed", top:0, left:0, right:0, zIndex:200,
          padding:"0 clamp(16px,5vw,48px)",
          height:64,
          display:"flex", alignItems:"center", justifyContent:"space-between",
          background: scrolled ? "rgba(8,9,13,0.92)" : "transparent",
          borderBottom: scrolled ? `1px solid ${P.border}` : "1px solid transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          transition:"all 0.35s",
        }}
      >
        {/* Logo */}
        <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:20, color:P.white, flexShrink:0 }}>
          fzt<span style={{ color:P.gold }}>pl</span>
        </div>

        {/* Desktop nav */}
        {!isMobile && (
          <div style={{ display:"flex", gap:36, alignItems:"center" }}>
            {NAV_LINKS.map(l => (
              <motion.a key={l} href={`#${l.toLowerCase()}`}
                whileHover={{ color:P.goldSoft }}
                style={{ color:P.muted, fontSize:13, fontFamily:"'DM Mono', monospace", textDecoration:"none", letterSpacing:"0.06em", transition:"color 0.2s" }}
              >{l}</motion.a>
            ))}
          </div>
        )}

        {/* Desktop CTA / Hamburger */}
        {isMobile ? (
          <button onClick={() => setOpen(o=>!o)} style={{ background:"none", border:"none", cursor:"pointer", padding:8, display:"flex", flexDirection:"column", gap:5 }}>
            {[0,1,2].map(i => (
              <motion.span key={i}
                animate={open ? (i===0?{rotate:45,y:9}:i===1?{opacity:0}:{rotate:-45,y:-9}):{rotate:0,y:0,opacity:1}}
                style={{ display:"block", width:22, height:2, background:P.gold, borderRadius:2 }}
              />
            ))}
          </button>
        ) : (
          <PremiumButton variant="gold">Hire Us</PremiumButton>
        )}
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobile && open && (
          <motion.div
            initial={{ opacity:0, x:"100%" }}
            animate={{ opacity:1, x:0 }}
            exit={{ opacity:0, x:"100%" }}
            transition={{ type:"tween", duration:0.3 }}
            style={{
              position:"fixed", top:0, right:0, bottom:0, width:"80vw", maxWidth:320,
              background:`linear-gradient(180deg, #0c0d14 0%, ${P.bg} 100%)`,
              borderLeft:`1px solid ${P.border}`,
              zIndex:199,
              display:"flex", flexDirection:"column",
              padding:"88px 32px 48px",
              gap:8,
            }}
          >
            {NAV_LINKS.map((l,i) => (
              <motion.a key={l} href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                initial={{ opacity:0, x:20 }}
                animate={{ opacity:1, x:0 }}
                transition={{ delay:i*0.07 }}
                style={{ color:P.silver, fontFamily:"'Syne', sans-serif", fontSize:22, fontWeight:700, textDecoration:"none", padding:"12px 0", borderBottom:`1px solid ${P.border}`, transition:"color 0.2s" }}
              >{l}</motion.a>
            ))}
            <div style={{ marginTop:32 }}>
              <PremiumButton variant="gold" full onClick={() => setOpen(false)}>Hire Us</PremiumButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isMobile && open && (
          <motion.div onClick={() => setOpen(false)}
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:198, backdropFilter:"blur(4px)" }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── HERO ───────────────────────────────────────────────────────────────────*/
function HeroSection() {
  const { scrollY } = useScroll();
  const yPara = useTransform(scrollY, [0,600],[0,100]);
  const fadeOut = useTransform(scrollY, [0,400],[1,0]);
  const [mouse, setMouse] = useState({ x:0, y:0 });
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return;
    const h = e => setMouse({ x:e.clientX/window.innerWidth-0.5, y:e.clientY/window.innerHeight-0.5 });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, [isMobile]);

  const words = ["PRECISION", "BUILT", "FOR", "SCALE."];

  return (
    <section style={{ minHeight:"100svh", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden", padding:"clamp(100px,16vw,140px) clamp(20px,6vw,48px) clamp(60px,10vw,100px)" }}>
      {/* Grid */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:`linear-gradient(${P.gold}08 1px, transparent 1px), linear-gradient(90deg, ${P.gold}08 1px, transparent 1px)`,
        backgroundSize:"clamp(40px,6vw,72px) clamp(40px,6vw,72px)",
        transform: isMobile ? "none" : `translate(${mouse.x*14}px,${mouse.y*14}px)`,
        transition:"transform 0.5s ease",
      }}/>
      {/* Glows */}
      <div style={{ position:"absolute", top:"10%", left:"-5%", width:"clamp(300px,50vw,600px)", height:"clamp(300px,50vw,600px)", background:`radial-gradient(circle, ${P.gold}14 0%, transparent 65%)`, pointerEvents:"none" }}/>
      <div style={{ position:"absolute", bottom:"5%", right:"-10%", width:"clamp(250px,45vw,550px)", height:"clamp(250px,45vw,550px)", background:`radial-gradient(circle, ${P.rose}10 0%, transparent 65%)`, pointerEvents:"none" }}/>

      <motion.div style={{ y:yPara, opacity:fadeOut, position:"relative", zIndex:1, textAlign:"center", maxWidth:960, width:"100%" }}>
        {/* Status pill */}
        <motion.div initial={{ opacity:0, scale:0.85 }} animate={{ opacity:1, scale:1 }} transition={{ duration:0.6 }}
          style={{ display:"inline-flex", alignItems:"center", gap:10, background:`${P.gold}10`, border:`1px solid ${P.gold}30`, borderRadius:100, padding:"6px 20px", marginBottom:"clamp(24px,4vw,40px)" }}
        >
          <motion.span animate={{ opacity:[1,0.3,1] }} transition={{ repeat:Infinity, duration:2 }}
            style={{ width:7, height:7, borderRadius:"50%", background:P.gold, boxShadow:`0 0 8px ${P.gold}`, flexShrink:0 }}
          />
          <span style={{ color:P.silver, fontSize:"clamp(11px,2vw,13px)", fontFamily:"'DM Mono', monospace", letterSpacing:"0.08em" }}>Systems Online — 99.97% Uptime</span>
        </motion.div>

        {/* Headline */}
        <div style={{ marginBottom:"clamp(16px,3vw,24px)", overflow:"hidden" }}>
          {words.map((w,i) => (
            <motion.span key={w}
              initial={{ y:120, opacity:0 }}
              animate={{ y:0, opacity:1 }}
              transition={{ delay:0.2+i*0.1, duration:0.75, ease:[0.16,1,0.3,1] }}
              style={{
                display:"inline-block",
                fontSize:"clamp(2.6rem,9vw,7rem)",
                fontWeight:800,
                fontFamily:"'Syne', sans-serif",
                letterSpacing:"-0.02em",
                lineHeight:1.05,
                color: w === "SCALE." ? "transparent" : P.white,
                background: w === "SCALE." ? `linear-gradient(135deg, ${P.gold}, ${P.goldSoft}, ${P.rose})` : "none",
                WebkitBackgroundClip: w === "SCALE." ? "text" : "none",
                WebkitTextFillColor: w === "SCALE." ? "transparent" : undefined,
                marginRight:"0.28em",
              }}
            >{w}</motion.span>
          ))}
        </div>

        {/* Subheading */}
        <motion.p initial={{ opacity:0, y:28 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.75, duration:0.6 }}
          style={{ color:P.silver, fontSize:"clamp(15px,2.5vw,19px)", maxWidth:580, margin:"0 auto clamp(36px,6vw,52px)", lineHeight:1.8 }}
        >
          We engineer mission-critical infrastructure, AI systems, and digital platforms for companies that cannot afford to fail.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.95 }}
          style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}
        >
          <PremiumButton variant="gold">Start a Project →</PremiumButton>
          <PremiumButton variant="outline">View Our Work</PremiumButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.5 }}
          style={{ marginTop:"clamp(48px,8vw,80px)", display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}
        >
          <span style={{ color:P.muted, fontSize:10, fontFamily:"'DM Mono', monospace", letterSpacing:"0.14em" }}>SCROLL</span>
          <motion.div animate={{ y:[0,10,0] }} transition={{ repeat:Infinity, duration:1.6, ease:"easeInOut" }}
            style={{ width:1, height:36, background:`linear-gradient(to bottom, ${P.gold}, transparent)` }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── CLIENTS TICKER ─────────────────────────────────────────────────────────*/
function ClientsSection() {
  return (
    <section style={{ padding:"clamp(40px,6vw,64px) 0", overflow:"hidden", borderTop:`1px solid ${P.border}`, borderBottom:`1px solid ${P.border}` }}>
      <p style={{ textAlign:"center", color:P.muted, fontSize:11, fontFamily:"'DM Mono', monospace", letterSpacing:"0.16em", marginBottom:"clamp(20px,4vw,32px)" }}>TRUSTED BY TEAMS AT</p>
      <div style={{ position:"relative" }}>
        <div style={{ position:"absolute", left:0, top:0, bottom:0, width:"clamp(60px,12vw,160px)", background:`linear-gradient(to right, ${P.bg}, transparent)`, zIndex:2 }}/>
        <div style={{ position:"absolute", right:0, top:0, bottom:0, width:"clamp(60px,12vw,160px)", background:`linear-gradient(to left, ${P.bg}, transparent)`, zIndex:2 }}/>
        <motion.div animate={{ x:["0%","-50%"] }} transition={{ repeat:Infinity, duration:24, ease:"linear" }}
          style={{ display:"flex", gap:"clamp(36px,8vw,80px)", width:"max-content", alignItems:"center" }}
        >
          {[...CLIENTS,...CLIENTS].map((c,i) => (
            <span key={i} style={{ color:P.muted, fontSize:"clamp(14px,2vw,18px)", fontWeight:700, fontFamily:"'Syne', sans-serif", letterSpacing:"0.05em", whiteSpace:"nowrap" }}>{c}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── STATS ──────────────────────────────────────────────────────────────────*/
function StatsSection() {
  return (
    <section style={{ padding:"clamp(60px,8vw,100px) clamp(20px,5vw,48px)" }}>
      <div style={{ maxWidth:1000, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(clamp(130px,20vw,200px), 1fr))", gap:2 }}>
        {STATS.map((s,i) => (
          <GlassCard key={s.label} hover={false} noAnim style={{
            padding:"clamp(28px,5vw,44px) clamp(16px,3vw,24px)",
            textAlign:"center",
            borderRadius: i===0 ? "20px 0 0 20px" : i===STATS.length-1 ? "0 20px 20px 0" : 0,
          }}>
            <div style={{ fontSize:"clamp(1.8rem,5vw,3rem)", fontWeight:800, fontFamily:"'Syne', sans-serif", background:`linear-gradient(135deg, ${P.gold}, ${P.goldSoft})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:8 }}>
              <AnimatedCounter value={s.value}/>
            </div>
            <div style={{ color:P.muted, fontSize:"clamp(10px,1.5vw,12px)", fontFamily:"'DM Mono', monospace", letterSpacing:"0.08em" }}>{s.label}</div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

/* ─── SERVICES ───────────────────────────────────────────────────────────────*/
function ServicesSection() {
  return (
    <section id="services" style={{ padding:"clamp(60px,10vw,120px) clamp(20px,5vw,48px)" }}>
      <div style={{ maxWidth:1120, margin:"0 auto" }}>
        <SectionHeader tag="// Services" title="What We Build" subtitle="From infrastructure to AI — we cover the full stack, end to end."/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(clamp(280px,30vw,340px), 1fr))", gap:"clamp(16px,3vw,24px)" }}>
          {SERVICES.map((s,i) => {
            const ref = useRef(null);
            const inView = useInView(ref, { once:true, margin:"-50px" });
            return (
              <motion.div key={s.title} ref={ref}
                initial={{ opacity:0, y:36 }}
                animate={inView ? { opacity:1, y:0 } : {}}
                transition={{ delay:s.delay, duration:0.65, ease:[0.16,1,0.3,1] }}
              >
                <GlassCard accentColor={s.color} style={{ padding:"clamp(24px,4vw,36px)", height:"100%", display:"flex", flexDirection:"column" }}>
                  <div style={{ fontSize:"clamp(28px,4vw,38px)", marginBottom:18, color:s.color, lineHeight:1 }}>{s.icon}</div>
                  <h3 style={{ fontSize:"clamp(16px,2.5vw,20px)", fontWeight:700, color:P.white, fontFamily:"'Syne', sans-serif", marginBottom:12 }}>{s.title}</h3>
                  <p style={{ color:P.silver, lineHeight:1.75, fontSize:"clamp(13px,1.8vw,15px)", margin:0, flex:1 }}>{s.desc}</p>
                  <motion.div whileHover={{ x:5 }}
                    style={{ marginTop:24, color:s.color, fontSize:"clamp(11px,1.5vw,13px)", fontFamily:"'DM Mono', monospace", cursor:"pointer", display:"inline-flex", alignItems:"center", gap:6 }}
                  >Learn more →</motion.div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── ABOUT ──────────────────────────────────────────────────────────────────*/
function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  const isMobile = useIsMobile();
  const termLines = [
    { cmd:"$ ping fztpl.com",     res:"PONG: 4ms latency",        c:P.gold    },
    { cmd:"$ uptime --check",   res:"99.97% over 365 days",     c:P.goldSoft},
    { cmd:"$ clients --count",  res:"340 satisfied clients",    c:P.rose    },
    { cmd:"$ nps --score",      res:"NPS: 78 (World Class)",    c:P.gold    },
    { cmd:"$ status",           res:"All systems nominal ✓",    c:P.goldSoft},
  ];
  return (
    <section id="about" style={{ padding:"clamp(60px,10vw,120px) clamp(20px,5vw,48px)" }}>
      <div ref={ref} style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap:"clamp(40px,6vw,80px)", alignItems:"center" }}>
        <motion.div initial={{ opacity:0, x:isMobile?0:-40 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:0.8, ease:[0.16,1,0.3,1] }}>
          <span style={{ display:"inline-block", background:`${P.rose}10`, border:`1px solid ${P.rose}40`, color:P.rose, borderRadius:100, padding:"4px 16px", fontSize:11, fontFamily:"'DM Mono', monospace", letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:24 }}>// About</span>
          <h2 style={{ fontSize:"clamp(1.8rem,4vw,2.8rem)", fontWeight:800, color:P.white, fontFamily:"'Syne', sans-serif", lineHeight:1.2, marginBottom:20 }}>
            We obsess over details others skip.
          </h2>
          <p style={{ color:P.silver, lineHeight:1.8, fontSize:"clamp(14px,2vw,16px)", marginBottom:16 }}>
            Founded in 2018, fztpl emerged from a single frustration: enterprise software was either beautifully designed but brittle, or rock-solid but impossible to use.
          </p>
          <p style={{ color:P.silver, lineHeight:1.8, fontSize:"clamp(14px,2vw,16px)", marginBottom:40 }}>
            We built a team that refuses to accept that trade-off — delivering for 340+ clients across finance, healthcare, defense, and deep tech.
          </p>
          <PremiumButton variant="outline">Our Story →</PremiumButton>
        </motion.div>

        <motion.div initial={{ opacity:0, x:isMobile?0:40 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:0.8, delay:0.2, ease:[0.16,1,0.3,1] }}>
          <GlassCard hover={false} accentColor={P.gold} style={{ overflow:"hidden", padding:0 }}>
            {/* Terminal titlebar */}
            <div style={{ background:"#0a0b10", padding:"10px 20px", borderBottom:`1px solid ${P.border}`, display:"flex", alignItems:"center", gap:8 }}>
              {["#ff5f56","#ffbd2e","#27c93f"].map(c => <div key={c} style={{ width:11, height:11, borderRadius:"50%", background:c }}/>)}
              <span style={{ color:P.muted, fontSize:11, fontFamily:"'DM Mono', monospace", marginLeft:10 }}>fztpl ~ dashboard</span>
            </div>
            <div style={{ padding:"clamp(20px,4vw,32px)", fontFamily:"'DM Mono', monospace", fontSize:"clamp(11px,1.8vw,13px)", lineHeight:2.2 }}>
              {termLines.map((l,i) => (
                <motion.div key={l.cmd}
                  initial={{ opacity:0, x:-10 }}
                  animate={inView?{opacity:1,x:0}:{}}
                  transition={{ delay:0.5+i*0.13 }}
                >
                  <span style={{ color:P.muted }}>{l.cmd}</span><br/>
                  <span style={{ color:l.c }}>{l.res}</span>
                </motion.div>
              ))}
              <motion.span animate={{ opacity:[1,0] }} transition={{ repeat:Infinity, duration:0.85 }} style={{ color:P.gold }}>▋</motion.span>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ───────────────────────────────────────────────────────────*/
function TestimonialsSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a+1)%TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <section style={{ padding:"clamp(60px,10vw,120px) clamp(20px,5vw,48px)" }}>
      <div style={{ maxWidth:760, margin:"0 auto" }}>
        <SectionHeader tag="// Testimonials" title="Clients Don't Lie" accent={P.rose}/>
        <div style={{ position:"relative", minHeight:220 }}>
          <AnimatePresence mode="wait">
            <motion.div key={active}
              initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-20 }}
              transition={{ duration:0.5 }}
            >
              <GlassCard hover={false} accentColor={P.rose} style={{ padding:"clamp(28px,6vw,52px)", textAlign:"center" }}>
                {/* Quote mark */}
                <div style={{ fontSize:48, lineHeight:1, color:`${P.rose}30`, fontFamily:"Georgia, serif", marginBottom:8 }}>"</div>
                <p style={{ color:P.silverLt, fontSize:"clamp(15px,2.5vw,19px)", lineHeight:1.8, marginBottom:28, fontStyle:"italic" }}>
                  {TESTIMONIALS[active].text}
                </p>
                <div style={{ width:40, height:1, background:`linear-gradient(to right, transparent, ${P.rose}, transparent)`, margin:"0 auto 20px" }}/>
                <div style={{ color:P.goldSoft, fontWeight:700, fontFamily:"'Syne', sans-serif", fontSize:"clamp(13px,2vw,15px)" }}>{TESTIMONIALS[active].author}</div>
                <div style={{ color:P.muted, fontSize:"clamp(11px,1.5vw,13px)", fontFamily:"'DM Mono', monospace", marginTop:4 }}>{TESTIMONIALS[active].co}</div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:24 }}>
          {TESTIMONIALS.map((_,i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{ width:i===active?32:8, height:8, borderRadius:100, background:i===active?P.gold:P.border, border:"none", cursor:"pointer", transition:"all 0.35s" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TEAM ───────────────────────────────────────────────────────────────────*/
function TeamSection() {
  return (
    <section id="team" style={{ padding:"clamp(60px,10vw,120px) clamp(20px,5vw,48px)" }}>
      <div style={{ maxWidth:920, margin:"0 auto" }}>
        <SectionHeader tag="// Team" title="The People Behind the Code" subtitle="Small team, outsized impact. Every member is both a specialist and a generalist." accent={P.gold}/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(clamp(160px,20vw,210px), 1fr))", gap:"clamp(14px,3vw,24px)" }}>
          {TEAM.map((m,i) => {
            const ref = useRef(null);
            const inView = useInView(ref, { once:true });
            return (
              <motion.div ref={ref} key={m.name}
                initial={{ opacity:0, y:36 }} animate={inView?{opacity:1,y:0}:{}}
                transition={{ delay:i*0.1, duration:0.65 }}
              >
                <GlassCard accentColor={m.color} style={{ padding:"clamp(24px,4vw,36px)", textAlign:"center" }}>
                  <motion.div whileHover={{ scale:1.1 }}
                    style={{ width:"clamp(56px,8vw,72px)", height:"clamp(56px,8vw,72px)", borderRadius:"50%", background:`${m.color}18`, border:`1.5px solid ${m.color}44`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto clamp(16px,3vw,22px)", fontSize:"clamp(14px,2vw,18px)", fontWeight:700, color:m.color, fontFamily:"'DM Mono', monospace" }}
                  >{m.initials}</motion.div>
                  <div style={{ fontWeight:700, color:P.white, fontFamily:"'Syne', sans-serif", marginBottom:6, fontSize:"clamp(14px,2vw,16px)" }}>{m.name}</div>
                  <div style={{ color:P.muted, fontSize:"clamp(10px,1.5vw,12px)", fontFamily:"'DM Mono', monospace" }}>{m.role}</div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ────────────────────────────────────────────────────────────────────*/
function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  return (
    <section id="contact" style={{ padding:"clamp(60px,10vw,120px) clamp(20px,5vw,48px)" }}>
      <div ref={ref} style={{ maxWidth:820, margin:"0 auto", textAlign:"center" }}>
        <GlassCard hover={false} accentColor={P.gold} style={{ padding:"clamp(48px,8vw,88px) clamp(24px,6vw,64px)", position:"relative", overflow:"hidden" }}>
          {/* Decorative glows */}
          <div style={{ position:"absolute", top:"-40%", left:"-10%", width:"60%", height:"180%", background:`radial-gradient(ellipse, ${P.gold}10 0%, transparent 70%)`, pointerEvents:"none" }}/>
          <div style={{ position:"absolute", bottom:"-40%", right:"-10%", width:"60%", height:"180%", background:`radial-gradient(ellipse, ${P.rose}08 0%, transparent 70%)`, pointerEvents:"none" }}/>
          {/* Gold separator line */}
          <div style={{ width:48, height:2, background:`linear-gradient(to right, transparent, ${P.gold}, transparent)`, margin:"0 auto 28px" }}/>
          <motion.div initial={{ opacity:0, y:28 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.7 }}>
            <span style={{ display:"inline-block", color:P.gold, fontFamily:"'DM Mono', monospace", fontSize:"clamp(10px,1.5vw,12px)", letterSpacing:"0.18em", marginBottom:20 }}>// READY TO BUILD?</span>
            <h2 style={{ fontSize:"clamp(1.8rem,5vw,3.4rem)", fontWeight:800, fontFamily:"'Syne', sans-serif", color:P.white, marginBottom:20, lineHeight:1.15 }}>
              Let's engineer something{" "}
              <span style={{ background:`linear-gradient(135deg, ${P.gold}, ${P.goldSoft}, ${P.rose})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>remarkable.</span>
            </h2>
            <p style={{ color:P.silver, fontSize:"clamp(14px,2vw,17px)", lineHeight:1.75, maxWidth:440, margin:"0 auto clamp(32px,5vw,48px)" }}>
              Tell us what you're building. We'll tell you how to make it bulletproof.
            </p>
            <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
              <PremiumButton variant="gold">Book a Call →</PremiumButton>
              <PremiumButton variant="outline">Send a Brief</PremiumButton>
            </div>
          </motion.div>
        </GlassCard>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────────────────────*/
function Footer() {
  return (
    <footer style={{ borderTop:`1px solid ${P.border}`, padding:"clamp(32px,5vw,52px) clamp(20px,5vw,48px)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
        <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:18, color:P.white }}>
          fzt<span style={{ color:P.gold }}>pl</span>
        </div>
        <p style={{ color:P.muted, fontSize:12, fontFamily:"'DM Mono', monospace" }}>© 2025 fztpl Systems. All rights reserved.</p>
        <div style={{ display:"flex", gap:24 }}>
          {["Privacy","Terms","Security"].map(l => (
            <span key={l} style={{ color:P.muted, fontSize:12, fontFamily:"'DM Mono', monospace", cursor:"pointer" }}>{l}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─── APP ─────────────────────────────────────────────────────────────────────*/
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@400;500&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; -webkit-text-size-adjust:100%; }
        body { background:${P.bg}; color:${P.white}; overflow-x:hidden; }
        ::-webkit-scrollbar { width:3px; }
        ::-webkit-scrollbar-track { background:${P.bg}; }
        ::-webkit-scrollbar-thumb { background:${P.goldDim}; border-radius:2px; }
        ::selection { background:${P.gold}33; }
        img { max-width:100%; }
      `}</style>
      <div style={{ background:P.bg, minHeight:"100vh" }}>
        <Navbar/>
        <HeroSection/>
        <ClientsSection/>
        <StatsSection/>
        <ServicesSection/>
        <AboutSection/>
        <TestimonialsSection/>
        <TeamSection/>
        <CTASection/>
        <Footer/>
      </div>
    </>
  );
}