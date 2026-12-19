import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Plus,
  User,
  ShieldCheck,
  History,
  Trophy,
  Gamepad2,
  Flame,
  Gift,
  MessageSquare,
  Send,
  Copy,
  Check,
  Lock,
  CheckCircle2,
  LogOut,
  ChevronRight,
  ArrowLeft,
  Crown,
  Smartphone,
  Mail,
  CreditCard,
  Sparkles,
  Volume2,
  Users
} from 'lucide-react';

// --- CUSTOM REALISTIC GAME COVER ARTWORKS (SVG POSTERS) ---
function GamePosterArt({ id }) {
  switch (id) {
    case 'aviator':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full object-cover">
          <defs>
            <radialGradient id="avGlow" cx="70%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FF2E4C" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#4A0716" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#090C14" stopOpacity="1" />
            </radialGradient>
            <linearGradient id="avCurve" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF2E4C" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FF2E4C" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#avGlow)" />
          <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
            <line x1="0" y1="40" x2="320" y2="40" />
            <line x1="0" y1="80" x2="320" y2="80" />
            <line x1="0" y1="120" x2="320" y2="120" />
            <line x1="0" y1="160" x2="320" y2="160" />
            <line x1="64" y1="0" x2="64" y2="200" />
            <line x1="128" y1="0" x2="128" y2="200" />
            <line x1="192" y1="0" x2="192" y2="200" />
            <line x1="256" y1="0" x2="256" y2="200" />
          </g>
          <path d="M 15 180 Q 150 165 255 52 L 255 180 Z" fill="url(#avCurve)" />
          <path d="M 15 180 Q 150 165 255 52" fill="none" stroke="#FF2E4C" strokeWidth="5" strokeLinecap="round" />
          {/* Stylized Red Jet Plane */}
          <g transform="translate(215, 22) rotate(-18)">
            <path d="M10 34 L58 22 L76 28 L55 37 L42 52 L34 50 L41 38 L18 41 L10 47 L6 45 L11 38 L4 33 Z" fill="#FF2E4C" stroke="#FFD1D8" strokeWidth="1.5" />
            <ellipse cx="75" cy="28" rx="3" ry="9" fill="#FFFFFF" fillOpacity="0.8" />
          </g>
          <text x="22" y="64" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="sans-serif" opacity="0.92">
            24.85x
          </text>
        </svg>
      );

    case 'icefishing':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full object-cover">
          <defs>
            <linearGradient id="seaBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#084C75" />
              <stop offset="55%" stopColor="#052742" />
              <stop offset="100%" stopColor="#04111F" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#seaBg)" />
          {/* Light Rays */}
          <polygon points="60,0 115,0 165,200 95,200" fill="#00E5FF" fillOpacity="0.08" />
          <polygon points="185,0 245,0 290,200 220,200" fill="#00E5FF" fillOpacity="0.07" />
          {/* Golden King Fish */}
          <g transform="translate(145, 58)">
            <ellipse cx="55" cy="32" rx="46" ry="24" fill="#FFB300" stroke="#FFF176" strokeWidth="2" />
            <polygon points="96,32 124,12 118,32 124,52" fill="#FF6F00" />
            <polygon points="42,9 62,-4 70,11" fill="#FF8F00" />
            <circle cx="30" cy="26" r="5" fill="#09111E" />
            <circle cx="28" cy="24" r="1.8" fill="#FFFFFF" />
          </g>
          {/* Arctic Blue Fish */}
          <g transform="translate(38, 95)">
            <ellipse cx="32" cy="18" rx="28" ry="14" fill="#00E5FF" />
            <polygon points="56,18 74,6 70,18 74,30" fill="#0091EA" />
            <circle cx="18" cy="15" r="3" fill="#04111F" />
          </g>
          {/* Bubbles */}
          <circle cx="115" cy="45" r="5" fill="none" stroke="#80D8FF" strokeWidth="1.5" />
          <circle cx="128" cy="30" r="3.5" fill="none" stroke="#80D8FF" strokeWidth="1.5" />
          <circle cx="255" cy="120" r="6" fill="none" stroke="#80D8FF" strokeWidth="1.5" />
        </svg>
      );

    case 'mines':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full object-cover">
          <defs>
            <radialGradient id="mineBg" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#0D4F36" />
              <stop offset="100%" stopColor="#071118" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#mineBg)" />
          {/* 3D Tiles */}
          <rect x="42" y="34" width="68" height="68" rx="14" fill="#102924" stroke="#00E676" strokeWidth="2" />
          <rect x="126" y="34" width="68" height="68" rx="14" fill="#142333" stroke="#2D4259" strokeWidth="1.5" />
          <rect x="210" y="34" width="68" height="68" rx="14" fill="#102924" stroke="#00E676" strokeWidth="2" />
          {/* Glowing Emerald Diamonds */}
          <polygon points="76,48 94,64 76,88 58,64" fill="#00E676" stroke="#B9F6CA" strokeWidth="1.5" />
          <polygon points="244,48 262,64 244,88 226,64" fill="#00E676" stroke="#B9F6CA" strokeWidth="1.5" />
          {/* Bomb Icon in Center */}
          <circle cx="160" cy="70" r="16" fill="#FF2E4C" />
          <path d="M168 56 Q176 46 184 50" fill="none" stroke="#FFD54F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'dice':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full object-cover">
          <defs>
            <radialGradient id="diceBg" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#593E0A" />
              <stop offset="100%" stopColor="#090C14" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#diceBg)" />
          {/* Gold 3D Dice 1 */}
          <g transform="translate(88, 42) rotate(-12)">
            <rect width="66" height="66" rx="14" fill="#D4AF37" stroke="#FFF59D" strokeWidth="2" />
            <circle cx="20" cy="20" r="5.5" fill="#141005" />
            <circle cx="46" cy="20" r="5.5" fill="#141005" />
            <circle cx="33" cy="33" r="5.5" fill="#141005" />
            <circle cx="20" cy="46" r="5.5" fill="#141005" />
            <circle cx="46" cy="46" r="5.5" fill="#141005" />
          </g>
          {/* Crimson 3D Dice 2 */}
          <g transform="translate(168, 48) rotate(14)">
            <rect width="64" height="64" rx="14" fill="#E11D48" stroke="#FDA4AF" strokeWidth="2" />
            <circle cx="21" cy="21" r="5.5" fill="#FFFFFF" />
            <circle cx="43" cy="43" r="5.5" fill="#FFFFFF" />
          </g>
        </svg>
      );

    case 'teenpatti':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full object-cover">
          <defs>
            <radialGradient id="tpBg" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#4A148C" />
              <stop offset="100%" stopColor="#0A0914" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#tpBg)" />
          {/* Three Playing Cards Fan */}
          <g transform="translate(95, 42) rotate(-15)">
            <rect width="54" height="78" rx="8" fill="#FFFFFF" />
            <text x="10" y="24" fill="#E11D48" fontSize="18" fontWeight="900">A♥</text>
          </g>
          <g transform="translate(133, 34)">
            <rect width="54" height="78" rx="8" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="2" />
            <text x="10" y="24" fill="#111827" fontSize="18" fontWeight="900">A♠</text>
          </g>
          <g transform="translate(172, 42) rotate(15)">
            <rect width="54" height="78" rx="8" fill="#FFFFFF" />
            <text x="10" y="24" fill="#E11D48" fontSize="18" fontWeight="900">A♦</text>
          </g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full object-cover">
          <defs>
            <radialGradient id="roulBg" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#6D28D9" />
              <stop offset="55%" stopColor="#311042" />
              <stop offset="100%" stopColor="#090C14" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#roulBg)" />
          <circle cx="160" cy="78" r="48" fill="#18121E" stroke="#D4AF37" strokeWidth="6" />
          <circle cx="160" cy="78" r="32" fill="none" stroke="#FF2E4C" strokeWidth="8" strokeDasharray="10 10" />
          <circle cx="160" cy="78" r="12" fill="#D4AF37" />
        </svg>
      );
  }
}

