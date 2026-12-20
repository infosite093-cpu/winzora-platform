import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Plus,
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
  Building2,
  ChevronDown,
  Settings,
  RefreshCw
} from 'lucide-react';

// --- LIVE SUPABASE CLOUD CONFIGURATION ---
const SUPABASE_URL = 'https://fegsexqsrkcxsfcysioz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_F--xZqiiIJBYf6--j6E4Xw_i8X1JXEg';

async function sbFetch(path, options = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(options.headers || {})
    }
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || 'Supabase request failed');
  }
  const text = await res.text();
  return text ? JSON.parse(text) : [];
}

// --- COMPLETE INDIAN BANKS LIST ---
const INDIAN_BANKS = [
  { code: 'SBIN', name: 'State Bank of India (SBI)' },
  { code: 'HDFC', name: 'HDFC Bank Ltd' },
  { code: 'ICIC', name: 'ICICI Bank Ltd' },
  { code: 'PUNB', name: 'Punjab National Bank (PNB)' },
  { code: 'BARB', name: 'Bank of Baroda (BOB)' },
  { code: 'UTIB', name: 'Axis Bank Ltd' },
  { code: 'CNRB', name: 'Canara Bank' },
  { code: 'UBIN', name: 'Union Bank of India' },
  { code: 'KKBK', name: 'Kotak Mahindra Bank' },
  { code: 'INDB', name: 'IndusInd Bank' },
  { code: 'YESB', name: 'Yes Bank Ltd' },
  { code: 'IDFB', name: 'IDFC First Bank' },
  { code: 'IDIB', name: 'Indian Bank' },
  { code: 'BKID', name: 'Bank of India (BOI)' },
  { code: 'CBIN', name: 'Central Bank of India' },
  { code: 'IOBA', name: 'Indian Overseas Bank (IOB)' },
  { code: 'UCBA', name: 'UCO Bank' },
  { code: 'MAHB', name: 'Bank of Maharashtra' },
  { code: 'PSIB', name: 'Punjab & Sind Bank' },
  { code: 'FDRL', name: 'Federal Bank' },
  { code: 'SIBL', name: 'South Indian Bank' },
  { code: 'RATN', name: 'RBL Bank' },
  { code: 'KARB', name: 'Karnataka Bank' },
  { code: 'KVBL', name: 'Karur Vysya Bank' },
  { code: 'CIUB', name: 'City Union Bank' },
  { code: 'DCBL', name: 'DCB Bank' },
  { code: 'JAKA', name: 'Jammu & Kashmir Bank' },
  { code: 'TMBL', name: 'Tamilnad Mercantile Bank' },
  { code: 'CSBK', name: 'CSB Bank' },
  { code: 'AUBL', name: 'AU Small Finance Bank' },
  { code: 'BDBL', name: 'Bandhan Bank' },
  { code: 'ESFB', name: 'Equitas Small Finance Bank' },
  { code: 'UJVN', name: 'Ujjivan Small Finance Bank' },
  { code: 'JSFB', name: 'Jana Small Finance Bank' },
  { code: 'PYTM', name: 'Paytm Payments Bank' },
  { code: 'AIRP', name: 'Airtel Payments Bank' },
  { code: 'JIOP', name: 'Jio Payments Bank' },
  { code: 'IPOS', name: 'India Post Payments Bank (IPPB)' },
  { code: 'FINO', name: 'Fino Payments Bank' },
  { code: 'NSPB', name: 'NSDL Payments Bank' }
];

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

// --- LIVE ANIMATED CASINO PARTICLE BACKGROUND ---
function LiveAmbientBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -left-24 -top-24 h-96 w-96 animate-pulse rounded-full bg-[#D4AF37]/10 blur-[110px]" />
      <div className="absolute right-0 top-1/3 h-96 w-96 animate-pulse rounded-full bg-[#00E676]/10 blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 h-80 w-80 animate-pulse rounded-full bg-[#FF2E4C]/10 blur-[110px]" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      />
    </div>
  );
}

