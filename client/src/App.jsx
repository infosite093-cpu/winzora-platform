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
  Mail,
  Volume2,
  VolumeX,
  Users,
  Search,
  ShieldAlert,
  Sparkles,
  Zap
} from 'lucide-react';

// --- TACTILE WEB AUDIO SOUND ENGINE ---
class WinzoraSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }
  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  playTap() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(720, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(240, this.ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.045);
    } catch (_) {}
  }
  playBet() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(460, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(920, this.ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.14, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (_) {}
  }
  playWin() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        const t = this.ctx.currentTime + idx * 0.055;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    } catch (_) {}
  }
  playCrash() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(185, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(52, this.ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.26);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.27);
    } catch (_) {}
  }
}
const sfx = new WinzoraSoundEngine();

// --- 36+ CROREBET-STYLE GAME CATALOG ACROSS PROVIDERS & ENGINES ---
const GAME_CATALOG = [
  // CRASH & FLIGHT ENGINES
  { id: 'aviator', title: 'Aviator', provider: 'Spribe', engine: 'aviator', badge: 'TOP #1', color: 'from-[#5B0A1B] to-[#0B0F18]', accent: '#FF2E4C', players: '9,420' },
  { id: 'jetx', title: 'JetX Rocket', provider: 'Spribe', engine: 'aviator', badge: '100x', color: 'from-[#1E1B4B] to-[#0B0F18]', accent: '#818CF8', players: '5,110' },
  { id: 'spaceman', title: 'Spaceman Live', provider: 'Pragmatic', engine: 'aviator', badge: 'LIVE', color: 'from-[#3B0764] to-[#0B0F18]', accent: '#C084FC', players: '4,890' },
  { id: 'crashx', title: 'Crash X Pro', provider: 'Winzora', engine: 'aviator', badge: 'FAST', color: 'from-[#4C0519] to-[#0B0F18]', accent: '#FB7185', players: '3,640' },
  { id: 'zeppelin', title: 'Zeppelin Gold', provider: 'Spribe', engine: 'aviator', badge: 'HOT', color: 'from-[#451A03] to-[#0B0F18]', accent: '#FBBF24', players: '2,980' },
  { id: 'cricketx', title: 'Cricket X Sixer', provider: 'Jili', engine: 'aviator', badge: 'IPL', color: 'from-[#064E3B] to-[#0B0F18]', accent: '#34D399', players: '6,120' },

  // WHEEL & ROULETTE ENGINES
  { id: 'crazytime', title: 'Crazy Time Wheel', provider: 'Evolution', engine: 'wheel', badge: '25x BONUS', color: 'from-[#581C87] to-[#0B0F18]', accent: '#E879F9', players: '8,750' },
  { id: 'roulette', title: 'Lightning Roulette', provider: 'Evolution', engine: 'wheel', badge: 'LIVE HD', color: 'from-[#78350F] to-[#0B0F18]', accent: '#F59E0B', players: '7,210' },
  { id: 'funkytime', title: 'Funky Time Spin', provider: 'Evolution', engine: 'wheel', badge: 'POPULAR', color: 'from-[#831843] to-[#0B0F18]', accent: '#F472B6', players: '4,430' },
  { id: 'megawheel', title: 'Mega Wheel 500', provider: 'Pragmatic', engine: 'wheel', badge: 'VIP', color: 'from-[#1E3A8A] to-[#0B0F18]', accent: '#60A5FA', players: '3,890' },
  { id: 'dreamcatcher', title: 'Dream Catcher', provider: 'Evolution', engine: 'wheel', badge: '24/7', color: 'from-[#312E81] to-[#0B0F18]', accent: '#A5B4FC', players: '3,120' },
  { id: 'moneydrop', title: 'Money Drop Live', provider: 'Playtech', engine: 'wheel', badge: 'NEW', color: 'from-[#065F46] to-[#0B0F18]', accent: '#6EE7B7', players: '2,760' },

  // JILI FISHING ARCADE ENGINES
  { id: 'icefishing', title: 'Ice Fishing Live', provider: 'Jili', engine: 'fishing', badge: 'HOT', color: 'from-[#075985] to-[#0B0F18]', accent: '#38BDF8', players: '6,340' },
  { id: 'megafishing', title: 'Mega Fishing', provider: 'Jili', engine: 'fishing', badge: '10x BOSS', color: 'from-[#0E7490] to-[#0B0F18]', accent: '#22D3EE', players: '5,870' },
  { id: 'bombingfish', title: 'Bombing Fishing', provider: 'Jili', engine: 'fishing', badge: 'ARCADE', color: 'from-[#1D4ED8] to-[#0B0F18]', accent: '#93C5FD', players: '4,510' },
  { id: 'jackpotfish', title: 'Jackpot Fishing', provider: 'Jili', engine: 'fishing', badge: 'JACKPOT', color: 'from-[#0F766E] to-[#0B0F18]', accent: '#5EEAD4', players: '4,990' },
  { id: 'royalfish', title: 'Royal Fishing 3D', provider: 'Jili', engine: 'fishing', badge: '3D', color: 'from-[#4338CA] to-[#0B0F18]', accent: '#A5B4FC', players: '3,420' },
  { id: 'dragonfish', title: 'Dragon Fortune', provider: 'Jili', engine: 'fishing', badge: '8x SHARK', color: 'from-[#7F1D1D] to-[#0B0F18]', accent: '#FCA5A5', players: '3,810' },

  // PLINKO & TOWER & MINES ORIGINALS
  { id: 'plinko', title: 'Plinko X', provider: 'Winzora', engine: 'plinko', badge: '10x DROP', color: 'from-[#4C1D95] to-[#0B0F18]', accent: '#A78BFA', players: '5,620' },
  { id: 'mines', title: 'Diamond Mines', provider: 'Winzora', engine: 'mines', badge: '24x MAX', color: 'from-[#064E3B] to-[#0B0F18]', accent: '#00E676', players: '5,290' },
  { id: 'tower', title: 'Dragon Tower', provider: 'Winzora', engine: 'tower', badge: 'CLIMB', color: 'from-[#7F1D1D] to-[#0B0F18]', accent: '#F87171', players: '4,110' },
  { id: 'jilimines', title: 'Mines Gold', provider: 'Jili', engine: 'mines', badge: 'INSTANT', color: 'from-[#713F12] to-[#0B0F18]', accent: '#FACC15', players: '4,670' },
  { id: 'plinkorush', title: 'Plinko Rush', provider: 'Pragmatic', engine: 'plinko', badge: 'TURBO', color: 'from-[#701A75] to-[#0B0F18]', accent: '#F0ABFC', players: '3,310' },
  { id: 'egypttower', title: 'Pharaoh Tower', provider: 'Winzora', engine: 'tower', badge: 'VIP', color: 'from-[#78350F] to-[#0B0F18]', accent: '#FBBF24', players: '2,890' },

  // COLOR WINGO & DICE & CARDS
  { id: 'wingo', title: 'Color WinGo 30s', provider: 'Winzora', engine: 'wingo', badge: '9x PARITY', color: 'from-[#065F46] to-[#0B0F18]', accent: '#10B981', players: '9,850' },
  { id: 'trxwingo', title: 'TRX Hash 1Min', provider: 'Winzora', engine: 'wingo', badge: 'LIVE', color: 'from-[#881337] to-[#0B0F18]', accent: '#FB7185', players: '6,420' },
  { id: 'dice', title: 'Lucky 7 Dice', provider: 'Winzora', engine: 'dice', badge: '2x ROLL', color: 'from-[#78350F] to-[#0B0F18]', accent: '#D4AF37', players: '3,750' },
  { id: 'sicbo', title: 'Super Sic Bo', provider: 'Evolution', engine: 'dice', badge: 'LIVE', color: 'from-[#7F1D1D] to-[#0B0F18]', accent: '#F87171', players: '4,120' },
  { id: 'teenpatti', title: 'Teen Patti Hi-Lo', provider: 'Evolution', engine: 'hilo', badge: 'INDIAN', color: 'from-[#581C87] to-[#0B0F18]', accent: '#C084FC', players: '7,640' },
  { id: 'andarbahar', title: 'Andar Bahar Pro', provider: 'Evolution', engine: 'hilo', badge: 'LIVE TABLE', color: 'from-[#1E3A8A] to-[#0B0F18]', accent: '#60A5FA', players: '8,190' },
  { id: 'dragontiger', title: 'Dragon Tiger', provider: 'Evolution', engine: 'hilo', badge: 'FAST CARDS', color: 'from-[#991B1B] to-[#0B0F18]', accent: '#FCA5A5', players: '6,980' },
  { id: 'baccarat', title: 'Speed Baccarat', provider: 'Pragmatic', engine: 'hilo', badge: 'VIP', color: 'from-[#115E59] to-[#0B0F18]', accent: '#2DD4BF', players: '4,540' }
];

