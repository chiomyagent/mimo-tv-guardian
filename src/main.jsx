import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Shield, Tv, Wrench, Lock, Link2, AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react';
import './styles.css';

const moduleData = {
  remote: {
    title: 'RemoteFix',
    icon: Wrench,
    prompt: 'YouTube on my Xiaomi TV keeps loading and the remote feels delayed.',
    analyze(input) {
      const text = input.toLowerCase();
      const fixes = [];
      if (/wifi|internet|loading|buffer|youtube|netflix/.test(text)) {
        fixes.push('Run Network Diagnostics: Settings → Network & Internet → connected Wi‑Fi → check signal strength.');
        fixes.push('Clear app cache for the affected streaming app, then force stop and reopen it.');
        fixes.push('If only one app fails, update that app first; if all apps fail, restart router and TV.');
      }
      if (/remote|delay|lag|button/.test(text)) {
        fixes.push('Re-pair Bluetooth remote: hold Back + Home for 5 seconds near the TV.');
        fixes.push('Replace remote batteries if button latency appears across all apps.');
      }
      if (/hdmi|no signal|black screen/.test(text)) {
        fixes.push('Switch HDMI source, reseat cable, then test HDMI Enhanced Format compatibility.');
      }
      if (!fixes.length) fixes.push('Start with a safe reboot: power off TV for 30 seconds, then run System Update and App Update checks.');
      return {
        verdict: 'Actionable fix plan',
        risk: 'Low',
        summary: 'MiMo turns vague TV complaints into a prioritized troubleshooting checklist for non-technical families.',
        actions: fixes,
      };
    },
  },
  privacy: {
    title: 'Privacy Audit',
    icon: Lock,
    prompt: 'Installed apps: FreeMovies APK has microphone, location, draw over apps, install unknown apps. YouTube has microphone. Kids game has contacts permission.',
    analyze(input) {
      const text = input.toLowerCase();
      const actions = [];
      let risk = 'Medium';
      if (/unknown|apk|sideload|free movie|freemovies|draw over|overlay/.test(text)) {
        risk = 'High';
        actions.push('Disable Install unknown apps and uninstall suspicious sideloaded APKs unless source is verified.');
        actions.push('Revoke overlay/draw-over-apps permission from entertainment APKs.');
      }
      if (/microphone|mic/.test(text)) actions.push('Review microphone permission; allow only voice search apps that need it.');
      if (/location/.test(text)) actions.push('Turn off precise location for TV apps unless required for regional content.');
      if (/contacts|sms|phone/.test(text)) {
        risk = 'High';
        actions.push('Revoke contacts/SMS/phone permissions from games and streaming apps immediately.');
      }
      if (!actions.length) actions.push('No obvious high-risk permission found; still disable personalized ads and unused app background activity.');
      return {
        verdict: risk === 'High' ? 'Privacy risk detected' : 'Review recommended',
        risk,
        summary: 'MiMo audits Android TV / HyperOS app permissions and explains what to revoke in plain language.',
        actions,
      };
    },
  },
  scam: {
    title: 'Scam Shield',
    icon: Link2,
    prompt: 'TV ad says scan QR to claim free crypto airdrop at xiaomi-gift-airdrop.com and connect wallet now.',
    analyze(input) {
      const text = input.toLowerCase();
      const actions = [];
      let risk = 'Medium';
      if (/airdrop|wallet|seed|private key|connect wallet|crypto|giveaway|claim/.test(text)) {
        risk = 'High';
        actions.push('Do not scan or connect wallet from a TV ad or random QR code.');
        actions.push('Verify the domain from the official Xiaomi / project website, not from an overlay ad.');
      }
      if (/free|urgent|now|limited|gift|prize/.test(text)) actions.push('Treat urgent free-prize language as a phishing signal.');
      if (/\.com|http|www|qr/.test(text)) actions.push('Open suspicious URLs in a sandbox first and check domain age/reputation before any login.');
      if (!actions.length) actions.push('No strong scam pattern found, but avoid logging in or paying from TV browser prompts.');
      return {
        verdict: risk === 'High' ? 'Likely scam / phishing risk' : 'Needs verification',
        risk,
        summary: 'MiMo protects living rooms from QR-code phishing, fake giveaways, and wallet-draining TV ads.',
        actions,
      };
    },
  },
};

function RiskBadge({ risk }) {
  return <span className={`risk ${risk.toLowerCase()}`}>{risk} risk</span>;
}

function App() {
  const [active, setActive] = useState('remote');
  const [input, setInput] = useState(moduleData.remote.prompt);
  const result = useMemo(() => moduleData[active].analyze(input), [active, input]);
  const ActiveIcon = moduleData[active].icon;

  function switchModule(key) {
    setActive(key);
    setInput(moduleData[key].prompt);
  }

  return (
    <main className="app-shell">
      <section className="hero panel">
        <div className="brand"><Tv size={34} /><span>MiMo TV Guardian</span></div>
        <h1>Safer, smarter Xiaomi TV living rooms.</h1>
        <p>Three MiMo-powered modules for Smart TV support: fix problems, audit privacy, and stop scam links before families interact with them.</p>
        <div className="hero-tags">
          <span><Sparkles size={15}/> MiMo-ready demo</span>
          <span><Shield size={15}/> Family safety</span>
          <span><CheckCircle2 size={15}/> No hardware required</span>
        </div>
      </section>

      <section className="modules">
        {Object.entries(moduleData).map(([key, mod]) => {
          const Icon = mod.icon;
          return <button key={key} onClick={() => switchModule(key)} className={`module-card ${active === key ? 'active' : ''}`}>
            <Icon size={24}/><strong>{mod.title}</strong><span>{key === 'remote' ? 'Troubleshoot TV issues' : key === 'privacy' ? 'Audit apps & permissions' : 'Detect QR/link scams'}</span>
          </button>;
        })}
      </section>

      <section className="workspace panel">
        <div className="input-side">
          <h2><ActiveIcon/> {moduleData[active].title}</h2>
          <label>Describe the TV problem, permission list, or suspicious link/QR text</label>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} />
          <p className="hint">This demo uses local deterministic analysis. In production, the same structured context is sent to MiMo for deeper reasoning and Xiaomi ecosystem-aware suggestions.</p>
        </div>
        <div className="output-side">
          <div className="verdict-row"><h2>{result.verdict}</h2><RiskBadge risk={result.risk}/></div>
          <p>{result.summary}</p>
          <h3>Recommended actions</h3>
          <ol>{result.actions.map((a, i) => <li key={i}>{a}</li>)}</ol>
          <div className="tv-preview">
            <AlertTriangle size={22}/>
            <span>Living-room mode: short, safe, remote-control-friendly instructions.</span>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
