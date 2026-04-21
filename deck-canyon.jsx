// Direction A: "Canyon" — warm editorial. Serif display + sand + terracotta.
// Full-bleed deck with interactive widgets. Exposes <DeckCanyon /> to window.

const CANYON = {
  sand: '#F4EBDD',
  cream: '#FBF6EC',
  ink: '#1E1813',
  terracotta: '#C8532B',
  copper: '#B8743A',
  clay: '#8A3A1E',
  navy: '#1F2D44',
  sage: '#6F7D5A',
  dust: '#9A8A72',
  line: 'rgba(30,24,19,0.14)',
};

const canyonFonts = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;0,9..144,900;1,9..144,400&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
`;

// ── Primitives ────────────────────────────────────────────────────────────

function CanyonSlide({ children, bg = CANYON.cream, ink = CANYON.ink, label, pad = true, style = {} }) {
  return (
    <section data-screen-label={label} style={{
      position: 'relative', width: '100%', height: '100%',
      background: bg, color: ink,
      fontFamily: 'Inter, system-ui, sans-serif',
      overflow: 'hidden',
      padding: pad ? '72px 96px' : 0,
      boxSizing: 'border-box',
      ...style,
    }}>
      {children}
    </section>
  );
}

function Eyebrow({ children, color = CANYON.clay }) {
  return <div style={{
    fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 500,
    letterSpacing: '0.14em', textTransform: 'uppercase', color,
  }}>{children}</div>;
}

function Display({ children, size = 120, weight = 500, italic = false, color, style = {} }) {
  return <div style={{
    fontFamily: 'Fraunces, Georgia, serif',
    fontSize: size, fontWeight: weight, lineHeight: 0.95,
    letterSpacing: '-0.025em',
    fontStyle: italic ? 'italic' : 'normal',
    fontVariationSettings: `"opsz" 144`,
    color: color || 'inherit',
    textWrap: 'balance',
    ...style,
  }}>{children}</div>;
}

// Subtle striped SVG for placeholders
function Placeholder({ label, h = 200, accent = CANYON.copper }) {
  const stripe = `repeating-linear-gradient(135deg, ${accent}22 0 8px, transparent 8px 18px)`;
  return (
    <div style={{
      height: h, width: '100%', border: `1px dashed ${accent}66`,
      background: stripe, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: CANYON.clay, letterSpacing: '0.08em',
    }}>[ {label} ]</div>
  );
}

// Sun arc decoration
function SunArc({ size = 500, color = CANYON.terracotta, style = {} }) {
  return (
    <svg width={size} height={size/2} viewBox={`0 0 ${size} ${size/2}`} style={style}>
      <path d={`M 0 ${size/2} A ${size/2} ${size/2} 0 0 1 ${size} ${size/2}`} fill={color} />
    </svg>
  );
}

// Horizon layered lines
function Horizon({ style = {} }) {
  return (
    <svg viewBox="0 0 1920 200" preserveAspectRatio="none" style={{ width: '100%', height: 200, ...style }}>
      <path d="M0,130 Q480,90 960,115 T1920,100 L1920,200 L0,200 Z" fill={CANYON.terracotta} opacity="0.85"/>
      <path d="M0,155 Q600,130 1200,150 T1920,140 L1920,200 L0,200 Z" fill={CANYON.clay} opacity="0.9"/>
      <path d="M0,180 Q700,170 1400,178 T1920,175 L1920,200 L0,200 Z" fill={CANYON.navy}/>
    </svg>
  );
}

// ── SLIDE 1 · Title ───────────────────────────────────────────────────────
function S_Title() {
  return (
    <CanyonSlide bg={CANYON.cream} pad={false} label="01 Title">
      {/* Sun rising over horizon */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', left: '50%', top: '40%', transform: 'translate(-50%, -50%)' }}>
          <div style={{ width: 560, height: 560, borderRadius: '50%', background: `radial-gradient(circle at 50% 50%, ${CANYON.terracotta} 0%, ${CANYON.copper} 55%, ${CANYON.cream} 100%)`, opacity: 0.55 }} />
        </div>
        <Horizon style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 96px 72px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Eyebrow>Hack Arizona · Workshop 01</Eyebrow>
          <Eyebrow color={CANYON.navy}>April · Tucson, AZ</Eyebrow>
        </div>

        <div>
          <Display size={180} weight={400} italic color={CANYON.ink} style={{ marginBottom: 8 }}>
            Vibe <span style={{ color: CANYON.terracotta }}>coding</span>
          </Display>
          <Display size={180} weight={400} color={CANYON.ink} style={{ marginBottom: 32 }}>
            on Lovable.
          </Display>
          <div style={{ maxWidth: 680, fontSize: 20, lineHeight: 1.45, color: CANYON.ink }}>
            A forty-five minute orientation to building real software by describing what you want — and how to do it well, on a Pro account, with credits that matter.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 13, color: CANYON.dust, fontFamily: 'JetBrains Mono, monospace', marginBottom: 6 }}>HOSTED BY</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontStyle: 'italic', color: CANYON.ink }}>Dr. Tyler Gayheart</div>
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: CANYON.dust, textAlign: 'right', lineHeight: 1.7 }}>
            <div>01 / 25</div>
            <div>BEAR · DOWN</div>
          </div>
        </div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 2 · Welcome / Roll call ─────────────────────────────────────────
function S_Welcome() {
  return (
    <CanyonSlide label="02 Welcome">
      <Eyebrow>00:00 — 00:03 · Welcome</Eyebrow>
      <Display size={148} style={{ marginTop: 28, maxWidth: 1400 }}>
        Welcome to the <span style={{ color: CANYON.terracotta, fontStyle: 'italic' }}>desert</span>.
      </Display>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 72, marginTop: 56, maxWidth: 1500 }}>
        <div style={{ fontSize: 24, lineHeight: 1.5, color: CANYON.ink }}>
          You came here to ship something real in a weekend. Good. Over the next forty-five minutes I'm going to give you the <em>shortest possible</em> path to doing exactly that — with a tool that writes the code while you do the thinking.
          <div style={{ marginTop: 28, fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontSize: 28, color: CANYON.clay }}>Your hands will stay on the wheel. The engine just got bigger.</div>
        </div>
        <div style={{ borderLeft: `1px solid ${CANYON.line}`, paddingLeft: 40, display: 'flex', flexDirection: 'column', gap: 24 }}>
          {[
            ['In the room', '~ 60 hackers, designers, dreamers'],
            ['By 8 PM', 'Every team has a Pro workspace'],
            ['By Sunday', 'Every team has a live URL'],
            ['The rule', 'Build something that matters to you'],
          ].map(([k,v]) => (
            <div key={k}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: CANYON.dust, marginBottom: 4 }}>{k}</div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 22, color: CANYON.ink }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 3 · Agenda ──────────────────────────────────────────────────────
function S_Agenda() {
  return (
    <CanyonSlide label="03 Agenda">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
        <div>
          <Eyebrow>The next 45 minutes</Eyebrow>
          <Display size={96} style={{ marginTop: 16 }}>Eight <span style={{ fontStyle: 'italic' }}>beats</span>.</Display>
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: CANYON.dust }}>WORKSHOP 01 · AGENDA</div>
      </div>
      <div style={{ borderTop: `1px solid ${CANYON.line}` }}>
        {WORKSHOP_1_AGENDA.map((a, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '120px 1fr 2fr 120px',
            gap: 32, padding: '20px 0', borderBottom: `1px solid ${CANYON.line}`,
            alignItems: 'baseline',
          }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 16, color: CANYON.terracotta, fontWeight: 500 }}>{a.time}</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 500, color: CANYON.ink, letterSpacing: '-0.01em' }}>{a.title}</div>
            <div style={{ fontSize: 16, color: CANYON.ink, opacity: 0.75, lineHeight: 1.4 }}>{a.beat}</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: CANYON.dust, textAlign: 'right' }}>{a.dur}</div>
          </div>
        ))}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 4 · What is Vibe Coding (definition) ────────────────────────────
function S_VibeDef() {
  return (
    <CanyonSlide bg={CANYON.sand} label="04 What Is Vibe Coding">
      <Eyebrow>§ 01 · Definition</Eyebrow>
      <Display size={108} italic weight={400} style={{ marginTop: 28, maxWidth: 1500 }}>
        {VIBE_DEFINITION.headline}
      </Display>
      <div style={{ marginTop: 32, fontSize: 22, maxWidth: 1100, lineHeight: 1.5, color: CANYON.ink, opacity: 0.8 }}>
        {VIBE_DEFINITION.sub}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, marginTop: 72 }}>
        {VIBE_DEFINITION.pillars.map((p, i) => (
          <div key={p.k} style={{ borderTop: `2px solid ${CANYON.terracotta}`, paddingTop: 20 }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: CANYON.dust, marginBottom: 12 }}>0{i+1}</div>
            <Display size={56} style={{ marginBottom: 12 }}>{p.k}<span style={{ color: CANYON.terracotta }}>.</span></Display>
            <div style={{ fontSize: 17, lineHeight: 1.5, color: CANYON.ink, opacity: 0.85 }}>{p.v}</div>
          </div>
        ))}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 5 · Old way vs new way ──────────────────────────────────────────
function S_OldNew() {
  return (
    <CanyonSlide label="05 Old vs New">
      <Eyebrow>§ 01 · Then and now</Eyebrow>
      <Display size={104} style={{ marginTop: 24 }}>You no longer type the language.<br/><span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>You speak the outcome.</span></Display>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginTop: 72 }}>
        <div style={{ background: CANYON.ink, color: CANYON.cream, padding: '40px 44px', position: 'relative' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: CANYON.dust, marginBottom: 20 }}>↲ THE OLD WAY</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, lineHeight: 1.7, opacity: 0.85, whiteSpace: 'pre-wrap' }}>
{`import { useState } from "react";

