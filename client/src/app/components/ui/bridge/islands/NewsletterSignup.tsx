import React, { useState } from 'react';

type State = 'idle' | 'loading' | 'success' | 'error' | 'fallback';

export default function NewsletterSignup() {
  const [consent, setConsent] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');
  const inFlight = React.useRef(false);

  const handleSubmit = async () => {
    if (inFlight.current) return;
    if (!consent || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState('error');
      setMessage('A valid email is required. We promise not to be annoying.');
      return;
    }
    inFlight.current = true;
    setState('loading');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 35000);
    try {
      const res = await fetch('/api/v1/newsletter/subscribe', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, consent }),
      });
      const data = await res.json();
      if (res.status === 202 && typeof data.message === 'string') {
        setState('success');
        setMessage(data.message);
      } else {
        setState(res.status === 400 || res.status === 429 ? 'error' : 'fallback');
        setMessage(res.status === 429 ? 'Too many attempts. Please wait a minute.' : 'Check your email and consent, then try again.');
      }
    } catch {
      setState('fallback');
    } finally {
      clearTimeout(timeout);
      inFlight.current = false;
    }
  };

  const accentColor = '#a3e635';

  return (
    <div
      style={{
        border: '1px solid rgba(163,230,53,0.2)',
        padding: 'clamp(1rem, 5vw, 3rem)',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(163,230,53,0.03) 0%, transparent 60%)',
      }}
    >
      {/* Decorative corner */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '120px', height: '120px',
        borderLeft: `1px solid ${accentColor}20`,
        borderBottom: `1px solid ${accentColor}20`,
      }} />

      <div style={{ maxWidth: '640px' }}>
        <div style={{
          fontFamily: 'ui-monospace, monospace',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: accentColor,
          marginBottom: '1rem',
        }}>
          Dispatches from the uncertainty frontier
        </div>

        <h2 style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: '2.25rem',
          fontWeight: 700,
          color: '#e8e6e1',
          marginBottom: '0.75rem',
          lineHeight: 1.2,
        }}>
          Subscribe, if you dare.
        </h2>

        <p style={{
          color: '#8a8580',
          fontSize: '1rem',
          lineHeight: 1.6,
          marginBottom: '2rem',
        }}>
          New essays, irregular intervals, no nonsense. We are well aware of the irony
          of a blog about overconfidence having a newsletter.
        </p>

        {state === 'success' ? (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            padding: '1.5rem',
            border: `1px solid ${accentColor}40`,
            background: `${accentColor}10`,
          }}>
            <span style={{ color: accentColor, fontSize: '1.5rem' }}>✓</span>
            <span role="status" style={{
              fontFamily: 'ui-monospace, monospace', fontSize: '0.875rem', color: '#e8e6e1'
            }}>
              {message}
            </span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Your name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.12)',
                padding: '0.875rem 1rem',
                fontFamily: 'ui-monospace, monospace',
                fontSize: '0.875rem',
                color: '#e8e6e1',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.target.style.borderColor = accentColor + '80')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')}
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <input
                type="email"
                aria-label="Newsletter email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                style={{
                  flex: '1 1 180px', minWidth: 0,
                  background: 'transparent',
                  border: `1px solid ${state === 'error' ? '#ef4444' : 'rgba(255,255,255,0.12)'}`,
                  padding: '0.875rem 1rem',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: '0.875rem',
                  color: '#e8e6e1',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => (e.target.style.borderColor = accentColor + '80')}
                onBlur={(e) => (e.target.style.borderColor = state === 'error' ? '#ef4444' : 'rgba(255,255,255,0.12)')}
              />
              <button
                onClick={handleSubmit}
                disabled={state === 'loading' || !consent}
                style={{
                  background: state === 'loading' ? 'rgba(163,230,53,0.5)' : accentColor,
                  color: '#0a0a0a',
                  border: 'none',
                  padding: '0 1.5rem',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: state === 'loading' ? 'wait' : 'pointer',
                  transition: 'opacity 0.2s',
                  minWidth: '100px',
                }}
              >
                {state === 'loading' ? 'Transmitting…' : state === 'fallback' ? 'Retry' : 'Subscribe'}
              </button>
            </div>

            <label><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} /> I agree to receive newsletter emails. I can unsubscribe anytime.</label>
            {state === 'fallback' && <UncertaintyProtocol />}
            {state === 'error' && (
              <p style={{ color: '#ef4444', fontFamily: 'ui-monospace, monospace', fontSize: '0.75rem' }}>
                {message}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function UncertaintyProtocol() {
  return (
    <section role="status" className="fi-protocol" style={{position:'relative', overflow:'hidden', padding:'1.25rem', border:'1px solid #a3e63555', background:'#10140d', color:'#e8e6e1'}}>
      <style>{`
        @keyframes fi-scan { from { transform:translateX(-110%); } to { transform:translateX(110%); } }
        @keyframes fi-reveal { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        .fi-protocol .fi-sweep { animation:fi-scan 1.3s ease-out both; }
        .fi-protocol .fi-copy { animation:fi-reveal .5s .25s ease-out both; }
        @media(prefers-reduced-motion:reduce) { .fi-protocol .fi-sweep,.fi-protocol .fi-copy { animation:none; } }
      `}</style>
      <div aria-hidden="true" style={{height:3,background:'#a3e63522',overflow:'hidden',marginBottom:16}}><div className="fi-sweep" style={{height:'100%',background:'linear-gradient(90deg,transparent,#a3e635,transparent)'}} /></div>
      <div className="fi-copy">
       <div style={{fontFamily:'monospace',fontSize:11,letterSpacing:2,color:'#a3e635'}}>SIGNAL / 01 — DELIVERY UNVERIFIED</div>
       <svg aria-hidden="true" viewBox="0 0 280 38" width="100%" height="38" style={{margin:'12px 0'}}><path d="M0 19 H65 L75 19 85 5 95 33 105 19 H155" fill="none" stroke="#a3e635" strokeWidth="1.5"/><path d="M165 19 H280" stroke="#a3e635" strokeOpacity=".45" strokeDasharray="3 7"/><circle cx="155" cy="19" r="4" fill="#a3e635"/></svg>
        <h3 style={{fontFamily:'Georgia, serif',fontSize:'1.45rem',margin:'0 0 .5rem'}}>Even certainty has downtime.</h3>
        <p style={{fontSize:'.875rem',lineHeight:1.6,margin:0}}>We couldn't verify your subscription request. Check your inbox before retrying. Your details remain in this form; no offline submission is queued.</p>
      </div>
    </section>
  );
}