// --- UNIQUE DISTINCT ARTWORK FOR EVERY SINGLE GAME ---
function UniqueGameLogo({ id, accent }) {
  switch (id) {
    case 'aviator':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <path d="M12 126 Q135 114 226 28 L226 126 Z" fill="#FF2E4C" fillOpacity="0.24" />
          <path d="M12 126 Q135 114 226 28" fill="none" stroke="#FF2E4C" strokeWidth="4.5" strokeLinecap="round" />
          <g transform="translate(188, 8) rotate(-20)">
            <path d="M8 28 L52 16 L70 22 L49 31 L36 44 L28 42 L35 31 L14 34 L8 39 L4 36 L9 30 L3 25 Z" fill="#FF2E4C" stroke="#FFF" strokeWidth="1.5" />
          </g>
          <text x="20" y="54" fill="#FFF" fontSize="24" fontWeight="900">100x</text>
        </svg>
      );
    case 'jetx':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <circle cx="215" cy="35" r="45" fill="#6366F1" fillOpacity="0.25" />
          <g transform="translate(125, 22) rotate(35)">
            <path d="M24 0 C36 18 38 44 38 62 L10 62 C10 44 12 18 24 0 Z" fill="#818CF8" stroke="#E0E7FF" strokeWidth="2" />
            <polygon points="10,48 0,66 12,60" fill="#EC4899" />
            <polygon points="38,48 48,66 36,60" fill="#EC4899" />
            <circle cx="24" cy="28" r="6" fill="#0F172A" />
            <polygon points="16,62 24,84 32,62" fill="#F59E0B" />
          </g>
        </svg>
      );
    case 'spaceman':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <circle cx="65" cy="35" r="2" fill="#FFF" />
          <circle cx="220" cy="28" r="2.5" fill="#FFF" />
          <g transform="translate(112, 24)">
            <rect x="12" y="42" width="32" height="36" rx="12" fill="#E2E8F0" />
            <circle cx="28" cy="26" r="20" fill="#F8FAFC" stroke="#A855F7" strokeWidth="3" />
            <ellipse cx="28" cy="26" rx="13" ry="9" fill="#3B0764" />
            <circle cx="24" cy="23" r="3" fill="#38BDF8" />
          </g>
        </svg>
      );
    case 'cricketx':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <circle cx="185" cy="48" r="20" fill="#EF4444" stroke="#FCA5A5" strokeWidth="2" />
          <g transform="translate(86, 32) rotate(-32)">
            <rect x="10" y="0" width="8" height="26" rx="3" fill="#FBBF24" />
            <rect x="4" y="24" width="20" height="54" rx="4" fill="#D97706" stroke="#FEF08A" strokeWidth="1.5" />
          </g>
          <text x="20" y="46" fill="#34D399" fontSize="20" fontWeight="900">SIXER!</text>
        </svg>
      );
    case 'crazytime':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <g transform="translate(140, 72)">
            <circle r="48" fill="#1E1B4B" stroke="#FBBF24" strokeWidth="5" />
            <path d="M0,0 L0,-44 A44,44 0 0,1 42,-14 Z" fill="#EC4899" />
            <path d="M0,0 L42,-14 A44,44 0 0,1 26,35 Z" fill="#10B981" />
            <path d="M0,0 L26,35 A44,44 0 0,1 -26,35 Z" fill="#3B82F6" />
            <path d="M0,0 L-26,35 A44,44 0 0,1 -42,-14 Z" fill="#F59E0B" />
            <path d="M0,0 L-42,-14 A44,44 0 0,1 0,-44 Z" fill="#8B5CF6" />
            <circle r="13" fill="#090D16" stroke="#FBBF24" strokeWidth="3" />
          </g>
        </svg>
      );
    case 'roulette':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <g transform="translate(140, 72)">
            <circle r="48" fill="#271409" stroke="#D4AF37" strokeWidth="6" />
            <circle r="33" fill="none" stroke="#EF4444" strokeWidth="10" strokeDasharray="9 9" />
            <circle r="16" fill="#D4AF37" />
            <polygon points="-6,-54 6,-54 0,-42" fill="#FDE047" />
          </g>
        </svg>
      );
    case 'icefishing':
    case 'megafishing':
    case 'bombingfish':
    case 'jackpotfish':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <g transform="translate(92, 42)">
            <ellipse cx="48" cy="28" rx="40" ry="20" fill={accent} />
            <polygon points="84,28 110,10 104,28 110,46" fill="#F59E0B" />
            <circle cx="26" cy="23" r="4.5" fill="#090D16" />
          </g>
        </svg>
      );
    case 'plinko':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          {[0, 1, 2, 3].map((r) =>
            Array.from({ length: r + 3 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={140 - (r + 2) * 13 + c * 26} cy={28 + r * 20} r="3.5" fill="#E9D5FF" />
            ))
          )}
          <circle cx="152" cy="56" r="7" fill="#00E676" stroke="#FFF" strokeWidth="1.5" />
        </svg>
      );
    case 'mines':
    case 'jilimines':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <rect x="58" y="34" width="52" height="52" rx="12" fill="#0B2922" stroke="#00E676" strokeWidth="2" />
          <polygon points="84,44 98,60 84,76 70,60" fill="#00E676" />
          <rect x="122" y="34" width="52" height="52" rx="12" fill="#2A0D16" stroke="#FF2E4C" strokeWidth="2" />
          <circle cx="148" cy="62" r="12" fill="#FF2E4C" />
          <rect x="186" y="34" width="52" height="52" rx="12" fill="#0B2922" stroke="#00E676" strokeWidth="2" />
          <polygon points="212,44 226,60 212,76 198,60" fill="#00E676" />
        </svg>
      );
    case 'wingo':
    case 'trxwingo':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <circle cx="84" cy="68" r="26" fill="#10B981" stroke="#A7F3D0" strokeWidth="2.5" />
          <circle cx="140" cy="68" r="26" fill="#8B5CF6" stroke="#DDD6FE" strokeWidth="2.5" />
          <circle cx="196" cy="68" r="26" fill="#EF4444" stroke="#FECACA" strokeWidth="2.5" />
          <text x="77" y="75" fill="#FFF" fontSize="18" fontWeight="900">1</text>
          <text x="133" y="75" fill="#FFF" fontSize="18" fontWeight="900">5</text>
          <text x="189" y="75" fill="#FFF" fontSize="18" fontWeight="900">8</text>
        </svg>
      );
    case 'teenpatti':
    case 'andarbahar':
    case 'dragontiger':
    case 'baccarat':
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <g transform="translate(88, 28) rotate(-14)">
            <rect width="46" height="68" rx="7" fill="#FFF" />
            <text x="8" y="22" fill="#E11D48" fontSize="15" fontWeight="900">A♥</text>
          </g>
          <g transform="translate(118, 22)">
            <rect width="46" height="68" rx="7" fill="#FFF" stroke="#D4AF37" strokeWidth="2" />
            <text x="8" y="22" fill="#111" fontSize="15" fontWeight="900">K♠</text>
          </g>
          <g transform="translate(148, 28) rotate(14)">
            <rect width="46" height="68" rx="7" fill="#FFF" />
            <text x="8" y="22" fill="#E11D48" fontSize="15" fontWeight="900">Q♦</text>
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 140" className="h-full w-full">
          <g transform="translate(96, 36) rotate(-12)">
            <rect width="48" height="48" rx="10" fill="#D4AF37" />
            <circle cx="16" cy="16" r="4" fill="#111" />
            <circle cx="32" cy="32" r="4" fill="#111" />
          </g>
          <g transform="translate(144, 42) rotate(14)">
            <rect width="48" height="48" rx="10" fill="#EF4444" />
            <circle cx="24" cy="24" r="4.5" fill="#FFF" />
          </g>
        </svg>
      );
  }
}