export default function Timer() {
  const [s, setS] = useState(1500);
  // …then you stackoverflow
  // …then you fight webpack
  // …then you cry
  // …then you ship in 3 weeks.`}
          </div>
        </div>
        <div style={{ background: CANYON.terracotta, color: CANYON.cream, padding: '40px 44px' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: CANYON.sand, marginBottom: 20 }}>↳ THE NEW WAY</div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: 32, lineHeight: 1.25, fontStyle: 'italic' }}>
            "Build me a focus timer. Calm desert palette. One button. Celebrate the finish."
          </div>
          <div style={{ marginTop: 32, fontSize: 15, opacity: 0.85, lineHeight: 1.5 }}>
            Lovable writes the code. You preview. You steer. You ship in an afternoon.
          </div>
        </div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 6 · Meet Lovable (product tour) ─────────────────────────────────
function S_MeetLovable() {
  const [mode, setMode] = React.useState('default'); // 'chat' | 'default'
  const chat = mode === 'chat';
  return (
    <CanyonSlide bg={CANYON.cream} label="06 Meet Lovable">
      <Eyebrow>§ 02 · Meet Lovable</Eyebrow>
      <Display size={88} style={{ marginTop: 20, maxWidth: 1500 }}>
        Two modes, three panes, <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>one loop.</span>
      </Display>
      {/* Mode toggle */}
      <div style={{ marginTop: 28, display: 'inline-flex', background: CANYON.sand, border: `1px solid ${CANYON.line}`, borderRadius: 40, padding: 4, gap: 0 }}>
        {[
          { k: 'chat', t: 'Chat Mode', sub: 'think · plan · free' },
          { k: 'default', t: 'Default Mode', sub: 'build · ship · 1 credit' },
        ].map(m => {
          const active = mode === m.k;
          return (
            <button key={m.k} onClick={() => setMode(m.k)} style={{
              border: 'none', background: active ? CANYON.ink : 'transparent',
              color: active ? CANYON.cream : CANYON.ink,
              padding: '10px 22px', borderRadius: 40, cursor: 'pointer',
              fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 500,
              transition: 'all 180ms',
            }}>
              {m.t}
              <span style={{ opacity: 0.6, marginLeft: 8, fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>{m.sub}</span>
            </button>
          );
        })}
      </div>
      {/* Tour mock */}
      <div style={{ marginTop: 28, background: CANYON.ink, borderRadius: 8, overflow: 'hidden', boxShadow: '0 30px 80px rgba(30,24,19,0.3)' }}>
        <div style={{ background: '#2a221c', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: '#ff6057' }} />
          <div style={{ width: 12, height: 12, borderRadius: 6, background: '#ffbd2e' }} />
          <div style={{ width: 12, height: 12, borderRadius: 6, background: '#28c940' }} />
          <div style={{ marginLeft: 16, fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#9A8A72' }}>lovable.dev / wildcat-focus</div>
          <div style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: chat ? '#9cd0ff' : CANYON.copper, letterSpacing: '0.14em' }}>
            {chat ? '◐ CHAT MODE' : '● DEFAULT MODE'}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr 280px', height: 380 }}>
          {/* Chat */}
          <div style={{ background: '#1a1510', padding: 20, borderRight: '1px solid #2a221c', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: CANYON.dust, letterSpacing: '0.12em' }}>① CHAT</div>
            {chat ? (
              <>
                <div style={{ background: '#2d3b52', color: '#fff', padding: '12px 14px', borderRadius: 10, fontSize: 13, lineHeight: 1.4 }}>
                  Before you build: sketch a PRD for a focus timer for biochem students. What screens, what data?
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 14px', borderRadius: 10, fontSize: 13, lineHeight: 1.4, color: CANYON.sand }}>
                  <b style={{ color: '#9cd0ff' }}>Proposed PRD</b><br/>
                  Screens: Home · Session · History<br/>
                  Data: sessions (duration, subject, completed_at)<br/>
                  Stack: React + Tailwind, local-first. Add Supabase later if needed.<br/>
                  Want me to switch to Default Mode and build it?
                </div>
              </>
            ) : (
              <>
                <div style={{ background: CANYON.terracotta, color: '#fff', padding: '12px 14px', borderRadius: 10, fontSize: 13, lineHeight: 1.4 }}>
                  Ship the PRD. Home + Session only for now, local storage.
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 14px', borderRadius: 10, fontSize: 13, lineHeight: 1.4, color: CANYON.sand }}>
                  Built Home and Session. Added a 25-min timer with streak counter. Preview is live →
                </div>
              </>
            )}
            <div style={{ flex: 1 }} />
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: CANYON.sand, display: 'flex', justifyContent: 'space-between' }}>
              <span>│ type a message…</span>
              <span style={{ color: chat ? '#9cd0ff' : CANYON.copper }}>{chat ? 'chat' : 'build'}</span>
            </div>
          </div>
          {/* Preview */}
          <div style={{ background: chat ? '#0f1620' : CANYON.sand, padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', transition: 'background 240ms' }}>
            <div style={{ position: 'absolute', top: 12, left: 16, fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: chat ? CANYON.dust : CANYON.dust, letterSpacing: '0.12em' }}>② LIVE PREVIEW</div>
            {chat ? (
              <div style={{ textAlign: 'center', color: '#9cd0ff', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, lineHeight: 1.7, opacity: 0.7 }}>
                No build yet.<br/>Chat Mode is thinking out loud.<br/>
                <span style={{ fontSize: 11, color: CANYON.dust }}>— press "Build this" when the plan is right —</span>
              </div>
            ) : (
              <>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: 96, color: CANYON.ink, fontVariantNumeric: 'tabular-nums' }}>25:00</div>
                <div style={{ marginTop: 16, background: CANYON.terracotta, color: '#fff', padding: '14px 36px', borderRadius: 40, fontSize: 14, letterSpacing: '0.08em' }}>START SESSION</div>
                <div style={{ marginTop: 20, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: CANYON.dust }}>streak · 6 days</div>
              </>
            )}
          </div>
          {/* History */}
          <div style={{ background: '#1a1510', padding: 20, borderLeft: '1px solid #2a221c', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: CANYON.dust, letterSpacing: '0.12em' }}>③ HISTORY</div>
            {(chat
              ? ['— planning —','(no commits yet)','chat is free','credits intact','draft in progress']
              : ['v12 · add streak','v11 · palette swap','v10 · tabular nums','v9 · add timer','v8 · init']
            ).map((v,i) => (
              <div key={v} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: !chat && i===0?CANYON.terracotta:CANYON.sand, padding: '6px 8px', background: !chat && i===0?'rgba(200,83,43,0.15)':'transparent', borderRadius: 6, opacity: chat ? 0.55 : 1 }}>{v}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {[
          ['Chat', 'Plan, debug, ask questions. Chat Mode is free — use it before you build.'],
          ['Preview', 'Live app at a real URL. Click elements to Visual Edit copy and colors.'],
          ['History', 'Every build is a git commit. Revert is free and instant.'],
        ].map(([k,v]) => (
          <div key={k}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontStyle: 'italic', color: CANYON.terracotta }}>{k}</div>
            <div style={{ fontSize: 15, color: CANYON.ink, opacity: 0.8, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 7 · What's Inside ───────────────────────────────────────────────
function S_Stack() {
  const [hover, setHover] = React.useState(null);
  return (
    <CanyonSlide bg={CANYON.sand} label="08 What's Inside">
      <Eyebrow>§ 03 · Under the hood</Eyebrow>
      <Display size={104} style={{ marginTop: 24 }}>A real stack, not a sandbox.</Display>
      <div style={{ marginTop: 24, fontSize: 20, maxWidth: 900, opacity: 0.8 }}>
        Every Lovable project ships with the layers below — no setup, no DevOps. Hover to focus.
      </div>
      <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {LOVABLE_STACK.map((s, i) => {
          const active = hover === i;
          return (
            <div key={s.layer}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              style={{
                background: active ? CANYON.ink : CANYON.cream,
                color: active ? CANYON.cream : CANYON.ink,
                padding: '28px 32px',
                borderRadius: 4,
                cursor: 'pointer',
                transition: 'all 180ms ease',
                border: `1px solid ${active ? CANYON.ink : CANYON.line}`,
                display: 'grid', gridTemplateColumns: '80px 1fr', gap: 24, alignItems: 'center',
              }}>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 48, fontStyle: 'italic', color: active ? CANYON.terracotta : CANYON.terracotta, lineHeight: 1 }}>
                0{i+1}
              </div>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.6, marginBottom: 4 }}>{s.layer}</div>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: 26, fontWeight: 500, marginBottom: 6 }}>{s.tech}</div>
                <div style={{ fontSize: 14, opacity: 0.75, lineHeight: 1.4 }}>{s.note}</div>
              </div>
            </div>
          );
        })}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 7b · How it actually works (loop) ───────────────────────────────
function S_Loop() {
  const [step, setStep] = React.useState(0);
  const s = LOVABLE_LOOP[step];
  return (
    <CanyonSlide label="07 How It Works">
      <Eyebrow>§ 03 · The loop</Eyebrow>
      <Display size={104} style={{ marginTop: 20 }}>
        Describe → Plan → Build → <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>Refine.</span>
      </Display>
      <div style={{ marginTop: 24, fontSize: 20, maxWidth: 1100, opacity: 0.8 }}>
        Vibe coding in Lovable is a tight feedback loop. The best builders spend most of their time in steps 02 and 05.
      </div>

      {/* Steps rail */}
      <div style={{ marginTop: 52, display: 'grid', gridTemplateColumns: `repeat(${LOVABLE_LOOP.length}, 1fr)`, gap: 0, border: `1px solid ${CANYON.line}`, borderRadius: 4, overflow: 'hidden' }}>
        {LOVABLE_LOOP.map((x, i) => {
          const active = step === i;
          return (
            <button key={x.n} onClick={() => setStep(i)} style={{
              background: active ? CANYON.ink : CANYON.cream,
              color: active ? CANYON.cream : CANYON.ink,
              border: 'none', borderRight: i < LOVABLE_LOOP.length-1 ? `1px solid ${CANYON.line}` : 'none',
              padding: '22px 20px', textAlign: 'left', cursor: 'pointer',
              transition: 'all 180ms', fontFamily: 'inherit',
              display: 'flex', flexDirection: 'column', gap: 6,
            }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.14em', color: active ? CANYON.copper : CANYON.clay }}>{x.n}</div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 26, fontWeight: 500 }}>{x.t}</div>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.14em', color: CANYON.clay }}>STEP {s.n}</div>
          <Display size={72} style={{ marginTop: 8, marginBottom: 16 }}>{s.t}</Display>
          <div style={{ fontSize: 19, lineHeight: 1.5, opacity: 0.85, maxWidth: 620 }}>{s.d}</div>
        </div>
        <div style={{ background: CANYON.ink, color: CANYON.sand, borderRadius: 4, padding: '28px 32px', fontFamily: 'JetBrains Mono, monospace', fontSize: 15, lineHeight: 1.7 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.14em', color: CANYON.dust, marginBottom: 12 }}>IN PRACTICE</div>
          <div style={{ color: CANYON.copper, fontSize: 18 }}>{s.mono}</div>
        </div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 8 · Apps in the Wild ────────────────────────────────────────────
function S_AppsWild() {
  return (
    <CanyonSlide label="09 Apps in the Wild">
      <Eyebrow>§ 04 · Case studies</Eyebrow>
      <Display size={104} style={{ marginTop: 24 }}>Real things <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>students</span> have shipped.</Display>
      <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}>
        {APPS_IN_WILD.map((a, i) => (
          <div key={a.name} style={{ background: CANYON.cream, border: `1px solid ${CANYON.line}`, padding: '0', display: 'flex', flexDirection: 'column' }}>
            <Placeholder label={`${a.name} · screenshot`} h={160} accent={i % 2 ? CANYON.copper : CANYON.terracotta} />
            <div style={{ padding: '20px 20px 22px' }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: CANYON.clay, letterSpacing: '0.12em', marginBottom: 8 }}>{a.tag.toUpperCase()}</div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 500, color: CANYON.ink, marginBottom: 4 }}>{a.name}</div>
              <div style={{ fontSize: 12, fontStyle: 'italic', color: CANYON.dust, marginBottom: 12 }}>{a.by}</div>
              <div style={{ fontSize: 14, lineHeight: 1.45, color: CANYON.ink, opacity: 0.8 }}>{a.blurb}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40, fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontSize: 24, color: CANYON.clay, textAlign: 'center' }}>
        None of these existed before a weekend. All of them exist now.
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 9 · Anatomy of a prompt (interactive) ───────────────────────────
function S_Anatomy() {
  const [active, setActive] = React.useState(0);
  return (
    <CanyonSlide bg={CANYON.sand} label="10 Prompt Anatomy">
      <Eyebrow>§ 05 · Prompting craft</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>Anatomy of a <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>good</span> prompt.</Display>
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48 }}>
        <div style={{ background: CANYON.ink, color: CANYON.cream, padding: '32px 36px', borderRadius: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 13.5, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
          {renderAnatomyPrompt(active, setActive)}
        </div>
        <div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.14em', color: CANYON.clay, marginBottom: 10 }}>
            {String(active+1).padStart(2,'0')} / {String(PROMPT_ANATOMY.length).padStart(2,'0')}
          </div>
          <Display size={64} style={{ marginBottom: 12 }}>{PROMPT_ANATOMY[active].label}</Display>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontStyle: 'italic', color: CANYON.terracotta, marginBottom: 16 }}>
            "{PROMPT_ANATOMY[active].text}"
          </div>
          <div style={{ fontSize: 17, lineHeight: 1.55, color: CANYON.ink, opacity: 0.85 }}>{PROMPT_ANATOMY[active].why}</div>
          <div style={{ marginTop: 32, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {PROMPT_ANATOMY.map((p, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                border: 'none', padding: '8px 14px', borderRadius: 20, cursor: 'pointer',
                background: i === active ? CANYON.terracotta : 'transparent',
                color: i === active ? '#fff' : CANYON.ink,
                fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.1em',
                boxShadow: i === active ? 'none' : `inset 0 0 0 1px ${CANYON.line}`,
                transition: 'all 140ms',
              }}>{p.label.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </div>
    </CanyonSlide>
  );
}

function renderAnatomyPrompt(active, setActive) {
  // Build the prompt with clickable highlights
  const parts = [
    { txt: 'Build a focus timer for ', plain: true },
    { txt: 'a UArizona student studying for a biochem midterm', idx: 0 },
    { txt: '.\n\nCONTEXT\n- User: undergrad, phone-first, studies in 25-min Pomodoro blocks\n- Goal: ', plain: true },
    { txt: 'stay off Instagram for 90 minutes', idx: 1 },
    { txt: '\n\nSCREENS\n', plain: true },
    { txt: '1. Home — big circular timer, "Start 25" button, today\'s streak\n2. Session — timer countdown, soft desert gradient background, gentle chime at 0\n3. History — last 7 days as small bars, total minutes', idx: 2 },
    { txt: '\n\nSTYLE\n', plain: true },
    { txt: '- Warm, calm. Sandstone + copper accents. Serif headline, clean sans body.\n- No clutter. One primary action per screen.', idx: 3 },
    { txt: '\n\nDATA\n', plain: true },
    { txt: '- Save sessions locally for now. Add Supabase later.', idx: 4 },
  ];
  return parts.map((p, i) => {
    if (p.plain) return <span key={i}>{p.txt}</span>;
    const isActive = active === p.idx;
    return (
      <span key={i} onClick={() => setActive(p.idx)}
        style={{
          background: isActive ? CANYON.terracotta : 'rgba(200,83,43,0.2)',
          color: isActive ? '#fff' : CANYON.sand,
          padding: '2px 6px', borderRadius: 3, cursor: 'pointer',
          transition: 'all 120ms', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
        }}>{p.txt}</span>
    );
  });
}

// ── SLIDE 10 · Playground (bad vs good) ───────────────────────────────────
function S_Playground() {
  const [input, setInput] = React.useState(PROMPT_BAD);
  const score = scorePrompt(input);
  return (
    <CanyonSlide label="11 Prompt Playground">
      <Eyebrow>§ 05 · Live playground</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>Type a prompt. <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>See what it misses.</span></Display>
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 40 }}>
        <div>
          <textarea value={input} onChange={e => setInput(e.target.value)}
            style={{
              width: '100%', minHeight: 320, background: CANYON.ink, color: CANYON.cream,
              border: 'none', borderRadius: 4, padding: '24px 28px',
              fontFamily: 'JetBrains Mono, monospace', fontSize: 14, lineHeight: 1.6,
              resize: 'vertical', outline: 'none',
            }} />
          <div style={{ marginTop: 12, display: 'flex', gap: 12 }}>
            <button onClick={() => setInput(PROMPT_BAD)} style={btnCanyon(false)}>Load lazy prompt</button>
            <button onClick={() => setInput(PROMPT_GOOD)} style={btnCanyon(true)}>Load great prompt</button>
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 20 }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: CANYON.dust, letterSpacing: '0.14em' }}>CRITIQUE</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 56, color: score.color, fontWeight: 500 }}>{score.grade}</div>
          </div>
          {score.checks.map(c => (
            <div key={c.k} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: `1px solid ${CANYON.line}`, alignItems: 'flex-start' }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, background: c.hit ? CANYON.sage : CANYON.line, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, flexShrink: 0, marginTop: 2 }}>
                {c.hit ? '✓' : '·'}
              </div>
              <div>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: 18, fontWeight: 500 }}>{c.k}</div>
                <div style={{ fontSize: 13, opacity: 0.7, marginTop: 2 }}>{c.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CanyonSlide>
  );
}

function btnCanyon(primary) {
  return {
    border: 'none', padding: '12px 20px', borderRadius: 4, cursor: 'pointer',
    background: primary ? CANYON.terracotta : 'transparent',
    color: primary ? '#fff' : CANYON.ink,
    boxShadow: primary ? 'none' : `inset 0 0 0 1px ${CANYON.line}`,
    fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: '0.1em',
  };
}

function scorePrompt(t) {
  const s = t.toLowerCase();
  const checks = [
    { k: 'Specific user', d: 'Who is this for? Name them.', hit: /student|user:|undergrad|for a/.test(s) && s.length > 40 },
    { k: 'Clear goal', d: 'One sentence outcome.', hit: /goal|so that|stay|track|learn|help/.test(s) && s.length > 60 },
    { k: 'Screens listed', d: 'Scope by screen or flow.', hit: /screen|page|home|1\.|2\./.test(s) },
    { k: 'Style direction', d: 'An aesthetic, not generic SaaS.', hit: /style|palette|warm|calm|clean|serif|font|color/.test(s) },
    { k: 'Data shape', d: 'Local? Supabase? What to save.', hit: /data|save|local|supabase|database|store/.test(s) },
  ];
  const hits = checks.filter(c => c.hit).length;
  const grade = ['D', 'C', 'B−', 'B+', 'A−', 'A+'][hits] || 'D';
  const color = hits <= 1 ? CANYON.clay : hits <= 3 ? CANYON.copper : CANYON.sage;
  return { checks, grade, color };
}

// ── SLIDE 11 · Do's & Don'ts (flip cards) ─────────────────────────────────
function S_DosDonts() {
  const [flipped, setFlipped] = React.useState({});
  return (
    <CanyonSlide bg={CANYON.sand} label="12 Do's and Don'ts">
      <Eyebrow>§ 05 · Practice</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>Tap a card.<span style={{ fontStyle: 'italic', color: CANYON.terracotta }}> It flips.</span></Display>
      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {DOS_DONTS.map((c, i) => {
          const isFlipped = !!flipped[i];
          const isDo = c.kind === 'do';
          return (
            <div key={i} onClick={() => setFlipped({ ...flipped, [i]: !isFlipped })}
              style={{ height: 240, perspective: 1000, cursor: 'pointer' }}>
              <div style={{
                position: 'relative', width: '100%', height: '100%',
                transition: 'transform 500ms', transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'none',
              }}>
                <div style={{
                  position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
                  background: isDo ? CANYON.cream : CANYON.ink,
                  color: isDo ? CANYON.ink : CANYON.cream,
                  border: `1px solid ${isDo ? CANYON.line : CANYON.ink}`,
                  padding: '24px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.18em', color: isDo ? CANYON.sage : CANYON.terracotta }}>
                    {isDo ? '↳ DO' : '✕ DON\'T'}
                  </div>
                  <div style={{ fontFamily: 'Fraunces, serif', fontSize: 30, fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.01em' }}>{c.t}</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, opacity: 0.5 }}>click to flip</div>
                </div>
                <div style={{
                  position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: isDo ? CANYON.sage : CANYON.terracotta,
                  color: '#fff',
                  padding: '24px', display: 'flex', alignItems: 'center',
                }}>
                  <div style={{ fontFamily: 'Fraunces, serif', fontSize: 22, lineHeight: 1.35, fontStyle: 'italic' }}>{c.d}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 12 · Credit Stewardship ─────────────────────────────────────────
function S_Credits() {
  return (
    <CanyonSlide label="13 Credit Stewardship">
      <Eyebrow>§ 06 · Stewardship</Eyebrow>
      <Display size={96} style={{ marginTop: 16 }}>Credits are <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>water</span>.</Display>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 32, alignItems: 'start' }}>
        <div style={{ fontSize: 19, lineHeight: 1.5, opacity: 0.82 }}>
          This is the desert. Every Default Mode message is a credit. Chat Mode, Visual Edit, and Revert are free. Six habits stretch the pool.
        </div>
        <div style={{ background: CANYON.sand, border: `1px solid ${CANYON.line}`, padding: '14px 18px', display: 'flex', gap: 24, justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.14em', color: CANYON.clay }}>FREE TIER</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontWeight: 500 }}>5 / day</div>
          </div>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.14em', color: CANYON.clay }}>PRO</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontWeight: 500 }}>100 / mo</div>
          </div>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.14em', color: CANYON.clay }}>OUR POOL</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontWeight: 500, color: CANYON.terracotta }}>shared</div>
          </div>
        </div>
      </div>
      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: '1fr', gap: 18 }}>
        {CREDIT_TIPS.map((c, i) => (
          <div key={i} style={{ background: CANYON.cream, border: `1px solid ${CANYON.line}`, padding: '22px 22px', position: 'relative', minHeight: 180 }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 56, fontStyle: 'italic', color: CANYON.terracotta, lineHeight: 1, marginBottom: 8 }}>·0{i+1}</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 500, lineHeight: 1.2, marginBottom: 8 }}>{c.t}</div>
            <div style={{ fontSize: 14, lineHeight: 1.45, opacity: 0.78 }}>{c.d}</div>
          </div>
        ))}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 13 · Pro Account / Onboarding ───────────────────────────────────
function S_Onboarding() {
  const [step, setStep] = React.useState(0);
  const steps = [
    { t: 'Share your email', d: 'Drop your @arizona.edu (or team lead\'s) email in the form linked below.' },
    { t: 'We provision your workspace', d: 'Your team name becomes a workspace on our Pro account.' },
    { t: 'Check your inbox', d: 'A Lovable invite lands in 1–2 minutes. Subject: "You\'re invited to …"' },
    { t: 'Accept & enter', d: 'Click the link, sign in with the same email, and you\'re in the shared Pro pool.' },
    { t: 'Start your first project', d: 'Name it something memorable. Team, build, and ship.' },
  ];
  return (
    <CanyonSlide bg={CANYON.sand} label="14 Onboarding">
      <Eyebrow>§ 07 · Get on the workspace</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>Five steps. <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>Three minutes.</span></Display>
      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {steps.map((s, i) => {
            const active = step === i;
            const done = step > i;
            return (
              <div key={i} onClick={() => setStep(i)} style={{
                display: 'grid', gridTemplateColumns: '60px 1fr', gap: 20,
                padding: '22px 0', borderBottom: `1px solid ${CANYON.line}`,
                cursor: 'pointer', alignItems: 'flex-start',
                opacity: done ? 0.55 : 1,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 22,
                  background: active ? CANYON.terracotta : done ? CANYON.sage : CANYON.cream,
                  color: (active || done) ? '#fff' : CANYON.ink,
                  border: `1px solid ${active || done ? 'transparent' : CANYON.line}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 600,
                  transition: 'all 180ms',
                }}>{done ? '✓' : i+1}</div>
                <div>
                  <div style={{ fontFamily: 'Fraunces, serif', fontSize: active ? 32 : 24, fontWeight: 500, lineHeight: 1.2, marginBottom: 6, transition: 'font-size 180ms', color: active ? CANYON.terracotta : CANYON.ink }}>{s.t}</div>
                  <div style={{ fontSize: 15, opacity: 0.8, lineHeight: 1.5 }}>{s.d}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* QR card */}
        <div style={{ background: CANYON.cream, border: `1px solid ${CANYON.line}`, padding: '32px 32px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.14em', color: CANYON.dust, marginBottom: 16 }}>SCAN TO JOIN</div>
          <FakeQR size={220} />
          <div style={{ marginTop: 20, fontFamily: 'Fraunces, serif', fontSize: 22, fontStyle: 'italic', color: CANYON.ink }}>
            or type:
          </div>
          <div style={{ marginTop: 6, fontFamily: 'JetBrains Mono, monospace', fontSize: 16, color: CANYON.terracotta }}>
            hack.arizona.edu/lovable
          </div>
          <div style={{ marginTop: 28, fontSize: 13, lineHeight: 1.5, opacity: 0.7 }}>
            One form per team. Use your team name exactly as registered on Devpost.
          </div>
        </div>
      </div>
    </CanyonSlide>
  );
}

// A stylized QR placeholder (random pattern, consistent)
function FakeQR({ size = 200 }) {
  const cells = 21;
  const cs = size / cells;
  const squares = [];
  // Reproducible pattern
  let seed = 7;
  const rng = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      if (rng() > 0.52) squares.push(<rect key={`${x}-${y}`} x={x*cs} y={y*cs} width={cs} height={cs} fill={CANYON.ink} />);
    }
  }
  // Corner finders
  const finder = (x, y) => (
    <g key={`f-${x}-${y}`}>
      <rect x={x*cs} y={y*cs} width={cs*7} height={cs*7} fill={CANYON.ink} />
      <rect x={(x+1)*cs} y={(y+1)*cs} width={cs*5} height={cs*5} fill={CANYON.cream} />
      <rect x={(x+2)*cs} y={(y+2)*cs} width={cs*3} height={cs*3} fill={CANYON.ink} />
    </g>
  );
  return (
    <svg width={size} height={size} style={{ display: 'block', margin: '0 auto', background: CANYON.cream }}>
      {squares}
      {finder(0, 0)}
      {finder(14, 0)}
      {finder(0, 14)}
    </svg>
  );
}

// ── SLIDE 14 · Transition to Workshop 2 ───────────────────────────────────
function S_Transition() {
  return (
    <CanyonSlide bg={CANYON.terracotta} ink={CANYON.cream} pad={false} label="15 Intermission">
      <div style={{ position: 'relative', height: '100%', padding: '72px 96px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Eyebrow color={CANYON.sand}>Intermission</Eyebrow>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontStyle: 'italic', opacity: 0.8, marginBottom: 16 }}>That was Workshop 01.</div>
          <Display size={220} weight={400} style={{ lineHeight: 0.9 }}>
            Now, the <span style={{ fontStyle: 'italic' }}>why</span>.
          </Display>
          <div style={{ marginTop: 32, fontSize: 24, maxWidth: 900, lineHeight: 1.45 }}>
            Workshop 02 · <em>Bear Down / Build Up</em> — the challenge track for student success.
          </div>
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: '0.14em', opacity: 0.7 }}>BREAK · 10 MIN · STRETCH · REHYDRATE</div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 15 · Workshop 2 Title ───────────────────────────────────────────
function S_W2Title() {
  return (
    <CanyonSlide bg={CANYON.cream} pad={false} label="16 Workshop 2 Title">
      <div style={{ position: 'absolute', top: -100, right: -100 }}>
        <SunArc size={600} color={CANYON.copper} style={{ opacity: 0.3, transform: 'rotate(45deg)' }} />
      </div>
      <div style={{ padding: '72px 96px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
        <Eyebrow>Workshop 02 · Challenge track</Eyebrow>
        <div>
          <Display size={180} weight={400} color={CANYON.ink} style={{ lineHeight: 0.9 }}>
            Bear Down,<br/>
            <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>Build Up.</span>
          </Display>
          <div style={{ marginTop: 32, fontFamily: 'Fraunces, serif', fontSize: 36, fontStyle: 'italic', color: CANYON.clay, maxWidth: 1200, lineHeight: 1.25 }}>
            Vibe coding for student success at the University of Arizona.
          </div>
          <div style={{ marginTop: 32, maxWidth: 900, fontSize: 20, lineHeight: 1.5, opacity: 0.85 }}>
            Build any idea that makes student life better — for you, for the person sitting next to you, or for a Wildcat who isn't in this room yet.
          </div>
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: '0.14em', color: CANYON.dust }}>16 / 25 · CHALLENGE · STUDENT SUCCESS</div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 16 · Themes ─────────────────────────────────────────────────────
function S_Themes() {
  const [hover, setHover] = React.useState(null);
  return (
    <CanyonSlide label="17 Problem Spaces">
      <Eyebrow>§ 08 · Problem spaces</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>Eight places the <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>pain</span> lives.</Display>
      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {CHALLENGE_THEMES.map((t, i) => {
          const active = hover === i;
          return (
            <div key={t.id}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              style={{
                background: active ? CANYON.ink : CANYON.cream,
                color: active ? CANYON.cream : CANYON.ink,
                padding: '24px 24px', minHeight: 200,
                border: `1px solid ${active ? CANYON.ink : CANYON.line}`,
                transition: 'all 180ms', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                cursor: 'default',
              }}>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 40, fontStyle: 'italic', color: CANYON.terracotta, lineHeight: 1 }}>0{i+1}</div>
              <div>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.15, marginBottom: 8 }}>{t.t}</div>
                <div style={{ fontSize: 13, lineHeight: 1.45, opacity: 0.8 }}>{t.ex}</div>
              </div>
            </div>
          );
        })}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 17 · Idea seed generator ────────────────────────────────────────
function S_IdeaWheel() {
  const [idx, setIdx] = React.useState(0);
  const [spin, setSpin] = React.useState(0);
  const cycle = () => { setSpin(s => s + 1); setIdx(Math.floor(Math.random() * IDEA_SEEDS.length)); };
  return (
    <CanyonSlide bg={CANYON.sand} label="18 Idea Generator">
      <Eyebrow>§ 09 · Starter seeds</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>Stuck? <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>Pull the lever.</span></Display>
      <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
        <div style={{ background: CANYON.ink, color: CANYON.cream, padding: '48px 52px', minHeight: 360, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.14em', color: CANYON.copper }}>SEED #{String(idx+1).padStart(2,'0')}</div>
          <div key={spin} style={{
            fontFamily: 'Fraunces, serif', fontSize: 40, fontStyle: 'italic', lineHeight: 1.25,
            animation: 'canyonSeedIn 420ms cubic-bezier(.2,.7,.3,1)',
          }}>
            "{IDEA_SEEDS[idx]}"
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: CANYON.dust }}>SEED {idx+1} / {IDEA_SEEDS.length}</div>
          <style>{`@keyframes canyonSeedIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
        </div>
        <div>
          <div style={{ fontSize: 20, lineHeight: 1.5, opacity: 0.85, marginBottom: 32 }}>
            These aren't solutions. They're <em>provocations</em>. Grab one, twist it, make it yours. A great hackathon idea is often just a bad idea said with enough specificity.
          </div>
          <button onClick={cycle} style={{
            background: CANYON.terracotta, color: '#fff', border: 'none',
            padding: '20px 40px', borderRadius: 40, fontSize: 18, fontWeight: 500,
            letterSpacing: '0.04em', cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(200,83,43,0.35)',
          }}>↻ Pull a new seed</button>
          <div style={{ marginTop: 16, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: CANYON.dust }}>
            {IDEA_SEEDS.length} seeds loaded · freshly shuffled for your cohort
          </div>
        </div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 18 · Rubric (what makes a winner) ───────────────────────────────
function S_Rubric() {
  return (
    <CanyonSlide label="19 Rubric">
      <Eyebrow>§ 10 · What a good pitch looks like</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>Five questions your idea must <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>survive</span>.</Display>
      <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column' }}>
        {CHALLENGE_RUBRIC.map((r, i) => (
          <div key={i} style={{
            borderTop: `1px solid ${CANYON.line}`,
            padding: '28px 0', display: 'grid', gridTemplateColumns: '80px 1fr 2fr',
            gap: 32, alignItems: 'baseline',
          }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: CANYON.terracotta }}>0{i+1}</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 32, fontWeight: 500, letterSpacing: '-0.01em' }}>{r.t}</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontStyle: 'italic', color: CANYON.ink, opacity: 0.75, lineHeight: 1.35 }}>{r.d}</div>
          </div>
        ))}
        <div style={{ borderTop: `1px solid ${CANYON.line}` }} />
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 19 · Thin slice (the method) ────────────────────────────────────
function S_ThinSlice() {
  return (
    <CanyonSlide bg={CANYON.navy} ink={CANYON.cream} label="20 Thin Slice">
      <Eyebrow color={CANYON.copper}>§ 11 · The method</Eyebrow>
      <Display size={120} color={CANYON.cream} style={{ marginTop: 24 }}>
        Find the <span style={{ fontStyle: 'italic', color: CANYON.copper }}>thinnest slice</span> of your idea that still tastes like the whole thing.
      </Display>
      <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
        {[
          { t: 'Not the app', d: 'Don\'t build "a mental health platform." Build one ritual, for one user, for one week.' },
          { t: 'One screen first', d: 'If it works on one screen, the rest is just more screens. Start with the one that matters most.' },
          { t: 'Fake the rest', d: 'Hard-code names. Stub the AI. Use a single user. Real pipes come Sunday morning, not Saturday night.' },
        ].map((s, i) => (
          <div key={s.t}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 80, fontStyle: 'italic', color: CANYON.copper, lineHeight: 1, marginBottom: 16 }}>{i+1}</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 500, marginBottom: 12 }}>{s.t}</div>
            <div style={{ fontSize: 16, lineHeight: 1.55, opacity: 0.85 }}>{s.d}</div>
          </div>
        ))}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 20 · Starter prompt template ────────────────────────────────────
function S_StarterPrompt() {
  return (
    <CanyonSlide label="21 Starter Prompt">
      <Eyebrow>§ 12 · Copy this</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>A prompt-template to <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>start</span> with.</Display>
      <div style={{ marginTop: 40, background: CANYON.ink, color: CANYON.cream, padding: '36px 40px', borderRadius: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
{`Build a web app for ${hl('a specific kind of UArizona student')} who wants to ${hl('achieve a specific outcome')}.

CONTEXT
- User: ${hl('class year, commute, phone vs laptop, time of day they use this')}
- Pain: ${hl('the one sentence they\'d say when something goes wrong')}
- Success: ${hl('what they do instead, because of your app')}

SCREENS
1. ${hl('Screen one — what they do first, the single primary action')}
2. ${hl('Screen two — the payoff, the moment of value')}
3. ${hl('Screen three — history / receipts / looking back')}

STYLE
- ${hl('A mood. Warm, playful, serious, focused. Reference one brand you admire.')}
- ${hl('One accent color. One type pairing. No stock gradients.')}

DATA
- ${hl('Local only for v1. Supabase once the flow feels right.')}

AUTH
- ${hl('Anonymous first. Ask for an email only at the moment it matters.')}

GUARDRAIL
- Do not add features I did not ask for. Ask me before adding screens.`}
      </div>
    </CanyonSlide>
  );
}

function hl(t) {
  // Just a helper to make the template readable as a string
  return `<${t}>`;
}

// ── SLIDE 21 · Credits reprise / Sunday you ───────────────────────────────
function S_SundayYou() {
  return (
    <CanyonSlide bg={CANYON.sand} label="22 Sunday You">
      <Eyebrow>§ 13 · A note from Sunday you</Eyebrow>
      <div style={{ marginTop: 40, maxWidth: 1400 }}>
        <Display size={72} italic style={{ lineHeight: 1.2, color: CANYON.ink }}>
          "Dear Saturday me — the thing you shipped isn't the one you planned. The one you planned is a list. The one you shipped is a link. Thank you for sending the link. Love, Sunday."
        </Display>
      </div>
      <div style={{ marginTop: 48, display: 'flex', gap: 32, alignItems: 'center' }}>
        <div style={{ width: 64, height: 1, background: CANYON.ink }} />
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: '0.14em', color: CANYON.clay }}>
          SHIP THE LINK · NOT THE LIST
        </div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 22 · Office hours / Support ─────────────────────────────────────
function S_OfficeHours() {
  return (
    <CanyonSlide label="23 Office Hours">
      <Eyebrow>§ 14 · When you get stuck</Eyebrow>
      <Display size={96} style={{ marginTop: 20 }}>We're in the room. <span style={{ fontStyle: 'italic', color: CANYON.terracotta }}>Ask.</span></Display>
      <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
        {[
          { t: 'Mentor Desk', d: 'Look for the terracotta lanyards. If your screen is stuck, we\'ll unstick it.', meta: '3rd floor · atrium' },
          { t: 'Slack · #vibe-help', d: 'Text-first, screenshots welcome. Paste the prompt, paste the output, ask the question.', meta: 'invite on workspace card' },
          { t: 'Credit top-ups', d: 'If your team burns through the pool, flag a mentor. We have reserves for serious builders.', meta: 'approval in minutes' },
        ].map(x => (
          <div key={x.t} style={{ background: CANYON.cream, border: `1px solid ${CANYON.line}`, padding: '28px 28px', minHeight: 220 }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 32, fontWeight: 500, marginBottom: 12 }}>{x.t}</div>
            <div style={{ fontSize: 15, lineHeight: 1.5, opacity: 0.8, marginBottom: 16 }}>{x.d}</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.12em', color: CANYON.clay }}>{x.meta}</div>
          </div>
        ))}
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 23 · Go build (bighero CTA) ─────────────────────────────────────
function S_GoBuild() {
  return (
    <CanyonSlide bg={CANYON.ink} ink={CANYON.cream} pad={false} label="24 Go Build">
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '60%', height: '80%' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: `radial-gradient(circle at 30% 30%, ${CANYON.terracotta} 0%, ${CANYON.clay} 45%, transparent 70%)`, opacity: 0.9, filter: 'blur(20px)' }} />
      </div>
      <div style={{ position: 'relative', height: '100%', padding: '72px 96px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Eyebrow color={CANYON.copper}>§ 15 · Go</Eyebrow>
        <div>
          <Display size={300} weight={500} style={{ lineHeight: 0.88, color: CANYON.cream }}>
            Now go<br/>
            <span style={{ fontStyle: 'italic', color: CANYON.copper }}>build.</span>
          </Display>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontStyle: 'italic', opacity: 0.85 }}>
            The desert is patient. Ship something anyway.
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: '0.14em', color: CANYON.dust, textAlign: 'right', lineHeight: 1.8 }}>
            <div>HACK · ARIZONA · 2026</div>
            <div>BEAR · DOWN · BUILD · UP</div>
          </div>
        </div>
      </div>
    </CanyonSlide>
  );
}

// ── SLIDE 24 · Thanks / credits ───────────────────────────────────────────
function S_Thanks() {
  return (
    <CanyonSlide bg={CANYON.cream} label="25 Thanks">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Eyebrow>Fin.</Eyebrow>
        <div>
          <Display size={200} italic weight={400}>Thank<br/>you.</Display>
          <div style={{ marginTop: 48, fontSize: 22, maxWidth: 900, lineHeight: 1.5 }}>
            Questions, feedback, follow-ups — find me in the atrium or drop a note. I'll be in the room all weekend.
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.14em', color: CANYON.dust, marginBottom: 6 }}>HOSTED BY</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: 32, fontStyle: 'italic' }}>Dr. Tyler Gayheart</div>
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: CANYON.dust, textAlign: 'right', lineHeight: 1.8 }}>
            <div>WORKSHOP · 01 & 02</div>
            <div>APRIL · 2026</div>
            <div>25 / 25</div>
          </div>
        </div>
      </div>
    </CanyonSlide>
  );
}

// ── Full deck composed ────────────────────────────────────────────────────
const CANYON_SLIDES = [
  { key: 'title', node: S_Title }, { key: 'welcome', node: S_Welcome },
  { key: 'agenda', node: S_Agenda }, { key: 'vibedef', node: S_VibeDef },
  { key: 'oldnew', node: S_OldNew }, { key: 'meetlovable', node: S_MeetLovable },
  { key: 'loop', node: S_Loop },
  { key: 'stack', node: S_Stack }, { key: 'wild', node: S_AppsWild },
  { key: 'anatomy', node: S_Anatomy }, { key: 'play', node: S_Playground },
  { key: 'dosdonts', node: S_DosDonts }, { key: 'credits', node: S_Credits },
  { key: 'onb', node: S_Onboarding }, { key: 'trans', node: S_Transition },
  { key: 'w2title', node: S_W2Title }, { key: 'themes', node: S_Themes },
  { key: 'idea', node: S_IdeaWheel }, { key: 'rubric', node: S_Rubric },
  { key: 'thin', node: S_ThinSlice }, { key: 'starter', node: S_StarterPrompt },
  { key: 'sunday', node: S_SundayYou }, { key: 'office', node: S_OfficeHours },
  { key: 'gobuild', node: S_GoBuild }, { key: 'thanks', node: S_Thanks },
];

function DeckCanyon({ slideIdx = 0 }) {
  const Slide = CANYON_SLIDES[slideIdx]?.node || S_Title;
  return (
    <div style={{ width: '100%', height: '100%', background: CANYON.cream }}>
      <style>{canyonFonts}</style>
      <Slide />
    </div>
  );
}

Object.assign(window, { DeckCanyon, CANYON_SLIDES, CANYON });