const GAMES = [
  {
    id: 'aviator',
    title: 'Aviator',
    provider: 'SPRIBE • OFFICIAL CRASH',
    category: 'Crash',
    badge: 'LIVE 100x+',
    badgeColor: 'bg-[#FF2E4C] text-white',
    players: '6,840',
    playable: true
  },
  {
    id: 'icefishing',
    title: 'Ice Fishing Live',
    provider: 'WINZORA • ARCADE',
    category: 'Fishing',
    badge: 'HOT',
    badgeColor: 'bg-[#00E5FF] text-black',
    players: '4,320',
    playable: true
  },
  {
    id: 'mines',
    title: 'Diamond Mines',
    provider: 'WINZORA • ORIGINALS',
    category: 'Crash',
    badge: '24x MAX',
    badgeColor: 'bg-[#00E676] text-black',
    players: '3,950',
    playable: true
  },
  {
    id: 'dice',
    title: 'Lucky 7 Dice',
    provider: 'WINZORA • INSTANT',
    category: 'Casino',
    badge: '2x INSTANT',
    badgeColor: 'bg-[#D4AF37] text-black',
    players: '2,890',
    playable: true
  },
  {
    id: 'teenpatti',
    title: 'Royal Teen Patti',
    provider: 'EVOLUTION • LIVE TABLE',
    category: 'Live Dealer',
    badge: 'LIVE HD',
    badgeColor: 'bg-purple-500 text-white',
    players: '6,110',
    playable: false
  },
  {
    id: 'roulette',
    title: 'Lightning Roulette',
    provider: 'EVOLUTION • LIVE TABLE',
    category: 'Live Dealer',
    badge: '500x',
    badgeColor: 'bg-amber-500 text-black',
    players: '4,790',
    playable: false
  }
];

const SPORTS_ODDS = [
  { id: 's1', league: 'IPL 2026 • T20 LIVE', match: 'India vs Australia', status: 'LIVE • 18.2 Ov', t1: 'IND', o1: 1.72, t2: 'AUS', o2: 2.18 },
  { id: 's2', league: 'T20 PREMIER', match: 'Mumbai Indians vs CSK', status: 'Today • 7:30 PM', t1: 'MI', o1: 1.88, t2: 'CSK', o2: 1.94 },
  { id: 's3', league: 'UEFA CHAMPIONS', match: 'Real Madrid vs Barcelona', status: 'Tonight • 12:30 AM', t1: 'RMA', o1: 2.05, t2: 'BAR', o2: 3.10 }
];