const GAME_CATALOG = [
  { id: 'aviator', title: 'Aviator', provider: 'Spribe', engine: 'aviator', badge: 'TOP #1', color: 'from-[#5B0A1B] to-[#0B0F18]', accent: '#FF2E4C', players: '9,420' },
  { id: 'jetx', title: 'JetX Rocket', provider: 'Spribe', engine: 'aviator', badge: '100x', color: 'from-[#1E1B4B] to-[#0B0F18]', accent: '#818CF8', players: '5,110' },
  { id: 'spaceman', title: 'Spaceman Live', provider: 'Pragmatic', engine: 'aviator', badge: 'LIVE', color: 'from-[#3B0764] to-[#0B0F18]', accent: '#C084FC', players: '4,890' },
  { id: 'cricketx', title: 'Cricket X Sixer', provider: 'Jili', engine: 'aviator', badge: 'IPL', color: 'from-[#064E3B] to-[#0B0F18]', accent: '#34D399', players: '6,120' },

  { id: 'crazytime', title: 'Crazy Time Wheel', provider: 'Evolution', engine: 'wheel', badge: '25x BONUS', color: 'from-[#581C87] to-[#0B0F18]', accent: '#E879F9', players: '8,750' },
  { id: 'roulette', title: 'Lightning Roulette', provider: 'Evolution', engine: 'wheel', badge: 'LIVE HD', color: 'from-[#78350F] to-[#0B0F18]', accent: '#F59E0B', players: '7,210' },
  { id: 'funkytime', title: 'Funky Time Spin', provider: 'Evolution', engine: 'wheel', badge: 'POPULAR', color: 'from-[#831843] to-[#0B0F18]', accent: '#F472B6', players: '4,430' },
  { id: 'megawheel', title: 'Mega Wheel 500', provider: 'Pragmatic', engine: 'wheel', badge: 'VIP', color: 'from-[#1E3A8A] to-[#0B0F18]', accent: '#60A5FA', players: '3,890' },

  { id: 'icefishing', title: 'Ice Fishing Live', provider: 'Jili', engine: 'fishing', badge: 'HOT', color: 'from-[#075985] to-[#0B0F18]', accent: '#38BDF8', players: '6,340' },
  { id: 'megafishing', title: 'Mega Fishing', provider: 'Jili', engine: 'fishing', badge: '10x BOSS', color: 'from-[#0E7490] to-[#0B0F18]', accent: '#22D3EE', players: '5,870' },
  { id: 'bombingfish', title: 'Bombing Fishing', provider: 'Jili', engine: 'fishing', badge: 'ARCADE', color: 'from-[#1D4ED8] to-[#0B0F18]', accent: '#93C5FD', players: '4,510' },
  { id: 'jackpotfish', title: 'Jackpot Fishing', provider: 'Jili', engine: 'fishing', badge: 'JACKPOT', color: 'from-[#0F766E] to-[#0B0F18]', accent: '#5EEAD4', players: '4,990' },

  { id: 'plinko', title: 'Plinko X', provider: 'Winzora', engine: 'plinko', badge: '10x DROP', color: 'from-[#4C1D95] to-[#0B0F18]', accent: '#A78BFA', players: '5,620' },
  { id: 'mines', title: 'Diamond Mines', provider: 'Winzora', engine: 'mines', badge: '24x MAX', color: 'from-[#064E3B] to-[#0B0F18]', accent: '#00E676', players: '5,290' },
  { id: 'tower', title: 'Dragon Tower', provider: 'Winzora', engine: 'tower', badge: 'CLIMB', color: 'from-[#7F1D1D] to-[#0B0F18]', accent: '#F87171', players: '4,110' },
  { id: 'jilimines', title: 'Mines Gold', provider: 'Jili', engine: 'mines', badge: 'INSTANT', color: 'from-[#713F12] to-[#0B0F18]', accent: '#FACC15', players: '4,670' },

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

const LIVE_NAMES = ['Rahul***', 'Vikram***', 'Aarav***', 'Sneha***', 'Karan***', 'Rohit***', 'Ananya***', 'Dev***'];

// --- 1. TWIN-BET + AUTO-CASHOUT AVIATOR STUDIO ---
function AviatorTwinStudio({ gameTitle, balance, updateCloudBalance, onRecordBet, onNeedDeposit, showToast }) {
  const canvasRef = useRef(null);
  const [multiplier, setMultiplier] = useState(1.0);
  const [phase, setPhase] = useState('waiting');
  const [countdown, setCountdown] = useState(4);
  const [historyPills, setHistoryPills] = useState([2.45, 1.18, 6.82, 1.94, 14.2, 1.52, 3.88, 2.11]);
  const [bet1, setBet1] = useState({ stake: '100', active: false, autoOn: false, autoAt: '2.00' });
  const [bet2, setBet2] = useState({ stake: '500', active: false, autoOn: true, autoAt: '1.50' });
  const [liveFeed, setLiveFeed] = useState([
    { user: 'Rahul***', stake: 1000, mult: '2.40x', win: 2400 },
    { user: 'Vikram***', stake: 500, mult: '1.85x', win: 925 },
    { user: 'Aarav***', stake: 2500, mult: '3.10x', win: 7750 }
  ]);

  const phaseRef = useRef(phase);
  const multRef = useRef(multiplier);
  phaseRef.current = phase;
  multRef.current = multiplier;

  useEffect(() => {
    if (phase !== 'flying') return;
    if (bet1.active && bet1.autoOn && multiplier >= Number(bet1.autoAt)) cashoutSlot(1, multiplier);
    if (bet2.active && bet2.autoOn && multiplier >= Number(bet2.autoAt)) cashoutSlot(2, multiplier);
  }, [multiplier, phase]);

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

          if (Math.random() < 0.2) {
            const rndUser = LIVE_NAMES[Math.floor(Math.random() * LIVE_NAMES.length)];
            const rndStake = [100, 200, 500, 1000, 2000][Math.floor(Math.random() * 5)];
            setLiveFeed((f) => [
              { user: rndUser, stake: rndStake, mult: `${next.toFixed(2)}x`, win: Math.round(rndStake * next) },
              ...f.slice(0, 5)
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
    updateCloudBalance(balance - amt);
    setSlot((s) => ({ ...s, active: true }));
    showToast(`Bet ${slotNum} Placed: ₹${amt}`);
  };

  const cashoutSlot = (slotNum, atMult = multiplier) => {
    const slot = slotNum === 1 ? bet1 : bet2;
    const setSlot = slotNum === 1 ? setBet1 : setBet2;
    if (!slot.active || phase !== 'flying') return;
    const winAmt = Math.round(Number(slot.stake) * atMult);
    sfx.playWin();
    updateCloudBalance(balance + winAmt);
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
          Auto @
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

      <div className="grid gap-2.5 md:grid-cols-2">
        {renderBetBox(1, bet1, setBet1)}
        {renderBetBox(2, bet2, setBet2)}
      </div>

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
function CrazyWheelStudio({ gameTitle, balance, updateCloudBalance, onRecordBet, onNeedDeposit, showToast }) {
  const [stake, setStake] = useState('100');
  const [selectedSeg, setSelectedSeg] = useState('2x');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const segments = [
    { label: '1x', mult: 1.5 },
    { label: '2x', mult: 2.0 },
    { label: '5x', mult: 5.0 },
    { label: '10x', mult: 10.0 },
    { label: 'CRAZY 25x', mult: 25.0 }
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
    const afterBet = balance - amt;
    updateCloudBalance(afterBet);
    setSpinning(true);

    const winIdx = Math.random() < 0.45 ? segments.findIndex((s) => s.label === selectedSeg) : Math.floor(Math.random() * segments.length);
    const landed = segments[winIdx];
    setRotation((r) => r + 1440 + winIdx * 72);

    setTimeout(() => {
      setSpinning(false);
      if (landed.label === selectedSeg) {
        const win = Math.round(amt * landed.mult);
        sfx.playWin();
        updateCloudBalance(afterBet + win);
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
        <div className="z-10 -mb-3 text-2xl">🔻</div>
        <div
          style={{ transform: `rotate(${rotation}deg)`, transition: 'transform 2.8s cubic-bezier(0.15, 0.85, 0.25, 1)' }}
          className="flex h-56 w-56 items-center justify-center rounded-full border-8 border-[#D4AF37] bg-[conic-gradient(#3B82F6_0deg_72deg,#10B981_72deg_144deg,#F59E0B_144deg_216deg,#EC4899_216deg_288deg,#8B5CF6_288deg_360deg)] shadow-[0_0_40px_rgba(212,175,55,0.4)]"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#D4AF37] bg-[#0B0F18] text-xs font-black text-[#D4AF37]">
            WINZORA
          </div>
        </div>
      </div>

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
function CannonFishingStudio({ gameTitle, balance, updateCloudBalance, onRecordBet, onNeedDeposit, showToast }) {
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
    const afterBet = balance - amt;
    if (Math.random() < 0.56) {
      const win = Math.round(amt * fish.mult);
      sfx.playWin();
      updateCloudBalance(afterBet + win);
      onRecordBet(`${gameTitle} (${fish.name})`, amt, `${fish.mult}x`, win, 'Won');
      showToast(`💥 Cannon Hit ${fish.name}! Won ₹${win} (${fish.mult}x)`);
    } else {
      updateCloudBalance(afterBet);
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
function GenericProStudio({ game, balance, updateCloudBalance, onRecordBet, onNeedDeposit, showToast }) {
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
    const afterBet = balance - amt;
    if (Math.random() < winChance) {
      const win = Math.round(amt * mult);
      sfx.playWin();
      updateCloudBalance(afterBet + win);
      onRecordBet(`${game.title} (${label})`, amt, `${mult}x`, win, 'Won');
      showToast(`🎉 ${label} Hit ${mult}x! Won ₹${win}`);
    } else {
      sfx.playCrash();
      updateCloudBalance(afterBet);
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
                  updateCloudBalance(balance - amt);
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
              updateCloudBalance(balance + win);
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
                updateCloudBalance(balance - amt);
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
                updateCloudBalance(balance + win);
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

// --- MAIN WINZORA APPLICATION (CLOUD-SYNCED WITH SUPABASE) ---
export default function App() {
  // Dynamic Cloud App Settings (Editable directly from Owner Admin Vault without touching code)
  const [appSettings, setAppSettings] = useState({
    upi_id: '9251063557@mbk',
    bonus_percent: 200,
    min_deposit: 100,
    min_withdraw: 500,
    announcement_text: '🔥 WINZORA VIP: Instant UPI Deposits & Fast Bank Payouts 24/7!'
  });

  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('wz_user') || 'null'));
  const [balance, setBalance] = useState(() => Number(localStorage.getItem('wz_balance') || '0'));
  const [kycVerified, setKycVerified] = useState(() => localStorage.getItem('wz_kyc') === 'true');
  const [betHistory, setBetHistory] = useState(() => JSON.parse(localStorage.getItem('wz_bets') || '[]'));

  // Cloud Transactions (Shared across all devices via Supabase)
  const [cloudTransactions, setCloudTransactions] = useState([]);
  const [cloudUsers, setCloudUsers] = useState([]);
  const [syncing, setSyncing] = useState(false);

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

  // Bank Withdraw Modal
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [selectedBank, setSelectedBank] = useState(INDIAN_BANKS[0]);
  const [bankDropdownOpen, setBankDropdownOpen] = useState(false);
  const [bankSearch, setBankSearch] = useState('');
  const [bankHolder, setBankHolder] = useState('');
  const [bankAcc, setBankAcc] = useState('');
  const [bankIfsc, setBankIfsc] = useState('');
  const [withdrawAmt, setWithdrawAmt] = useState('');

  // Private Owner-Only Admin Panel
  const [adminModalOpen, setAdminModalOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('admin') === '1';
    }
    return false;
  });
  const [adminTab, setAdminTab] = useState('transactions'); // transactions | settings
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [logoTapCount, setLogoTapCount] = useState(0);

  // Sports & Chat
  const [betSlip, setBetSlip] = useState(null);
  const [sportsStake, setSportsStake] = useState('500');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMsgs, setChatMsgs] = useState([
    { sender: 'bot', text: 'Hello! Welcome to WINZORA VIP Support. How can I assist you today?' }
  ]);

  const [toast, setToast] = useState('');

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  // --- SYNC EVERYTHING WITH SUPABASE CLOUD ---
  const syncCloudData = async () => {
    try {
      setSyncing(true);
      const [settingsRows, txRows, userRows] = await Promise.all([
        sbFetch('app_settings?id=eq.1'),
        sbFetch('wz_transactions?order=created_at.desc'),
        sbFetch('wz_users?order=created_at.desc')
      ]);

      if (settingsRows && settingsRows.length > 0) {
        setAppSettings(settingsRows[0]);
      }
      if (txRows) setCloudTransactions(txRows);
      if (userRows) {
        setCloudUsers(userRows);
        if (user) {
          const freshMe = userRows.find((u) => u.id === user.id || u.phone === user.phone);
          if (freshMe) {
            setBalance(Number(freshMe.balance || 0));
            setKycVerified(Boolean(freshMe.kyc_verified));
            localStorage.setItem('wz_balance', String(freshMe.balance || 0));
          }
        }
      }
    } catch (_) {
      // Fallback silently to local cache if offline
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    syncCloudData();
    const poll = setInterval(syncCloudData, 12000);
    return () => clearInterval(poll);
  }, [user?.id]);

  useEffect(() => localStorage.setItem('wz_user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('wz_balance', String(balance)), [balance]);
  useEffect(() => localStorage.setItem('wz_bets', JSON.stringify(betHistory)), [betHistory]);
  useEffect(() => localStorage.setItem('wz_kyc', String(kycVerified)), [kycVerified]);

  const updateCloudBalance = async (newBal) => {
    const safeBal = Math.max(0, Math.round(newBal));
    setBalance(safeBal);
    if (user?.id) {
      try {
        await sbFetch(`wz_users?id=eq.${user.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ balance: safeBal })
        });
      } catch (_) {}
    }
  };

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    sfx.muted = next;
    if (!next) sfx.playTap();
  };

  const handleLogoClick = () => {
    sfx.playTap();
    setActiveSection('lobby');
    const nextCount = logoTapCount + 1;
    if (nextCount >= 5) {
      setLogoTapCount(0);
      setAdminModalOpen(true);
    } else {
      setLogoTapCount(nextCount);
      setTimeout(() => setLogoTapCount(0), 2500);
    }
  };

  const totalWagered = betHistory.reduce((acc, b) => acc + b.stake, 0);
  const totalWon = betHistory.reduce((acc, b) => acc + (b.status === 'Won' ? b.win : 0), 0);
  const vipTier = totalWagered >= 50000 ? 'PLATINUM VIP' : totalWagered >= 10000 ? 'GOLD VIP' : totalWagered >= 2000 ? 'SILVER VIP' : 'BRONZE STARTER';
  const vipProgress = Math.min(100, Math.round(((totalWagered % 10000) / 10000) * 100));

  // Cloud Register / Login
  const handleAuth = async (e) => {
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

    try {
      const existing = await sbFetch(`wz_users?phone=eq.${cleanPhone}`);
      if (authTab === 'login') {
        if (!existing || existing.length === 0) {
          triggerToast('Is mobile number se koi account nahi mila. Pehle Registration karein.');
          return;
        }
        const found = existing[0];
        if (found.password !== formPass.trim()) {
          triggerToast('Galat Password! Dobara check karein.');
          return;
        }
        sfx.playWin();
        setUser({ id: found.id, name: found.name, phone: found.phone, email: found.email });
        setBalance(Number(found.balance || 0));
        setKycVerified(Boolean(found.kyc_verified));
        setAuthModalOpen(false);
        triggerToast(`Welcome back ${found.name}!`);
      } else {
        if (existing && existing.length > 0) {
          triggerToast('Yeh mobile number pehle se registered hai. Login karein.');
          setAuthTab('login');
          return;
        }
        const newUser = {
          id: 'WZ' + Math.floor(100000 + Math.random() * 900000),
          name: formName.trim() || cleanEmail.split('@')[0],
          phone: cleanPhone,
          email: cleanEmail,
          password: formPass.trim(),
          balance: 0,
          kyc_verified: false
        };
        await sbFetch('wz_users', {
          method: 'POST',
          body: JSON.stringify(newUser)
        });
        sfx.playWin();
        setUser({ id: newUser.id, name: newUser.name, phone: newUser.phone, email: newUser.email });
        setBalance(0);
        setAuthModalOpen(false);
        triggerToast(`Account Created in Cloud! Welcome ${newUser.name}`);
        setDepositStep(1);
        setDepositOpen(true);
        syncCloudData();
      }
    } catch (_) {
      triggerToast('Network error: Kripya dobara try karein.');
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

  // Cloud Deposit Submit
  const handleConfirmDeposit = async (e) => {
    e.preventDefault();
    if (!user) {
      triggerToast('Deposit karne ke liye pehle Login ya Register karein.');
      setDepositOpen(false);
      setAuthModalOpen(true);
      return;
    }
    if (utrInput.trim().length < 8) {
      triggerToast('Valid 12-digit UTR / Reference number daalein.');
      return;
    }
    const amt = Number(depositAmount);
    const tx = {
      id: 'DEP' + Math.floor(100000 + Math.random() * 900000),
      user_id: user.id,
      type: 'deposit',
      amount: amt,
      method_or_bank: payMethod,
      utr_or_account: utrInput.trim(),
      holder: user.name,
      status: 'Pending'
    };
    try {
      await sbFetch('wz_transactions', {
        method: 'POST',
        body: JSON.stringify(tx)
      });
      sfx.playWin();
      setUtrInput('');
      setDepositOpen(false);
      setDepositStep(1);
      triggerToast(`₹${amt} Deposit UTR Cloud par submit ho gaya! Admin approval ke baad balance add hoga.`);
      syncCloudData();
    } catch (_) {
      triggerToast('UTR submit karne mein samasya aayi, dobara try karein.');
    }
  };

  // Owner Admin: Approve Deposit & Credit User Cloud Wallet
  const handleAdminApproveDeposit = async (tx) => {
    if (tx.status === 'Approved') return;
    try {
      sfx.playWin();
      await sbFetch(`wz_transactions?id=eq.${tx.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'Approved' })
      });
      const targetUsers = await sbFetch(`wz_users?id=eq.${tx.user_id}`);
      if (targetUsers && targetUsers.length > 0) {
        const currentBal = Number(targetUsers[0].balance || 0);
        const updatedBal = currentBal + Number(tx.amount);
        await sbFetch(`wz_users?id=eq.${tx.user_id}`, {
          method: 'PATCH',
          body: JSON.stringify({ balance: updatedBal })
        });
        if (user && user.id === tx.user_id) {
          setBalance(updatedBal);
        }
      }
      triggerToast(`Approved ₹${tx.amount}! User wallet updated in Cloud.`);
      syncCloudData();
    } catch (_) {
      triggerToast('Error approving deposit.');
    }
  };

  // Owner Admin: Mark Bank Withdrawal Paid
  const handleAdminApproveWithdraw = async (tx) => {
    try {
      sfx.playWin();
      await sbFetch(`wz_transactions?id=eq.${tx.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'Paid ✓' })
      });
      triggerToast(`Withdrawal ₹${tx.amount} marked as Paid!`);
      syncCloudData();
    } catch (_) {
      triggerToast('Error updating withdrawal.');
    }
  };

  // Owner Admin: Save Dynamic Live App Settings
  const handleSaveDynamicSettings = async (e) => {
    e.preventDefault();
    try {
      await sbFetch('app_settings?id=eq.1', {
        method: 'PATCH',
        body: JSON.stringify({
          upi_id: appSettings.upi_id.trim(),
          bonus_percent: Number(appSettings.bonus_percent),
          min_deposit: Number(appSettings.min_deposit),
          min_withdraw: Number(appSettings.min_withdraw),
          announcement_text: appSettings.announcement_text.trim()
        })
      });
      sfx.playWin();
      triggerToast('Live App Settings Saved! Sabhi users par turant apply ho gaya.');
      syncCloudData();
    } catch (_) {
      triggerToast('Settings save karne mein error aaya.');
    }
  };

  const handleOpenWithdraw = () => {
    sfx.playTap();
    if (!user) {
      triggerToast('Pehle Login ya Register karein.');
      setAuthModalOpen(true);
      return;
    }
    if (balance < appSettings.min_withdraw) {
      triggerToast(`Minimum ₹${appSettings.min_withdraw} balance zaroori hai withdrawal ke liye.`);
      setDepositStep(1);
      setDepositOpen(true);
      return;
    }
    setWithdrawOpen(true);
  };

  // Cloud Bank Withdrawal Submit
  const handleConfirmWithdraw = async (e) => {
    e.preventDefault();
    const cleanHolder = bankHolder.trim();
    const cleanAcc = bankAcc.replace(/\D/g, '');
    const cleanIfsc = bankIfsc.trim().toUpperCase();
    const amt = Number(withdrawAmt);

    if (!selectedBank) {
      triggerToast('Kripya apna Bank select karein.');
      return;
    }
    if (!/^[A-Za-z\s]{3,40}$/.test(cleanHolder)) {
      triggerToast('Account Holder Name mein sirf valid English letters daalein.');
      return;
    }
    if (cleanAcc.length < 9 || cleanAcc.length > 18) {
      triggerToast('Bank Account Number 9 se 18 digits ke beech hona chahiye.');
      return;
    }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(cleanIfsc)) {
      triggerToast(`Valid 11-character IFSC Code daalein (e.g. ${selectedBank.code}0001234).`);
      return;
    }
    if (!amt || amt < appSettings.min_withdraw || amt > 50000) {
      triggerToast(`Withdrawal limit ₹${appSettings.min_withdraw} se ₹50,000 hai.`);
      return;
    }
    if (amt > balance) {
      triggerToast(`Aapke wallet mein sirf ₹${balance} available hain.`);
      return;
    }

    try {
      const tx = {
        id: 'WDR' + Math.floor(100000 + Math.random() * 900000),
        user_id: user.id,
        type: 'withdraw',
        amount: amt,
        method_or_bank: selectedBank.name,
        utr_or_account: cleanAcc,
        ifsc: cleanIfsc,
        holder: cleanHolder,
        status: 'Processing'
      };
      await sbFetch('wz_transactions', {
        method: 'POST',
        body: JSON.stringify(tx)
      });
      await updateCloudBalance(balance - amt);
      sfx.playWin();
      setWithdrawAmt('');
      setWithdrawOpen(false);
      triggerToast(`₹${amt} Bank Withdrawal (${selectedBank.name}) Cloud par submit ho gayi!`);
      syncCloudData();
    } catch (_) {
      triggerToast('Withdrawal request submit nahi ho saki.');
    }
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
      reply = `Deposit ke liye top '+' button dabayein, PhonePe/Paytm/UPI aur amount chunein, aur ${appSettings.upi_id} par pay karke 12-digit UTR submit karein.`;
    } else if (q.includes('withdraw') || q.includes('bank') || q.includes('nikal')) {
      reply = `Bank Withdrawal limit ₹${appSettings.min_withdraw} se ₹50,000 hai. Withdraw form mein apna Bank chunein, Account Holder Name, Account Number, aur 11-digit IFSC Code bharein.`;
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
    updateCloudBalance(balance - amt);
    recordBet(betSlip.match, amt, `${betSlip.odds}x`, Math.round(amt * betSlip.odds), 'Active');
    triggerToast(`Sports Bet Placed: ₹${amt} @ ${betSlip.odds}x`);
    setBetSlip(null);
  };

  const filteredGames = GAME_CATALOG.filter((g) => {
    const matchesProvider = providerFilter === 'All' || g.provider === providerFilter;
    const matchesSearch =
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProvider && matchesSearch;
  });

  const filteredBanks = INDIAN_BANKS.filter(
    (b) =>
      b.name.toLowerCase().includes(bankSearch.toLowerCase()) ||
      b.code.toLowerCase().includes(bankSearch.toLowerCase())
  );

  // User's own deposits & withdrawals from cloud
  const myDeposits = cloudTransactions.filter((t) => t.type === 'deposit' && (!user || t.user_id === user.id));
  const myWithdraws = cloudTransactions.filter((t) => t.type === 'withdraw' && (!user || t.user_id === user.id));

  // Admin lists (All users' deposits & withdrawals)
  const allAdminDeposits = cloudTransactions.filter((t) => t.type === 'deposit');
  const allAdminWithdraws = cloudTransactions.filter((t) => t.type === 'withdraw');

  return (
    <div
      onClick={() => sfx.init()}
      className="relative min-h-screen bg-[#05080F] font-sans text-white antialiased selection:bg-[#00E676] selection:text-black"
    >
      <LiveAmbientBackdrop />

      {toast && (
        <div className="fixed left-1/2 top-16 z-50 flex w-[92%] max-w-md -translate-x-1/2 items-center gap-2 rounded-2xl border border-[#00E676] bg-[#0D1522]/95 px-4 py-3 text-xs font-bold text-[#00E676] shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* --- FULL-PAGE GAME STUDIO --- */}
      {activeGame ? (
        <div className="fixed inset-0 z-40 flex flex-col bg-[#05080F]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0B121F]/95 px-4 py-3 backdrop-blur-md">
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
              <p className="text-[10px] font-bold uppercase text-gray-400">{activeGame.provider} • CLOUD LIVE</p>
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

          <div className="relative z-10 flex flex-1 flex-col overflow-y-auto">
            {activeGame.engine === 'aviator' && (
              <AviatorTwinStudio
                gameTitle={activeGame.title}
                balance={balance}
                updateCloudBalance={updateCloudBalance}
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
                updateCloudBalance={updateCloudBalance}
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
                updateCloudBalance={updateCloudBalance}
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
                updateCloudBalance={updateCloudBalance}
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
          {/* --- DYNAMIC LIVE ANNOUNCEMENT TICKER --- */}
          <div className="relative z-30 border-b border-[#D4AF37]/20 bg-gradient-to-r from-[#131C2E] via-[#1C1609] to-[#131C2E] px-3 py-1 text-center text-[11px] font-bold text-[#D4AF37]">
            {appSettings.announcement_text}
          </div>

          {/* --- CLEAN PUBLIC HEADER --- */}
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A101A]/90 backdrop-blur-md">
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
                <div onClick={handleLogoClick} className="flex cursor-pointer items-center gap-2 select-none">
                  <img src="/assets/logo-icon.png" alt="W" className="h-8 w-8 rounded-lg object-contain" />
                  <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-6 object-contain sm:h-7" />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={toggleSound} className="rounded-xl border border-white/10 bg-[#141E2E] p-2">
                  {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-[#00E676]" />}
                </button>

                <div className="flex items-center overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#131B28]">
                  <div className="px-3 py-1.5 text-xs font-black tabular-nums text-[#00E676]">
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
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        sfx.playTap();
                        setAuthTab('login');
                        setAuthModalOpen(true);
                      }}
                      className="rounded-xl border border-white/15 bg-[#141D2B] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => {
                        sfx.playTap();
                        setAuthTab('register');
                        setAuthModalOpen(true);
                      }}
                      className="rounded-xl bg-[#D4AF37] px-3 py-1.5 text-xs font-black text-black"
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
                      {balance < appSettings.min_withdraw && <Lock className="h-3 w-3" />} Withdraw
                    </button>
                  </div>

                  <div className="space-y-1 text-xs font-bold">
                    {[
                      { id: 'lobby', label: 'Casino & Crash Games', icon: Gamepad2 },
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
                  </div>
                </div>

                {user && (
                  <button
                    onClick={() => {
                      setUser(null);
                      setBalance(0);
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
          <main className="relative z-10 mx-auto max-w-6xl space-y-5 px-3 py-4 pb-24">
            {/* VIP PROFILE HUB */}
            {activeSection === 'profile' && (
              <section className="space-y-4">
                {!user ? (
                  <div className="rounded-3xl border border-white/10 bg-[#0E1522]/90 p-8 text-center backdrop-blur-md">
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
                          <p className="text-[10px] font-bold uppercase text-gray-400">Cloud Wallet Balance</p>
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
                      <div className="space-y-2.5 rounded-3xl border border-white/10 bg-[#0E1522]/90 p-5 text-xs backdrop-blur-md">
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
                          <span className="text-gray-400">Cloud Sync Status</span>
                          <span className="font-black text-[#00E676]">● Connected</span>
                        </div>
                      </div>

                      <div className="space-y-3 rounded-3xl border border-[#D4AF37]/30 bg-[#0E1522]/90 p-5 backdrop-blur-md">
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
                          onClick={async () => {
                            if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(kycPan.trim())) {
                              triggerToast('Valid 10-character PAN number daalein (e.g. ABCDE1234F).');
                              return;
                            }
                            try {
                              await sbFetch(`wz_users?id=eq.${user.id}`, {
                                method: 'PATCH',
                                body: JSON.stringify({ kyc_verified: true })
                              });
                            } catch (_) {}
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
              <section className="space-y-4 rounded-3xl border border-white/10 bg-[#0E1522]/90 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-black text-[#D4AF37]">Cloud Deposit, Withdraw & Bet History</h2>
                  <button
                    onClick={() => {
                      syncCloudData();
                      triggerToast('Cloud History Refreshed!');
                    }}
                    className="flex items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} /> Refresh
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#080C13] p-1.5">
                  {[
                    { id: 'deposits', label: `Deposits (${myDeposits.length})` },
                    { id: 'withdraws', label: `Withdraws (${myWithdraws.length})` },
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
                    {myDeposits.length === 0 ? (
                      <p className="py-6 text-center text-gray-400">Abhi tak koi deposit nahi hua hai.</p>
                    ) : (
                      myDeposits.map((d) => (
                        <div key={d.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080C13] p-3">
                          <div>
                            <p className="font-bold text-white">₹{d.amount} via {d.method_or_bank}</p>
                            <p className="text-[11px] text-gray-400">UTR: {d.utr_or_account}</p>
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
                    {myWithdraws.length === 0 ? (
                      <p className="py-6 text-center text-gray-400">Abhi tak koi withdrawal nahi hua hai.</p>
                    ) : (
                      myWithdraws.map((w) => (
                        <div key={w.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080C13] p-3">
                          <div>
                            <p className="font-bold text-white">₹{w.amount} → {w.method_or_bank}</p>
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
                <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#111B2E]/95 via-[#0D1A18]/95 to-[#241A08]/95 p-5 shadow-xl backdrop-blur-md">
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/20 px-3 py-1 text-[10px] font-black text-[#D4AF37]">
                        <Crown className="h-3 w-3" /> WINZORA OFFICIAL EXCHANGE
                      </span>
                      <h1 className="text-2xl font-black leading-tight sm:text-4xl">
                        {appSettings.bonus_percent}% Welcome Bonus up to <span className="text-[#00E676]">₹50,000</span>
                      </h1>
                      <p className="text-xs text-gray-300">
                        Spribe • Evolution • Jili • Pragmatic Play • Instant UPI QR & All Indian Banks Payouts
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

                {/* Search + Provider Filters */}
                <div className="space-y-2.5">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search games (Aviator, JetX, Spaceman, Crazy Time, Mega Fishing, WinGo)..."
                      className="w-full rounded-2xl border border-white/10 bg-[#0F1624]/90 py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 backdrop-blur-md focus:border-[#D4AF37] focus:outline-none"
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
                            : 'border border-white/10 bg-[#101724]/90 text-gray-300'
                        }`}
                      >
                        {prov}
                      </button>
                    ))}
                  </div>
                </div>

                {/* GAMES GRID */}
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
                          <UniqueGameLogo id={game.id} accent={game.accent} />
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
                      <div key={m.id} className="rounded-2xl border border-white/10 bg-[#0E1522]/90 p-3.5 backdrop-blur-md">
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

      {/* --- PRIVATE OWNER-ONLY ADMIN CONTROL VAULT (WITH DYNAMIC LIVE APP SETTINGS) --- */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-3xl border border-[#D4AF37]/50 bg-[#0D1422] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="flex items-center gap-2 text-base font-black text-[#D4AF37]">
                <ShieldAlert className="h-5 w-5" /> OWNER CLOUD CONTROL VAULT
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
                <p className="text-xs text-gray-400">Authorized Personnel Only • Enter Security PIN</p>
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
                      syncCloudData();
                    } else {
                      sfx.playCrash();
                      triggerToast('Access Denied: Invalid Security PIN.');
                    }
                  }}
                  className="w-full rounded-xl bg-[#D4AF37] py-3 text-xs font-black text-black"
                >
                  VERIFY & UNLOCK
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                {/* Admin Sub-Tabs */}
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#070B12] p-1">
                  <button
                    onClick={() => setAdminTab('transactions')}
                    className={`rounded-lg py-2 font-black ${
                      adminTab === 'transactions' ? 'bg-[#D4AF37] text-black' : 'text-gray-400'
                    }`}
                  >
                    Deposits & Withdrawals
                  </button>
                  <button
                    onClick={() => setAdminTab('settings')}
                    className={`flex items-center justify-center gap-1 rounded-lg py-2 font-black ${
                      adminTab === 'settings' ? 'bg-[#00E676] text-black' : 'text-gray-400'
                    }`}
                  >
                    <Settings className="h-3.5 w-3.5" /> Live App Settings
                  </button>
                </div>

                {adminTab === 'transactions' ? (
                  <div className="max-h-[62vh] space-y-4 overflow-y-auto">
                    <div className="flex items-center justify-between rounded-xl bg-[#070B12] p-3">
                      <span>Registered Cloud Users: <strong className="text-white">{cloudUsers.length}</strong></span>
                      <button onClick={syncCloudData} className="text-[#00E676] underline">
                        Refresh Cloud
                      </button>
                    </div>

                    <div>
                      <p className="mb-2 font-black text-[#00E676]">DEPOSIT UTR REQUESTS ({allAdminDeposits.length})</p>
                      {allAdminDeposits.length === 0 ? (
                        <p className="text-gray-500">No deposit UTR requests yet.</p>
                      ) : (
                        <div className="space-y-2">
                          {allAdminDeposits.map((d) => (
                            <div key={d.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#070B12] p-3">
                              <div>
                                <p className="font-black text-white">₹{d.amount} • {d.method_or_bank} ({d.holder})</p>
                                <p className="font-mono text-[11px] text-gray-400">UTR: {d.utr_or_account}</p>
                              </div>
                              {d.status === 'Approved' ? (
                                <span className="rounded bg-[#00E676]/20 px-2.5 py-1 text-[10px] font-black text-[#00E676]">
                                  APPROVED ✓
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleAdminApproveDeposit(d)}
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

                    <div>
                      <p className="mb-2 font-black text-[#D4AF37]">BANK WITHDRAWAL REQUESTS ({allAdminWithdraws.length})</p>
                      {allAdminWithdraws.length === 0 ? (
                        <p className="text-gray-500">No bank withdrawal requests yet.</p>
                      ) : (
                        <div className="space-y-2">
                          {allAdminWithdraws.map((w) => (
                            <div key={w.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#070B12] p-3">
                              <div>
                                <p className="font-black text-white">₹{w.amount} • {w.method_or_bank}</p>
                                <p className="font-mono text-[10px] text-gray-400">
                                  {w.holder} • A/C: {w.utr_or_account} • IFSC: {w.ifsc}
                                </p>
                              </div>
                              {w.status === 'Paid ✓' ? (
                                <span className="rounded bg-[#00E676]/20 px-2.5 py-1 text-[10px] font-black text-[#00E676]">
                                  PAID ✓
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleAdminApproveWithdraw(w)}
                                  className="rounded-lg bg-[#D4AF37] px-3 py-1.5 text-[11px] font-black text-black"
                                >
                                  Mark Paid
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* DYNAMIC LIVE SETTINGS (CHANGE APP WITHOUT EDITING CODE) */
                  <form onSubmit={handleSaveDynamicSettings} className="space-y-3">
                    <div>
                      <label className="mb-1 block font-bold text-gray-400">Merchant UPI ID (Live QR Payment ID)</label>
                      <input
                        type="text"
                        value={appSettings.upi_id}
                        onChange={(e) => setAppSettings({ ...appSettings, upi_id: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-[#070B12] px-3 py-2 font-mono text-xs text-[#D4AF37]"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="mb-1 block font-bold text-gray-400">Bonus %</label>
                        <input
                          type="number"
                          value={appSettings.bonus_percent}
                          onChange={(e) => setAppSettings({ ...appSettings, bonus_percent: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-[#070B12] px-3 py-2 text-xs font-black"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block font-bold text-gray-400">Min Deposit</label>
                        <input
                          type="number"
                          value={appSettings.min_deposit}
                          onChange={(e) => setAppSettings({ ...appSettings, min_deposit: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-[#070B12] px-3 py-2 text-xs font-black"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block font-bold text-gray-400">Min Withdraw</label>
                        <input
                          type="number"
                          value={appSettings.min_withdraw}
                          onChange={(e) => setAppSettings({ ...appSettings, min_withdraw: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-[#070B12] px-3 py-2 text-xs font-black"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block font-bold text-gray-400">Top Live Announcement Banner Text</label>
                      <input
                        type="text"
                        value={appSettings.announcement_text}
                        onChange={(e) => setAppSettings({ ...appSettings, announcement_text: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-[#070B12] px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#00E676] py-3 text-xs font-black text-black shadow-lg"
                    >
                      SAVE & PUSH CHANGES LIVE TO ALL USERS
                    </button>
                  </form>
                )}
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
                  placeholder={`Enter Custom Amount (Min ₹${appSettings.min_deposit})`}
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-3 text-sm font-black"
                />

                <button
                  onClick={() => {
                    sfx.playTap();
                    if (!depositAmount || Number(depositAmount) < appSettings.min_deposit) {
                      triggerToast(`Minimum deposit ₹${appSettings.min_deposit} hai.`);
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
                    <p className="font-mono text-xs font-bold text-[#D4AF37]">{appSettings.upi_id}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      sfx.playTap();
                      navigator.clipboard.writeText(appSettings.upi_id);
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

      {/* --- BANK WITHDRAWAL MODAL WITH ALL INDIAN BANKS SELECTOR --- */}
      {withdrawOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/40 bg-[#0D1422] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-[#D4AF37]" />
                <h3 className="text-base font-black text-[#D4AF37]">Bank Account Withdrawal</h3>
              </div>
              <button
                onClick={() => {
                  setBankDropdownOpen(false);
                  setWithdrawOpen(false);
                }}
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleConfirmWithdraw} className="space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080C13] p-3 text-xs">
                <div>
                  <p className="text-[10px] text-gray-400">Available Balance</p>
                  <p className="text-base font-black text-[#00E676]">₹{balance.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400">Withdrawal Limit</p>
                  <p className="font-bold text-gray-200">₹{appSettings.min_withdraw} – ₹50,000</p>
                </div>
              </div>

              <div className="relative">
                <label className="mb-1 block text-[11px] font-bold text-gray-400">Select Your Bank *</label>
                <button
                  type="button"
                  onClick={() => {
                    sfx.playTap();
                    setBankDropdownOpen((o) => !o);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-[#080C13] px-3.5 py-2.5 text-left text-xs font-bold text-white"
                >
                  <span className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#D4AF37]" />
                    {selectedBank ? selectedBank.name : 'Choose Bank'}
                  </span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>

                {bankDropdownOpen && (
                  <div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#0B121F] shadow-2xl">
                    <div className="border-b border-white/10 p-2">
                      <input
                        type="text"
                        value={bankSearch}
                        onChange={(e) => setBankSearch(e.target.value)}
                        placeholder="Search bank name (SBI, HDFC, PNB, Axis, Paytm...)"
                        className="w-full rounded-lg bg-[#060910] px-3 py-2 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div className="max-h-48 divide-y divide-white/5 overflow-y-auto">
                      {filteredBanks.map((bank) => (
                        <button
                          key={bank.code}
                          type="button"
                          onClick={() => {
                            sfx.playTap();
                            setSelectedBank(bank);
                            setBankDropdownOpen(false);
                            setBankSearch('');
                          }}
                          className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs hover:bg-white/10 ${
                            selectedBank?.code === bank.code ? 'bg-[#D4AF37]/20 font-black text-[#D4AF37]' : 'text-gray-200'
                          }`}
                        >
                          <span>{bank.name}</span>
                          <span className="font-mono text-[10px] text-gray-400">{bank.code}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold text-gray-400">Account Holder Full Name *</label>
                <input
                  type="text"
                  placeholder="As per Bank Passbook"
                  value={bankHolder}
                  onChange={(e) => setBankHolder(e.target.value.replace(/[^A-Za-z\s]/g, ''))}
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold text-gray-400">Bank Account Number (9–18 Digits) *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={18}
                  placeholder="Enter Bank Account Number"
                  value={bankAcc}
                  onChange={(e) => setBankAcc(e.target.value.replace(/\D/g, ''))}
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 font-mono text-xs text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-[11px] font-bold text-gray-400">11-Digit IFSC Code *</label>
                  {selectedBank && (
                    <span className="font-mono text-[10px] text-[#00E676]">Starts with {selectedBank.code}0...</span>
                  )}
                </div>
                <input
                  type="text"
                  maxLength={11}
                  placeholder={`e.g. ${selectedBank ? selectedBank.code : 'SBIN'}0001234`}
                  value={bankIfsc}
                  onChange={(e) => setBankIfsc(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 font-mono text-xs uppercase text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-[11px] font-bold text-gray-400">Withdraw Amount (INR) *</label>
                  <button
                    type="button"
                    onClick={() => {
                      sfx.playTap();
                      setWithdrawAmt(String(Math.min(balance, 50000)));
                    }}
                    className="text-[10px] font-black text-[#D4AF37]"
                  >
                    MAX (₹{Math.min(balance, 50000)})
                  </button>
                </div>
                <input
                  type="number"
                  min={appSettings.min_withdraw}
                  max={Math.min(balance, 50000)}
                  placeholder={`Min ₹${appSettings.min_withdraw}`}
                  value={withdrawAmt}
                  onChange={(e) => setWithdrawAmt(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3.5 py-2.5 text-sm font-black text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-[#D4AF37] to-amber-500 py-3.5 text-xs font-black text-black shadow-lg"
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
                🎁 Sign Up & Get {appSettings.bonus_percent}% Welcome Bonus up to ₹50,000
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
                  {authTab === 'register' ? 'CREATE CLOUD ACCOUNT & DEPOSIT' : 'LOGIN TO WINZORA'}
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