const SPORTS_ODDS = [
  { id: 's1', league: 'IPL 2026 • T20 LIVE', match: 'India vs Australia', status: 'LIVE • 18.4 Ov', t1: 'IND', o1: 1.72, t2: 'AUS', o2: 2.18 },
  { id: 's2', league: 'T20 PREMIER', match: 'Mumbai Indians vs CSK', status: 'Today • 7:30 PM', t1: 'MI', o1: 1.88, t2: 'CSK', o2: 1.94 },
  { id: 's3', league: 'UEFA CHAMPIONS', match: 'Real Madrid vs Barcelona', status: 'Tonight • 12:30 AM', t1: 'RMA', o1: 2.05, t2: 'BAR', o2: 3.10 }
];

const LIVE_NAMES = ['Rahul***', 'Vikram***', 'Aarav***', 'Sneha***', 'Karan***', 'Rohit***', 'Ananya***', 'Dev***', 'Manish***', 'Pooja***'];

// --- CUSTOM ARTWORK HEADER FOR EACH GAME CARD ---
function GameCardArtwork({ engine, accent }) {
  return (
    <svg viewBox="0 0 280 140" className="h-full w-full object-cover opacity-90">
      <circle cx="220" cy="30" r="75" fill={accent} fillOpacity="0.18" />
      <circle cx="50" cy="120" r="60" fill={accent} fillOpacity="0.12" />
      {engine === 'aviator' && (
        <>
          <path d="M 15 125 Q 135 112 225 28" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(192, 10) rotate(-18)">
            <path d="M8 26 L46 16 L60 22 L44 29 L33 40 L26 38 L32 29 L14 32 L8 36 L5 34 L9 29 L3 25 Z" fill={accent} />
          </g>
        </>
      )}
      {engine === 'wheel' && (
        <g transform="translate(140, 72)">
          <circle r="44" fill="#0B0F18" stroke={accent} strokeWidth="5" />
          <circle r="28" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="8" strokeDasharray="8 8" />
          <circle r="10" fill={accent} />
        </g>
      )}
      {engine === 'fishing' && (
        <g transform="translate(105, 45)">
          <ellipse cx="42" cy="24" rx="36" ry="18" fill={accent} />
          <polygon points="74,24 96,8 92,24 96,40" fill={accent} fillOpacity="0.8" />
          <circle cx="24" cy="20" r="4" fill="#080C13" />
        </g>
      )}
      {engine === 'plinko' && (
        <g fill={accent}>
          {[0, 1, 2, 3].map((r) =>
            Array.from({ length: r + 3 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={140 - (r + 2) * 12 + c * 24} cy={30 + r * 20} r="3" />
            ))
          )}
        </g>
      )}
      {engine === 'mines' && (
        <g transform="translate(105, 36)">
          <rect width="70" height="70" rx="14" fill="#080C13" stroke={accent} strokeWidth="2.5" />
          <polygon points="35,14 52,35 35,56 18,35" fill={accent} />
        </g>
      )}
      {engine === 'tower' && (
        <g transform="translate(95, 28)">
          <rect x="0" y="0" width="90" height="22" rx="6" fill={accent} fillOpacity="0.3" stroke={accent} />
          <rect x="0" y="30" width="90" height="22" rx="6" fill={accent} fillOpacity="0.6" stroke={accent} />
          <rect x="0" y="60" width="90" height="22" rx="6" fill={accent} stroke={accent} />
        </g>
      )}
      {engine === 'wingo' && (
        <g>
          <circle cx="95" cy="70" r="22" fill="#10B981" />
          <circle cx="140" cy="70" r="22" fill="#8B5CF6" />
          <circle cx="185" cy="70" r="22" fill="#EF4444" />
        </g>
      )}
      {(engine === 'dice' || engine === 'hilo') && (
        <g transform="translate(112, 42)">
          <rect width="56" height="56" rx="12" fill={accent} />
          <circle cx="18" cy="18" r="4.5" fill="#080C13" />
          <circle cx="38" cy="38" r="4.5" fill="#080C13" />
          <circle cx="28" cy="28" r="4.5" fill="#080C13" />
        </g>
      )}
    </svg>
  );
}