// --- FULL-SCREEN REAL CANVAS AVIATOR GAME ---
function AviatorFullScreen({ balance, setBalance, onRecordBet, onNeedDeposit, showToast }) {
  const canvasRef = useRef(null);
  const [stake, setStake] = useState('100');
  const [multiplier, setMultiplier] = useState(1.0);
  const [phase, setPhase] = useState('waiting');
  const [countdown, setCountdown] = useState(4);
  const [hasBet, setHasBet] = useState(false);
  const [cashedOutAt, setCashedOutAt] = useState(null);
  const [historyPills, setHistoryPills] = useState([2.45, 1.18, 6.82, 1.94, 12.4, 1.52, 3.88]);

  const phaseRef = useRef(phase);
  const multRef = useRef(multiplier);
  phaseRef.current = phase;
  multRef.current = multiplier;

  useEffect(() => {
    let interval;
    if (phase === 'waiting') {
      setCountdown(4);
      interval = setInterval(() => {
        setCountdown((c) => {
          if (c <= 1) {
            clearInterval(interval);
            setMultiplier(1.0);
            setCashedOutAt(null);
            setPhase('flying');
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    } else if (phase === 'flying') {
      const targetCrash =
        Math.random() < 0.25
          ? Number((1.12 + Math.random() * 0.6).toFixed(2))
          : Number((1.85 + Math.random() * 6.5).toFixed(2));

      interval = setInterval(() => {
        setMultiplier((prev) => {
          const step = prev < 2 ? 0.03 : prev < 5 ? 0.07 : 0.14;
          const next = Number((prev + step).toFixed(2));
          if (next >= targetCrash) {
            clearInterval(interval);
            setPhase('crashed');
            setHistoryPills((h) => [targetCrash, ...h.slice(0, 9)]);
            setHasBet(false);
            return targetCrash;
          }
          return next;
        });
      }, 80);
    } else if (phase === 'crashed') {
      const timeout = setTimeout(() => setPhase('waiting'), 2600);
      return () => clearTimeout(timeout);
    }
    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    let animId;
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Sunburst Radar Rays
      ctx.save();
      ctx.translate(0, h);
      for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        const a1 = (-Math.PI / 2) * (i / 12);
        const a2 = (-Math.PI / 2) * ((i + 0.5) / 12);
        ctx.lineTo(Math.cos(a1) * w * 1.4, Math.sin(a1) * w * 1.4);
        ctx.lineTo(Math.cos(a2) * w * 1.4, Math.sin(a2) * w * 1.4);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 46, 76, 0.04)';
        ctx.fill();
      }
      ctx.restore();

      if (phaseRef.current === 'flying' || phaseRef.current === 'crashed') {
        const progress = Math.min((multRef.current - 1) / 4.2, 1);
        const endX = 40 + progress * (w - 95);
        const endY = h - 32 - Math.pow(progress, 0.85) * (h - 75);

        const grad = ctx.createLinearGradient(0, endY, 0, h);
        grad.addColorStop(0, 'rgba(255, 46, 76, 0.42)');
        grad.addColorStop(1, 'rgba(255, 46, 76, 0.0)');

        ctx.beginPath();
        ctx.moveTo(24, h - 24);
        ctx.quadraticCurveTo(endX * 0.55, h - 26, endX, endY);
        ctx.lineTo(endX, h - 24);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(24, h - 24);
        ctx.quadraticCurveTo(endX * 0.55, h - 26, endX, endY);
        ctx.strokeStyle = '#FF2E4C';
        ctx.lineWidth = 4;
        ctx.stroke();

        if (phaseRef.current === 'flying') {
          ctx.fillStyle = '#FF2E4C';
          ctx.beginPath();
          ctx.arc(endX, endY, 8, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '24px sans-serif';
          ctx.fillText('✈️', endX - 12, endY - 10);
        }
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePlaceBet = () => {
    const amt = Number(stake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      onNeedDeposit();
      return;
    }
    setBalance((b) => b - amt);
    setHasBet(true);
    setCashedOutAt(null);
    showToast(`Aviator Bet Placed: ₹${amt}`);
  };

  const handleCashout = () => {
    if (!hasBet || phase !== 'flying' || cashedOutAt) return;
    const winAmt = Math.round(Number(stake) * multiplier);
    setBalance((b) => b + winAmt);
    setCashedOutAt(multiplier);
    setHasBet(false);
    onRecordBet('Aviator Crash', Number(stake), `${multiplier}x`, winAmt, 'Won');
    showToast(`Cashed Out @ ${multiplier}x! Won ₹${winAmt}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-between gap-4 p-4">
      {/* Live Multiplier Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <span className="shrink-0 text-[11px] font-bold text-gray-400">HISTORY:</span>
        {historyPills.map((val, i) => (
          <span
            key={i}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-black ${
              val >= 2 ? 'border border-purple-500/40 bg-purple-500/20 text-purple-300' : 'bg-cyan-500/15 text-cyan-300'
            }`}
          >
            {val.toFixed(2)}x
          </span>
        ))}
      </div>

      {/* Large Flight Arena */}
      <div className="relative min-h-[290px] flex-1 overflow-hidden rounded-3xl border border-white/10 bg-[#070A11] shadow-2xl">
        <canvas ref={canvasRef} width={680} height={320} className="h-full w-full" />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {phase === 'waiting' && (
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#D4AF37]">PREPARING TAKEOFF</p>
              <p className="mt-1 text-6xl font-black text-white">{countdown}s</p>
            </div>
          )}
          {phase === 'flying' && (
            <p className="text-6xl font-black tracking-tight text-white drop-shadow-[0_0_28px_rgba(255,46,76,0.85)] sm:text-7xl">
              {multiplier.toFixed(2)}x
            </p>
          )}
          {phase === 'crashed' && (
            <div className="text-center">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#FF2E4C]">FLEW AWAY!</p>
              <p className="text-6xl font-black text-[#FF2E4C]">{multiplier.toFixed(2)}x</p>
            </div>
          )}
        </div>
      </div>

      {/* Pro Betting Deck */}
      <div className="rounded-3xl border border-white/10 bg-[#111826] p-4 shadow-xl">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-2xl border border-white/15 bg-[#080C13] px-3 py-2">
            <span className="mr-1.5 text-xs font-bold text-gray-400">₹</span>
            <input
              type="number"
              value={stake}
              onChange={(e) => setStake(e.target.value)}
              disabled={hasBet}
              className="w-24 bg-transparent text-base font-black text-white focus:outline-none"
            />
          </div>
          <div className="grid flex-1 grid-cols-4 gap-2">
            {['100', '500', '1000', '5000'].map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={hasBet}
                onClick={() => setStake(preset)}
                className="rounded-xl bg-white/10 py-2.5 text-xs font-black hover:bg-white/20"
              >
                ₹{preset}
              </button>
            ))}
          </div>
        </div>

        {hasBet && phase === 'flying' ? (
          <button
            onClick={handleCashout}
            className="w-full rounded-2xl bg-gradient-to-r from-[#D4AF37] to-amber-500 py-4 text-base font-black text-black shadow-lg"
          >
            CASHOUT ₹{Math.round(Number(stake) * multiplier)} ({multiplier.toFixed(2)}x)
          </button>
        ) : hasBet && phase === 'waiting' ? (
          <button disabled className="w-full rounded-2xl bg-amber-500/20 py-4 text-sm font-black text-[#D4AF37]">
            BET LOCKED FOR NEXT FLIGHT (₹{stake})
          </button>
        ) : (
          <button
            onClick={handlePlaceBet}
            className="w-full rounded-2xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-4 text-base font-black text-black shadow-lg"
          >
            PLACE BET ₹{stake} {phase === 'flying' ? '(NEXT ROUND)' : ''}
          </button>
        )}
      </div>
    </div>
  );
}

// --- FULL-SCREEN ICE FISHING LIVE GAME ---
function IceFishingFullScreen({ balance, setBalance, onRecordBet, onNeedDeposit, showToast }) {
  const [stake, setStake] = useState('100');
  const [fishes, setFishes] = useState([
    { id: 1, name: 'Arctic Trout', mult: 1.5, icon: '🐟', top: '20%', left: '16%' },
    { id: 2, name: 'Golden Koi', mult: 3.0, icon: '🐠', top: '48%', left: '64%' },
    { id: 3, name: 'King Shark', mult: 8.0, icon: '🦈', top: '70%', left: '26%' },
    { id: 4, name: 'Royal Puffer', mult: 2.2, icon: '🐡', top: '32%', left: '74%' },
    { id: 5, name: 'Deep Octopus', mult: 5.0, icon: '🐙', top: '65%', left: '68%' }
  ]);

  useEffect(() => {
    const t = setInterval(() => {
      setFishes((prev) =>
        prev.map((f) => ({
          ...f,
          top: `${14 + Math.floor(Math.random() * 68)}%`,
          left: `${10 + Math.floor(Math.random() * 72)}%`
        }))
      );
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const catchFish = (fish) => {
    const amt = Number(stake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      onNeedDeposit();
      return;
    }
    setBalance((b) => b - amt);
    if (Math.random() < 0.56) {
      const win = Math.round(amt * fish.mult);
      setBalance((b) => b + win);
      onRecordBet(`Ice Fishing (${fish.name})`, amt, `${fish.mult}x`, win, 'Won');
      showToast(`Caught ${fish.name}! Won ₹${win} (${fish.mult}x)`);
    } else {
      onRecordBet(`Ice Fishing (${fish.name})`, amt, `${fish.mult}x`, 0, 'Lost');
      showToast(`${fish.name} escaped! Shoot again.`);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-between gap-4 p-4">
      <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-b from-[#073E61] via-[#041E33] to-[#020B14] shadow-2xl">
        <div className="absolute left-4 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-bold text-cyan-300">
          🎯 Tap any swimming fish to fire net (Bet: ₹{stake})
        </div>
        {fishes.map((fish) => (
          <button
            key={fish.id}
            onClick={() => catchFish(fish)}
            style={{ top: fish.top, left: fish.left }}
            className="absolute flex flex-col items-center transition-all duration-1000 hover:scale-125"
          >
            <span className="text-4xl drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">{fish.icon}</span>
            <span className="mt-0.5 rounded-full border border-[#00E676]/40 bg-black/80 px-2 py-0.5 text-[11px] font-black text-[#00E676]">
              {fish.mult}x
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#111826] p-3.5">
        <span className="text-xs font-black text-gray-400">NET STAKE:</span>
        {['50', '100', '500', '1000'].map((v) => (
          <button
            key={v}
            onClick={() => setStake(v)}
            className={`flex-1 rounded-xl py-2.5 text-xs font-black ${
              stake === v ? 'bg-cyan-400 text-black' : 'bg-white/10 text-white'
            }`}
          >
            ₹{v}
          </button>
        ))}
      </div>
    </div>
  );
}

// --- MAIN WINZORA APPLICATION ---
export default function App() {
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState('register');
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPass, setFormPass] = useState('');
  const [kycPan, setKycPan] = useState('');
  const [kycVerified, setKycVerified] = useState(false);

  const [balance, setBalance] = useState(0);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('lobby');
  const [historyTab, setHistoryTab] = useState('deposits');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Full-Page Active Game State
  const [activeGame, setActiveGame] = useState(null);
  const [mineStake, setMineStake] = useState('100');
  const [mineGrid, setMineGrid] = useState([]);
  const [bombIdx, setBombIdx] = useState(3);
  const [diceStake, setDiceStake] = useState('100');

  // 2-Step Deposit Modal
  const [depositOpen, setDepositOpen] = useState(false);
  const [depositStep, setDepositStep] = useState(1);
  const [payMethod, setPayMethod] = useState('PhonePe');
  const [depositAmount, setDepositAmount] = useState('500');
  const [utrInput, setUtrInput] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Bank Withdraw Modal
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [bankHolder, setBankHolder] = useState('');
  const [bankAcc, setBankAcc] = useState('');
  const [bankIfsc, setBankIfsc] = useState('');
  const [withdrawAmt, setWithdrawAmt] = useState('');

  const [depositHistory, setDepositHistory] = useState([]);
  const [withdrawHistory, setWithdrawHistory] = useState([]);
  const [betHistory, setBetHistory] = useState([]);

  const [betSlip, setBetSlip] = useState(null);
  const [sportsStake, setSportsStake] = useState('500');

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMsgs, setChatMsgs] = useState([
    {
      sender: 'bot',
      text: 'Hello! Welcome to WINZORA VIP Support. How can I assist you today?'
    }
  ]);

  const [toast, setToast] = useState('');
  const upiId = '9251063557@mbk';

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  // Real Email + Mobile Validation Auth
  const handleAuth = (e) => {
    e.preventDefault();
    const cleanPhone = formPhone.replace(/\D/g, '');
    const cleanEmail = formEmail.trim();

    if (cleanPhone.length !== 10) {
      triggerToast('Kripya 10-digit ka valid Mobile Number daalein.');
      return;
    }
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      triggerToast('Kripya apna valid Email Address daalein (e.g. name@gmail.com).');
      return;
    }
    if (formPass.trim().length < 4) {
      triggerToast('Kam se kam 4 characters ka Password banayein.');
      return;
    }

    const newUser = {
      id: 'WZ' + Math.floor(100000 + Math.random() * 900000),
      name: formName.trim() || cleanEmail.split('@')[0],
      phone: cleanPhone,
      email: cleanEmail
    };
    setUser(newUser);
    setAuthModalOpen(false);
    triggerToast(`Welcome ${newUser.name}! Account successfully created.`);
    if (authTab === 'register') {
      setDepositStep(1);
      setDepositOpen(true);
    }
  };

  const recordBet = (gameName, stakeAmt, oddsText, winAmt, status) => {
    setBetHistory((prev) => [
      {
        id: 'BET' + Math.floor(10000 + Math.random() * 90000),
        game: gameName,
        stake: stakeAmt,
        odds: oddsText,
        win: winAmt,
        status,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      ...prev
    ]);
  };

  const handleConfirmDeposit = (e) => {
    e.preventDefault();
    if (utrInput.trim().length < 8) {
      triggerToast('Valid 12-digit UTR / Reference number daalein.');
      return;
    }
    const amt = Number(depositAmount);
    setDepositHistory((prev) => [
      {
        id: 'DEP' + Math.floor(10000 + Math.random() * 90000),
        method: payMethod,
        amount: amt,
        utr: utrInput.trim(),
        status: 'Pending Verification',
        time: new Date().toLocaleString()
      },
      ...prev
    ]);
    setUtrInput('');
    setDepositOpen(false);
    setDepositStep(1);
    triggerToast(`₹${amt} Deposit submitted! Verification ke baad balance update hoga.`);
  };

  const handleOpenWithdraw = () => {
    if (balance <= 0) {
      triggerToast('Withdraw locked: Aapka wallet balance ₹0 hai. Pehle Deposit karein!');
      setDepositStep(1);
      setDepositOpen(true);
      return;
    }
    setWithdrawOpen(true);
  };

  const handleConfirmWithdraw = (e) => {
    e.preventDefault();
    const amt = Number(withdrawAmt);
    if (!amt || amt < 500) {
      triggerToast('Minimum bank withdrawal ₹500 hai.');
      return;
    }
    if (amt > balance) {
      triggerToast('Insufficient wallet balance.');
      return;
    }
    if (!bankHolder.trim() || bankAcc.trim().length < 9 || bankIfsc.trim().length < 8) {
      triggerToast('Account Holder Name, Account Number aur IFSC Code sahi se bharein.');
      return;
    }
    setBalance((b) => b - amt);
    setWithdrawHistory((prev) => [
      {
        id: 'WDR' + Math.floor(10000 + Math.random() * 90000),
        holder: bankHolder.trim(),
        account: 'XXXX' + bankAcc.trim().slice(-4),
        ifsc: bankIfsc.trim().toUpperCase(),
        amount: amt,
        status: 'Processing',
        time: new Date().toLocaleString()
      },
      ...prev
    ]);
    setWithdrawAmt('');
    setWithdrawOpen(false);
    triggerToast(`₹${amt} Bank Withdrawal request submit ho gayi hai!`);
  };

  const handleSupportSend = (e) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setChatMsgs((prev) => [...prev, { sender: 'user', text }]);
    setChatInput('');

    const q = text.toLowerCase();
    let reply =
      'Please apna issue detail mein batayein (jaise Deposit UTR, Bank Withdrawal, KYC, ya Game issue) taaki main turant solve kar sakun.';

    if (q.includes('hi') || q.includes('hello') || q.includes('namaste')) {
      reply = 'Hello! How can I assist you today? Kya aapko Deposit, Bank Withdraw, ya kisi Game mein madad chahiye?';
    } else if (q.includes('deposit') || q.includes('qr') || q.includes('upi') || q.includes('utr')) {
      reply = `Deposit ke liye top '+' button dabayein, PhonePe/Paytm/UPI aur amount chunein, aur ${upiId} par pay karke 12-digit UTR submit karein.`;
    } else if (q.includes('withdraw') || q.includes('bank') || q.includes('nikal')) {
      reply =
        'Bank Withdrawal ke liye wallet mein minimum ₹500 balance hona zaroori hai. Menu > Withdraw mein Account Number, IFSC Code aur Holder Name bharein.';
    } else if (q.includes('kyc') || q.includes('verify')) {
      reply = 'ID Verification ke liye Left Menu > My Profile & ID Verification mein apna valid 10-character PAN number submit karein.';
    }

    setTimeout(() => {
      setChatMsgs((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 450);
  };

  const handleMineClick = (cell) => {
    const amt = Number(mineStake);
    if (mineGrid.length === 0) {
      if (amt <= 0 || amt > balance) {
        triggerToast('Insufficient balance! Pehle Deposit karein.');
        setDepositOpen(true);
        return;
      }
      setBalance((b) => b - amt);
    }
    if (mineGrid.includes(cell)) return;
    if (cell === bombIdx) {
      recordBet('Diamond Mines', amt, '0x', 0, 'Lost');
      setMineGrid([]);
      setBombIdx(Math.floor(Math.random() * 9));
      triggerToast('💥 Bomb! Game Over.');
    } else {
      setMineGrid((prev) => [...prev, cell]);
    }
  };

  const handleMineCashout = () => {
    if (mineGrid.length === 0) return;
    const amt = Number(mineStake);
    const mult = Number((1 + mineGrid.length * 0.4).toFixed(2));
    const win = Math.round(amt * mult);
    setBalance((b) => b + win);
    recordBet('Diamond Mines', amt, `${mult}x`, win, 'Won');
    setMineGrid([]);
    setBombIdx(Math.floor(Math.random() * 9));
    triggerToast(`💎 Cashed out ₹${win}!`);
  };

  const handleDicePlay = (side) => {
    const amt = Number(diceStake);
    if (amt <= 0 || amt > balance) {
      triggerToast('Insufficient balance! Pehle Deposit karein.');
      setDepositOpen(true);
      return;
    }
    setBalance((b) => b - amt);
    const roll = Math.floor(Math.random() * 12) + 1;
    const isWin = (side === 'over' && roll >= 7) || (side === 'under' && roll < 7);
    if (isWin) {
      const win = amt * 2;
      setBalance((b) => b + win);
      recordBet('Lucky 7 Dice', amt, '2.0x', win, 'Won');
      triggerToast(`🎲 Rolled ${roll}! Won ₹${win}`);
    } else {
      recordBet('Lucky 7 Dice', amt, '2.0x', 0, 'Lost');
      triggerToast(`🎲 Rolled ${roll}. Lost ₹${amt}`);
    }
  };

  const handlePlaceSportsBet = () => {
    const amt = Number(sportsStake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      triggerToast('Insufficient balance! Pehle Deposit karein.');
      setDepositOpen(true);
      return;
    }
    setBalance((b) => b - amt);
    recordBet(betSlip.match, amt, `${betSlip.odds}x`, Math.round(amt * betSlip.odds), 'Active');
    triggerToast(`Sports Bet Placed: ₹${amt} @ ${betSlip.odds}x`);
    setBetSlip(null);
  };

  const visibleGames = categoryFilter === 'All' ? GAMES : GAMES.filter((g) => g.category === categoryFilter);

  return (
    <div className="min-h-screen bg-[#070B12] text-white antialiased">
      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-16 z-50 flex w-[92%] max-w-md -translate-x-1/2 items-center gap-2 rounded-2xl border border-[#00E676] bg-[#0D1522] px-4 py-3 text-xs font-bold text-[#00E676] shadow-2xl">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* --- FULL-PAGE GAME ARENA VIEW (When any game is tapped) --- */}
      {activeGame ? (
        <div className="fixed inset-0 z-40 flex flex-col bg-[#070B12]">
          {/* Dedicated Game Studio Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0C1320] px-4 py-3">
            <button
              onClick={() => setActiveGame(null)}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#152033] px-3 py-2 text-xs font-black text-white hover:border-[#D4AF37]"
            >
              <ArrowLeft className="h-4 w-4 text-[#D4AF37]" /> Lobby
            </button>

            <div className="text-center">
              <h1 className="text-sm font-black tracking-wide text-[#D4AF37]">{activeGame.title}</h1>
              <p className="text-[10px] font-semibold text-gray-400">{activeGame.provider}</p>
            </div>

            <div className="flex items-center overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#131B28]">
              <span className="px-3 py-1.5 text-xs font-black text-[#00E676]">
                ₹{balance.toLocaleString('en-IN')}
              </span>
              <button
                onClick={() => {
                  setDepositStep(1);
                  setDepositOpen(true);
                }}
                className="bg-[#00E676] px-2.5 py-1.5 text-black"
              >
                <Plus className="h-4 w-4 stroke-[3]" />
              </button>
            </div>
          </div>

          {/* Full-Page Game Content */}
          <div className="flex flex-1 flex-col overflow-y-auto">
            {activeGame.id === 'aviator' && (
              <AviatorFullScreen
                balance={balance}
                setBalance={setBalance}
                onRecordBet={recordBet}
                onNeedDeposit={() => {
                  setDepositStep(1);
                  setDepositOpen(true);
                }}
                showToast={triggerToast}
              />
            )}

            {activeGame.id === 'icefishing' && (
              <IceFishingFullScreen
                balance={balance}
                setBalance={setBalance}
                onRecordBet={recordBet}
                onNeedDeposit={() => {
                  setDepositStep(1);
                  setDepositOpen(true);
                }}
                showToast={triggerToast}
              />
            )}

            {activeGame.id === 'mines' && (
              <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-4 p-4">
                <div className="grid grid-cols-3 gap-3">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
                    <button
                      key={cell}
                      onClick={() => handleMineClick(cell)}
                      className={`flex h-24 items-center justify-center rounded-2xl border text-3xl font-black shadow-lg transition ${
                        mineGrid.includes(cell)
                          ? 'border-[#00E676] bg-[#00E676]/20 text-[#00E676]'
                          : 'border-white/10 bg-[#131C2E] hover:border-[#D4AF37]'
                      }`}
                    >
                      {mineGrid.includes(cell) ? '💎' : '?'}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2 rounded-2xl border border-white/10 bg-[#111826] p-3">
                  <input
                    type="number"
                    value={mineStake}
                    onChange={(e) => setMineStake(e.target.value)}
                    className="w-28 rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-sm font-black"
                  />
                  <button
                    onClick={handleMineCashout}
                    className="flex-1 rounded-xl bg-[#00E676] py-3 text-xs font-black text-black"
                  >
                    CASHOUT WINNINGS
                  </button>
                </div>
              </div>
            )}

            {activeGame.id === 'dice' && (
              <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-4 p-4 text-center">
                <div className="rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#1A160B] to-[#0B0F17] p-8">
                  <p className="text-5xl">🎲</p>
                  <h3 className="mt-2 text-lg font-black text-[#D4AF37]">Roll 1–12 Instant 2x</h3>
                  <p className="text-xs text-gray-400">Predict Under 7 or 7 & Above to double your stake</p>
                </div>
                <input
                  type="number"
                  value={diceStake}
                  onChange={(e) => setDiceStake(e.target.value)}
                  className="w-full rounded-2xl border border-white/15 bg-[#111826] px-4 py-3 text-center text-base font-black"
                />
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleDicePlay('under')}
                    className="rounded-2xl bg-[#D4AF37] py-4 text-sm font-black text-black"
                  >
                    UNDER 7 (2x)
                  </button>
                  <button
                    onClick={() => handleDicePlay('over')}
                    className="rounded-2xl bg-[#00E676] py-4 text-sm font-black text-black"
                  >
                    7 & ABOVE (2x)
                  </button>
                </div>
              </div>
            )}

            {!activeGame.playable && (
              <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
                <div className="h-44 w-full overflow-hidden rounded-2xl border border-white/15">
                  <GamePosterArt id={activeGame.id} />
                </div>
                <h2 className="text-xl font-black text-white">{activeGame.title} VIP Table</h2>
                <p className="text-xs leading-relaxed text-gray-400">
                  Live Dealer HD Stream requires a minimum active wallet balance of ₹100 to join the table.
                </p>
                <button
                  onClick={() => {
                    setDepositStep(1);
                    setDepositOpen(true);
                  }}
                  className="w-full rounded-2xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-3.5 text-sm font-black text-black"
                >
                  Deposit Now to Join Table
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* --- TOP HEADER BAR --- */}
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A101A]/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2.5">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setDrawerOpen(true)}
                  className="rounded-xl border border-white/10 bg-[#141E2E] p-2 text-gray-200 hover:border-[#D4AF37]"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <div onClick={() => setActiveSection('lobby')} className="flex cursor-pointer items-center gap-2">
                  <img src="/assets/logo-icon.png" alt="W" className="h-8 w-8 rounded-lg object-contain" />
                  <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-6 object-contain sm:h-7" />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#131B28]">
                  <div className="px-3 py-1.5 text-xs font-black text-[#00E676]">
                    ₹{balance.toLocaleString('en-IN')}
                  </div>
                  <button
                    onClick={() => {
                      setDepositStep(1);
                      setDepositOpen(true);
                    }}
                    className="flex items-center bg-gradient-to-r from-[#00E676] to-emerald-500 px-2.5 py-1.5 text-black"
                  >
                    <Plus className="h-4 w-4 stroke-[3]" />
                  </button>
                </div>

                {!user ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        setAuthTab('login');
                        setAuthModalOpen(true);
                      }}
                      className="rounded-xl border border-white/15 bg-[#141D2B] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => {
                        setAuthTab('register');
                        setAuthModalOpen(true);
                      }}
                      className="rounded-xl bg-[#D4AF37] px-3 py-1.5 text-xs font-black text-black"
                    >
                      Register
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setActiveSection('profile')}
                    className="flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#141D2B] px-2.5 py-1.5 text-xs font-bold text-[#D4AF37]"
                  >
                    <User className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{user.id}</span>
                  </button>
                )}
              </div>
            </div>
          </header>

          {/* --- 3-LINE SIDEBAR DRAWER --- */}
          {drawerOpen && (
            <div className="fixed inset-0 z-50 flex bg-black/80 backdrop-blur-xs">
              <div className="flex h-full w-76 max-w-[82vw] flex-col justify-between border-r border-white/10 bg-[#0C1320] p-4">
                <div className="space-y-4 overflow-y-auto pb-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-6" />
                    <button onClick={() => setDrawerOpen(false)}>
                      <X className="h-5 w-5 text-gray-400" />
                    </button>
                  </div>

                  {/* User Card */}
                  <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#131D2E] p-3.5">
                    {user ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-white">{user.name}</span>
                          <span className="rounded bg-[#00E676]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#00E676]">
                            {kycVerified ? 'KYC Verified' : user.id}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-300">+91 {user.phone}</p>
                        <p className="truncate text-[11px] text-gray-400">{user.email}</p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-300">Not Logged In</span>
                        <button
                          onClick={() => {
                            setDrawerOpen(false);
                            setAuthTab('register');
                            setAuthModalOpen(true);
                          }}
                          className="rounded-lg bg-[#00E676] px-3 py-1 text-[11px] font-black text-black"
                        >
                          Register
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Deposit & Bank Withdraw */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setDrawerOpen(false);
                        setDepositStep(1);
                        setDepositOpen(true);
                      }}
                      className="rounded-xl bg-[#00E676] py-2.5 text-xs font-black text-black"
                    >
                      + Deposit
                    </button>
                    <button
                      onClick={() => {
                        setDrawerOpen(false);
                        handleOpenWithdraw();
                      }}
                      className="flex items-center justify-center gap-1 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/15 py-2.5 text-xs font-black text-[#D4AF37]"
                    >
                      {balance <= 0 && <Lock className="h-3 w-3" />} Withdraw
                    </button>
                  </div>

                  {/* Main Links */}
                  <div className="space-y-1 text-xs font-bold">
                    {[
                      { id: 'lobby', label: 'Casino & Sports Lobby', icon: Gamepad2 },
                      { id: 'profile', label: 'My Profile & ID Verification', icon: ShieldCheck },
                      { id: 'history', label: 'Deposit / Withdraw / Bet History', icon: History },
                      { id: 'bonus', label: 'VIP Bonuses & Promotions', icon: Gift }
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveSection(item.id);
                            setDrawerOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 ${
                            activeSection === item.id
                              ? 'bg-[#D4AF37] text-black'
                              : 'text-gray-300 hover:bg-white/5'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4" /> {item.label}
                          </span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      );
                    })}
                  </div>

                  {/* Categories */}
                  <div className="border-t border-white/10 pt-3">
                    <p className="mb-1.5 px-2 text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
                      Game Categories
                    </p>
                    <div className="space-y-1 text-xs font-semibold text-gray-300">
                      {['All', 'Crash', 'Fishing', 'Live Dealer', 'Casino'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setCategoryFilter(cat);
                            setActiveSection('lobby');
                            setDrawerOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2 hover:bg-white/5"
                        >
                          <span>{cat} Games</span>
                          <span className="text-[10px] font-bold text-[#00E676]">LIVE</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {user && (
                  <button
                    onClick={() => {
                      setUser(null);
                      setDrawerOpen(false);
                      triggerToast('Logged out successfully.');
                    }}
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 py-2.5 text-xs font-bold text-red-400"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                )}
              </div>
              <div className="flex-1" onClick={() => setDrawerOpen(false)} />
            </div>
          )}

          {/* --- MAIN CONTENT --- */}
          <main className="mx-auto max-w-6xl space-y-6 px-3 py-5 pb-20">
            {/* PROFILE & KYC SECTION */}
            {activeSection === 'profile' && (
              <section className="space-y-4 rounded-3xl border border-white/10 bg-[#0E1522] p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h2 className="text-base font-black text-[#D4AF37]">Account Profile & ID Verification</h2>
                  <button
                    onClick={() => setActiveSection('lobby')}
                    className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold"
                  >
                    Back to Games
                  </button>
                </div>

                {!user ? (
                  <div className="py-8 text-center">
                    <p className="mb-3 text-xs text-gray-300">Profile details dekhne ke liye pehle Register ya Login karein.</p>
                    <button
                      onClick={() => setAuthModalOpen(true)}
                      className="rounded-xl bg-[#00E676] px-5 py-2.5 text-xs font-black text-black"
                    >
                      Register / Login Now
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#080C13] p-4 text-xs">
                      <p className="text-gray-400">Player ID: <span className="font-bold text-white">{user.id}</span></p>
                      <p className="text-gray-400">Account Name: <span className="font-bold text-white">{user.name}</span></p>
                      <p className="text-gray-400">Mobile Number: <span className="font-bold text-white">+91 {user.phone}</span></p>
                      <p className="text-gray-400">Email Address: <span className="font-bold text-white">{user.email}</span></p>
                      <p className="text-gray-400">Wallet Balance: <span className="font-black text-[#00E676]">₹{balance}</span></p>
                    </div>

                    <div className="space-y-3 rounded-2xl border border-[#D4AF37]/30 bg-[#080C13] p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#D4AF37]">ID VERIFICATION (KYC)</span>
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                            kycVerified ? 'bg-[#00E676]/20 text-[#00E676]' : 'bg-amber-500/20 text-amber-400'
                          }`}
                        >
                          {kycVerified ? 'VERIFIED' : 'PENDING'}
                        </span>
                      </div>
                      <input
                        type="text"
                        placeholder="Enter 10-Digit PAN (e.g. ABCDE1234F)"
                        value={kycPan}
                        onChange={(e) => setKycPan(e.target.value.toUpperCase())}
                        disabled={kycVerified}
                        className="w-full rounded-xl border border-white/15 bg-[#111826] px-3 py-2.5 text-xs uppercase"
                      />
                      <button
                        onClick={() => {
                          if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(kycPan.trim())) {
                            triggerToast('Valid 10-character PAN number daalein (e.g. ABCDE1234F).');
                            return;
                          }
                          setKycVerified(true);
                          triggerToast('KYC ID Verified Successfully!');
                        }}
                        className="w-full rounded-xl bg-[#D4AF37] py-2.5 text-xs font-black text-black"
                      >
                        {kycVerified ? 'ID Verified ✓' : 'Verify PAN Identity'}
                      </button>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* HISTORY SECTION */}
            {activeSection === 'history' && (
              <section className="space-y-4 rounded-3xl border border-white/10 bg-[#0E1522] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-black text-[#D4AF37]">Deposit, Withdraw & Bet History</h2>
                  <button
                    onClick={() => setActiveSection('lobby')}
                    className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold"
                  >
                    Back to Lobby
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#080C13] p-1.5">
                  {[
                    { id: 'deposits', label: `Deposits (${depositHistory.length})` },
                    { id: 'withdraws', label: `Withdraws (${withdrawHistory.length})` },
                    { id: 'bets', label: `Bets (${betHistory.length})` }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setHistoryTab(t.id)}
                      className={`rounded-xl py-2 text-[11px] font-black ${
                        historyTab === t.id ? 'bg-[#D4AF37] text-black' : 'text-gray-400'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {historyTab === 'deposits' && (
                  <div className="space-y-2 text-xs">
                    {depositHistory.length === 0 ? (
                      <p className="py-6 text-center text-gray-400">Abhi tak koi deposit nahi hua hai.</p>
                    ) : (
                      depositHistory.map((d) => (
                        <div key={d.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080C13] p-3">
                          <div>
                            <p className="font-bold text-white">₹{d.amount} via {d.method}</p>
                            <p className="text-[11px] text-gray-400">UTR: {d.utr} • {d.time}</p>
                          </div>
                          <span className="rounded bg-amber-500/20 px-2 py-1 text-[10px] font-bold text-amber-300">
                            {d.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {historyTab === 'withdraws' && (
                  <div className="space-y-2 text-xs">
                    {withdrawHistory.length === 0 ? (
                      <p className="py-6 text-center text-gray-400">Abhi tak koi withdrawal nahi hua hai.</p>
                    ) : (
                      withdrawHistory.map((w) => (
                        <div key={w.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080C13] p-3">
                          <div>
                            <p className="font-bold text-white">₹{w.amount} → Bank {w.account}</p>
                            <p className="text-[11px] text-gray-400">{w.holder} • IFSC: {w.ifsc}</p>
                          </div>
                          <span className="rounded bg-[#00E676]/20 px-2 py-1 text-[10px] font-bold text-[#00E676]">
                            {w.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {historyTab === 'bets' && (
                  <div className="space-y-2 text-xs">
                    {betHistory.length === 0 ? (
                      <p className="py-6 text-center text-gray-400">Abhi tak koi bet nahi lagayi gayi hai.</p>
                    ) : (
                      betHistory.map((b) => (
                        <div key={b.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080C13] p-3">
                          <div>
                            <p className="font-bold text-white">{b.game} ({b.odds})</p>
                            <p className="text-[11px] text-gray-400">Stake: ₹{b.stake} • {b.time}</p>
                          </div>
                          <span className={`font-black ${b.status === 'Won' ? 'text-[#00E676]' : 'text-rose-400'}`}>
                            {b.status === 'Won' ? `+₹${b.win}` : b.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </section>
            )}

            {/* LOBBY SECTION */}
            {(activeSection === 'lobby' || activeSection === 'bonus') && (
              <>
                {/* Hero Banner */}
                <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#111B2E] via-[#0D1A18] to-[#241A08] p-5 shadow-xl">
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/20 px-3 py-1 text-[10px] font-black text-[#D4AF37]">
                        <Crown className="h-3 w-3" /> WINZORA VIP EXCHANGE
                      </span>
                      <h1 className="text-2xl font-black leading-tight sm:text-4xl">
                        200% First Deposit Bonus up to <span className="text-[#00E676]">₹50,000</span>
                      </h1>
                      <p className="text-xs text-gray-300">
                        Instant UPI QR Deposit • Fast Bank Account Payouts • 24/7 Live Games
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          onClick={() => {
                            setDepositStep(1);
                            setDepositOpen(true);
                          }}
                          className="rounded-xl bg-[#00E676] px-4 py-2.5 text-xs font-black text-black shadow-lg"
                        >
                          + Deposit Now
                        </button>
                        <button
                          onClick={() => setActiveSection('history')}
                          className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white"
                        >
                          View History
                        </button>
                      </div>
                    </div>
                    <img
                      src="/assets/logo-emblem.png"
                      alt="Winzora"
                      className="h-24 w-24 shrink-0 object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.45)] sm:h-36 sm:w-36"
                    />
                  </div>
                </section>

                {/* Category Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {['All', 'Crash', 'Fishing', 'Live Dealer', 'Casino'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`shrink-0 rounded-xl px-4 py-2 text-xs font-black transition ${
                        categoryFilter === cat
                          ? 'bg-[#D4AF37] text-black'
                          : 'border border-white/10 bg-[#101724] text-gray-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* REALISTIC FULL-ART GAME CARDS */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-base font-black">
                      <Flame className="h-5 w-5 text-[#FF2E4C]" /> TOP CASINO & CRASH GAMES
                    </h2>
                    <span className="text-[11px] font-bold text-[#00E676]">Tap to Open Full-Screen</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                    {visibleGames.map((game) => (
                      <div
                        key={game.id}
                        onClick={() => setActiveGame(game)}
                        className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-[#0D1420] shadow-xl transition hover:-translate-y-1 hover:border-[#00E676]"
                      >
                        {/* Full-Bleed Custom SVG Artwork Cover */}
                        <div className="relative h-36 w-full overflow-hidden sm:h-44">
                          <GamePosterArt id={game.id} />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1420] via-transparent to-black/30" />

                          {/* Top Badges */}
                          <div className="absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between">
                            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black shadow ${game.badgeColor}`}>
                              {game.badge}
                            </span>
                            <span className="flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-gray-200 backdrop-blur-xs">
                              <Users className="h-2.5 w-2.5 text-[#00E676]" /> {game.players}
                            </span>
                          </div>
                        </div>

                        {/* Card Footer */}
                        <div className="p-3.5 pt-1">
                          <h3 className="text-base font-black tracking-tight text-white">{game.title}</h3>
                          <p className="text-[10px] font-bold tracking-wider text-gray-400">{game.provider}</p>

                          <button className="mt-3 w-full rounded-xl bg-gradient-to-r from-[#1A2538] to-[#223047] py-2.5 text-xs font-black text-white transition group-hover:from-[#00E676] group-hover:to-emerald-500 group-hover:text-black">
                            PLAY FULL SCREEN
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Live Sportsbook */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-base font-black">
                      <Trophy className="h-5 w-5 text-[#D4AF37]" /> LIVE SPORTSBOOK
                    </h2>
                    <span className="text-[11px] font-bold text-[#00E676]">Instant Settlement</span>
                  </div>

                  <div className="grid gap-3 md:grid-cols-3">
                    {SPORTS_ODDS.map((m) => (
                      <div key={m.id} className="rounded-2xl border border-white/10 bg-[#0E1522] p-3.5">
                        <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold">
                          <span className="text-gray-400">{m.league}</span>
                          <span className="text-[#00E676]">{m.status}</span>
                        </div>
                        <p className="mb-3 text-sm font-extrabold">{m.match}</p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setBetSlip({ match: m.match, pick: m.t1, odds: m.o1 })}
                            className="flex items-center justify-between rounded-xl bg-[#162133] px-3 py-2 text-xs font-black hover:ring-1 hover:ring-[#00E676]"
                          >
                            <span className="text-gray-400">{m.t1}</span>
                            <span className="text-[#00E676]">{m.o1}</span>
                          </button>
                          <button
                            onClick={() => setBetSlip({ match: m.match, pick: m.t2, odds: m.o2 })}
                            className="flex items-center justify-between rounded-xl bg-[#162133] px-3 py-2 text-xs font-black hover:ring-1 hover:ring-[#00E676]"
                          >
                            <span className="text-gray-400">{m.t2}</span>
                            <span className="text-[#00E676]">{m.o2}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {betSlip && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37] bg-[#141D2D] p-3.5">
                      <div>
                        <p className="text-[11px] text-[#D4AF37]">{betSlip.match}</p>
                        <p className="text-xs font-black">
                          Win: {betSlip.pick} @ <span className="text-[#00E676]">{betSlip.odds}x</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={sportsStake}
                          onChange={(e) => setSportsStake(e.target.value)}
                          className="w-20 rounded-lg border border-white/20 bg-[#080C13] px-2 py-1 text-xs font-bold"
                        />
                        <button
                          onClick={handlePlaceSportsBet}
                          className="rounded-lg bg-[#00E676] px-3 py-1.5 text-xs font-black text-black"
                        >
                          Place Bet (₹{Math.round(Number(sportsStake || 0) * betSlip.odds)})
                        </button>
                        <button onClick={() => setBetSlip(null)}>
                          <X className="h-4 w-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              </>
            )}
          </main>
        </>
      )}

      {/* --- 2-STEP DEPOSIT MODAL --- */}
      {depositOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/40 bg-[#0D1422] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-black text-[#D4AF37]">
                {depositStep === 1 ? 'Select Payment & Amount' : `Scan & Pay ₹${depositAmount}`}
              </h3>
              <button onClick={() => setDepositOpen(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {depositStep === 1 ? (
              <div className="space-y-4">
                <div>
                  <p className="mb-2 text-xs font-bold text-gray-400">Choose Payment Method</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: 'PhonePe', tag: 'UPI' },
                      { name: 'UPI QR', tag: 'SCAN' },
                      { name: 'Paytm', tag: 'FAST' }
                    ].map((m) => (
                      <button
                        key={m.name}
                        type="button"
                        onClick={() => setPayMethod(m.name)}
                        className={`flex flex-col items-center rounded-2xl border py-3 text-xs font-black transition ${
                          payMethod === m.name
                            ? 'border-[#00E676] bg-[#00E676]/15 text-[#00E676]'
                            : 'border-white/10 bg-[#080C13] text-gray-300'
                        }`}
                      >
                        <span>{m.name}</span>
                        <span className="mt-0.5 text-[9px] opacity-70">{m.tag}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-gray-400">Select Deposit Amount</p>
                  <div className="grid grid-cols-3 gap-2">
                    {['500', '700', '1000', '1500', '3000', '5000'].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setDepositAmount(amt)}
                        className={`rounded-xl border py-2.5 text-xs font-black ${
                          depositAmount === amt
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-black'
                            : 'border-white/10 bg-[#080C13] text-white'
                        }`}
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="number"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder="Enter Custom Amount (Min ₹100)"
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-3 text-sm font-black"
                />

                <button
                  onClick={() => {
                    if (!depositAmount || Number(depositAmount) < 100) {
                      triggerToast('Minimum deposit ₹100 hai.');
                      return;
                    }
                    setDepositStep(2);
                  }}
                  className="w-full rounded-2xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-3.5 text-sm font-black text-black shadow-lg"
                >
                  Deposit ₹{depositAmount} via {payMethod} →
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmDeposit} className="space-y-3">
                <div className="flex flex-col items-center rounded-2xl bg-white p-3">
                  <img src="/assets/upi-qr.png" alt="Winzora QR" className="h-44 w-44 object-contain" />
                  <p className="mt-1 text-[11px] font-extrabold text-gray-900">
                    Scan with {payMethod} / Any UPI App to Pay ₹{depositAmount}
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#080C13] px-3 py-2">
                  <div>
                    <p className="text-[10px] text-gray-400">Official Merchant UPI ID</p>
                    <p className="font-mono text-xs font-bold text-[#D4AF37]">{upiId}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(upiId);
                      setCopiedUpi(true);
                      setTimeout(() => setCopiedUpi(false), 2000);
                    }}
                    className="flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-bold"
                  >
                    {copiedUpi ? <Check className="h-3.5 w-3.5 text-[#00E676]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedUpi ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Enter 12-Digit UTR / Reference Number"
                  value={utrInput}
                  onChange={(e) => setUtrInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 text-sm"
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDepositStep(1)}
                    className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-bold"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[#00E676] py-2.5 text-xs font-black text-black"
                  >
                    Confirm Payment
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* --- BANK WITHDRAW MODAL --- */}
      {withdrawOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/40 bg-[#0D1422] p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-black text-[#D4AF37]">Bank Account Withdrawal</h3>
              <button onClick={() => setWithdrawOpen(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleConfirmWithdraw} className="space-y-3">
              <div className="rounded-xl bg-[#080C13] p-3 text-xs">
                Available Balance: <span className="font-black text-[#00E676]">₹{balance}</span>
              </div>
              <input
                type="text"
                placeholder="Account Holder Full Name"
                value={bankHolder}
                onChange={(e) => setBankHolder(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 text-xs"
              />
              <input
                type="text"
                placeholder="Bank Account Number"
                value={bankAcc}
                onChange={(e) => setBankAcc(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 text-xs"
              />
              <input
                type="text"
                placeholder="IFSC Code (e.g. SBIN0001234)"
                value={bankIfsc}
                onChange={(e) => setBankIfsc(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 text-xs uppercase"
              />
              <input
                type="number"
                placeholder="Withdraw Amount (Min ₹500)"
                value={withdrawAmt}
                onChange={(e) => setWithdrawAmt(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-[#D4AF37] to-amber-500 py-3.5 text-xs font-black text-black"
              >
                Submit Bank Withdrawal
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- REALISTIC CROREBET-STYLE REGISTRATION / LOGIN MODAL --- */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#0D1422] shadow-2xl">
            {/* Promo Header Strip inside Auth */}
            <div className="bg-gradient-to-r from-[#192842] via-[#132924] to-[#2B200B] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src="/assets/logo-icon.png" alt="W" className="h-7 w-7" />
                  <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-5" />
                </div>
                <button onClick={() => setAuthModalOpen(false)}>
                  <X className="h-5 w-5 text-gray-300" />
                </button>
              </div>
              <p className="mt-2 text-xs font-black text-[#00E676]">
                🎁 Sign Up & Get 200% Welcome Bonus up to ₹50,000
              </p>
            </div>

            <div className="p-5">
              <div className="mb-4 grid grid-cols-2 rounded-2xl bg-[#070B12] p-1">
                <button
                  type="button"
                  onClick={() => setAuthTab('register')}
                  className={`rounded-xl py-2.5 text-xs font-black transition ${
                    authTab === 'register' ? 'bg-[#00E676] text-black' : 'text-gray-400'
                  }`}
                >
                  Registration
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('login')}
                  className={`rounded-xl py-2.5 text-xs font-black transition ${
                    authTab === 'login' ? 'bg-[#D4AF37] text-black' : 'text-gray-400'
                  }`}
                >
                  Login
                </button>
              </div>

              <form onSubmit={handleAuth} className="space-y-3">
                {authTab === 'register' && (
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-gray-400">Full Name</label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#070B12] px-3.5 py-2.5 text-xs text-white focus:border-[#00E676] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-[11px] font-bold text-gray-400">Mobile Number *</label>
                  <div className="flex items-center overflow-hidden rounded-xl border border-white/15 bg-[#070B12] focus-within:border-[#00E676]">
                    <span className="border-r border-white/10 bg-[#111826] px-3 py-2.5 text-xs font-black text-[#D4AF37]">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="Enter 10-digit mobile number"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-transparent px-3 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold text-gray-400">Email Address *</label>
                  <div className="flex items-center overflow-hidden rounded-xl border border-white/15 bg-[#070B12] focus-within:border-[#00E676]">
                    <span className="pl-3 text-gray-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <input
                      type="email"
                      placeholder="Enter your email (e.g. player@gmail.com)"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full bg-transparent px-3 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold text-gray-400">Password *</label>
                  <input
                    type="password"
                    placeholder="Create / Enter Password"
                    value={formPass}
                    onChange={(e) => setFormPass(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#070B12] px-3.5 py-2.5 text-xs text-white focus:border-[#00E676] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#070B12] px-3 py-2 text-[11px]">
                  <span className="text-gray-400">Account Currency</span>
                  <span className="font-black text-[#00E676]">INR (₹) • India</span>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-3.5 text-xs font-black tracking-wide text-black shadow-lg"
                >
                  {authTab === 'register' ? 'CREATE ACCOUNT & DEPOSIT' : 'LOGIN TO WINZORA'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* --- INTERACTIVE LIVE SUPPORT CHAT --- */}
      <div className="fixed bottom-4 right-4 z-40">
        {chatOpen ? (
          <div className="flex h-[430px] w-[345px] max-w-[92vw] flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#0D1420] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#141E30] px-4 py-3">
              <div>
                <p className="text-xs font-black text-[#D4AF37]">WINZORA 24/7 VIP SUPPORT</p>
                <p className="text-[10px] text-[#00E676]">● Online • Instant Reply</p>
              </div>
              <button onClick={() => setChatOpen(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto p-3.5 text-xs">
              {chatMsgs.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.sender === 'bot' ? 'bg-[#172236] text-gray-100' : 'ml-auto bg-[#00E676] font-bold text-black'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleSupportSend} className="flex gap-2 border-t border-white/10 bg-[#090E17] p-2.5">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Write your message..."
                className="flex-1 rounded-xl border border-white/10 bg-[#131C2C] px-3 py-2 text-xs focus:outline-none"
              />
              <button type="submit" className="rounded-xl bg-[#00E676] px-3 py-2 text-black">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-500 px-4 py-3 text-xs font-black text-black shadow-2xl transition hover:scale-105"
          >
            <MessageSquare className="h-5 w-5" />
            <span>Support</span>
          </button>
        )}
      </div>
    </div>
  );
}
