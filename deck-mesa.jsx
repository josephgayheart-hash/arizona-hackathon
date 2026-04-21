// Direction B: "Mesa" — bold graphic, tight sans, color-blocked, punchier.
// Same content as Canyon, different visual system. Exposes <DeckMesa />.

const MESA = {
  cream: '#F6E9D0',
  paper: '#FBF5E7',
  ink: '#12100E',
  red: '#D13B1C',
  rust: '#A52A10',
  sun: '#F2A23D',
  cactus: '#5BAE3A',
  night: '#0E1A2B',
  dust: '#8C7A5E',
  line: 'rgba(18,16,14,0.18)',
};

const mesaFonts = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Archivo+Black&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap');
`;

function MesaSlide({ children, bg = MESA.paper, ink = MESA.ink, label, pad = true, style = {} }) {
  return (
    <section data-screen-label={label} style={{
      position: 'relative', width: '100%', height: '100%',
      background: bg, color: ink,
      fontFamily: 'Archivo, system-ui, sans-serif',
      overflow: 'hidden',
      padding: pad ? '64px 80px' : 0,
      boxSizing: 'border-box',
      ...style,
    }}>
      <SlideCorner label={label} />
      {children}
    </section>
  );
}

function SlideCorner({ label }) {
  if (!label) return null;
  return (
    <div style={{
      position: 'absolute', top: 24, right: 28, display: 'flex', alignItems: 'center', gap: 10,
      fontFamily: 'DM Mono, monospace', fontSize: 11, letterSpacing: '0.1em',
      color: 'currentColor', opacity: 0.45, zIndex: 2,
    }}>
      <div style={{ width: 8, height: 8, background: MESA.red, borderRadius: 4 }} />
      <div>{label.toUpperCase()}</div>
    </div>
  );
}

function Tag({ children, bg = MESA.red, color = '#fff' }) {
  return <span style={{
    display: 'inline-block', padding: '6px 12px', background: bg, color,
    fontFamily: 'DM Mono, monospace', fontSize: 11, letterSpacing: '0.1em',
    textTransform: 'uppercase', fontWeight: 500,
  }}>{children}</span>;
}

function BigNum({ children, color = MESA.red }) {
  return <span style={{
    fontFamily: 'Archivo Black, sans-serif', color,
    fontSize: 'inherit', letterSpacing: '-0.04em',
  }}>{children}</span>;
}

// ── Shared decorative components ─────────────────────────────────────────

// Saguaro cactus — chunky 3-part silhouette matching hand-drawn reference.
// Main trunk + right arm that bends UP + shorter left arm that bends UP.
function SaguaroCactus({ size = 200, color, style = {} }) {
  const c = color || '#5BAE3A';
  // viewBox 100 × 180. Ground = y=178. Trunk top = y=8. Arms bend up via L-shaped rounded paths.
  return (
    <svg viewBox="0 0 100 180" width={size * (100/180)} height={size}
      style={{ display: 'block', overflow: 'visible', ...style }}>
      {/* RIGHT ARM — L-path: horizontal stub out of trunk at y=100, then vertical up to y=30.
          Built as a thick stroke with rounded ends + a small connector into the trunk. */}
      <path fill="none" stroke={c} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"
        d="M 55 105 L 75 105 L 75 38" />

      {/* LEFT ARM — shorter */}
      <path fill="none" stroke={c} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"
        d="M 45 120 L 28 120 L 28 70" />

      {/* TRUNK — tall rounded capsule, wider than arms */}
      <path fill={c} d="
        M 38 22
        Q 38 8 50 8
        Q 62 8 62 22
        L 62 168
        Q 62 178 50 178
        Q 38 178 38 168
        Z
      "/>
    </svg>
  );
}

// Desert mountain silhouette — for gradient hero slides
function MountainSilhouette({ color, opacity = 1, style = {}, variant = 'a' }) {
  const c = color || MESA.rust;
  const paths = {
    a: "M0,220 L200,220 L320,120 L520,160 L680,80 L880,140 L1080,40 L1280,120 L1480,70 L1720,140 L1920,100 L1920,400 L0,400 Z",
    b: "M0,260 L180,260 L280,210 L480,240 L640,180 L840,220 L1080,160 L1280,210 L1480,180 L1720,230 L1920,200 L1920,400 L0,400 Z",
  };
  return (
    <svg viewBox="0 0 1920 400" preserveAspectRatio="none"
      style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 'auto', opacity, ...style }}>
      <path d={paths[variant]} fill={c} />
    </svg>
  );
}

// Heaven-to-desert gradient background block
function DesertGradient({ from = MESA.night, via = MESA.rust, to = MESA.sun, style = {} }) {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: `linear-gradient(180deg, ${from} 0%, ${from} 38%, ${via} 72%, ${to} 100%)`,
      ...style,
    }} />
  );
}

// Radial sun-glow behind hero text
function SunGlow({ x = '75%', y = '28%', size = 520, color = MESA.sun, intensity = 0.55 }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: size, height: size,
      borderRadius: '50%', transform: 'translate(-50%, -50%)',
      background: `radial-gradient(circle, ${color} 0%, ${color}AA 30%, transparent 65%)`,
      opacity: intensity, filter: 'blur(12px)', pointerEvents: 'none',
    }} />
  );
}

// UofA-inspired mark: cactus + striped mountain + sun + wordmark block
function ArizonaMark({ width = 360 }) {
  const h = width * 0.7;
  return (
    <svg viewBox="0 0 360 252" width={width} height={h} style={{ display: 'block' }}>
      {/* Outer white shield */}
      <path d="M28,40 Q28,20 50,20 L310,20 Q332,20 332,40 L332,210 Q332,232 310,232 L50,232 Q28,232 28,210 Z"
        fill="#FBF5E7" stroke={MESA.night} strokeWidth="2" />
      {/* Striped mountain */}
      <g clipPath="url(#mountClip)">
        <rect x="36" y="30" width="288" height="130" fill="#FBF5E7" />
        {[...Array(14)].map((_, i) => (
          <rect key={i} x="36" y={40 + i * 8} width="288" height="3.5" fill={MESA.night} />
        ))}
      </g>
      <defs>
        <clipPath id="mountClip">
          <path d="M36,160 L36,160 Q90,120 130,110 Q170,100 200,80 Q225,62 260,70 Q290,76 324,112 L324,160 Z" />
        </clipPath>
      </defs>
      {/* Mountain outline */}
      <path d="M36,160 Q90,120 130,110 Q170,100 200,80 Q225,62 260,70 Q290,76 324,112 L324,160 Z"
        fill="none" stroke={MESA.night} strokeWidth="2" />
      {/* Sun with stripes */}
      <g>
        <circle cx="270" cy="72" r="22" fill={MESA.red} />
        {[0,1,2,3].map(i => (
          <rect key={i} x="250" y={60 + i*6} width="40" height="2.2" fill="#FBF5E7" />
        ))}
      </g>
      {/* Cactus */}
      <g transform="translate(82,42)">
        <rect x="18" y="0" width="12" height="118" rx="4" fill={MESA.cactus} />
        <path d="M18,56 L18,44 Q18,36 10,36 L4,36 Q-2,36 -2,42 L-2,70 Q-2,76 4,76 L8,76 L8,56 Z" fill={MESA.cactus} />
        <path d="M30,64 L30,52 Q30,46 38,46 L44,46 Q50,46 50,52 L50,78 Q50,84 44,84 L40,84 L40,64 Z" fill={MESA.cactus} />
      </g>
      {/* Red Arizona bar */}
      <rect x="36" y="160" width="288" height="56" fill={MESA.red} />
      {/* Navy block under */}
      <path d="M36,216 L324,216 L310,230 L50,230 Z" fill={MESA.night} />
      {/* Wordmark text */}
      <text x="180" y="200" textAnchor="middle" fill="#FBF5E7"
        fontFamily="Archivo Black, sans-serif" fontSize="40" letterSpacing="2" fontWeight="900">
        ARIZONA
      </text>
    </svg>
  );
}

// Placeholder tile
function MesaPlaceholder({ label, h = 180, bg = MESA.sun }) {
  const stripe = `repeating-linear-gradient(-45deg, rgba(0,0,0,0.08) 0 10px, transparent 10px 22px)`;
  return (
    <div style={{
      height: h, background: bg,
      backgroundImage: stripe, backgroundColor: bg,
      display: 'flex', alignItems: 'flex-end', padding: 14,
      fontFamily: 'DM Mono, monospace', fontSize: 11, color: MESA.ink, letterSpacing: '0.06em',
      textTransform: 'uppercase',
    }}>[ {label} ]</div>
  );
}

// ── Vibe Coding: deeper textual definition ───────────────────────────────
function M_VibeDefDeep() {
  return (
    <MesaSlide pad={false} bg={MESA.night} ink={MESA.cream} label="04 Vibe Coding Defined">
      <DesertGradient from={MESA.night} via={MESA.rust} to={MESA.red} />
      <SunGlow x="85%" y="30%" size={500} color={MESA.sun} intensity={0.4} />
      <div style={{ position: 'absolute', bottom: 20, right: 60, zIndex: 3, opacity: 0.55 }}>
        <SaguaroCactus size={432} color={MESA.cactus} />
      </div>
      <div style={{ position: 'relative', height: '100%', padding: '64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Tag bg={MESA.sun} color={MESA.ink}>§ 01 · DEFINITION</Tag>
        <div>
          <div style={{ fontFamily: 'Archivo Black', fontSize: 120, lineHeight: 0.92, letterSpacing: '-0.04em', color: MESA.cream }}>
            VIBE CODING<br/>IS…
          </div>
          <div style={{ marginTop: 36, maxWidth: 1320, fontFamily: 'Instrument Serif', fontSize: 36, lineHeight: 1.35, color: MESA.cream, fontStyle: 'italic' }}>
            …<span style={{ color: MESA.sun, fontStyle: 'normal', fontFamily: 'Archivo Black' }}>the practice of building software by describing what you want</span> in plain English —
            and letting a capable model write, run, and iterate on the code while you steer.
          </div>
          <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20, maxWidth: 1560 }}>
            <div style={{ background: 'rgba(246,233,208,0.08)', border: `1px solid rgba(246,233,208,0.18)`, padding: '20px 22px', color: MESA.cream }}>
              <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', color: MESA.sun, marginBottom: 6 }}>IT IS —</div>
              <div style={{ fontFamily: 'Archivo', fontWeight: 600, fontSize: 17, lineHeight: 1.55 }}>
                Intent over syntax. Taste over boilerplate. You're the director; the model is the crew. Every version is saved, every step is reversible, and the output is a real, deployed URL.
              </div>
            </div>
            <div style={{ background: 'rgba(18,16,14,0.55)', border: `1px solid rgba(246,233,208,0.18)`, padding: '20px 22px', color: MESA.cream }}>
              <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', color: MESA.red, marginBottom: 6 }}>IT IS NOT —</div>
              <div style={{ fontFamily: 'Archivo', fontWeight: 600, fontSize: 17, lineHeight: 1.55 }}>
                "Type a sentence, get an app." It is not magic, not no-code templates, not a bypass for judgment. You still decide what's good — the model just moves faster than your fingers can.
              </div>
            </div>
          </div>
        </div>
        <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', opacity: 0.6, color: MESA.cream }}>
          COINED · ANDREJ KARPATHY · 2025 · <span style={{ color: MESA.sun }}>"FULLY GIVE IN TO THE VIBES."</span>
        </div>
      </div>
    </MesaSlide>
  );
}

// ── Lovable: how it works (6-step loop) ──────────────────────────────────
function M_LovableLoop() {
  return (
    <MesaSlide bg={MESA.cream} label="08 How Lovable Works">
      <Tag>§ 02 · HOW IT WORKS</Tag>
      <div style={{ marginTop: 24, fontFamily: 'Archivo Black', fontSize: 100, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        FROM IDEA<br/>
        <span style={{ color: MESA.red }}>TO URL.</span>
      </div>
      <div style={{ marginTop: 20, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 24, color: MESA.rust, maxWidth: 1200 }}>
        The loop you'll run a hundred times this weekend. Free steps in cream, paid steps in ink.
      </div>
      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
        {LOVABLE_LOOP.map((s, i) => {
          const dark = i === 2; // Generate step is paid
          return (
            <div key={s.n} style={{
              background: dark ? MESA.ink : MESA.cream,
              color: dark ? MESA.cream : MESA.ink,
              border: dark ? 'none' : `2px solid ${MESA.ink}`,
              padding: '20px 18px', minHeight: 280,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              position: 'relative',
            }}>
              <div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.14em', color: dark ? MESA.sun : MESA.red }}>STEP · {s.n}</div>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 34, letterSpacing: '-0.03em', marginTop: 8 }}>{s.t}</div>
                <div style={{ marginTop: 12, fontSize: 13, lineHeight: 1.5, opacity: 0.88 }}>{s.d}</div>
              </div>
              <div style={{ marginTop: 16, fontFamily: 'DM Mono', fontSize: 11,
                color: dark ? MESA.cactus : MESA.rust,
                borderTop: `1px dashed ${dark ? 'rgba(246,233,208,0.2)' : 'rgba(18,16,14,0.15)'}`,
                paddingTop: 10, lineHeight: 1.45,
              }}>{s.mono}</div>
              {i < LOVABLE_LOOP.length - 1 && (
                <div style={{ position: 'absolute', top: '50%', right: -6, transform: 'translateY(-50%)',
                  fontFamily: 'Archivo Black', fontSize: 22, color: MESA.red, zIndex: 2,
                }}>→</div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 20, display: 'flex', gap: 24, fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.1em', color: MESA.ink }}>
        <div><span style={{ display: 'inline-block', width: 12, height: 12, background: MESA.cream, border: `2px solid ${MESA.ink}`, marginRight: 8, verticalAlign: 'middle' }}/>FREE · PLAN &amp; REVIEW</div>
        <div><span style={{ display: 'inline-block', width: 12, height: 12, background: MESA.ink, marginRight: 8, verticalAlign: 'middle' }}/>BUILD CREDIT · GENERATES CODE</div>
      </div>
    </MesaSlide>
  );
}

// ── My Projects ──────────────────────────────────────────────────────────
function M_MyProjects() {
  const projects = [
    { name: 'campusvoice', tld: '.ai', hue: MESA.red, tag: 'STUDENT FEEDBACK', blurb: 'Anonymous, structured student feedback loops for universities. Vibe-coded end-to-end.' },
    { name: 'shiftgrid', tld: '.io', hue: MESA.cactus, tag: 'SCHEDULING', blurb: 'A scheduling tool for hourly teams — the kind every manager wishes their payroll software had.' },
    { name: 'bracketvibes', tld: '.com', hue: MESA.sun, tag: 'MARCH MADNESS', blurb: 'A bracket-challenge platform that treats March Madness like a social ritual, not a spreadsheet.' },
  ];
  return (
    <MesaSlide pad={false} bg={MESA.night} ink={MESA.cream} label="09 What I've Built">
      <DesertGradient from={MESA.night} via={MESA.rust} to={MESA.red} style={{ opacity: 0.92 }} />
      <SunGlow x="18%" y="22%" size={460} color={MESA.sun} intensity={0.38} />
      <div style={{ position: 'relative', height: '100%', padding: '64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Tag bg={MESA.sun} color={MESA.ink}>§ 02.5 · PROOF</Tag>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', color: MESA.cream, opacity: 0.65 }}>
            ALL · VIBE · CODED
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'Archivo Black', fontSize: 120, lineHeight: 0.88, letterSpacing: '-0.04em', color: MESA.cream }}>
            STUFF <span style={{ color: MESA.sun }}>I</span><br/>
            ACTUALLY <span style={{ color: MESA.sun }}>SHIPPED.</span>
          </div>
          <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {projects.map((p) => (
              <div key={p.name} style={{
                background: 'rgba(246,233,208,0.95)', color: MESA.ink,
                padding: '24px 24px', minHeight: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                borderTop: `6px solid ${p.hue}`,
              }}>
                <div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.14em', color: p.hue, fontWeight: 600 }}>{p.tag}</div>
                  <div style={{ fontFamily: 'Archivo Black', fontSize: 36, letterSpacing: '-0.03em', marginTop: 6, lineHeight: 1 }}>
                    {p.name}<span style={{ color: p.hue }}>{p.tld}</span>
                  </div>
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.5, marginTop: 10, fontFamily: 'Archivo' }}>{p.blurb}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 22, color: MESA.cream, opacity: 0.9 }}>
          Three products, one stack, zero traditional dev cycles. If I can, you can — and you have a weekend.
        </div>
      </div>
    </MesaSlide>
  );
}

// ── 01 Title ──────────────────────────────────────────────────────────────
function M_Title() {
  return (
    <MesaSlide pad={false} bg={MESA.night} ink={MESA.cream} label="01 Title">
      {/* Desert sky gradient */}
      <DesertGradient from={MESA.night} via={MESA.rust} to={MESA.red} />
      <SunGlow x="78%" y="24%" size={640} color={MESA.sun} intensity={0.75} />
      {/* Sun disc */}
      <div style={{ position: 'absolute', top: 80, right: 120, width: 240, height: 240, borderRadius: '50%',
        background: `radial-gradient(circle at 40% 40%, #FFD07A, ${MESA.sun} 65%, ${MESA.rust} 100%)`,
        boxShadow: `0 0 80px ${MESA.sun}88`,
      }} />
      {/* Striped mesa layers */}
      <svg viewBox="0 0 1920 400" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 420 }}>
        <path d="M0,200 L300,200 L400,120 L900,120 L1000,60 L1500,60 L1600,160 L1920,160 L1920,400 L0,400 Z" fill={MESA.rust} opacity="0.85"/>
        <path d="M0,260 L500,260 L560,220 L1200,220 L1260,280 L1920,280 L1920,400 L0,400 Z" fill={MESA.night} opacity="0.92"/>
      </svg>
      {/* Cactus silhouette, bottom-left — layered ABOVE mesa */}
      <div style={{ position: 'absolute', bottom: 20, left: 100, zIndex: 3 }}>
        <SaguaroCactus size={162} color={MESA.cactus} />
      </div>
      <div style={{ position: 'absolute', bottom: 24, left: 240, zIndex: 3, opacity: 0.7 }}>
        <SaguaroCactus size={99} color={MESA.cactus} />
      </div>

      <div style={{ position: 'relative', height: '100%', padding: '64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Tag bg={MESA.ink}>Hack Arizona · Workshop 01</Tag>
          <Tag bg={MESA.cream} color={MESA.ink}>Tucson · April 2026</Tag>
        </div>

        <div>
          <div style={{ fontFamily: 'Archivo Black', fontSize: 260, lineHeight: 0.85, letterSpacing: '-0.05em', color: MESA.cream, textShadow: '0 4px 40px rgba(14,26,43,0.4)' }}>
            VIBE<br/>CODE<span style={{ color: MESA.sun }}>.</span>
          </div>
          <div style={{ marginTop: 32, fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 44, color: MESA.cream, maxWidth: 900, lineHeight: 1.15 }}>
            A 45-minute orientation to shipping software on Lovable — before you burn your first credit.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ width: 48, height: 48, background: MESA.cream, color: MESA.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo Black', fontSize: 24 }}>TG</div>
            <div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.1em', opacity: 0.7 }}>HOSTED BY</div>
              <div style={{ fontFamily: 'Archivo', fontWeight: 700, fontSize: 22 }}>Dr. Tyler Gayheart</div>
            </div>
          </div>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.1em', opacity: 0.8, textAlign: 'right', lineHeight: 1.8 }}>
            <div>01 / 27</div>
            <div>SHIP · SOMETHING</div>
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

// ── 02 Welcome ────────────────────────────────────────────────────────────
function M_Welcome() {
  return (
    <MesaSlide label="02 Welcome">
      {/* Warm gradient arc on the right side */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '45%', height: '100%',
        background: `radial-gradient(ellipse at 100% 30%, ${MESA.sun}55 0%, ${MESA.sun}25 30%, transparent 60%)`,
      }} />
      {/* Cactus silhouette bottom-right */}
      <div style={{ position: 'absolute', bottom: 40, right: 80, zIndex: 0, opacity: 0.55 }}>
        <SaguaroCactus size={252} color={MESA.cactus} />
      </div>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Tag>00:00—00:03 · Welcome</Tag>
        <div style={{ fontFamily: 'Archivo Black', fontSize: 160, lineHeight: 0.9, letterSpacing: '-0.04em', marginTop: 24 }}>
          HEY<br/>
          <span style={{ color: MESA.red }}>BUILDERS.</span>
        </div>
        <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64 }}>
          <div style={{ fontSize: 24, lineHeight: 1.5, maxWidth: 820 }}>
            Over the next 45 minutes I'm going to give you the <BigNum>shortest</BigNum> possible path to shipping something real this weekend. Hands on wheel, engine bigger.
            <div style={{ marginTop: 28, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 26, color: MESA.rust }}>
              You'll leave this room with a Pro account, a prompting brain, and a plan.
            </div>
          </div>
          <div style={{ background: MESA.ink, color: MESA.cream, padding: '32px 28px', position: 'relative', zIndex: 2 }}>
            {[
              ['IN THE ROOM', '~60 hackers'],
              ['BY 8PM', 'Every team on Pro'],
              ['BY SUNDAY', 'Every team shipping a URL'],
              ['THE RULE', 'Build what matters'],
            ].map(([k,v]) => (
              <div key={k} style={{ padding: '14px 0', borderBottom: `1px solid rgba(246,233,208,0.15)` }}>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.1em', opacity: 0.6 }}>{k}</div>
                <div style={{ fontFamily: 'Archivo', fontWeight: 600, fontSize: 20, marginTop: 2 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

// ── 03 Agenda ─────────────────────────────────────────────────────────────
function M_Agenda() {
  return (
    <MesaSlide label="03 Agenda">
      <Tag>45 MIN · 8 BEATS</Tag>
      <div style={{ fontFamily: 'Archivo Black', fontSize: 120, lineHeight: 0.9, letterSpacing: '-0.04em', marginTop: 24 }}>
        THE <span style={{ color: MESA.red }}>RUNDOWN.</span>
      </div>
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {WORKSHOP_1_AGENDA.map((a, i) => (
          <div key={i} style={{
            background: i % 2 ? MESA.ink : MESA.cream,
            color: i % 2 ? MESA.cream : MESA.ink,
            padding: '24px 22px', minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.1em', color: MESA.red, marginBottom: 8 }}>{a.time} · {a.dur}</div>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 28, lineHeight: 1, letterSpacing: '-0.02em' }}>{a.title}</div>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.4, opacity: 0.8, marginTop: 16 }}>{a.beat}</div>
          </div>
        ))}
      </div>
    </MesaSlide>
  );
}

// ── 04 What is vibe coding ────────────────────────────────────────────────
function M_VibeDef() {
  return (
    <MesaSlide bg={MESA.cream} label="04 What Is Vibe Coding">
      <Tag>§ 01 · DEFINITION</Tag>
      <div style={{ marginTop: 28, fontFamily: 'Archivo Black', fontSize: 140, lineHeight: 0.92, letterSpacing: '-0.04em' }}>
        SOFTWARE<br/>
        <span style={{ color: MESA.red }}>BY CONVO.</span>
      </div>
      <div style={{ marginTop: 32, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 32, maxWidth: 1200, lineHeight: 1.3, color: MESA.rust }}>
        {VIBE_DEFINITION.sub}
      </div>
      <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {VIBE_DEFINITION.pillars.map((p, i) => (
          <div key={p.k} style={{ background: MESA.ink, color: MESA.cream, padding: '28px 26px', minHeight: 220 }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.14em', color: MESA.sun }}>0{i+1} / 03</div>
            <div style={{ fontFamily: 'Archivo Black', fontSize: 56, marginTop: 10, letterSpacing: '-0.03em' }}>{p.k}.</div>
            <div style={{ marginTop: 12, fontSize: 15, lineHeight: 1.5, opacity: 0.9 }}>{p.v}</div>
          </div>
        ))}
      </div>
    </MesaSlide>
  );
}

// ── 05 Old / new ──────────────────────────────────────────────────────────
function M_OldNew() {
  return (
    <MesaSlide label="05 Old vs New">
      <Tag>THE SWITCH</Tag>
      <div style={{ marginTop: 24, fontFamily: 'Archivo Black', fontSize: 96, lineHeight: 0.95, letterSpacing: '-0.04em' }}>
        TYPING → <span style={{ color: MESA.red }}>TALKING</span>.
      </div>
      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div style={{ background: MESA.ink, color: MESA.cream, padding: '32px 32px', position: 'relative' }}>
          <Tag bg={MESA.dust}>OLD</Tag>
          <div style={{ marginTop: 20, fontFamily: 'DM Mono', fontSize: 14, lineHeight: 1.8, opacity: 0.88, whiteSpace: 'pre-wrap' }}>
{`import { useState } from "react";

function Timer(){
  const [s,setS] = useState(1500);
  // stackoverflow →
  // webpack →
  // cry →
  // ship in 3 weeks.`}
          </div>
        </div>
        <div style={{ background: MESA.red, color: MESA.cream, padding: '32px 32px' }}>
          <Tag bg={MESA.cream} color={MESA.red}>NEW</Tag>
          <div style={{ marginTop: 20, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 38, lineHeight: 1.2 }}>
            "Build me a focus timer. Calm desert palette. One button. Celebrate the finish."
          </div>
          <div style={{ marginTop: 28, fontSize: 15, opacity: 0.9, lineHeight: 1.5 }}>
            Lovable writes the code. You preview. You steer. <BigNum color={MESA.sun}>Ship</BigNum> this afternoon.
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

// ── 06 Meet Lovable ───────────────────────────────────────────────────────
function M_MeetLovable() {
  const [mode, setMode] = React.useState('default');
  const chatCopy = [
    ['user', "Before you build — I'm thinking a focus timer. 25-min Pomodoro. Warm desert palette. What should I include?"],
    ['ai', "Strong core: big timer, start/reset, one subject tag, local streak log. Skip auth + cloud sync until you have 10 sessions. Want a PRD?"],
    ['user', "Yes, then I'll switch to Default Mode to build it."],
  ];
  const buildCopy = [
    ['user', "Build a focus timer. Warm desert palette. One big button."],
    ['ai', "Done. Added a 25-min Pomodoro + streak. Want Supabase for history?"],
    ['user', "Not yet. Local-only log first."],
  ];
  const lines = mode === 'chat' ? chatCopy : buildCopy;
  return (
    <MesaSlide bg={MESA.cream} label="07 Meet Lovable">
      <Tag>§ 02 · THE TOOL</Tag>
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24 }}>
        <div style={{ fontFamily: 'Archivo Black', fontSize: 96, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
          3 PANES.<br/>
          <span style={{ color: MESA.red }}>1 LOOP.</span>
        </div>
        {/* Mode toggle — Chat (free, plan) vs Default (paid, build) */}
        <div style={{ display: 'flex', gap: 0, background: MESA.ink, padding: 6, alignSelf: 'center' }}>
          {[
            { k: 'chat', label: 'CHAT MODE', sub: 'FREE · PLAN' },
            { k: 'default', label: 'DEFAULT', sub: 'CREDITS · BUILD' },
          ].map((o) => {
            const on = mode === o.k;
            return (
              <button key={o.k} onClick={() => setMode(o.k)} style={{
                background: on ? (o.k === 'chat' ? MESA.cactus : MESA.red) : 'transparent',
                color: on ? '#fff' : MESA.cream,
                border: 'none', padding: '12px 20px', cursor: 'pointer',
                fontFamily: 'Archivo Black, sans-serif', fontSize: 14, letterSpacing: '0.04em', textAlign: 'left',
                transition: 'background 160ms', minWidth: 180,
              }}>
                <div>{o.label}</div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, fontWeight: 400, opacity: 0.85, letterSpacing: '0.12em', marginTop: 2 }}>{o.sub}</div>
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ marginTop: 24, background: MESA.ink, borderRadius: 0, overflow: 'hidden' }}>
        <div style={{ background: '#1b1815', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: `1px solid rgba(246,233,208,0.1)` }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: MESA.red }} />
          <div style={{ width: 10, height: 10, borderRadius: 5, background: MESA.sun }} />
          <div style={{ width: 10, height: 10, borderRadius: 5, background: MESA.cactus }} />
          <div style={{ marginLeft: 16, fontFamily: 'DM Mono', fontSize: 11, color: MESA.dust }}>lovable.dev / wildcat-focus</div>
          <div style={{ marginLeft: 'auto', fontFamily: 'DM Mono', fontSize: 10, color: mode === 'chat' ? MESA.cactus : MESA.red, letterSpacing: '0.12em' }}>
            ● {mode === 'chat' ? 'CHAT MODE · 0 CREDITS' : 'DEFAULT · 1 CREDIT PER BUILD'}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr 240px', height: 360 }}>
          <div style={{ padding: 18, borderRight: `1px solid rgba(246,233,208,0.08)`, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: MESA.sun, letterSpacing: '0.1em' }}>① CHAT</div>
            {lines.map(([who, text], i) => (
              <div key={i} style={{
                background: who === 'user' ? (mode === 'chat' ? MESA.cactus : MESA.red) : 'rgba(255,255,255,0.06)',
                color: who === 'user' ? '#fff' : MESA.cream,
                padding: 12, fontSize: 13, lineHeight: 1.4,
              }}>{text}</div>
            ))}
            <div style={{ flex: 1 }} />
            <div style={{ background: 'rgba(255,255,255,0.08)', color: MESA.cream, padding: 10, fontFamily: 'DM Mono', fontSize: 11 }}>│ type a message…</div>
          </div>
          <div style={{ background: MESA.cream, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 12, left: 16, fontFamily: 'DM Mono', fontSize: 10, color: MESA.dust, letterSpacing: '0.1em' }}>② PREVIEW</div>
            {mode === 'chat' ? (
              <div style={{ padding: '30px 40px', textAlign: 'left', maxWidth: 480 }}>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: MESA.rust, letterSpacing: '0.14em' }}>PRD.md · DRAFT</div>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 32, letterSpacing: '-0.02em', marginTop: 6, lineHeight: 1.1 }}>Wildcat Focus</div>
                <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.55, color: MESA.ink }}>
                  <b>Core:</b> Pomodoro timer, start/reset, subject tag<br/>
                  <b>Data:</b> Local streak — no auth, no cloud<br/>
                  <b>Screens:</b> Home → Session → History<br/>
                  <b>Style:</b> Warm desert, one big button
                </div>
                <div style={{ marginTop: 14, fontFamily: 'DM Mono', fontSize: 10, color: MESA.cactus, letterSpacing: '0.14em' }}>◇ READY TO BUILD · 0 CREDITS USED</div>
              </div>
            ) : (
              <>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 120, color: MESA.ink, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.04em' }}>25:00</div>
                <div style={{ marginTop: 8, background: MESA.red, color: '#fff', padding: '14px 40px', fontFamily: 'Archivo', fontWeight: 700, fontSize: 14, letterSpacing: '0.1em' }}>START SESSION</div>
                <div style={{ marginTop: 16, fontFamily: 'DM Mono', fontSize: 11, color: MESA.dust }}>STREAK · 6 DAYS</div>
              </>
            )}
          </div>
          <div style={{ padding: 18, borderLeft: `1px solid rgba(246,233,208,0.08)`, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, color: MESA.sun, letterSpacing: '0.1em' }}>③ HISTORY</div>
            {['v12 · streak','v11 · palette','v10 · tabnums','v9 · add timer','v8 · init'].map((v,i) => (
              <div key={v} style={{ fontFamily: 'DM Mono', fontSize: 11, color: i===0?MESA.sun:MESA.cream, padding: '6px 8px', background: i===0?'rgba(242,162,61,0.15)':'transparent' }}>{v}</div>
            ))}
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

// ── 07 Stack ──────────────────────────────────────────────────────────────
function M_Stack() {
  const [hover, setHover] = React.useState(null);
  return (
    <MesaSlide label="07 Stack">
      <Tag>§ 03 · UNDER THE HOOD</Tag>
      <div style={{ marginTop: 24, fontFamily: 'Archivo Black', fontSize: 110, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        WHAT'S<br/>
        <span style={{ color: MESA.red }}>INSIDE.</span>
      </div>
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {LOVABLE_STACK.map((s, i) => {
          const active = hover === i;
          return (
            <div key={s.layer}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              style={{
                background: active ? MESA.red : MESA.ink, color: MESA.cream,
                padding: '24px 24px', minHeight: 200, cursor: 'pointer', transition: 'background 160ms',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}>
              <div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.14em', opacity: 0.7 }}>LAYER · 0{i+1}</div>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 40, letterSpacing: '-0.03em', marginTop: 6 }}>{s.layer}</div>
              </div>
              <div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 13, color: active ? MESA.cream : MESA.sun, marginBottom: 6 }}>{s.tech}</div>
                <div style={{ fontSize: 13, lineHeight: 1.45, opacity: 0.85 }}>{s.note}</div>
              </div>
            </div>
          );
        })}
      </div>
    </MesaSlide>
  );
}

// ── 08 Apps in the wild ───────────────────────────────────────────────────
function WildArt({ app }) {
  const HUES = { sun: MESA.sun, red: MESA.red, cactus: MESA.cactus, rust: MESA.rust, night: MESA.night };
  const base = HUES[app.hue] || MESA.sun;

  // Per-app miniature mock art
  switch (app.name) {
    case 'MealMuse':
      return (
        <div style={{ height: 120, background: base, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: '14px 14px 42px 14px', background: 'rgba(18,16,14,0.85)', padding: '10px 12px', color: MESA.cream }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 8, letterSpacing: '0.1em', opacity: 0.7 }}>📷 FRIDGE</div>
            <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
              {['🥬','🥕','🍳','🧀'].map((e,i) => <div key={i} style={{ width: 22, height: 22, background: 'rgba(246,233,208,0.12)', display:'flex',alignItems:'center',justifyContent:'center', fontSize: 12 }}>{e}</div>)}
            </div>
          </div>
          <div style={{ position: 'absolute', bottom: 8, left: 14, right: 14, fontFamily: 'DM Mono', fontSize: 9, color: MESA.ink }}>→ 3 recipes found</div>
        </div>
      );
    case 'Refetch':
      return (
        <div style={{ height: 120, background: MESA.paper, padding: '10px 12px', fontFamily: 'DM Mono', fontSize: 9, color: MESA.ink, lineHeight: 1.35 }}>
          {[
            ['247','Show HN: built a HN clone in 15h'],
            ['198','Vibe coding changed my weekend'],
            ['156','Open source is back'],
            ['92','Ask HN: what to ship next'],
          ].map(([n,t],i) => (
            <div key={i} style={{ display:'flex', gap: 8, padding: '3px 0', borderBottom: i<3?`1px solid ${MESA.line}`:'none' }}>
              <span style={{ color: base, fontWeight: 700, minWidth: 22 }}>▲ {n}</span>
              <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{t}</span>
            </div>
          ))}
        </div>
      );
    case 'Found My Focus':
      return (
        <div style={{ height: 120, background: base, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 70, height: 70, borderRadius: '50%', border: `4px solid ${MESA.cream}`, borderTopColor: 'transparent', transform: 'rotate(45deg)' }} />
          <div style={{ position: 'absolute', fontFamily: 'Archivo Black', fontSize: 22, color: MESA.cream, letterSpacing: '-0.02em' }}>22:14</div>
        </div>
      );
    case 'Chorus':
      return (
        <div style={{ height: 120, background: MESA.ink, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            ['Alice','+0.002₿'],['Marco','+0.005₿'],['Priya','+0.001₿'],
          ].map(([n,a],i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: base, fontFamily: 'Archivo Black', fontSize: 10, color: MESA.cream, display:'flex',alignItems:'center',justifyContent:'center' }}>{n[0]}</div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: MESA.cream, flex: 1 }}>{n}</div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 9, color: base }}>{a}</div>
            </div>
          ))}
          <div style={{ fontFamily: 'DM Mono', fontSize: 8, color: base, marginTop: 2, textAlign:'center', opacity: 0.7 }}>NOSTR · COMMUNITY</div>
        </div>
      );
    case 'Crash Out Diary':
      return (
        <div style={{ height: 120, background: base, padding: '12px 14px', fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 13, color: MESA.ink, lineHeight: 1.3, position: 'relative' }}>
          "today was a lot. the thing about the group chat—"
          <div style={{ position:'absolute', bottom: 8, right: 12, fontFamily: 'DM Mono', fontSize: 9, color: MESA.ink, fontStyle:'normal' }}>tue · 11:47pm</div>
        </div>
      );
    case 'Defend My Base':
      return (
        <div style={{ height: 120, background: MESA.night, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, transparent 60%, ${base} 100%)` }} />
          {[[20,60],[40,50],[60,40],[80,55]].map(([x,y],i) => (
            <div key={i} style={{ position:'absolute', left: `${x}%`, top: `${y}%`, width: 10, height: 14, background: MESA.cream }} />
          ))}
          <div style={{ position:'absolute', left: '50%', top: '30%', transform:'translateX(-50%)', width: 24, height: 34, background: base }} />
          <div style={{ position:'absolute', top: 6, left: 10, fontFamily: 'DM Mono', fontSize: 9, color: MESA.cream }}>WAVE 03 · HP 84</div>
        </div>
      );
    case 'Prompt Gridder':
      return (
        <div style={{ height: 120, background: MESA.ink, padding: 6, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
          {[0,1,2,3,4,5,6,7].map(i => (
            <div key={i} style={{
              background: [MESA.red, MESA.sun, MESA.cactus, MESA.rust, MESA.night, base, MESA.cream, MESA.dust][i % 8],
              opacity: 0.9 - (i * 0.06),
            }} />
          ))}
        </div>
      );
    case 'War Room Academy':
      return (
        <div style={{ height: 120, background: base, padding: '10px 12px', color: MESA.cream, position: 'relative', fontFamily: 'DM Mono', fontSize: 9, lineHeight: 1.5 }}>
          <div style={{ opacity: 0.75 }}>AI: "The 1997 treaty explicitly..."</div>
          <div style={{ marginTop: 6, padding: '4px 6px', background: MESA.red, display: 'inline-block', fontFamily: 'Archivo Black', fontSize: 10 }}>⚠ HALLUCINATION</div>
          <div style={{ marginTop: 6, opacity: 0.75 }}>USER: "Cite source →"</div>
          <div style={{ position:'absolute', bottom: 8, right: 10, fontFamily: 'Archivo Black', fontSize: 10, color: MESA.sun }}>DRIFT +0.82</div>
        </div>
      );
    case 'Bengal':
      return (
        <div style={{ height: 120, background: MESA.ink, padding: '10px 12px', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 10, color: MESA.cream, lineHeight: 1.5 }}>
          <div><span style={{ color: base }}>$</span> bengal build</div>
          <div style={{ opacity: 0.7 }}>→ scanning 42 notebooks</div>
          <div style={{ opacity: 0.7 }}>→ rendering html</div>
          <div style={{ color: MESA.sun }}>✓ site ready · 1.4s</div>
          <div style={{ marginTop: 4, fontFamily:'DM Mono', fontSize: 8, color: base, opacity: 0.8 }}>PYTHON · OSS</div>
        </div>
      );
    case 'TTRPG Combat Tracker':
      return (
        <div style={{ height: 120, background: MESA.paper, padding: '8px 10px', fontFamily: 'DM Mono', fontSize: 9, color: MESA.ink, display:'flex', flexDirection:'column', gap: 3 }}>
          {[['1','Thorin',18,'HP 42/60'],['2','Shadow',15,'HP 8/24'],['3','Goblin',11,'HP —']].map(([turn,name,init,hp],i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, background: i===0?base:'transparent', color: i===0?MESA.cream:MESA.ink, padding: '3px 6px' }}>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 11, minWidth: 10 }}>{turn}</div>
              <div style={{ flex: 1, fontWeight: 600 }}>{name}</div>
              <div style={{ opacity: 0.7 }}>init {init}</div>
              <div style={{ opacity: 0.7 }}>{hp}</div>
            </div>
          ))}
          <div style={{ fontSize: 8, color: MESA.rust, textAlign: 'center', marginTop: 2 }}>↻ ROUND 4</div>
        </div>
      );
    default:
      return <div style={{ height: 120, background: base }} />;
  }
}

function M_Wild() {
  return (
    <MesaSlide bg={MESA.cream} label="08 Apps in the Wild">
      <Tag>§ 04 · SHIPPED BY VIBE</Tag>
      <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 32 }}>
        <div style={{ fontFamily: 'Archivo Black', fontSize: 96, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
          REAL <span style={{ color: MESA.red }}>SHIPS.</span>
        </div>
        <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 22, color: MESA.rust, maxWidth: 620, lineHeight: 1.3, paddingBottom: 10 }}>
          Ten apps vibe-coded by actual builders — solo devs, non-technical founders, weekend hackers. None took more than a few days.
        </div>
      </div>

      <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(2, 1fr)', gap: 10, height: 720 }}>
        {APPS_IN_WILD.map((a, i) => (
          <div key={a.name} style={{ background: MESA.ink, color: MESA.cream, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <WildArt app={a} />
            <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: 'DM Mono', fontSize: 9, letterSpacing: '0.12em', color: MESA.sun, marginBottom: 4 }}>{a.tag}</div>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 20, letterSpacing: '-0.02em', lineHeight: 1.05 }}>{a.name}</div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 9, opacity: 0.6, marginTop: 2 }}>{a.by}</div>
              <div style={{ fontSize: 11.5, lineHeight: 1.4, opacity: 0.88, marginTop: 8 }}>{a.blurb}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 20, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.1em', color: MESA.rust, opacity: 0.7 }}>
        <div>↳ NONE EXISTED A MONTH AGO · ALL EXIST NOW</div>
        <div>08 / 27</div>
      </div>
    </MesaSlide>
  );
}

// ── 09 Anatomy ────────────────────────────────────────────────────────────
function M_Anatomy() {
  const [active, setActive] = React.useState(0);
  return (
    <MesaSlide label="09 Prompt Anatomy">
      <Tag>§ 05 · PROMPT CRAFT</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 100, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        ANATOMY of a <span style={{ color: MESA.red }}>GOOD</span> prompt.
      </div>
      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 32 }}>
        <div style={{ background: MESA.ink, color: MESA.cream, padding: '28px 32px', fontFamily: 'DM Mono', fontSize: 13.5, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
          {renderMesaPrompt(active, setActive)}
        </div>
        <div>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: MESA.red, letterSpacing: '0.14em' }}>
            {String(active+1).padStart(2,'0')} / {String(PROMPT_ANATOMY.length).padStart(2,'0')}
          </div>
          <div style={{ fontFamily: 'Archivo Black', fontSize: 64, letterSpacing: '-0.03em', marginTop: 6 }}>{PROMPT_ANATOMY[active].label}</div>
          <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 24, color: MESA.red, marginTop: 8 }}>
            "{PROMPT_ANATOMY[active].text}"
          </div>
          <div style={{ fontSize: 16, lineHeight: 1.55, marginTop: 16, opacity: 0.85 }}>{PROMPT_ANATOMY[active].why}</div>
          <div style={{ marginTop: 24, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PROMPT_ANATOMY.map((p, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                border: 'none', padding: '8px 12px', cursor: 'pointer',
                background: i === active ? MESA.red : MESA.ink, color: MESA.cream,
                fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>{p.label}</button>
            ))}
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

function renderMesaPrompt(active, setActive) {
  const parts = [
    { txt: 'Build a focus timer for ', plain: true },
    { txt: 'a college student studying for a biochem midterm', idx: 0 },
    { txt: '.\n\nCONTEXT\n- User: undergrad, phone-first, 25-min Pomodoros\n- Goal: ', plain: true },
    { txt: 'stay off Instagram for 90 minutes', idx: 1 },
    { txt: '\n\nSCREENS\n', plain: true },
    { txt: '1. Home — circular timer, "Start 25" button, streak\n2. Session — countdown, soft desert bg, chime at 0\n3. History — last 7 days as bars', idx: 2 },
    { txt: '\n\nSTYLE\n', plain: true },
    { txt: '- Warm, calm. Sandstone + copper. Serif headline.\n- No clutter. One primary action per screen.', idx: 3 },
    { txt: '\n\nDATA\n', plain: true },
    { txt: '- Local only for v1. Supabase later.', idx: 4 },
  ];
  return parts.map((p, i) => {
    if (p.plain) return <span key={i}>{p.txt}</span>;
    const isActive = active === p.idx;
    return (
      <span key={i} onClick={() => setActive(p.idx)} style={{
        background: isActive ? MESA.red : 'rgba(209,59,28,0.22)',
        color: isActive ? '#fff' : MESA.cream,
        padding: '2px 6px', cursor: 'pointer',
        boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
      }}>{p.txt}</span>
    );
  });
}

// ── 10 Playground ─────────────────────────────────────────────────────────
function M_Playground() {
  const [input, setInput] = React.useState(PROMPT_BAD);
  const s = scorePromptMesa(input);
  return (
    <MesaSlide bg={MESA.cream} label="10 Playground">
      <Tag>§ 05 · LIVE</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 100, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        TYPE. <span style={{ color: MESA.red }}>GRADE.</span>
      </div>
      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 32 }}>
        <div>
          <textarea value={input} onChange={e => setInput(e.target.value)}
            style={{
              width: '100%', minHeight: 320, background: MESA.ink, color: MESA.cream,
              border: `2px solid ${MESA.ink}`, padding: '24px 28px',
              fontFamily: 'DM Mono', fontSize: 14, lineHeight: 1.6,
              resize: 'vertical', outline: 'none', boxSizing: 'border-box',
            }} />
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button onClick={() => setInput(PROMPT_BAD)} style={btnMesa(false)}>LOAD LAZY</button>
            <button onClick={() => setInput(PROMPT_GOOD)} style={btnMesa(true)}>LOAD GREAT</button>
          </div>
        </div>
        <div style={{ background: MESA.ink, color: MESA.cream, padding: '24px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 11, opacity: 0.7, letterSpacing: '0.12em' }}>CRITIQUE</div>
            <div style={{ fontFamily: 'Archivo Black', fontSize: 72, color: s.color, lineHeight: 1, letterSpacing: '-0.04em' }}>{s.grade}</div>
          </div>
          {s.checks.map(c => (
            <div key={c.k} style={{ display: 'flex', gap: 12, padding: '10px 0', borderTop: `1px solid rgba(246,233,208,0.15)` }}>
              <div style={{ width: 22, height: 22, background: c.hit ? MESA.cactus : 'rgba(246,233,208,0.15)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>
                {c.hit ? '✓' : '·'}
              </div>
              <div>
                <div style={{ fontFamily: 'Archivo', fontWeight: 700, fontSize: 15 }}>{c.k}</div>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{c.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MesaSlide>
  );
}

function scorePromptMesa(t) {
  const s = t.toLowerCase();
  const checks = [
    { k: 'Specific user', d: 'Who is this for?', hit: /student|user:|undergrad|for a/.test(s) && s.length > 40 },
    { k: 'Clear goal', d: 'One-sentence outcome.', hit: /goal|so that|stay|track|learn|help/.test(s) && s.length > 60 },
    { k: 'Screens listed', d: 'Scope it.', hit: /screen|page|home|1\.|2\./.test(s) },
    { k: 'Style direction', d: 'An aesthetic, not generic SaaS.', hit: /style|palette|warm|calm|clean|serif|font|color/.test(s) },
    { k: 'Data shape', d: 'Local? Supabase?', hit: /data|save|local|supabase|database|store/.test(s) },
  ];
  const hits = checks.filter(c => c.hit).length;
  const grade = ['D', 'C', 'B−', 'B+', 'A−', 'A+'][hits] || 'D';
  const color = hits <= 1 ? MESA.red : hits <= 3 ? MESA.sun : MESA.cactus;
  return { checks, grade, color };
}

function btnMesa(primary) {
  return {
    border: `2px solid ${MESA.ink}`, padding: '12px 18px', cursor: 'pointer',
    background: primary ? MESA.ink : 'transparent',
    color: primary ? MESA.cream : MESA.ink,
    fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', fontWeight: 500,
  };
}

// ── 11 Dos / Donts ────────────────────────────────────────────────────────
function M_DosDonts() {
  const [flipped, setFlipped] = React.useState({});
  return (
    <MesaSlide label="11 Do's and Don'ts">
      <Tag>§ 05 · PRACTICE</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 96, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        TAP → <span style={{ color: MESA.red }}>FLIP.</span>
      </div>
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {DOS_DONTS.map((c, i) => {
          const isFlipped = !!flipped[i];
          const isDo = c.kind === 'do';
          return (
            <div key={i} onClick={() => setFlipped({ ...flipped, [i]: !isFlipped })}
              style={{ height: 220, perspective: 1000, cursor: 'pointer' }}>
              <div style={{
                position: 'relative', width: '100%', height: '100%',
                transition: 'transform 500ms', transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'none',
              }}>
                <div style={{
                  position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
                  background: isDo ? MESA.cream : MESA.ink,
                  color: isDo ? MESA.ink : MESA.cream,
                  padding: '22px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                }}>
                  <Tag bg={isDo ? MESA.cactus : MESA.red}>{isDo ? 'DO' : "DON'T"}</Tag>
                  <div style={{ fontFamily: 'Archivo Black', fontSize: 26, lineHeight: 1.05, letterSpacing: '-0.02em' }}>{c.t}</div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: 10, opacity: 0.5, letterSpacing: '0.1em' }}>TAP TO FLIP</div>
                </div>
                <div style={{
                  position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: isDo ? MESA.cactus : MESA.red, color: '#fff',
                  padding: '22px', display: 'flex', alignItems: 'center',
                }}>
                  <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 22, lineHeight: 1.3 }}>{c.d}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </MesaSlide>
  );
}

// ── 12 Credits ────────────────────────────────────────────────────────────
function M_Credits() {
  return (
    <MesaSlide bg={MESA.cream} label="12 Credits">
      <Tag>§ 06 · STEWARDSHIP</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 120, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        CREDITS = <span style={{ color: MESA.red }}>WATER.</span>
      </div>
      <div style={{ marginTop: 20, fontSize: 22, maxWidth: 1200, lineHeight: 1.45, opacity: 0.85 }}>
        This is the desert. Every prompt uses credits. Five habits to stretch the pool.
      </div>
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10 }}>
        {CREDIT_TIPS.map((c, i) => {
          const isRevert = /revert/i.test(c.t);
          return (
            <div key={i} style={{
              background: isRevert ? MESA.cactus : [MESA.ink, MESA.red, MESA.ink, MESA.rust, MESA.ink, MESA.ink][i],
              color: MESA.cream, padding: '22px 18px', minHeight: 240,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 64, color: isRevert ? MESA.cream : MESA.sun, lineHeight: 1, letterSpacing: '-0.05em' }}>0{i+1}</div>
              <div>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 20, letterSpacing: '-0.02em', marginBottom: 8 }}>{c.t}</div>
                <div style={{ fontSize: 12, lineHeight: 1.45, opacity: 0.9 }}>{c.d}</div>
              </div>
            </div>
          );
        })}
      </div>
    </MesaSlide>
  );
}

// ── 13 Onboarding ─────────────────────────────────────────────────────────
function M_Onboarding() {
  const [step, setStep] = React.useState(0);
  const steps = [
    { t: 'Share your email', d: 'Drop your @arizona.edu (or team lead\'s) email in the form.' },
    { t: 'We provision', d: 'Your team name becomes a workspace on our Pro account.' },
    { t: 'Check inbox', d: 'Invite lands in 1–2 minutes. Subject: "You\'re invited to…"' },
    { t: 'Accept', d: 'Sign in with the same email. You\'re in the Pro pool.' },
    { t: 'Build', d: 'Name your first project. Team. Build. Ship.' },
  ];
  return (
    <MesaSlide label="13 Onboarding">
      <Tag>§ 07 · GET ON THE WORKSPACE</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 100, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        5 STEPS.<br/>
        <span style={{ color: MESA.red }}>3 MIN.</span>
      </div>
      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          {steps.map((s, i) => {
            const active = step === i;
            const done = step > i;
            return (
              <div key={i} onClick={() => setStep(i)} style={{
                display: 'grid', gridTemplateColumns: '56px 1fr', gap: 16,
                padding: '18px 0', borderBottom: `1px solid ${MESA.line}`,
                cursor: 'pointer', alignItems: 'center',
                opacity: done ? 0.55 : 1,
              }}>
                <div style={{
                  width: 44, height: 44,
                  background: active ? MESA.red : done ? MESA.cactus : MESA.ink,
                  color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Archivo Black', fontSize: 18,
                }}>{done ? '✓' : i+1}</div>
                <div>
                  <div style={{ fontFamily: 'Archivo Black', fontSize: active ? 32 : 24, letterSpacing: '-0.02em', color: active ? MESA.red : MESA.ink, transition: 'font-size 180ms' }}>{s.t}</div>
                  <div style={{ fontSize: 14, opacity: 0.8, marginTop: 4 }}>{s.d}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ background: MESA.ink, color: MESA.cream, padding: '32px 32px', textAlign: 'center' }}>
          <Tag bg={MESA.sun} color={MESA.ink}>SCAN TO JOIN</Tag>
          <div style={{ marginTop: 24 }}><FakeQRM size={220} /></div>
          <div style={{ marginTop: 20, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 22 }}>or type</div>
          <div style={{ marginTop: 4, fontFamily: 'DM Mono', fontSize: 16, color: MESA.sun }}>
            hack.arizona.edu/lovable
          </div>
          <div style={{ marginTop: 24, fontSize: 12, opacity: 0.75, lineHeight: 1.5 }}>
            One form per team · use your Devpost team name
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

function FakeQRM({ size = 200 }) {
  const cells = 21;
  const cs = size / cells;
  const squares = [];
  let seed = 11;
  const rng = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      if (rng() > 0.52) squares.push(<rect key={`${x}-${y}`} x={x*cs} y={y*cs} width={cs} height={cs} fill={MESA.cream} />);
    }
  }
  const finder = (x, y) => (
    <g key={`f-${x}-${y}`}>
      <rect x={x*cs} y={y*cs} width={cs*7} height={cs*7} fill={MESA.cream} />
      <rect x={(x+1)*cs} y={(y+1)*cs} width={cs*5} height={cs*5} fill={MESA.ink} />
      <rect x={(x+2)*cs} y={(y+2)*cs} width={cs*3} height={cs*3} fill={MESA.cream} />
    </g>
  );
  return (
    <svg width={size} height={size} style={{ display: 'block', margin: '0 auto', background: MESA.ink }}>
      {squares}{finder(0,0)}{finder(14,0)}{finder(0,14)}
    </svg>
  );
}

// ── 14 Intermission ───────────────────────────────────────────────────────
function M_Trans() {
  return (
    <MesaSlide pad={false} bg={MESA.night} ink={MESA.cream} label="16 Intermission">
      <DesertGradient from={MESA.night} via={MESA.rust} to={MESA.sun} />
      <SunGlow x="50%" y="30%" size={720} color={MESA.sun} intensity={0.5} />
      <div style={{ position: 'absolute', bottom: 30, left: 80, zIndex: 3 }}>
        <SaguaroCactus size={198} color={MESA.cactus} />
      </div>
      <div style={{ position: 'absolute', bottom: 34, right: 120, zIndex: 3, opacity: 0.75 }}>
        <SaguaroCactus size={126} color={MESA.cactus} />
      </div>
      <div style={{ position: 'relative', height: '100%', padding: '64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Tag bg={MESA.ink}>INTERMISSION · 10 MIN</Tag>
        <div>
          <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 40, marginBottom: 20, color: MESA.cream }}>That was Workshop 01.</div>
          <div style={{ fontFamily: 'Archivo Black', fontSize: 260, lineHeight: 0.85, letterSpacing: '-0.05em', color: MESA.cream }}>
            NOW,<br/>
            the <span style={{ color: MESA.sun, fontStyle: 'italic', fontFamily: 'Instrument Serif' }}>why</span>.
          </div>
        </div>
        <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.1em', color: MESA.cream }}>STRETCH · REHYDRATE · SHIP</div>
      </div>
    </MesaSlide>
  );
}

// ── 15 W2 Title ───────────────────────────────────────────────────────────
function M_W2Title() {
  return (
    <MesaSlide pad={false} bg={MESA.night} ink={MESA.cream} label="15 Workshop 2 Title">
      <div style={{ position: 'absolute', top: 60, right: 80, width: 320, height: 320, borderRadius: '50%', background: MESA.sun, opacity: 0.9 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: `linear-gradient(to top, ${MESA.rust}, transparent)` }} />

      <div style={{ position: 'relative', height: '100%', padding: '64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Tag bg={MESA.red}>WORKSHOP 02 · CHALLENGE TRACK</Tag>
        <div>
          <div style={{ fontFamily: 'Archivo Black', fontSize: 240, lineHeight: 0.85, letterSpacing: '-0.05em' }}>
            BEAR<br/>
            DOWN,<br/>
            <span style={{ color: MESA.sun }}>BUILD UP.</span>
          </div>
          <div style={{ marginTop: 28, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 36, color: MESA.cream, opacity: 0.9, maxWidth: 1200 }}>
            Vibe coding for student success — for anyone on campus, near it, or just passing through.
          </div>
        </div>
        <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.1em', opacity: 0.7 }}>15 / 27 · CHALLENGE · STUDENT SUCCESS</div>
      </div>
    </MesaSlide>
  );
}

// ── 16 Themes ─────────────────────────────────────────────────────────────
function M_Themes() {
  const [hover, setHover] = React.useState(null);
  const bgs = [MESA.ink, MESA.red, MESA.ink, MESA.rust, MESA.ink, MESA.red, MESA.ink, MESA.rust];
  return (
    <MesaSlide label="16 Problem Spaces">
      <Tag>§ 08 · HIGH-LEVEL EXAMPLES</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 100, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        WHERE <span style={{ color: MESA.red }}>PAIN</span> LIVES.
      </div>
      <div style={{ marginTop: 8, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 24, color: MESA.rust, maxWidth: 1400 }}>
        A starting map — not the territory. Hover a tile for examples. Your own pain point is probably better than any of these.
      </div>
      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {CHALLENGE_THEMES.map((t, i) => {
          const active = hover === i;
          return (
            <div key={t.id}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              style={{
                background: active ? MESA.sun : bgs[i],
                color: active ? MESA.ink : MESA.cream,
                padding: '22px 22px', minHeight: 180,
                transition: 'all 160ms', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 42, color: active ? MESA.red : MESA.sun, lineHeight: 1, letterSpacing: '-0.04em' }}>0{i+1}</div>
              <div>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 22, letterSpacing: '-0.02em', marginBottom: 6 }}>{t.t}</div>
                <div style={{ fontSize: 12, lineHeight: 1.45, opacity: 0.88 }}>{t.ex}</div>
              </div>
            </div>
          );
        })}
      </div>
    </MesaSlide>
  );
}

// ── 17 Reflect ────────────────────────────────────────────────────────────
function M_Reflect() {
  return (
    <MesaSlide bg={MESA.cream} label="17 Reflect">
      <Tag>§ 09 · YOUR TURN</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 104, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        CLOSE<br/>YOUR <span style={{ color: MESA.red }}>EYES.</span>
      </div>

      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 48 }}>
        <div style={{ background: MESA.ink, color: MESA.cream, padding: '40px 44px', minHeight: 540, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', color: MESA.sun }}>PROMPT · 90 SECONDS</div>

          <div>
            <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 40, lineHeight: 1.22 }}>
              Think about one thing on your campus that should <span style={{ color: MESA.sun }}>just work</span> — and doesn't.
            </div>
            <div style={{ marginTop: 22, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 30, lineHeight: 1.3, opacity: 0.85 }}>
              A broken ritual. A dead-end portal. A question nobody answers. A handoff that drops.
            </div>
            <div style={{ marginTop: 28, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 30, lineHeight: 1.3, color: MESA.sun }}>
              Now ask: what could <span style={{ fontStyle: 'normal', fontFamily: 'Archivo Black', fontSize: 34 }}>Lovable</span> ship this weekend that nudges it <span style={{ fontStyle: 'normal', fontFamily: 'Archivo Black', fontSize: 34 }}>1%</span> better?
            </div>
          </div>

          <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.12em', opacity: 0.55 }}>
            ↳ WRITE ONE SENTENCE. NOT AN APP. ONE SENTENCE.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', color: MESA.rust, marginBottom: 4 }}>STARTERS · PICK ONE · TWIST IT</div>
          {[
            { h: 'The One-Stop', t: 'If 14 portals became 1 screen, what would live on the home tab?' },
            { h: 'Advising On-Demand', t: 'What if booking a 15-min chat with your advisor was as easy as Uber?' },
            { h: 'Where\u2019s My Case?', t: 'A status page for every request a student has open, across offices.' },
            { h: 'Faculty Reach', t: 'Async "ask-a-professor" that doesn\u2019t get buried in email.' },
            { h: 'Internship Warm-Intro', t: 'Your network rendered as a graph \u2014 find the human, not the job post.' },
            { h: 'Mentor Match', t: 'Pair a first-year with a senior who\u2019s three years ahead of them, in 30 seconds.' },
          ].map((x, i) => (
            <div key={i} style={{
              background: i % 2 ? MESA.paper : '#fff',
              border: `1px solid ${MESA.line}`,
              padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'baseline',
            }}>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 18, color: MESA.red, letterSpacing: '-0.02em', minWidth: 24 }}>0{i+1}</div>
              <div>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 17, letterSpacing: '-0.01em' }}>{x.h}</div>
                <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 17, lineHeight: 1.35, color: MESA.rust, marginTop: 2 }}>{x.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MesaSlide>
  );
}

// ── 18 Brainstorm toolkit ─────────────────────────────────────────────────
function M_Toolkit() {
  const tools = [
    { name: 'Google AI Studio',   use: 'Throwaway ugly prototypes. Zero prompt engineering. Just wire logic.', tag: 'PROTOTYPE', hue: MESA.ink, accent: MESA.sun },
    { name: 'Nano Banana',        use: 'Fast image-to-image riffs for hero art and mood exploration.',         tag: 'VISUAL',    hue: MESA.red, accent: MESA.cream },
    { name: '21st.dev',           use: 'Prompt-driven component library. Paste → pick → paste into Lovable.',  tag: 'COMPONENTS',hue: MESA.ink, accent: MESA.sun },
    { name: 'Google Stitch MCP',  use: 'Design-system-aware UI generation. Great for cohesive screens.',       tag: 'SYSTEMS',   hue: MESA.rust, accent: MESA.cream },
    { name: 'Cosmos',             use: 'Pinterest alternative for brand & style mood boards. Pull visual DNA.',tag: 'MOODBOARD', hue: MESA.ink, accent: MESA.sun },
    { name: 'Flux 1.1 Pro',       use: 'High-coherence image generator. Lock a visual anchor for the app.',    tag: 'ANCHOR',    hue: MESA.red, accent: MESA.cream },
    { name: 'Ideogram v3',        use: 'Logos + type. Feed it strong NEGATIVE prompts. It listens.',           tag: 'LOGO',      hue: MESA.night,accent: MESA.sun },
    { name: 'Claude',             use: 'Pre-flight: name, brand voice, user stories, prompt drafts.',          tag: 'STRATEGY',  hue: MESA.ink, accent: MESA.sun },
    { name: 'v0 · Bolt · Figma Make', use: 'Peer sandboxes. Sketch there, prompt Lovable with the screenshot.',tag: 'SKETCH',    hue: MESA.rust, accent: MESA.cream },
  ];
  return (
    <MesaSlide bg={MESA.paper} label="18 Brainstorm Toolkit">
      <Tag>§ 09 · BEFORE YOU OPEN LOVABLE</Tag>
      <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40 }}>
        <div style={{ fontFamily: 'Archivo Black', fontSize: 92, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
          THINK <span style={{ color: MESA.red }}>BEFORE</span><br/>YOU BUILD.
        </div>
        <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 24, color: MESA.rust, maxWidth: 620, lineHeight: 1.3, paddingBottom: 8 }}>
          Lovable is fastest when you arrive with a brand voice, a screen sketch, and a visual anchor. These tools do the ideation work so your credits don't.
        </div>
      </div>

      <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {tools.map((t, i) => (
          <div key={t.name} style={{
            background: t.hue, color: t.accent === MESA.cream ? MESA.cream : MESA.cream,
            padding: '22px 22px', minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.14em', color: t.accent }}>{String(i+1).padStart(2,'0')} · {t.tag}</div>
              <div style={{ width: 10, height: 10, background: t.accent, borderRadius: '50%' }} />
            </div>
            <div>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 26, letterSpacing: '-0.02em', lineHeight: 1.05 }}>{t.name}</div>
              <div style={{ fontSize: 13, lineHeight: 1.45, marginTop: 8, opacity: 0.88 }}>{t.use}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 20, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.1em', color: MESA.rust, opacity: 0.7 }}>
        <div>↳ STACK THEM. MIX THEM. THE BEST DEMOS USE 3+.</div>
        <div>18 / 27</div>
      </div>
    </MesaSlide>
  );
}

// ── 19 The 6-step vibe loop ───────────────────────────────────────────────
function M_SixStep() {
  const steps = [
    { n: '01', t: 'UGLY FIRST',        bold: 'Build the prototype in Google AI Studio.',
      d: 'Zero prompt-engineering. Just wire the logic. Prove the thing works before anyone sees it.' },
    { n: '02', t: 'FIND THE SOUL',     bold: 'Ask Claude for your brand voice.',
      d: 'Who is this for? How does it sound? Three adjectives, one sentence, one anti-example.' },
    { n: '03', t: 'MOOD IT',           bold: 'Mine Cosmos (not Pinterest) for visual DNA.',
      d: 'Pull 6–12 references. Call out the through-line: palette, typography, energy.' },
    { n: '04', t: 'ANCHOR IT',         bold: 'Generate a cohesive hero with Flux 1.1 Pro.',
      d: 'One image that locks the brand. Every screen gets designed back toward this.' },
    { n: '05', t: 'MARK IT',           bold: 'Logo in Ideogram v3 — with strong negatives.',
      d: '"NO gradients. NO drop shadows. NO generic tech bro mark." Negatives do the heavy lifting.' },
    { n: '06', t: 'ASSEMBLE',          bold: 'Prompt Lovable with the stack.',
      d: 'Hand over the sketch + voice + mood + anchor + logo. Now you\u2019re steering, not generating.' },
  ];
  return (
    <MesaSlide bg={MESA.ink} ink={MESA.cream} label="19 Six Step Loop">
      <Tag bg={MESA.sun} color={MESA.ink}>§ 10 · THE LOOP</Tag>
      <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40 }}>
        <div style={{ fontFamily: 'Archivo Black', fontSize: 96, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
          SIX <span style={{ color: MESA.sun }}>MOVES</span><br/>TO A <span style={{ color: MESA.red }}>DEMO.</span>
        </div>
        <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 22, color: MESA.cream, opacity: 0.75, maxWidth: 560, lineHeight: 1.35, paddingBottom: 12 }}>
          A loop from the field. Ugly prototype → brand soul → mood → visual anchor → logo → assemble. Don't skip ahead.
        </div>
      </div>

      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
        {steps.map((s, i) => {
          const isAccent = i === 0 || i === 5;
          return (
            <div key={s.n} style={{
              background: isAccent ? MESA.red : 'rgba(246,233,208,0.06)',
              border: `1px solid ${isAccent ? MESA.red : 'rgba(246,233,208,0.14)'}`,
              color: MESA.cream, padding: '22px 20px', minHeight: 340,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 56, letterSpacing: '-0.04em', lineHeight: 1, color: isAccent ? MESA.cream : MESA.sun }}>{s.n}</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', marginTop: 8, color: isAccent ? MESA.cream : MESA.sun }}>{s.t}</div>
              </div>
              <div>
                <div style={{ fontFamily: 'Archivo Black', fontSize: 18, letterSpacing: '-0.01em', lineHeight: 1.15, marginBottom: 10 }}>{s.bold}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.45, opacity: 0.88 }}>{s.d}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: 20, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.1em', color: MESA.sun, opacity: 0.7 }}>
        <div>↳ SKIP 01 AND YOU'LL PROMPT-FIX FOREVER.</div>
        <div>19 / 27</div>
      </div>
    </MesaSlide>
  );
}

// ── 20 Idea wheel ─────────────────────────────────────────────────────────
function M_Idea() {
  const [idx, setIdx] = React.useState(0);
  const [spin, setSpin] = React.useState(0);
  const cycle = () => { setSpin(s => s+1); setIdx(Math.floor(Math.random() * IDEA_SEEDS.length)); };
  return (
    <MesaSlide bg={MESA.cream} label="20 Idea Generator">
      <Tag>§ 11 · SEED</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 100, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        STUCK? <span style={{ color: MESA.red }}>PULL.</span>
      </div>
      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'center' }}>
        <div style={{ background: MESA.ink, color: MESA.cream, padding: '48px 48px', minHeight: 360, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, color: MESA.sun, letterSpacing: '0.14em' }}>SEED · #{String(idx+1).padStart(2,'0')}</div>
          <div key={spin} style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 42, lineHeight: 1.22, animation: 'mesaSeedIn 380ms cubic-bezier(.2,.7,.3,1)' }}>
            "{IDEA_SEEDS[idx]}"
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'DM Mono', fontSize: 11, opacity: 0.6 }}>
            <div>SEED {idx+1} / {IDEA_SEEDS.length}</div>
            <div>PRESS ↻</div>
          </div>
          <style>{`@keyframes mesaSeedIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`}</style>
        </div>
        <div>
          <div style={{ fontSize: 20, lineHeight: 1.5, marginBottom: 28 }}>
            Not solutions — <BigNum>provocations</BigNum>. Grab one. Twist it. Make it yours.
          </div>
          <button onClick={cycle} style={{
            background: MESA.red, color: '#fff', border: 'none',
            padding: '20px 36px', fontFamily: 'Archivo Black', fontSize: 22, letterSpacing: '-0.02em',
            cursor: 'pointer',
          }}>↻ PULL NEW SEED</button>
          <div style={{ marginTop: 14, fontFamily: 'DM Mono', fontSize: 11, opacity: 0.6 }}>
            {IDEA_SEEDS.length} seeds · freshly shuffled
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

// ── 18 Rubric ─────────────────────────────────────────────────────────────
function M_Rubric() {
  return (
    <MesaSlide label="21 Rubric">
      <Tag>§ 12 · RUBRIC</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 96, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        5 Qs YOUR IDEA MUST <span style={{ color: MESA.red }}>SURVIVE.</span>
      </div>
      <div style={{ marginTop: 44 }}>
        {CHALLENGE_RUBRIC.map((r, i) => (
          <div key={i} style={{ borderTop: `2px solid ${MESA.ink}`, padding: '22px 0', display: 'grid', gridTemplateColumns: '90px 1fr 2fr', gap: 24, alignItems: 'baseline' }}>
            <div style={{ fontFamily: 'Archivo Black', fontSize: 44, color: MESA.red, letterSpacing: '-0.04em', lineHeight: 1 }}>0{i+1}</div>
            <div style={{ fontFamily: 'Archivo Black', fontSize: 32, letterSpacing: '-0.02em' }}>{r.t}</div>
            <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 22, opacity: 0.85, lineHeight: 1.35 }}>{r.d}</div>
          </div>
        ))}
        <div style={{ borderTop: `2px solid ${MESA.ink}` }} />
      </div>
    </MesaSlide>
  );
}

// ── 19 Thin slice ─────────────────────────────────────────────────────────
function M_Thin() {
  return (
    <MesaSlide bg={MESA.night} ink={MESA.cream} label="22 Thin Slice">
      <Tag bg={MESA.sun} color={MESA.ink}>§ 13 · METHOD</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 110, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        FIND THE <span style={{ color: MESA.sun }}>THINNEST</span> SLICE.
      </div>
      <div style={{ marginTop: 24, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 30, maxWidth: 1300, opacity: 0.92 }}>
        …that still tastes like the whole thing.
      </div>
      <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {[
          { t: 'Not the app', d: "Don't build a platform. Build one ritual, one user, one week." },
          { t: 'One screen', d: 'If it works on one screen, the rest is just more screens.' },
          { t: 'Fake the rest', d: 'Hard-code names. Stub the AI. Real pipes Sunday.' },
        ].map((s, i) => (
          <div key={s.t} style={{ background: 'rgba(246,233,208,0.08)', border: `1px solid rgba(246,233,208,0.2)`, padding: '28px 28px', minHeight: 220 }}>
            <div style={{ fontFamily: 'Archivo Black', fontSize: 80, color: MESA.sun, lineHeight: 1, letterSpacing: '-0.05em' }}>0{i+1}</div>
            <div style={{ fontFamily: 'Archivo Black', fontSize: 28, letterSpacing: '-0.02em', marginTop: 12 }}>{s.t}</div>
            <div style={{ fontSize: 15, opacity: 0.85, lineHeight: 1.55, marginTop: 8 }}>{s.d}</div>
          </div>
        ))}
      </div>
    </MesaSlide>
  );
}

// ── 20 Starter prompt ─────────────────────────────────────────────────────
function M_Starter() {
  return (
    <MesaSlide bg={MESA.cream} label="23 Starter Prompt">
      <Tag>§ 14 · COPY THIS</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 96, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        PROMPT <span style={{ color: MESA.red }}>TEMPLATE.</span>
      </div>
      <div style={{ marginTop: 36, background: MESA.ink, color: MESA.cream, padding: '32px 40px', fontFamily: 'DM Mono', fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
{`Build a web app for <a specific kind of student>
who wants to <achieve a specific outcome>.

CONTEXT
- User: <class year, commute, phone vs laptop, time of day>
- Pain: <the one sentence they'd say when something goes wrong>
- Success: <what they do instead, because of your app>

SCREENS
1. <screen one — single primary action>
2. <screen two — the payoff, moment of value>
3. <screen three — history / receipts>

STYLE
- <warm, playful, serious? reference ONE brand you admire>
- <ONE accent color. ONE type pairing. NO stock gradients>

DATA
- <local only for v1. Supabase once the flow feels right>

AUTH
- <anonymous first. ask for email at the moment it matters>

GUARDRAIL
- Do not add features I did not ask for. Ask before adding screens.`}
      </div>
    </MesaSlide>
  );
}

// ── 21 Sunday you ─────────────────────────────────────────────────────────
function M_Sunday() {
  return (
    <MesaSlide bg={MESA.red} ink={MESA.cream} label="24 Sunday You">
      <Tag bg={MESA.ink}>§ 15 · A NOTE</Tag>
      <div style={{ marginTop: 40, maxWidth: 1500 }}>
        <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 64, lineHeight: 1.2 }}>
          "Dear Saturday me — the thing you shipped isn't the one you planned. The one you planned is a list. The one you shipped is a <BigNum color={MESA.sun}>link</BigNum>. Thank you for sending the link. Love, Sunday."
        </div>
      </div>
      <div style={{ marginTop: 56, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 60, height: 2, background: MESA.cream }} />
        <div style={{ fontFamily: 'DM Mono', fontSize: 12, letterSpacing: '0.14em', opacity: 0.9 }}>SHIP THE LINK · NOT THE LIST</div>
      </div>
    </MesaSlide>
  );
}

// ── 22 Office hours ───────────────────────────────────────────────────────
function M_Office() {
  return (
    <MesaSlide label="25 Office Hours">
      <Tag>§ 16 · WHEN STUCK</Tag>
      <div style={{ marginTop: 20, fontFamily: 'Archivo Black', fontSize: 100, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
        WE'RE IN THE ROOM. <span style={{ color: MESA.red }}>ASK.</span>
      </div>
      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { t: 'Mentor Desk', d: 'Red lanyards. Stuck screen? We\'ll unstick it.', meta: '3RD FLOOR · ATRIUM' },
          { t: 'Slack · #vibe-help', d: 'Screenshots welcome. Paste prompt + output + question.', meta: 'INVITE ON WORKSPACE CARD' },
          { t: 'Credit Top-ups', d: 'Burned through the pool? Flag a mentor. We have reserves.', meta: 'APPROVAL IN MINUTES' },
        ].map((x, i) => (
          <div key={x.t} style={{ background: [MESA.ink, MESA.red, MESA.ink][i], color: MESA.cream, padding: '28px 28px', minHeight: 240, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 30, letterSpacing: '-0.02em', marginBottom: 10 }}>{x.t}</div>
              <div style={{ fontSize: 15, lineHeight: 1.5, opacity: 0.9 }}>{x.d}</div>
            </div>
            <div style={{ fontFamily: 'DM Mono', fontSize: 10, letterSpacing: '0.12em', color: MESA.sun }}>{x.meta}</div>
          </div>
        ))}
      </div>
    </MesaSlide>
  );
}

// ── 23 Go build ───────────────────────────────────────────────────────────
function M_GoBuild() {
  return (
    <MesaSlide pad={false} bg={MESA.night} ink={MESA.cream} label="28 Go Build">
      <DesertGradient from={MESA.night} via={MESA.rust} to={MESA.red} />
      <SunGlow x="72%" y="26%" size={720} color={MESA.sun} intensity={0.55} />
      {/* Cactus grove at bottom */}
      <div style={{ position: 'absolute', bottom: 40, left: 90, zIndex: 3 }}>
        <SaguaroCactus size={234} color={MESA.cactus} />
      </div>
      <div style={{ position: 'absolute', bottom: 44, left: 300, zIndex: 3, opacity: 0.75 }}>
        <SaguaroCactus size={144} color={MESA.cactus} />
      </div>
      <div style={{ position: 'absolute', bottom: 48, right: 140, zIndex: 3, opacity: 0.85 }}>
        <SaguaroCactus size={180} color={MESA.cactus} />
      </div>
      <div style={{ position: 'relative', height: '100%', padding: '64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Tag bg={MESA.sun} color={MESA.ink}>§ 17 · GO</Tag>
        <div style={{ fontFamily: 'Archivo Black', fontSize: 360, lineHeight: 0.82, letterSpacing: '-0.06em', color: MESA.cream, textShadow: '0 4px 60px rgba(14,26,43,0.35)' }}>
          NOW<br/>GO<br/>
          <span style={{ color: MESA.sun }}>BUILD.</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 28, color: MESA.cream, opacity: 0.92 }}>
            The desert is patient. Ship anyway.
          </div>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, letterSpacing: '0.14em', color: MESA.cream, opacity: 0.7, textAlign: 'right', lineHeight: 1.8 }}>
            <div>HACK · ARIZONA · 2026</div>
            <div>BUILD · SHIP · REPEAT</div>
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

// ── 24 Thanks ─────────────────────────────────────────────────────────────
function M_Thanks() {
  return (
    <MesaSlide pad={false} bg={MESA.night} ink={MESA.cream} label="29 Thanks">
      <DesertGradient from={MESA.night} via={MESA.rust} to={MESA.sun} />
      <SunGlow x="28%" y="28%" size={560} color={MESA.sun} intensity={0.5} />
      <div style={{ position: 'absolute', bottom: 38, right: 110, zIndex: 3 }}>
        <SaguaroCactus size={216} color={MESA.cactus} />
      </div>
      <div style={{ position: 'absolute', bottom: 42, right: 280, zIndex: 3, opacity: 0.7 }}>
        <SaguaroCactus size={130} color={MESA.cactus} />
      </div>
      <div style={{ position: 'relative', height: '100%', padding: '64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Tag bg={MESA.ink}>FIN.</Tag>
        <div>
          <div style={{ fontFamily: 'Archivo Black', fontSize: 280, lineHeight: 0.85, letterSpacing: '-0.05em', color: MESA.cream }}>
            THANK<br/>
            <span style={{ color: MESA.sun }}>YOU.</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 22, maxWidth: 1000, lineHeight: 1.5, color: MESA.cream, opacity: 0.95 }}>
            Questions? Follow-ups? Find me in the atrium. I'll be in the room all weekend.
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 56, height: 56, background: MESA.red, color: MESA.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo Black', fontSize: 24 }}>TG</div>
            <div>
              <div style={{ fontFamily: 'DM Mono', fontSize: 10, opacity: 0.75, letterSpacing: '0.1em', color: MESA.cream }}>HOSTED BY</div>
              <div style={{ fontFamily: 'Archivo Black', fontSize: 24, letterSpacing: '-0.02em', color: MESA.cream }}>Dr. Tyler Gayheart</div>
            </div>
          </div>
          <div style={{ fontFamily: 'DM Mono', fontSize: 11, opacity: 0.75, letterSpacing: '0.14em', textAlign: 'right', lineHeight: 1.8, color: MESA.cream }}>
            <div>WORKSHOP · 01 &amp; 02</div>
            <div>APRIL · 2026</div>
            <div>30 / 30</div>
          </div>
        </div>
      </div>
    </MesaSlide>
  );
}

const MESA_SLIDES = [
  { key: 'title', node: M_Title }, { key: 'welcome', node: M_Welcome },
  { key: 'agenda', node: M_Agenda },
  { key: 'vibedef_deep', node: M_VibeDefDeep },
  { key: 'vibedef', node: M_VibeDef },
  { key: 'oldnew', node: M_OldNew }, { key: 'meet', node: M_MeetLovable },
  { key: 'loop', node: M_LovableLoop },
  { key: 'projects', node: M_MyProjects },
  { key: 'stack', node: M_Stack }, { key: 'wild', node: M_Wild },
  { key: 'anatomy', node: M_Anatomy }, { key: 'play', node: M_Playground },
  { key: 'dosdonts', node: M_DosDonts }, { key: 'credits', node: M_Credits },
  { key: 'onb', node: M_Onboarding }, { key: 'trans', node: M_Trans },
  { key: 'w2title', node: M_W2Title }, { key: 'themes', node: M_Themes },
  { key: 'reflect', node: M_Reflect },
  { key: 'toolkit', node: M_Toolkit }, { key: 'sixstep', node: M_SixStep },
  { key: 'idea', node: M_Idea }, { key: 'rubric', node: M_Rubric },
  { key: 'thin', node: M_Thin }, { key: 'starter', node: M_Starter },
  { key: 'sunday', node: M_Sunday }, { key: 'office', node: M_Office },
  { key: 'gobuild', node: M_GoBuild }, { key: 'thanks', node: M_Thanks },
];

function DeckMesa({ slideIdx = 0 }) {
  const Slide = MESA_SLIDES[slideIdx]?.node || M_Title;
  return (
    <div style={{ width: '100%', height: '100%', background: MESA.paper }}>
      <style>{mesaFonts}</style>
      <Slide />
    </div>
  );
}

Object.assign(window, { DeckMesa, MESA_SLIDES, MESA });