// --- 1. TWIN-BET + AUTO-CASHOUT AVIATOR STUDIO (SPRIBE CLONE) ---
function AviatorTwinStudio({ gameTitle, balance, setBalance, onRecordBet, onNeedDeposit, showToast }) {
  const canvasRef = useRef(null);
  const [multiplier, setMultiplier] = useState(1.0);
  const [phase, setPhase] = useState('waiting');
  const [countdown, setCountdown] = useState(4);
  const [historyPills, setHistoryPills] = useState([2.45, 1.18, 6.82, 1.94, 14.2, 1.52, 3.88, 2.11]);

  // Twin Bet Panels (Bet 1 & Bet 2)
  const [bet1, setBet1] = useState({ stake: '100', active: false, autoOn: false, autoAt: '2.00' });
  const [bet2, setBet2] = useState({ stake: '500', active: false, autoOn: true, autoAt: '1.50' });

  // Live Simulated Player Feed
  const [liveFeed, setLiveFeed] = useState([
    { user: 'Rahul***', stake: 1000, mult: '2.40x', win: 2400 },
    { user: 'Vikram***', stake: 500, mult: '1.85x', win: 925 },
    { user: 'Aarav***', stake: 2500, mult: '3.10x', win: 7750 },
    { user: 'Karan***', stake: 200, mult: '1.45x', win: 290 }
  ]);

  const phaseRef = useRef(phase);
  const multRef = useRef(multiplier);
  phaseRef.current = phase;
  multRef.current = multiplier;

  // Auto-Cashout Check on Multiplier Tick
  useEffect(() => {
    if (phase !== 'flying') return;
    if (bet1.active && bet1.autoOn && multiplier >= Number(bet1.autoAt)) {
      cashoutSlot(1, multiplier);
    }
    if (bet2.active && bet2.autoOn && multiplier >= Number(bet2.autoAt)) {
      cashoutSlot(2, multiplier);
    }
  }, [multiplier, phase]);

  // Game Loop
  useEffect(() => {
    let interval;
    if (phase === 'waiting') {
      setCountdown(4);
      interval = setInterval(() => {
        setCountdown((c) => {
          if (c <= 1) {
            clearInterval(interval);
            setMultiplier(1.0);
            setPhase('flying');
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    } else if (phase === 'flying') {
      const targetCrash =
        Math.random() < 0.24
          ? Number((1.12 + Math.random() * 0.55).toFixed(2))
          : Number((1.85 + Math.random() * 7.5).toFixed(2));

      interval = setInterval(() => {
        setMultiplier((prev) => {
          const step = prev < 2 ? 0.03 : prev < 5 ? 0.07 : 0.15;
          const next = Number((prev + step).toFixed(2));

          // Random Live Player Cashout Entry
          if (Math.random() < 0.22) {
            const rndUser = LIVE_NAMES[Math.floor(Math.random() * LIVE_NAMES.length)];
            const rndStake = [100, 200, 500, 1000, 2000][Math.floor(Math.random() * 5)];
            setLiveFeed((f) => [
              { user: rndUser, stake: rndStake, mult: `${next.toFixed(2)}x`, win: Math.round(rndStake * next) },
              ...f.slice(0, 6)
            ]);
          }

          if (next >= targetCrash) {
            clearInterval(interval);
            sfx.playCrash();
            setPhase('crashed');
            setHistoryPills((h) => [targetCrash, ...h.slice(0, 9)]);
            setBet1((b) => ({ ...b, active: false }));
            setBet2((b) => ({ ...b, active: false }));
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

  // 60fps Canvas Flight Curve
  useEffect(() => {
    let animId;
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (phaseRef.current === 'flying' || phaseRef.current === 'crashed') {
        const progress = Math.min((multRef.current - 1) / 4.2, 1);
        const endX = 36 + progress * (w - 90);
        const endY = h - 28 - Math.pow(progress, 0.85) * (h - 70);

        const grad = ctx.createLinearGradient(0, endY, 0, h);
        grad.addColorStop(0, 'rgba(255, 46, 76, 0.45)');
        grad.addColorStop(1, 'rgba(255, 46, 76, 0.0)');

        ctx.beginPath();
        ctx.moveTo(20, h - 20);
        ctx.quadraticCurveTo(endX * 0.55, h - 22, endX, endY);
        ctx.lineTo(endX, h - 20);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(20, h - 20);
        ctx.quadraticCurveTo(endX * 0.55, h - 22, endX, endY);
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

  const placeSlotBet = (slotNum) => {
    const slot = slotNum === 1 ? bet1 : bet2;
    const setSlot = slotNum === 1 ? setBet1 : setBet2;
    const amt = Number(slot.stake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      onNeedDeposit();
      return;
    }
    sfx.playBet();
    setBalance((b) => b - amt);
    setSlot((s) => ({ ...s, active: true }));
    showToast(`Bet ${slotNum} Placed: ₹${amt}`);
  };

  const cashoutSlot = (slotNum, atMult = multiplier) => {
    const slot = slotNum === 1 ? bet1 : bet2;
    const setSlot = slotNum === 1 ? setBet1 : setBet2;
    if (!slot.active || phase !== 'flying') return;
    const winAmt = Math.round(Number(slot.stake) * atMult);
    sfx.playWin();
    setBalance((b) => b + winAmt);
    setSlot((s) => ({ ...s, active: false }));
    onRecordBet(`${gameTitle} (Bet ${slotNum})`, Number(slot.stake), `${atMult.toFixed(2)}x`, winAmt, 'Won');
    showToast(`Cashed Out Bet ${slotNum} @ ${atMult.toFixed(2)}x! Won ₹${winAmt}`);
  };

  const renderBetBox = (slotNum, slot, setSlot) => (
    <div className="rounded-2xl border border-white/10 bg-[#111826] p-3">
      <div className="mb-2 flex items-center justify-between text-[11px]">
        <span className="font-black text-gray-400">BET PANEL #{slotNum}</span>
        <label className="flex cursor-pointer items-center gap-1.5 font-bold text-[#D4AF37]">
          <input
            type="checkbox"
            checked={slot.autoOn}
            onChange={(e) => setSlot({ ...slot, autoOn: e.target.checked })}
            className="accent-[#00E676]"
          />
          Auto Cashout @
          <input
            type="number"
            step="0.1"
            value={slot.autoAt}
            onChange={(e) => setSlot({ ...slot, autoAt: e.target.value })}
            className="w-14 rounded bg-[#070B12] px-1.5 py-0.5 text-center font-black text-[#00E676]"
          />
          x
        </label>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-28 space-y-1">
          <input
            type="number"
            value={slot.stake}
            disabled={slot.active}
            onChange={(e) => setSlot({ ...slot, stake: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-[#070B12] px-2.5 py-1.5 text-center text-sm font-black tabular-nums"
          />
          <div className="grid grid-cols-2 gap-1">
            {['100', '500'].map((v) => (
              <button
                key={v}
                disabled={slot.active}
                onClick={() => {
                  sfx.playTap();
                  setSlot({ ...slot, stake: v });
                }}
                className="rounded bg-white/10 py-0.5 text-[10px] font-bold"
              >
                ₹{v}
              </button>
            ))}
          </div>
        </div>

        {slot.active && phase === 'flying' ? (
          <button
            onClick={() => cashoutSlot(slotNum)}
            className="flex-1 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 py-3.5 text-sm font-black text-black shadow-lg"
          >
            CASHOUT ₹{Math.round(Number(slot.stake) * multiplier)}
          </button>
        ) : slot.active && phase === 'waiting' ? (
          <button disabled className="flex-1 rounded-xl bg-amber-500/20 py-3.5 text-xs font-black text-[#D4AF37]">
            WAITING FLIGHT...
          </button>
        ) : (
          <button
            onClick={() => placeSlotBet(slotNum)}
            className="flex-1 rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-3.5 text-sm font-black text-black shadow-lg"
          >
            BET ₹{slot.stake}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-3 p-3">
      {/* Recent Multipliers */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {historyPills.map((val, i) => (
          <span
            key={i}
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-black tabular-nums ${
              val >= 2 ? 'border border-purple-500/40 bg-purple-500/20 text-purple-300' : 'bg-cyan-500/15 text-cyan-300'
            }`}
          >
            {val.toFixed(2)}x
          </span>
        ))}
      </div>

      {/* Flight Canvas */}
      <div className="relative h-56 w-full overflow-hidden rounded-3xl border border-white/10 bg-[#070A11] shadow-2xl sm:h-64">
        <canvas ref={canvasRef} width={680} height={260} className="h-full w-full" />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {phase === 'waiting' && (
            <div className="text-center">
              <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#D4AF37]">PREPARING TAKEOFF</p>
              <p className="text-5xl font-black tabular-nums text-white">{countdown}s</p>
            </div>
          )}
          {phase === 'flying' && (
            <p className="text-5xl font-black tabular-nums text-white drop-shadow-[0_0_24px_rgba(255,46,76,0.85)] sm:text-6xl">
              {multiplier.toFixed(2)}x
            </p>
          )}
          {phase === 'crashed' && (
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-widest text-[#FF2E4C]">FLEW AWAY!</p>
              <p className="text-5xl font-black tabular-nums text-[#FF2E4C]">{multiplier.toFixed(2)}x</p>
            </div>
          )}
        </div>
      </div>

      {/* Twin Bet Controls */}
      <div className="grid gap-2.5 md:grid-cols-2">
        {renderBetBox(1, bet1, setBet1)}
        {renderBetBox(2, bet2, setBet2)}
      </div>

      {/* Live Multiplayer Cashout Table */}
      <div className="rounded-2xl border border-white/10 bg-[#0D1420] p-3">
        <div className="mb-2 flex items-center justify-between text-[11px] font-black text-gray-400">
          <span>LIVE PLAYERS CASHOUTS</span>
          <span className="text-[#00E676]">● {liveFeed.length * 412} Active</span>
        </div>
        <div className="space-y-1.5 text-xs">
          {liveFeed.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between rounded-xl bg-[#070B12] px-3 py-1.5">
              <span className="font-bold text-gray-300">{item.user}</span>
              <span className="text-gray-400">₹{item.stake}</span>
              <span className="rounded bg-purple-500/20 px-2 py-0.5 text-[11px] font-black text-purple-300">{item.mult}</span>
              <span className="font-black tabular-nums text-[#00E676]">+₹{item.win}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- 2. SPINNING CRAZY TIME / ROULETTE WHEEL STUDIO ---
function CrazyWheelStudio({ gameTitle, balance, setBalance, onRecordBet, onNeedDeposit, showToast }) {
  const [stake, setStake] = useState('100');
  const [selectedSeg, setSelectedSeg] = useState('2x');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const segments = [
    { label: '1x', mult: 1.5, color: '#3B82F6' },
    { label: '2x', mult: 2.0, color: '#10B981' },
    { label: '5x', mult: 5.0, color: '#F59E0B' },
    { label: '10x', mult: 10.0, color: '#EC4899' },
    { label: 'CRAZY 25x', mult: 25.0, color: '#8B5CF6' }
  ];

  const spinWheel = () => {
    if (spinning) return;
    const amt = Number(stake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      onNeedDeposit();
      return;
    }
    sfx.playBet();
    setBalance((b) => b - amt);
    setSpinning(true);

    const winIdx = Math.random() < 0.45 ? segments.findIndex((s) => s.label === selectedSeg) : Math.floor(Math.random() * segments.length);
    const landed = segments[winIdx];
    const nextRot = rotation + 1440 + winIdx * 72;
    setRotation(nextRot);

    setTimeout(() => {
      setSpinning(false);
      if (landed.label === selectedSeg) {
        const win = Math.round(amt * landed.mult);
        sfx.playWin();
        setBalance((b) => b + win);
        onRecordBet(`${gameTitle} (${selectedSeg})`, amt, `${landed.mult}x`, win, 'Won');
        showToast(`🎡 Wheel Landed on ${landed.label}! Won ₹${win}`);
      } else {
        sfx.playCrash();
        onRecordBet(`${gameTitle} (${selectedSeg})`, amt, '0x', 0, 'Lost');
        showToast(`🎡 Wheel Landed on ${landed.label}. Try again!`);
      }
    }, 2800);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between gap-4 p-4 text-center">
      <div className="relative flex flex-1 flex-col items-center justify-center rounded-3xl border border-purple-500/30 bg-[#0A0F1C] p-6 shadow-2xl">
        {/* Top Pointer */}
        <div className="z-10 -mb-3 text-2xl">🔻</div>
        {/* Spinning Wheel */}
        <div
          style={{ transform: `rotate(${rotation}deg)`, transition: 'transform 2.8s cubic-bezier(0.15, 0.85, 0.25, 1)' }}
          className="flex h-56 w-56 items-center justify-center rounded-full border-8 border-[#D4AF37] bg-[conic-gradient(#3B82F6_0deg_72deg,#10B981_72deg_144deg,#F59E0B_144deg_216deg,#EC4899_216deg_288deg,#8B5CF6_288deg_360deg)] shadow-[0_0_40px_rgba(212,175,55,0.4)]"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#D4AF37] bg-[#0B0F18] text-xs font-black text-[#D4AF37]">
            WINZORA
          </div>
        </div>
      </div>

      {/* Segment Selector */}
      <div className="grid grid-cols-5 gap-1.5">
        {segments.map((s) => (
          <button
            key={s.label}
            onClick={() => {
              sfx.playTap();
              setSelectedSeg(s.label);
            }}
            style={{ borderColor: selectedSeg === s.label ? '#00E676' : 'rgba(255,255,255,0.1)' }}
            className={`rounded-2xl border-2 py-3 text-xs font-black ${
              selectedSeg === s.label ? 'bg-white/15 text-[#00E676]' : 'bg-[#111826] text-white'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2 rounded-2xl border border-white/10 bg-[#111826] p-3.5">
        <input
          type="number"
          value={stake}
          onChange={(e) => setStake(e.target.value)}
          className="w-28 rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-sm font-black"
        />
        <button
          onClick={spinWheel}
          disabled={spinning}
          className="flex-1 rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-3 text-xs font-black text-black"
        >
          {spinning ? 'SPINNING WHEEL...' : `SPIN WHEEL ON ${selectedSeg} (₹${stake})`}
        </button>
      </div>
    </div>
  );
}

// --- 3. JILI CANNON FISHING STUDIO ---
function CannonFishingStudio({ gameTitle, balance, setBalance, onRecordBet, onNeedDeposit, showToast }) {
  const [stake, setStake] = useState('100');
  const [fishes, setFishes] = useState([
    { id: 1, name: 'Neon Clownfish', mult: 1.5, icon: '🐟', top: '20%', left: '16%' },
    { id: 2, name: 'Golden Koi', mult: 3.0, icon: '🐠', top: '46%', left: '64%' },
    { id: 3, name: 'Mega Boss Shark', mult: 10.0, icon: '🦈', top: '68%', left: '26%' },
    { id: 4, name: 'Crystal Puffer', mult: 2.2, icon: '🐡', top: '30%', left: '74%' },
    { id: 5, name: 'Kraken Octopus', mult: 5.0, icon: '🐙', top: '62%', left: '68%' }
  ]);

  useEffect(() => {
    const t = setInterval(() => {
      setFishes((prev) =>
        prev.map((f) => ({
          ...f,
          top: `${14 + Math.floor(Math.random() * 64)}%`,
          left: `${10 + Math.floor(Math.random() * 72)}%`
        }))
      );
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const shootFish = (fish) => {
    const amt = Number(stake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      onNeedDeposit();
      return;
    }
    sfx.playBet();
    setBalance((b) => b - amt);
    if (Math.random() < 0.56) {
      const win = Math.round(amt * fish.mult);
      sfx.playWin();
      setBalance((b) => b + win);
      onRecordBet(`${gameTitle} (${fish.name})`, amt, `${fish.mult}x`, win, 'Won');
      showToast(`💥 Cannon Hit ${fish.name}! Won ₹${win} (${fish.mult}x)`);
    } else {
      onRecordBet(`${gameTitle} (${fish.name})`, amt, `${fish.mult}x`, 0, 'Lost');
      showToast(`${fish.name} dodged cannon! Fire again.`);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-between gap-4 p-4">
      <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-b from-[#073E61] via-[#041E33] to-[#020B14] shadow-2xl">
        <div className="absolute left-4 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-cyan-300">
          🎯 Tap any fish to fire Cannon (Bet: ₹{stake})
        </div>
        {fishes.map((fish) => (
          <button
            key={fish.id}
            onClick={() => shootFish(fish)}
            style={{ top: fish.top, left: fish.left }}
            className="absolute flex flex-col items-center transition-all duration-1000 hover:scale-125"
          >
            <span className="text-4xl drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">{fish.icon}</span>
            <span className="mt-0.5 rounded-full border border-[#00E676]/40 bg-black/80 px-2 py-0.5 text-[11px] font-black text-[#00E676]">
              {fish.mult}x
            </span>
          </button>
        ))}
        {/* Bottom Cannon Turret */}
        <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-t-2xl border border-[#D4AF37] bg-[#141D2E] px-5 py-1.5 text-xs font-black text-[#D4AF37]">
          🚀 TURRET ₹{stake}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#111826] p-3.5">
        <span className="text-xs font-black text-gray-400">CANNON POWER:</span>
        {['50', '100', '500', '1000'].map((v) => (
          <button
            key={v}
            onClick={() => {
              sfx.playTap();
              setStake(v);
            }}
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

// --- 4. PLINKO, TOWER, WINGO, MINES, DICE & HILO COMPACT STUDIOS ---
function GenericProStudio({ game, balance, setBalance, onRecordBet, onNeedDeposit, showToast }) {
  const [stake, setStake] = useState('100');
  const [mineGrid, setMineGrid] = useState([]);
  const [bombIdx, setBombIdx] = useState(4);
  const [towerFloor, setTowerFloor] = useState(0);
  const [towerOn, setTowerOn] = useState(false);

  const instantPlay = (label, mult, winChance = 0.52) => {
    const amt = Number(stake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      onNeedDeposit();
      return;
    }
    sfx.playBet();
    setBalance((b) => b - amt);
    if (Math.random() < winChance) {
      const win = Math.round(amt * mult);
      sfx.playWin();
      setBalance((b) => b + win);
      onRecordBet(`${game.title} (${label})`, amt, `${mult}x`, win, 'Won');
      showToast(`🎉 ${label} Hit ${mult}x! Won ₹${win}`);
    } else {
      sfx.playCrash();
      onRecordBet(`${game.title} (${label})`, amt, '0x', 0, 'Lost');
      showToast(`${label} missed this round. Try again!`);
    }
  };

  if (game.engine === 'mines') {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-4 p-4">
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
            <button
              key={cell}
              onClick={() => {
                const amt = Number(stake);
                if (mineGrid.length === 0) {
                  if (amt <= 0 || amt > balance) {
                    showToast('Insufficient balance! Pehle Deposit karein.');
                    onNeedDeposit();
                    return;
                  }
                  sfx.playBet();
                  setBalance((b) => b - amt);
                }
                if (mineGrid.includes(cell)) return;
                if (cell === bombIdx) {
                  sfx.playCrash();
                  onRecordBet(game.title, amt, '0x', 0, 'Lost');
                  setMineGrid([]);
                  setBombIdx(Math.floor(Math.random() * 9));
                  showToast('💥 Bomb Hit! Round Over.');
                } else {
                  sfx.playTap();
                  setMineGrid((p) => [...p, cell]);
                }
              }}
              className={`flex h-24 items-center justify-center rounded-2xl border text-3xl font-black transition ${
                mineGrid.includes(cell) ? 'border-[#00E676] bg-[#00E676]/20 text-[#00E676]' : 'border-white/10 bg-[#131C2E]'
              }`}
            >
              {mineGrid.includes(cell) ? '💎' : '?'}
            </button>
          ))}
        </div>
        <div className="flex gap-2 rounded-2xl border border-white/10 bg-[#111826] p-3">
          <input
            type="number"
            value={stake}
            onChange={(e) => setStake(e.target.value)}
            className="w-28 rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-sm font-black"
          />
          <button
            onClick={() => {
              if (mineGrid.length === 0) return;
              const mult = Number((1 + mineGrid.length * 0.45).toFixed(2));
              const win = Math.round(Number(stake) * mult);
              sfx.playWin();
              setBalance((b) => b + win);
              onRecordBet(game.title, Number(stake), `${mult}x`, win, 'Won');
              setMineGrid([]);
              setBombIdx(Math.floor(Math.random() * 9));
              showToast(`💎 Cashed out ₹${win}!`);
            }}
            className="flex-1 rounded-xl bg-[#00E676] py-3 text-xs font-black text-black"
          >
            CASHOUT WINNINGS
          </button>
        </div>
      </div>
    );
  }

  if (game.engine === 'tower') {
    const mults = [1.5, 2.2, 3.5, 6.0, 12.0];
    return (
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-4 p-4">
        <div className="space-y-2 rounded-3xl border border-amber-500/30 bg-[#0F1522] p-4">
          {[4, 3, 2, 1, 0].map((lvl) => (
            <div key={lvl} className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((door) => (
                <button
                  key={door}
                  disabled={!towerOn || towerFloor !== lvl}
                  onClick={() => {
                    if (door === Math.floor(Math.random() * 3)) {
                      sfx.playCrash();
                      setTowerOn(false);
                      onRecordBet(game.title, Number(stake), '0x', 0, 'Lost');
                      showToast('🔥 Trap Door! Climb Failed.');
                    } else {
                      sfx.playWin();
                      setTowerFloor((f) => f + 1);
                    }
                  }}
                  className={`rounded-xl py-3 text-xs font-black ${
                    towerFloor > lvl
                      ? 'border border-[#00E676]/50 bg-[#00E676]/25 text-[#00E676]'
                      : towerOn && towerFloor === lvl
                      ? 'border border-amber-400 bg-amber-500/25 text-amber-300'
                      : 'bg-[#172134] text-gray-500'
                  }`}
                >
                  {towerFloor > lvl ? '👑 SAFE' : `${mults[lvl]}x`}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="flex gap-2 rounded-2xl border border-white/10 bg-[#111826] p-3">
          <input
            type="number"
            value={stake}
            onChange={(e) => setStake(e.target.value)}
            disabled={towerOn}
            className="w-28 rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-sm font-black"
          />
          {!towerOn ? (
            <button
              onClick={() => {
                const amt = Number(stake);
                if (amt <= 0 || amt > balance) {
                  showToast('Insufficient Balance! Pehle Deposit karein.');
                  onNeedDeposit();
                  return;
                }
                sfx.playBet();
                setBalance((b) => b - amt);
                setTowerFloor(0);
                setTowerOn(true);
              }}
              className="flex-1 rounded-xl bg-[#00E676] py-3 text-xs font-black text-black"
            >
              START TOWER CLIMB
            </button>
          ) : (
            <button
              onClick={() => {
                if (towerFloor === 0) return;
                const mult = mults[Math.min(towerFloor - 1, mults.length - 1)];
                const win = Math.round(Number(stake) * mult);
                sfx.playWin();
                setBalance((b) => b + win);
                setTowerOn(false);
                onRecordBet(game.title, Number(stake), `${mult}x`, win, 'Won');
                showToast(`👑 Tower Cashed Out ₹${win}!`);
              }}
              className="flex-1 rounded-xl bg-[#D4AF37] py-3 text-xs font-black text-black"
            >
              CASHOUT {towerFloor > 0 ? `₹${Math.round(Number(stake) * mults[Math.min(towerFloor - 1, 4)])}` : 'PICK DOOR'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // Plinko, WinGo, Dice & Cards Interactive Board
  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-4 p-4 text-center">
      <div className="rounded-3xl border border-white/15 bg-[#0F1624] p-6 shadow-2xl">
        <p className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">{game.provider} • LIVE ENGINE</p>
        <h2 className="mt-1 text-2xl font-black text-white">{game.title}</h2>
        <p className="mt-1 text-xs text-gray-400">Select your outcome below for instant real-time settlement</p>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {game.engine === 'wingo' && (
            <>
              <button onClick={() => instantPlay('GREEN', 2.0, 0.48)} className="rounded-2xl bg-emerald-500 py-4 text-xs font-black text-black">
                GREEN (2x)
              </button>
              <button onClick={() => instantPlay('VIOLET', 4.5, 0.24)} className="rounded-2xl bg-purple-600 py-4 text-xs font-black text-white">
                VIOLET (4.5x)
              </button>
              <button onClick={() => instantPlay('RED', 2.0, 0.48)} className="rounded-2xl bg-rose-500 py-4 text-xs font-black text-white">
                RED (2x)
              </button>
            </>
          )}
          {game.engine === 'plinko' && (
            <>
              <button onClick={() => instantPlay('LOW RISK', 1.5, 0.65)} className="rounded-2xl bg-cyan-400 py-4 text-xs font-black text-black">
                LOW (1.5x)
              </button>
              <button onClick={() => instantPlay('MEDIUM', 3.0, 0.35)} className="rounded-2xl bg-[#D4AF37] py-4 text-xs font-black text-black">
                MED (3x)
              </button>
              <button onClick={() => instantPlay('HIGH RISK', 10.0, 0.14)} className="rounded-2xl bg-[#FF2E4C] py-4 text-xs font-black text-white">
                HIGH (10x)
              </button>
            </>
          )}
          {(game.engine === 'dice' || game.engine === 'hilo') && (
            <>
              <button onClick={() => instantPlay('ANDAR / LOW', 1.95, 0.5)} className="rounded-2xl bg-[#D4AF37] py-4 text-xs font-black text-black">
                ANDAR / LOW (1.95x)
              </button>
              <button onClick={() => instantPlay('TIE / 7', 8.0, 0.15)} className="rounded-2xl bg-purple-600 py-4 text-xs font-black text-white">
                TIE / 7 (8x)
              </button>
              <button onClick={() => instantPlay('BAHAR / HIGH', 1.95, 0.5)} className="rounded-2xl bg-[#00E676] py-4 text-xs font-black text-black">
                BAHAR / HIGH (1.95x)
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#111826] p-3.5">
        <span className="text-xs font-black text-gray-400">STAKE:</span>
        {['100', '500', '1000', '5000'].map((v) => (
          <button
            key={v}
            onClick={() => {
              sfx.playTap();
              setStake(v);
            }}
            className={`flex-1 rounded-xl py-2.5 text-xs font-black ${
              stake === v ? 'bg-[#00E676] text-black' : 'bg-white/10 text-white'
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
  // Persistent LocalStorage State (So refresh does not wipe user data)
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('wz_user') || 'null'));
  const [balance, setBalance] = useState(() => Number(localStorage.getItem('wz_balance') || '0'));
  const [depositHistory, setDepositHistory] = useState(() => JSON.parse(localStorage.getItem('wz_deps') || '[]'));
  const [withdrawHistory, setWithdrawHistory] = useState(() => JSON.parse(localStorage.getItem('wz_wdrs') || '[]'));
  const [betHistory, setBetHistory] = useState(() => JSON.parse(localStorage.getItem('wz_bets') || '[]'));
  const [kycVerified, setKycVerified] = useState(() => localStorage.getItem('wz_kyc') === 'true');

  useEffect(() => localStorage.setItem('wz_user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('wz_balance', String(balance)), [balance]);
  useEffect(() => localStorage.setItem('wz_deps', JSON.stringify(depositHistory)), [depositHistory]);
  useEffect(() => localStorage.setItem('wz_wdrs', JSON.stringify(withdrawHistory)), [withdrawHistory]);
  useEffect(() => localStorage.setItem('wz_bets', JSON.stringify(betHistory)), [betHistory]);
  useEffect(() => localStorage.setItem('wz_kyc', String(kycVerified)), [kycVerified]);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState('register');
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPass, setFormPass] = useState('');
  const [kycPan, setKycPan] = useState('');

  const [muted, setMuted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('lobby');
  const [historyTab, setHistoryTab] = useState('deposits');
  const [providerFilter, setProviderFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeGame, setActiveGame] = useState(null);

  // Deposit Modal
  const [depositOpen, setDepositOpen] = useState(false);
  const [depositStep, setDepositStep] = useState(1);
  const [payMethod, setPayMethod] = useState('PhonePe');
  const [depositAmount, setDepositAmount] = useState('500');
  const [utrInput, setUtrInput] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Withdraw Modal
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [bankHolder, setBankHolder] = useState('');
  const [bankAcc, setBankAcc] = useState('');
  const [bankIfsc, setBankIfsc] = useState('');
  const [withdrawAmt, setWithdrawAmt] = useState('');

  // Secret Admin Panel (PIN: 7860)
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  // Sports Slip & Support Chat
  const [betSlip, setBetSlip] = useState(null);
  const [sportsStake, setSportsStake] = useState('500');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMsgs, setChatMsgs] = useState([
    { sender: 'bot', text: 'Hello! Welcome to WINZORA VIP Support. How can I assist you today?' }
  ]);

  const [toast, setToast] = useState('');
  const upiId = '9251063557@mbk';

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    sfx.muted = next;
    if (!next) sfx.playTap();
  };

  const totalWagered = betHistory.reduce((acc, b) => acc + b.stake, 0);
  const totalWon = betHistory.reduce((acc, b) => acc + (b.status === 'Won' ? b.win : 0), 0);
  const vipTier = totalWagered >= 50000 ? 'PLATINUM VIP' : totalWagered >= 10000 ? 'GOLD VIP' : totalWagered >= 2000 ? 'SILVER VIP' : 'BRONZE STARTER';
  const vipProgress = Math.min(100, Math.round(((totalWagered % 10000) / 10000) * 100));

  const handleAuth = (e) => {
    e.preventDefault();
    sfx.playTap();
    const cleanPhone = formPhone.replace(/\D/g, '');
    const cleanEmail = formEmail.trim();

    if (cleanPhone.length !== 10) {
      triggerToast('Kripya 10-digit ka valid Mobile Number daalein.');
      return;
    }
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      triggerToast('Kripya apna valid Email Address daalein.');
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
    sfx.playWin();
    setUser(newUser);
    setAuthModalOpen(false);
    triggerToast(`Welcome ${newUser.name}! VIP Account Ready.`);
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
    sfx.playWin();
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
    triggerToast(`₹${amt} Deposit submitted! Admin verification ke baad balance update hoga.`);
  };

  // Admin UTR Approve Action
  const handleAdminApproveDeposit = (depId) => {
    const target = depositHistory.find((d) => d.id === depId);
    if (!target || target.status === 'Approved') return;
    sfx.playWin();
    setBalance((b) => b + target.amount);
    setDepositHistory((prev) =>
      prev.map((d) => (d.id === depId ? { ...d, status: 'Approved' } : d))
    );
    triggerToast(`Admin Approved ₹${target.amount}! Wallet balance updated.`);
  };

  const handleOpenWithdraw = () => {
    sfx.playTap();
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
    sfx.playWin();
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
    sfx.playTap();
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
      reply = 'ID Verification ke liye VIP Profile section mein apna valid 10-character PAN number submit karein.';
    }

    setTimeout(() => {
      sfx.playTap();
      setChatMsgs((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 450);
  };

  const handlePlaceSportsBet = () => {
    const amt = Number(sportsStake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      triggerToast('Insufficient balance! Pehle Deposit karein.');
      setDepositOpen(true);
      return;
    }
    sfx.playBet();
    setBalance((b) => b - amt);
    recordBet(betSlip.match, amt, `${betSlip.odds}x`, Math.round(amt * betSlip.odds), 'Active');
    triggerToast(`Sports Bet Placed: ₹${amt} @ ${betSlip.odds}x`);
    setBetSlip(null);
  };

  // Filtered Games by Provider + Search Query
  const filteredGames = GAME_CATALOG.filter((g) => {
    const matchesProvider = providerFilter === 'All' || g.provider === providerFilter;
    const matchesSearch =
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProvider && matchesSearch;
  });

  const pendingDepositsCount = depositHistory.filter((d) => d.status !== 'Approved').length;

  return (
    <div
      onClick={() => sfx.init()}
      className="min-h-screen bg-[#060910] font-sans text-white antialiased selection:bg-[#00E676] selection:text-black"
    >
      {/* Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-16 z-50 flex w-[92%] max-w-md -translate-x-1/2 items-center gap-2 rounded-2xl border border-[#00E676] bg-[#0D1522]/95 px-4 py-3 text-xs font-bold text-[#00E676] shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* --- FULL-PAGE GAME STUDIO --- */}
      {activeGame ? (
        <div className="fixed inset-0 z-40 flex flex-col bg-[#060910]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0B121F] px-4 py-3">
            <button
              onClick={() => {
                sfx.playTap();
                setActiveGame(null);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#152033] px-3 py-2 text-xs font-black text-white hover:border-[#D4AF37]"
            >
              <ArrowLeft className="h-4 w-4 text-[#D4AF37]" /> Lobby
            </button>

            <div className="text-center">
              <h1 className="text-sm font-black tracking-wide text-[#D4AF37]">{activeGame.title}</h1>
              <p className="text-[10px] font-bold uppercase text-gray-400">{activeGame.provider} • LIVE</p>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={toggleSound} className="rounded-xl border border-white/10 bg-[#141D2B] p-2">
                {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-[#00E676]" />}
              </button>
              <div className="flex items-center overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#131B28]">
                <span className="px-3 py-1.5 text-xs font-black tabular-nums text-[#00E676]">
                  ₹{balance.toLocaleString('en-IN')}
                </span>
                <button
                  onClick={() => {
                    sfx.playTap();
                    setDepositStep(1);
                    setDepositOpen(true);
                  }}
                  className="bg-[#00E676] px-2.5 py-1.5 text-black"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col overflow-y-auto">
            {activeGame.engine === 'aviator' && (
              <AviatorTwinStudio
                gameTitle={activeGame.title}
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
            {activeGame.engine === 'wheel' && (
              <CrazyWheelStudio
                gameTitle={activeGame.title}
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
            {activeGame.engine === 'fishing' && (
              <CannonFishingStudio
                gameTitle={activeGame.title}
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
            {['plinko', 'mines', 'tower', 'wingo', 'dice', 'hilo'].includes(activeGame.engine) && (
              <GenericProStudio
                game={activeGame}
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
          </div>
        </div>
      ) : (
        <>
          {/* --- TOP HEADER --- */}
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A101A]/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2.5">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    sfx.playTap();
                    setDrawerOpen(true);
                  }}
                  className="rounded-xl border border-white/10 bg-[#141E2E] p-2 text-gray-200 hover:border-[#D4AF37]"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <div
                  onClick={() => {
                    sfx.playTap();
                    setActiveSection('lobby');
                  }}
                  className="flex cursor-pointer items-center gap-2"
                >
                  <img src="/assets/logo-icon.png" alt="W" className="h-8 w-8 rounded-lg object-contain" />
                  <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-6 object-contain sm:h-7" />
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Secret Admin Control Trigger */}
                <button
                  onClick={() => {
                    sfx.playTap();
                    setAdminModalOpen(true);
                  }}
                  title="Admin UTR Control Room"
                  className="relative rounded-xl border border-white/10 bg-[#141E2E] p-2 text-[#D4AF37] hover:border-[#D4AF37]"
                >
                  <ShieldAlert className="h-4 w-4" />
                  {pendingDepositsCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF2E4C] text-[9px] font-black text-white">
                      {pendingDepositsCount}
                    </span>
                  )}
                </button>

                <button onClick={toggleSound} className="rounded-xl border border-white/10 bg-[#141E2E] p-2">
                  {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-[#00E676]" />}
                </button>

                <div className="flex items-center overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#131B28]">
                  <div className="px-2.5 py-1.5 text-xs font-black tabular-nums text-[#00E676]">
                    ₹{balance.toLocaleString('en-IN')}
                  </div>
                  <button
                    onClick={() => {
                      sfx.playTap();
                      setDepositStep(1);
                      setDepositOpen(true);
                    }}
                    className="flex items-center bg-gradient-to-r from-[#00E676] to-emerald-500 px-2.5 py-1.5 text-black"
                  >
                    <Plus className="h-4 w-4 stroke-[3]" />
                  </button>
                </div>

                {!user ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        sfx.playTap();
                        setAuthTab('login');
                        setAuthModalOpen(true);
                      }}
                      className="rounded-xl border border-white/15 bg-[#141D2B] px-2.5 py-1.5 text-xs font-bold text-white"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => {
                        sfx.playTap();
                        setAuthTab('register');
                        setAuthModalOpen(true);
                      }}
                      className="rounded-xl bg-[#D4AF37] px-2.5 py-1.5 text-xs font-black text-black"
                    >
                      Join
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playTap();
                      setActiveSection('profile');
                    }}
                    className="flex items-center gap-1 rounded-xl border border-[#D4AF37]/40 bg-[#141D2B] px-2.5 py-1.5 text-xs font-bold text-[#D4AF37]"
                  >
                    <Crown className="h-3.5 w-3.5" />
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

                  <div className="rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#172236] to-[#0E1522] p-3.5">
                    {user ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-white">{user.name}</span>
                          <span className="rounded bg-[#D4AF37]/20 px-1.5 py-0.5 text-[10px] font-black text-[#D4AF37]">
                            {vipTier}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-300">+91 {user.phone}</p>
                        <p className="truncate text-[11px] text-gray-400">{user.email}</p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-300">Guest Account</span>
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

                  <div className="space-y-1 text-xs font-bold">
                    {[
                      { id: 'lobby', label: 'All 32+ Casino & Crash Games', icon: Gamepad2 },
                      { id: 'profile', label: 'VIP Profile & ID Verification', icon: ShieldCheck },
                      { id: 'history', label: 'Deposit / Withdraw / Bet History', icon: History },
                      { id: 'bonus', label: 'VIP Bonuses & Cashback', icon: Gift }
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            sfx.playTap();
                            setActiveSection(item.id);
                            setDrawerOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 ${
                            activeSection === item.id ? 'bg-[#D4AF37] text-black' : 'text-gray-300 hover:bg-white/5'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4" /> {item.label}
                          </span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      );
                    })}

                    <button
                      onClick={() => {
                        sfx.playTap();
                        setDrawerOpen(false);
                        setAdminModalOpen(true);
                      }}
                      className="flex w-full items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-2.5 text-[#D4AF37]"
                    >
                      <span className="flex items-center gap-2.5">
                        <ShieldAlert className="h-4 w-4" /> Admin UTR Approval Panel
                      </span>
                      <span className="rounded bg-[#FF2E4C] px-1.5 py-0.5 text-[10px] text-white">{pendingDepositsCount}</span>
                    </button>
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
          <main className="mx-auto max-w-6xl space-y-5 px-3 py-4 pb-24">
            {/* VIP PROFILE HUB */}
            {activeSection === 'profile' && (
              <section className="space-y-4">
                {!user ? (
                  <div className="rounded-3xl border border-white/10 bg-[#0E1522] p-8 text-center">
                    <Crown className="mx-auto mb-2 h-10 w-10 text-[#D4AF37]" />
                    <h2 className="text-base font-black text-white">VIP Profile & KYC Dashboard</h2>
                    <p className="mt-1 mb-4 text-xs text-gray-400">Apna VIP rank, stats, aur KYC status dekhne ke liye Register ya Login karein.</p>
                    <button
                      onClick={() => setAuthModalOpen(true)}
                      className="rounded-xl bg-[#00E676] px-6 py-3 text-xs font-black text-black"
                    >
                      Register / Login Now
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#1B263B] via-[#101827] to-[#291E08] p-5 shadow-2xl">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/20 px-2.5 py-0.5 text-[10px] font-black text-[#D4AF37]">
                            <Crown className="h-3 w-3" /> {vipTier}
                          </span>
                          <h2 className="mt-2 text-xl font-black text-white">{user.name}</h2>
                          <p className="font-mono text-xs text-gray-400">UID: {user.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold uppercase text-gray-400">Wallet Balance</p>
                          <p className="text-2xl font-black tabular-nums text-[#00E676]">₹{balance.toLocaleString('en-IN')}</p>
                        </div>
                      </div>

                      <div className="mt-4 space-y-1.5">
                        <div className="flex justify-between text-[11px] font-bold">
                          <span className="text-gray-300">VIP Level Progress</span>
                          <span className="text-[#D4AF37]">{vipProgress}% to Next Tier</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-black/50">
                          <div
                            style={{ width: `${Math.max(8, vipProgress)}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#00E676]"
                          />
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-black/35 p-3 text-center">
                        <div>
                          <p className="text-[10px] font-bold text-gray-400">TOTAL BETS</p>
                          <p className="text-sm font-black tabular-nums text-white">{betHistory.length}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-gray-400">WAGERED</p>
                          <p className="text-sm font-black tabular-nums text-[#D4AF37]">₹{totalWagered}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-gray-400">TOTAL WON</p>
                          <p className="text-sm font-black tabular-nums text-[#00E676]">₹{totalWon}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2.5 rounded-3xl border border-white/10 bg-[#0E1522] p-5 text-xs">
                        <h3 className="mb-2 text-sm font-black text-white">Account Security & Contact</h3>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-gray-400">Registered Phone</span>
                          <span className="font-bold text-white">+91 {user.phone}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-gray-400">Verified Email</span>
                          <span className="font-bold text-white">{user.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Account Currency</span>
                          <span className="font-black text-[#00E676]">INR (₹)</span>
                        </div>
                      </div>

                      <div className="space-y-3 rounded-3xl border border-[#D4AF37]/30 bg-[#0E1522] p-5">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-[#D4AF37]">ID Verification (KYC)</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                              kycVerified ? 'bg-[#00E676]/20 text-[#00E676]' : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {kycVerified ? 'VERIFIED ✓' : 'REQUIRED'}
                          </span>
                        </div>
                        <input
                          type="text"
                          placeholder="Enter 10-Digit PAN (e.g. ABCDE1234F)"
                          value={kycPan}
                          onChange={(e) => setKycPan(e.target.value.toUpperCase())}
                          disabled={kycVerified}
                          className="w-full rounded-xl border border-white/15 bg-[#070B12] px-3.5 py-2.5 text-xs uppercase"
                        />
                        <button
                          onClick={() => {
                            if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(kycPan.trim())) {
                              triggerToast('Valid 10-character PAN number daalein (e.g. ABCDE1234F).');
                              return;
                            }
                            sfx.playWin();
                            setKycVerified(true);
                            triggerToast('KYC Identity Verified Successfully!');
                          }}
                          className="w-full rounded-xl bg-[#D4AF37] py-2.5 text-xs font-black text-black"
                        >
                          {kycVerified ? 'Identity Verified ✓' : 'Complete PAN Verification'}
                        </button>
                      </div>
                    </div>
                  </>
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
                      onClick={() => {
                        sfx.playTap();
                        setHistoryTab(t.id);
                      }}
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
                          <span
                            className={`rounded px-2 py-1 text-[10px] font-bold ${
                              d.status === 'Approved' ? 'bg-[#00E676]/20 text-[#00E676]' : 'bg-amber-500/20 text-amber-300'
                            }`}
                          >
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
                          <span className={`font-black tabular-nums ${b.status === 'Won' ? 'text-[#00E676]' : 'text-rose-400'}`}>
                            {b.status === 'Won' ? `+₹${b.win}` : b.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </section>
            )}

            {/* MAIN CROREBET LOBBY */}
            {(activeSection === 'lobby' || activeSection === 'bonus') && (
              <>
                <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#111B2E] via-[#0D1A18] to-[#241A08] p-5 shadow-xl">
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/20 px-3 py-1 text-[10px] font-black text-[#D4AF37]">
                        <Crown className="h-3 w-3" /> WINZORA OFFICIAL EXCHANGE
                      </span>
                      <h1 className="text-2xl font-black leading-tight sm:text-4xl">
                        200% Welcome Bonus up to <span className="text-[#00E676]">₹50,000</span>
                      </h1>
                      <p className="text-xs text-gray-300">
                        Spribe • Evolution • Jili • Pragmatic Play • Instant UPI QR & Bank Payouts
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          onClick={() => {
                            sfx.playTap();
                            setDepositStep(1);
                            setDepositOpen(true);
                          }}
                          className="rounded-xl bg-[#00E676] px-4 py-2.5 text-xs font-black text-black shadow-lg"
                        >
                          + Deposit Now
                        </button>
                        <button
                          onClick={() => {
                            sfx.playTap();
                            setActiveGame(GAME_CATALOG[0]);
                          }}
                          className="rounded-xl border border-[#FF2E4C]/50 bg-[#FF2E4C]/15 px-4 py-2.5 text-xs font-black text-[#FF2E4C]"
                        >
                          ✈️ Play Aviator Live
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

                {/* Live Search Bar + Provider Filter Pills */}
                <div className="space-y-2.5">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search 32+ games (Aviator, Crazy Time, Mega Fishing, Plinko, WinGo)..."
                      className="w-full rounded-2xl border border-white/10 bg-[#0F1624] py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {['All', 'Spribe', 'Evolution', 'Jili', 'Pragmatic', 'Winzora'].map((prov) => (
                      <button
                        key={prov}
                        onClick={() => {
                          sfx.playTap();
                          setProviderFilter(prov);
                        }}
                        className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-black transition ${
                          providerFilter === prov
                            ? 'bg-[#D4AF37] text-black'
                            : 'border border-white/10 bg-[#101724] text-gray-300'
                        }`}
                      >
                        {prov}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 32+ SEARCHABLE GAMES GRID */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-base font-black">
                      <Flame className="h-5 w-5 text-[#FF2E4C]" /> CASINO & CRASH LOBBY ({filteredGames.length})
                    </h2>
                    <span className="text-[11px] font-bold text-[#00E676]">Full-Screen Live Engines</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {filteredGames.map((game) => (
                      <div
                        key={game.id}
                        onClick={() => {
                          sfx.playTap();
                          setActiveGame(game);
                        }}
                        className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b ${game.color} shadow-xl transition hover:-translate-y-1 hover:border-[#00E676]`}
                      >
                        <div className="relative h-32 w-full overflow-hidden">
                          <GameCardArtwork engine={game.engine} accent={game.accent} />
                          <div className="absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between">
                            <span
                              style={{ backgroundColor: game.accent }}
                              className="rounded-full px-2 py-0.5 text-[9px] font-black text-black shadow"
                            >
                              {game.badge}
                            </span>
                            <span className="flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-bold text-gray-200">
                              <Users className="h-2.5 w-2.5 text-[#00E676]" /> {game.players}
                            </span>
                          </div>
                        </div>

                        <div className="p-3 pt-0">
                          <h3 className="truncate text-sm font-black text-white">{game.title}</h3>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{game.provider}</p>
                          <button className="mt-2.5 w-full rounded-xl bg-white/10 py-2 text-[11px] font-black text-white transition group-hover:bg-[#00E676] group-hover:text-black">
                            PLAY NOW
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
                    <span className="text-[11px] font-bold text-[#00E676]">Instant Odds</span>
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
                            onClick={() => {
                              sfx.playTap();
                              setBetSlip({ match: m.match, pick: m.t1, odds: m.o1 });
                            }}
                            className="flex items-center justify-between rounded-xl bg-[#162133] px-3 py-2 text-xs font-black hover:ring-1 hover:ring-[#00E676]"
                          >
                            <span className="text-gray-400">{m.t1}</span>
                            <span className="tabular-nums text-[#00E676]">{m.o1}</span>
                          </button>
                          <button
                            onClick={() => {
                              sfx.playTap();
                              setBetSlip({ match: m.match, pick: m.t2, odds: m.o2 });
                            }}
                            className="flex items-center justify-between rounded-xl bg-[#162133] px-3 py-2 text-xs font-black hover:ring-1 hover:ring-[#00E676]"
                          >
                            <span className="text-gray-400">{m.t2}</span>
                            <span className="tabular-nums text-[#00E676]">{m.o2}</span>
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

          {/* --- BOTTOM NAVIGATION DOCK --- */}
          <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 bg-[#0B111C]/95 px-2 py-1.5 backdrop-blur-md">
            <div className="mx-auto flex max-w-md items-center justify-around">
              {[
                { id: 'lobby', label: 'Casino', icon: Gamepad2 },
                { id: 'crash', label: 'Aviator', icon: Flame, action: () => setActiveGame(GAME_CATALOG[0]) },
                {
                  id: 'deposit',
                  label: 'Deposit',
                  icon: Plus,
                  highlight: true,
                  action: () => {
                    setDepositStep(1);
                    setDepositOpen(true);
                  }
                },
                { id: 'history', label: 'History', icon: History },
                { id: 'profile', label: 'VIP Profile', icon: Crown }
              ].map((nav) => {
                const Icon = nav.icon;
                const isActive = activeSection === nav.id;
                return (
                  <button
                    key={nav.id}
                    onClick={() => {
                      sfx.playTap();
                      if (nav.action) nav.action();
                      else setActiveSection(nav.id);
                    }}
                    className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[10px] font-black transition ${
                      nav.highlight
                        ? '-mt-5 rounded-2xl bg-gradient-to-r from-[#00E676] to-emerald-500 p-3 text-black shadow-lg'
                        : isActive
                        ? 'text-[#D4AF37]'
                        : 'text-gray-400'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {!nav.highlight && <span>{nav.label}</span>}
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* --- SECRET ADMIN CONTROL ROOM MODAL (PIN: 7860) --- */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-[#D4AF37]/50 bg-[#0D1422] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="flex items-center gap-2 text-base font-black text-[#D4AF37]">
                <ShieldAlert className="h-5 w-5" /> WINZORA ADMIN CONTROL PANEL
              </h3>
              <button
                onClick={() => {
                  sfx.playTap();
                  setAdminModalOpen(false);
                }}
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {!adminUnlocked ? (
              <div className="space-y-3 text-center">
                <p className="text-xs text-gray-400">Enter 4-Digit Admin Security PIN (Default: 7860)</p>
                <input
                  type="password"
                  maxLength={4}
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="••••"
                  className="mx-auto block w-40 rounded-xl border border-white/15 bg-[#070B12] px-4 py-3 text-center text-lg font-black tracking-[0.5em]"
                />
                <button
                  onClick={() => {
                    if (adminPinInput === '7860') {
                      sfx.playWin();
                      setAdminUnlocked(true);
                    } else {
                      sfx.playCrash();
                      triggerToast('Wrong Admin PIN!');
                    }
                  }}
                  className="w-full rounded-xl bg-[#D4AF37] py-3 text-xs font-black text-black"
                >
                  UNLOCK ADMIN DASHBOARD
                </button>
              </div>
            ) : (
              <div className="max-h-[65vh] space-y-4 overflow-y-auto text-xs">
                <div className="flex items-center justify-between rounded-xl bg-[#070B12] p-3">
                  <span>Current Player Balance:</span>
                  <span className="text-base font-black text-[#00E676]">₹{balance}</span>
                </div>

                <div>
                  <p className="mb-2 font-black text-[#D4AF37]">DEPOSIT UTR REQUESTS ({depositHistory.length})</p>
                  {depositHistory.length === 0 ? (
                    <p className="text-gray-500">Koi deposit UTR request pending nahi hai.</p>
                  ) : (
                    <div className="space-y-2">
                      {depositHistory.map((d) => (
                        <div key={d.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#070B12] p-3">
                          <div>
                            <p className="font-black text-white">₹{d.amount} • {d.method}</p>
                            <p className="font-mono text-[11px] text-gray-400">UTR: {d.utr}</p>
                          </div>
                          {d.status === 'Approved' ? (
                            <span className="rounded bg-[#00E676]/20 px-2.5 py-1 text-[10px] font-black text-[#00E676]">
                              APPROVED ✓
                            </span>
                          ) : (
                            <button
                              onClick={() => handleAdminApproveDeposit(d.id)}
                              className="rounded-lg bg-[#00E676] px-3 py-1.5 text-[11px] font-black text-black"
                            >
                              Approve +₹{d.amount}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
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
                        onClick={() => {
                          sfx.playTap();
                          setPayMethod(m.name);
                        }}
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
                        onClick={() => {
                          sfx.playTap();
                          setDepositAmount(amt);
                        }}
                        className={`rounded-xl border py-2.5 text-xs font-black tabular-nums ${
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
                    sfx.playTap();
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
                      sfx.playTap();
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

      {/* --- REGISTRATION / LOGIN MODAL --- */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#0D1422] shadow-2xl">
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

      {/* --- FLOATING SUPPORT CHAT --- */}
      <div className="fixed bottom-16 right-4 z-40">
        {chatOpen ? (
          <div className="flex h-[420px] w-[340px] max-w-[92vw] flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#0D1420] shadow-2xl">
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
            onClick={() => {
              sfx.playTap();
              setChatOpen(true);
            }}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-500 px-4 py-2.5 text-xs font-black text-black shadow-2xl transition hover:scale-105"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Support</span>
          </button>
        )}
      </div>
    </div>
  );
}
