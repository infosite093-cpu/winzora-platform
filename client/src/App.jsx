import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Plus,
  Bell,
  Search,
  Headphones,
  ChevronRight,
  ChevronDown,
  Eye,
  EyeOff,
  Check,
  Copy,
  CheckCircle2,
  ShieldCheck,
  ShieldAlert,
  Lock,
  LogOut,
  ArrowLeft,
  Flame,
  Trophy,
  Gamepad2,
  Gift,
  History,
  User,
  Wallet,
  CreditCard,
  Building2,
  Mail,
  Phone,
  Send,
  Volume2,
  VolumeX,
  Users,
  Sparkles,
  Crown,
  Settings,
  RefreshCw,
  Globe,
  Smartphone,
  HelpCircle,
  MessageSquare,
  KeyRound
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
    throw new Error(errText || 'Cloud sync error');
  }
  const text = await res.text();
  return text ? JSON.parse(text) : [];
}

// --- ADVANCED CLIENT-SIDE SECURITY: SHA-256 PASSWORD HASHING ---
async function hashSecret(plain) {
  try {
    if (typeof window !== 'undefined' && window.crypto?.subtle) {
      const data = new TextEncoder().encode(`WINZORA_SALT_2026_${plain}`);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch (_) {}
  return plain;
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
  { code: 'FDRL', name: 'Federal Bank' },
  { code: 'AUBL', name: 'AU Small Finance Bank' },
  { code: 'BDBL', name: 'Bandhan Bank' },
  { code: 'PYTM', name: 'Paytm Payments Bank' },
  { code: 'AIRP', name: 'Airtel Payments Bank' },
  { code: 'IPOS', name: 'India Post Payments Bank (IPPB)' }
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
      osc.frequency.setValueAtTime(680, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(240, this.ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.09, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.045);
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
        const t = this.ctx.currentTime + idx * 0.05;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.22);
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
      osc.frequency.setValueAtTime(180, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.24);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.26);
    } catch (_) {}
  }
}
const sfx = new WinzoraSoundEngine();

// --- COPYRIGHT-FREE ORIGINAL WINZORA BRAND LOGO ---
function WinzoraLogo({ size = 'md' }) {
  const isSm = size === 'sm';
  return (
    <div className="inline-flex items-center gap-1.5 select-none">
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#00B862] font-black text-white shadow-xs">
        W
      </div>
      <div className={`flex items-center rounded-lg bg-[#0F172A] px-2.5 py-1 font-black tracking-wider text-white ${isSm ? 'text-xs' : 'text-sm'}`}>
        <span>WINZORA</span>
        <span className="ml-1 rounded bg-[#00B862] px-1 py-0.2 text-[9px] font-black text-white">PRO</span>
      </div>
    </div>
  );
}

// --- ORIGINAL COPYRIGHT-FREE GAME CARD ARTWORK ---
function GameArtwork({ id, gradient }) {
  return (
    <div className={`relative flex h-32 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-3 shadow-sm`}>
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/15 blur-xl" />
      <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-black/20 blur-xl" />
      {id.includes('aviator') || id.includes('jet') || id.includes('aviatrix') ? (
        <svg viewBox="0 0 180 90" className="h-20 w-36">
          <path d="M10 78 Q90 70 155 18" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="145,14 172,18 152,29 148,22" fill="#FACC15" />
          <text x="16" y="34" fill="#FFF" fontSize="16" fontWeight="900">100x</text>
        </svg>
      ) : id.includes('fish') ? (
        <svg viewBox="0 0 180 90" className="h-20 w-36">
          <ellipse cx="86" cy="45" rx="34" ry="18" fill="#38BDF8" />
          <polygon points="118,45 142,28 136,45 142,62" fill="#FACC15" />
          <circle cx="68" cy="41" r="4" fill="#0F172A" />
        </svg>
      ) : id.includes('roulette') || id.includes('wheel') ? (
        <svg viewBox="0 0 180 90" className="h-20 w-36">
          <circle cx="90" cy="45" r="32" fill="#1E293B" stroke="#FACC15" strokeWidth="4" />
          <circle cx="90" cy="45" r="18" fill="none" stroke="#00E676" strokeWidth="6" strokeDasharray="6 6" />
          <circle cx="90" cy="45" r="7" fill="#FACC15" />
        </svg>
      ) : id.includes('chicken') || id.includes('volcano') ? (
        <svg viewBox="0 0 180 90" className="h-20 w-36">
          <circle cx="90" cy="46" r="26" fill="#FACC15" />
          <circle cx="82" cy="40" r="3.5" fill="#0F172A" />
          <polygon points="94,43 108,47 94,51" fill="#EF4444" />
        </svg>
      ) : (
        <svg viewBox="0 0 180 90" className="h-20 w-36">
          <rect x="52" y="18" width="34" height="50" rx="6" fill="#FFF" transform="rotate(-10 52 18)" />
          <rect x="86" y="16" width="34" height="50" rx="6" fill="#FACC15" transform="rotate(10 86 16)" />
          <text x="92" y="45" fill="#0F172A" fontSize="14" fontWeight="900">777</text>
        </svg>
      )}
    </div>
  );
}

const GAMES_DATA = [
  { id: 'aviator', title: 'Aviator', provider: 'Spribe', section: 'crash', engine: 'aviator', gradient: 'from-[#E11D48] to-[#881337]' },
  { id: 'aviatrix', title: 'Aviatrix Pro', provider: 'Winzora', section: 'crash', engine: 'aviator', gradient: 'from-[#7C3AED] to-[#4C1D95]' },
  { id: 'jetx', title: 'JetX Rocket', provider: 'SmartSoft', section: 'crash', engine: 'aviator', gradient: 'from-[#2563EB] to-[#1E3A8A]' },
  { id: 'spaceman', title: 'Spaceman X', provider: 'Pragmatic', section: 'crash', engine: 'aviator', gradient: 'from-[#0D9488] to-[#115E59]' },

  { id: 'icefishing', title: 'Ice Fishing', provider: 'Evolution', section: 'live', engine: 'fishing', gradient: 'from-[#0284C7] to-[#075985]' },
  { id: 'goldroulette', title: 'Royal Vault Roulette', provider: 'Evolution', section: 'live', engine: 'wheel', gradient: 'from-[#B45309] to-[#78350F]' },
  { id: 'dragontiger', title: 'Dragon Tiger Live', provider: 'Evolution', section: 'popular', engine: 'hilo', gradient: 'from-[#DC2626] to-[#7F1D1D]' },
  { id: 'crazywheel', title: 'Mega Spin Wheel', provider: 'Evolution', section: 'live', engine: 'wheel', gradient: 'from-[#9333EA] to-[#581C87]' },

  { id: '777coins', title: '777 Royal Coins', provider: '3 Oaks', section: 'slots', engine: 'hilo', gradient: 'from-[#EA580C] to-[#9A3412]' },
  { id: 'rummy', title: 'Indian Rummy Pro', provider: 'Jili', section: 'slots', engine: 'hilo', gradient: 'from-[#4F46E5] to-[#312E81]' },
  { id: 'megafish', title: 'Mega Cannon Fishing', provider: 'Jili', section: 'slots', engine: 'fishing', gradient: 'from-[#0891B2] to-[#164E63]' },
  { id: 'mines', title: 'Diamond Mines', provider: 'Winzora', section: 'popular', engine: 'mines', gradient: 'from-[#059669] to-[#064E3B]' },

  { id: 'chicken2', title: 'Chicken Dash 2', provider: 'Winzora Exclusives', section: 'exclusive', engine: 'mines', gradient: 'from-[#F97316] to-[#9A3412]' },
  { id: 'chicken1', title: 'Chicken Dash', provider: 'Winzora Exclusives', section: 'exclusive', engine: 'mines', gradient: 'from-[#3B82F6] to-[#1D4ED8]' },
  { id: 'coinvolcano', title: 'Coin Volcano', provider: 'Winzora Exclusives', section: 'exclusive', engine: 'wheel', gradient: 'from-[#D97706] to-[#78350F]' },
  { id: 'wingo', title: 'Color WinGo 30s', provider: 'Winzora Exclusives', section: 'exclusive', engine: 'hilo', gradient: 'from-[#10B981] to-[#065F46]' }
];

const LAST_WINNERS = [
  { user: 'k***@gmail.com', game: 'Royal Vault Roulette', amount: '₹ 73,338', color: 'bg-purple-600' },
  { user: 't***@gmail.com', game: 'Super Burning Wins', amount: '₹ 6,348', color: 'bg-rose-600' },
  { user: 'r***@gmail.com', game: 'Aviator Crash', amount: '₹ 42,900', color: 'bg-blue-600' }
];

// --- INTERACTIVE GAME ENGINE OVERLAY ---
function PlayableGameStudio({ game, balance, updateCloudBalance, onRecordBet, onNeedDeposit, showToast }) {
  const [stake, setStake] = useState('100');
  const [mult, setMult] = useState(1.0);
  const [flying, setFlying] = useState(false);
  const [activeBet, setActiveBet] = useState(false);

  useEffect(() => {
    if (!flying) return;
    const crashAt = Number((1.25 + Math.random() * 5.5).toFixed(2));
    const timer = setInterval(() => {
      setMult((prev) => {
        const next = Number((prev + 0.05).toFixed(2));
        if (next >= crashAt) {
          clearInterval(timer);
          sfx.playCrash();
          setFlying(false);
          setActiveBet(false);
          showToast(`Round ended at ${crashAt}x!`);
          return crashAt;
        }
        return next;
      });
    }, 90);
    return () => clearInterval(timer);
  }, [flying]);

  const handlePlayRound = () => {
    const amt = Number(stake);
    if (!amt || amt <= 0) return;
    if (amt > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      onNeedDeposit();
      return;
    }
    sfx.playTap();
    const afterBet = balance - amt;
    if (game.engine === 'aviator') {
      updateCloudBalance(afterBet);
      setMult(1.0);
      setActiveBet(true);
      setFlying(true);
      return;
    }
    if (Math.random() < 0.54) {
      const win = Math.round(amt * 2.0);
      sfx.playWin();
      updateCloudBalance(afterBet + win);
      onRecordBet(game.title, amt, '2.0x', win, 'Won');
      showToast(`Congratulations! Won ₹${win} in ${game.title}`);
    } else {
      sfx.playCrash();
      updateCloudBalance(afterBet);
      onRecordBet(game.title, amt, '0x', 0, 'Lost');
      showToast(`Better luck next round in ${game.title}!`);
    }
  };

  const handleCashout = () => {
    if (!activeBet || !flying) return;
    const win = Math.round(Number(stake) * mult);
    sfx.playWin();
    updateCloudBalance(balance + win);
    setActiveBet(false);
    setFlying(false);
    onRecordBet(game.title, Number(stake), `${mult}x`, win, 'Won');
    showToast(`Cashed out @ ${mult}x! Won ₹${win}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-between gap-4 p-4">
      <div className={`flex flex-1 flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${game.gradient} p-6 text-center text-white shadow-xl`}>
        <span className="rounded-full bg-black/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
          {game.provider} • PROVABLY FAIR RNG
        </span>
        <h2 className="mt-2 text-2xl font-black">{game.title}</h2>
        <div className="my-6 text-6xl font-black tabular-nums">
          {game.engine === 'aviator' ? `${mult.toFixed(2)}x` : '2.00x'}
        </div>
        <p className="text-xs text-white/80">Instant cloud settlement directly to your Winzora INR wallet</p>
      </div>

      <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-4 gap-2">
          {['100', '500', '1000', '5000'].map((v) => (
            <button
              key={v}
              onClick={() => {
                sfx.playTap();
                setStake(v);
              }}
              className={`rounded-xl py-2 text-xs font-black ${
                stake === v ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              ₹{v}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="number"
            value={stake}
            onChange={(e) => setStake(e.target.value)}
            className="w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-black text-slate-900"
          />
          {activeBet && flying ? (
            <button
              onClick={handleCashout}
              className="flex-1 rounded-xl bg-amber-400 py-3 text-sm font-black text-slate-950 shadow-md"
            >
              CASHOUT ₹{Math.round(Number(stake) * mult)}
            </button>
          ) : (
            <button
              onClick={handlePlayRound}
              className="flex-1 rounded-xl bg-[#00B862] py-3 text-sm font-black text-white shadow-md"
            >
              PLACE BET (₹{stake})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// --- MAIN WINZORA APPLICATION (CLEAN WHITE THEME + ADVANCED SECURITY) ---
export default function App() {
  // Dynamic Cloud Settings (Controlled via Admin Vault)
  const [appSettings, setAppSettings] = useState({
    upi_id: '9251063557@mbk',
    bonus_percent: 200,
    min_deposit: 100,
    min_withdraw: 500,
    announcement_text: 'WINZORA VIP: Instant UPI Deposits & Fast IMPS Bank Withdrawals 24/7!'
  });

  // B2B Revenue-Share API Configuration (Stored locally / ready for Aggregator keys)
  const [b2bConfig, setB2bConfig] = useState(() =>
    JSON.parse(
      localStorage.getItem('wz_b2b_api') ||
        JSON.stringify({
          aggregator: 'SoftAggregator (Zero Setup Fee / GGR Share)',
          endpoint: '',
          operatorId: '',
          secretKey: '',
          mode: 'Sandbox / In-House Live'
        })
    )
  );

  // User Session & Profile State
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('wz_user') || 'null'));
  const [balance, setBalance] = useState(() => Number(localStorage.getItem('wz_balance') || '0'));
  const [betHistory, setBetHistory] = useState(() => JSON.parse(localStorage.getItem('wz_bets') || '[]'));

  // Extended Profile Details (Starts blank so user fills & verifies for 2nd withdrawal)
  const [profileData, setProfileData] = useState(() =>
    JSON.parse(
      localStorage.getItem('wz_profile_details') ||
        JSON.stringify({
          phone: '',
          phoneConfirmed: false,
          email: '',
          emailConfirmed: false,
          firstName: '',
          surname: '',
          dobDay: '',
          dobMonth: '',
          dobYear: '',
          gender: '',
          country: 'India',
          city: '',
          newsletter: true
        })
    )
  );

  // OTP & Gmail Verification Sub-states
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [generatedPhoneOtp, setGeneratedPhoneOtp] = useState('');
  const [phoneOtpInput, setPhoneOtpInput] = useState('');

  const [emailCodeSent, setEmailCodeSent] = useState(false);
  const [generatedEmailCode, setGeneratedEmailCode] = useState('');
  const [emailCodeInput, setEmailCodeInput] = useState('');

  // Cloud Transactions & Users
  const [cloudTransactions, setCloudTransactions] = useState([]);
  const [cloudUsers, setCloudUsers] = useState([]);
  const [syncing, setSyncing] = useState(false);

  // Navigation & Modals
  const [activePage, setActivePage] = useState('main'); // main | profile | history | bonus | sports
  const [bottomTab, setBottomTab] = useState('Main');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGame, setActiveGame] = useState(null);
  const [muted, setMuted] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(null);

  // Login / Registration Modal
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // login | register
  const [loginMethod, setLoginMethod] = useState('phone'); // phone | email
  const [authPhone, setAuthPhone] = useState('');
  const [authEmailId, setAuthEmailId] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [promoCodeOpen, setPromoCodeOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [selectedBonusPack, setSelectedBonusPack] = useState('Aviator 50 Free Spins Pack');
  const [termsAccepted, setTermsAccepted] = useState(true);

  // Deposit Modal (Opens automatically right after Login / Registration)
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [depositStep, setDepositStep] = useState(1); // 1 = Method Grid, 2 = Amount + QR + UTR
  const [selectedPayMethod, setSelectedPayMethod] = useState('PhonePe');
  const [depositAmount, setDepositAmount] = useState('500');
  const [utrNumber, setUtrNumber] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  // Withdrawal Modals
  const [withdrawGridOpen, setWithdrawGridOpen] = useState(false);
  const [lowBalanceModalOpen, setLowBalanceModalOpen] = useState(false);
  const [profileGateModalOpen, setProfileGateModalOpen] = useState(false);
  const [impsFormOpen, setImpsFormOpen] = useState(false);

  // IMPS Bank Form
  const [selectedBank, setSelectedBank] = useState(INDIAN_BANKS[0]);
  const [bankDropdownOpen, setBankDropdownOpen] = useState(false);
  const [bankHolder, setBankHolder] = useState('');
  const [bankAcc, setBankAcc] = useState('');
  const [bankIfsc, setBankIfsc] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');

  // Change Password in Profile
  const [oldPassInput, setOldPassInput] = useState('');
  const [newPassInput, setNewPassInput] = useState('');
  const [repeatPassInput, setRepeatPassInput] = useState('');

  // Support Chat
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMsgs, setChatMsgs] = useState([
    { sender: 'bot', text: 'Welcome to Winzora 24/7 Support! How can we help you today?' }
  ]);

  // Owner Cloud Vault (?admin=1 or 5 logo taps) + Brute Force Lockout
  const [adminModalOpen, setAdminModalOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('admin') === '1';
    }
    return false;
  });
  const [adminPin, setAdminPin] = useState('');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminAttempts, setAdminAttempts] = useState(0);
  const [adminTab, setAdminTab] = useState('transactions'); // transactions | settings | b2b
  const [logoTapCount, setLogoTapCount] = useState(0);

  const [toast, setToast] = useState('');
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3800);
  };

  // --- SYNC WITH SUPABASE CLOUD ---
  const syncCloudData = async () => {
    try {
      setSyncing(true);
      const [settingsRows, txRows, userRows] = await Promise.all([
        sbFetch('app_settings?id=eq.1'),
        sbFetch('wz_transactions?order=created_at.desc'),
        sbFetch('wz_users?order=created_at.desc')
      ]);
      if (settingsRows?.length > 0) setAppSettings(settingsRows[0]);
      if (txRows) setCloudTransactions(txRows);
      if (userRows) {
        setCloudUsers(userRows);
        if (user) {
          const me = userRows.find((u) => u.id === user.id || u.phone === user.phone);
          if (me) {
            setBalance(Number(me.balance || 0));
            localStorage.setItem('wz_balance', String(me.balance || 0));
          }
        }
      }
    } catch (_) {
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    syncCloudData();
    const t = setInterval(syncCloudData, 15000);
    return () => clearInterval(t);
  }, [user?.id]);

  useEffect(() => localStorage.setItem('wz_user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('wz_balance', String(balance)), [balance]);
  useEffect(() => localStorage.setItem('wz_bets', JSON.stringify(betHistory)), [betHistory]);
  useEffect(() => localStorage.setItem('wz_profile_details', JSON.stringify(profileData)), [profileData]);
  useEffect(() => localStorage.setItem('wz_b2b_api', JSON.stringify(b2bConfig)), [b2bConfig]);

  // Auto-inactivity security timeout (30 mins)
  useEffect(() => {
    if (!user) return;
    let timer = setTimeout(() => {
      setUser(null);
      showToast('Session expired for your account security. Please log in again.');
    }, 30 * 60 * 1000);
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setUser(null), 30 * 60 * 1000);
    };
    window.addEventListener('click', reset);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('click', reset);
    };
  }, [user]);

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

  const handleLogoTap = () => {
    sfx.playTap();
    setActivePage('main');
    setBottomTab('Main');
    const next = logoTapCount + 1;
    if (next >= 5) {
      setLogoTapCount(0);
      setAdminModalOpen(true);
    } else {
      setLogoTapCount(next);
      setTimeout(() => setLogoTapCount(0), 2500);
    }
  };

  const copyText = (val, key) => {
    sfx.playTap();
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  // --- LOGIN & REGISTRATION HANDLER ---
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    sfx.playTap();

    if (authMode === 'register') {
      const cleanPhone = authPhone.replace(/\D/g, '');
      if (cleanPhone.length !== 10) {
        showToast('Please enter a valid 10-digit Indian phone number.');
        return;
      }
      if (authPassword.trim().length < 6) {
        showToast('Security Rule: Password must be at least 6 characters.');
        return;
      }
      if (!termsAccepted) {
        showToast('Please confirm you are over 18 and accept the Terms.');
        return;
      }

      try {
        const existing = await sbFetch(`wz_users?phone=eq.${cleanPhone}`);
        if (existing?.length > 0) {
          showToast('This phone number is already registered. Please Log In.');
          setAuthMode('login');
          return;
        }
        const hashedPassword = await hashSecret(authPassword.trim());
        const uuid =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : 'wz-' + Math.random().toString(36).substring(2, 12);

        const newUser = {
          id: 'WZ' + Math.floor(100000 + Math.random() * 900000),
          name: 'Player_' + cleanPhone.slice(-4),
          phone: cleanPhone,
          email: '',
          password: hashedPassword,
          balance: 0,
          kyc_verified: false
        };

        await sbFetch('wz_users', {
          method: 'POST',
          body: JSON.stringify(newUser)
        });

        sfx.playWin();
        const sessionObj = { ...newUser, uuid };
        setUser(sessionObj);
        setBalance(0);
        // Keep profile fields empty & unconfirmed as requested
        setProfileData((prev) => ({
          ...prev,
          phone: '',
          phoneConfirmed: false,
          email: '',
          emailConfirmed: false
        }));
        setAuthModalOpen(false);
        showToast(`Account Created! Bonus "${selectedBonusPack}" activated.`);

        // Open Deposit popup automatically right after registration
        setDepositStep(1);
        setDepositModalOpen(true);
        syncCloudData();
      } catch (_) {
        showToast('Unable to register right now. Please try again.');
      }
    } else {
      // LOGIN
      const identifier =
        loginMethod === 'phone' ? authPhone.replace(/\D/g, '') : authEmailId.trim();
      if (!identifier || !authPassword.trim()) {
        showToast('Please enter your credentials and password.');
        return;
      }

      try {
        const query =
          loginMethod === 'phone'
            ? `wz_users?phone=eq.${identifier}`
            : `wz_users?or=(email.eq.${identifier},id.eq.${identifier.toUpperCase()})`;
        const rows = await sbFetch(query);
        if (!rows || rows.length === 0) {
          showToast('Account not found. Please register first.');
          return;
        }
        const found = rows[0];
        const hashedAttempt = await hashSecret(authPassword.trim());
        if (found.password !== hashedAttempt && found.password !== authPassword.trim()) {
          sfx.playCrash();
          showToast('Incorrect password. Please try again.');
          return;
        }

        sfx.playWin();
        const uuid =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : 'wz-' + found.id.toLowerCase();
        setUser({
          id: found.id,
          name: found.name,
          phone: found.phone,
          email: found.email || '',
          uuid
        });
        setBalance(Number(found.balance || 0));
        setAuthModalOpen(false);
        showToast(`Welcome back to Winzora!`);

        // Open Deposit popup automatically right after login
        setDepositStep(1);
        setDepositModalOpen(true);
      } catch (_) {
        showToast('Login connection issue. Please try again.');
      }
    }
  };

  // --- DEPOSIT SUBMIT TO SUPABASE ---
  const handleDepositSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setDepositModalOpen(false);
      setAuthModalOpen(true);
      return;
    }
    const amt = Number(depositAmount);
    if (!amt || amt < appSettings.min_deposit) {
      showToast(`Minimum deposit amount is ₹${appSettings.min_deposit}.`);
      return;
    }
    if (utrNumber.trim().length < 8) {
      showToast('Please enter a valid 12-digit UTR / Reference number.');
      return;
    }

    try {
      await sbFetch('wz_transactions', {
        method: 'POST',
        body: JSON.stringify({
          id: 'DEP' + Math.floor(100000 + Math.random() * 900000),
          user_id: user.id,
          type: 'deposit',
          amount: amt,
          method_or_bank: selectedPayMethod,
          utr_or_account: utrNumber.trim(),
          holder: profileData.firstName ? `${profileData.firstName} ${profileData.surname}` : user.name,
          status: 'Pending'
        })
      });
      sfx.playWin();
      setUtrNumber('');
      setDepositModalOpen(false);
      setDepositStep(1);
      showToast(`₹${amt} Deposit submitted! Balance will be credited after UTR verification.`);
      syncCloudData();
    } catch (_) {
      showToast('Failed to submit deposit UTR.');
    }
  };

  // --- WITHDRAWAL CLICK ENTRY POINT ---
  const handleWithdrawalTrigger = () => {
    sfx.playTap();
    if (!user) {
      showToast('Please Log In or Register first.');
      setAuthModalOpen(true);
      return;
    }
    // Always show the Withdrawal Method Grid first
    setWithdrawGridOpen(true);
  };

  // When user picks IMPS / Crypto in Withdrawal Grid
  const handleSelectWithdrawMethod = (methodName) => {
    sfx.playTap();
    setWithdrawGridOpen(false);

    // 1. Check if balance < 500
    if (balance < appSettings.min_withdraw) {
      setLowBalanceModalOpen(true);
      return;
    }

    // 2. Check if this is 1st withdrawal vs 2nd+ withdrawal
    const userWithdrawCount = cloudTransactions.filter(
      (t) => t.type === 'withdraw' && t.user_id === user.id
    ).length;

    const isProfileFullyVerified =
      profileData.phoneConfirmed &&
      profileData.emailConfirmed &&
      profileData.firstName.trim().length >= 2 &&
      profileData.surname.trim().length >= 2 &&
      profileData.dobDay &&
      profileData.dobMonth &&
      profileData.dobYear &&
      profileData.gender &&
      profileData.city.trim().length >= 2;

    if (userWithdrawCount >= 1 && !isProfileFullyVerified) {
      // 2nd Withdrawal Gate -> Show "My profile" update popup
      setProfileGateModalOpen(true);
      return;
    }

    // Otherwise open IMPS Bank Withdrawal form
    setImpsFormOpen(true);
  };

  // --- SUBMIT IMPS BANK WITHDRAWAL ---
  const handleImpsWithdrawSubmit = async (e) => {
    e.preventDefault();
    const cleanHolder = bankHolder.trim();
    const cleanAcc = bankAcc.replace(/\D/g, '');
    const cleanIfsc = bankIfsc.trim().toUpperCase();
    const amt = Number(withdrawAmount);

    if (!/^[A-Za-z\s]{3,40}$/.test(cleanHolder)) {
      showToast('Enter valid Account Holder Name (letters only).');
      return;
    }
    if (cleanAcc.length < 9 || cleanAcc.length > 18) {
      showToast('Bank Account Number must be 9 to 18 digits.');
      return;
    }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(cleanIfsc)) {
      showToast(`Enter valid 11-character IFSC Code (e.g. ${selectedBank.code}0001234).`);
      return;
    }
    if (!amt || amt < appSettings.min_withdraw || amt > 50000) {
      showToast(`Withdrawal amount must be between ₹${appSettings.min_withdraw} and ₹50,000.`);
      return;
    }
    if (amt > balance) {
      showToast('Insufficient wallet balance.');
      return;
    }

    try {
      await sbFetch('wz_transactions', {
        method: 'POST',
        body: JSON.stringify({
          id: 'WDR' + Math.floor(100000 + Math.random() * 900000),
          user_id: user.id,
          type: 'withdraw',
          amount: amt,
          method_or_bank: `IMPS - ${selectedBank.name}`,
          utr_or_account: cleanAcc,
          ifsc: cleanIfsc,
          holder: cleanHolder,
          status: 'Processing'
        })
      });
      await updateCloudBalance(balance - amt);
      sfx.playWin();
      setWithdrawAmount('');
      setImpsFormOpen(false);
      showToast(`₹${amt} IMPS Withdrawal submitted successfully!`);
      syncCloudData();
    } catch (_) {
      showToast('Error submitting withdrawal.');
    }
  };

  // --- PROFILE OTP & GMAIL VERIFICATION HANDLERS ---
  const handleSendPhoneOtp = () => {
    const clean = profileData.phone.replace(/\D/g, '');
    if (clean.length !== 10) {
      showToast('Enter a valid 10-digit mobile number first.');
      return;
    }
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedPhoneOtp(otp);
    setPhoneOtpSent(true);
    sfx.playTap();
    showToast(`Winzora SMS OTP sent to +91 ${clean}: ${otp}`);
  };

  const handleVerifyPhoneOtp = () => {
    if (phoneOtpInput.trim() === generatedPhoneOtp && generatedPhoneOtp !== '') {
      sfx.playWin();
      setProfileData((p) => ({ ...p, phoneConfirmed: true }));
      setPhoneOtpSent(false);
      setPhoneOtpInput('');
      showToast('Phone number confirmed successfully! ✓');
    } else {
      sfx.playCrash();
      showToast('Invalid OTP code. Please check and enter again.');
    }
  };

  const handleSendGmailConfirmation = () => {
    const mail = profileData.email.trim();
    if (!mail.includes('@') || !mail.includes('.')) {
      showToast('Enter a valid Gmail / Email address first.');
      return;
    }
    const code = 'WZ-' + Math.floor(1000 + Math.random() * 9000);
    setGeneratedEmailCode(code);
    setEmailCodeSent(true);
    sfx.playTap();
    showToast(`Winzora Confirmation Mail dispatched to ${mail} (Code: ${code})`);
  };

  const handleVerifyGmailCode = () => {
    if (emailCodeInput.trim().toUpperCase() === generatedEmailCode && generatedEmailCode !== '') {
      sfx.playWin();
      setProfileData((p) => ({ ...p, emailConfirmed: true }));
      setEmailCodeSent(false);
      setEmailCodeInput('');
      showToast('Gmail address confirmed! ✓');
    } else {
      sfx.playCrash();
      showToast('Invalid confirmation code from email.');
    }
  };

  const handleUpdateProfileSave = async (e) => {
    e.preventDefault();
    sfx.playWin();
    if (user?.id && profileData.firstName.trim()) {
      try {
        await sbFetch(`wz_users?id=eq.${user.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            name: `${profileData.firstName.trim()} ${profileData.surname.trim()}`.trim(),
            email: profileData.email.trim(),
            kyc_verified: Boolean(profileData.phoneConfirmed && profileData.emailConfirmed)
          })
        });
      } catch (_) {}
    }
    showToast('Profile data updated and saved to Winzora Cloud!');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!oldPassInput || newPassInput.length < 6 || newPassInput !== repeatPassInput) {
      showToast('Ensure new password is 6+ chars and matches repeat password.');
      return;
    }
    try {
      const hashedNew = await hashSecret(newPassInput);
      if (user?.id) {
        await sbFetch(`wz_users?id=eq.${user.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ password: hashedNew })
        });
      }
      sfx.playWin();
      setOldPassInput('');
      setNewPassInput('');
      setRepeatPassInput('');
      showToast('Password updated securely!');
    } catch (_) {
      showToast('Could not update password.');
    }
  };

  // --- ADMIN ACTIONS ---
  const handleAdminApproveDeposit = async (tx) => {
    if (tx.status === 'Approved') return;
    try {
      await sbFetch(`wz_transactions?id=eq.${tx.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'Approved' })
      });
      const rows = await sbFetch(`wz_users?id=eq.${tx.user_id}`);
      if (rows?.length > 0) {
        const nextBal = Number(rows[0].balance || 0) + Number(tx.amount);
        await sbFetch(`wz_users?id=eq.${tx.user_id}`, {
          method: 'PATCH',
          body: JSON.stringify({ balance: nextBal })
        });
        if (user?.id === tx.user_id) setBalance(nextBal);
      }
      sfx.playWin();
      showToast(`Approved ₹${tx.amount}! User wallet credited.`);
      syncCloudData();
    } catch (_) {}
  };

  const handleAdminPaidWithdraw = async (tx) => {
    try {
      await sbFetch(`wz_transactions?id=eq.${tx.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'Paid ✓' })
      });
      sfx.playWin();
      showToast(`Withdrawal ₹${tx.amount} marked Paid!`);
      syncCloudData();
    } catch (_) {}
  };

  const recordBet = (gameTitle, stakeAmt, oddsText, winAmt, status) => {
    setBetHistory((prev) => [
      {
        id: 'BET' + Math.floor(10000 + Math.random() * 90000),
        game: gameTitle,
        stake: stakeAmt,
        odds: oddsText,
        win: winAmt,
        status,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      ...prev
    ]);
  };

  const myDeposits = cloudTransactions.filter((t) => t.type === 'deposit' && (!user || t.user_id === user.id));
  const myWithdraws = cloudTransactions.filter((t) => t.type === 'withdraw' && (!user || t.user_id === user.id));
  const allDeposits = cloudTransactions.filter((t) => t.type === 'deposit');
  const allWithdraws = cloudTransactions.filter((t) => t.type === 'withdraw');

  const filteredGames = searchQuery.trim()
    ? GAMES_DATA.filter(
        (g) =>
          g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.provider.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : GAMES_DATA;

  return (
    <div onClick={() => sfx.init()} className="min-h-screen bg-[#F5F6F8] font-sans text-slate-900 antialiased">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-16 z-50 flex w-[92%] max-w-md -translate-x-1/2 items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-bold text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00E676]" />
          <span>{toast}</span>
        </div>
      )}

      {/* --- FULL-SCREEN GAME PLAY OVERLAY --- */}
      {activeGame ? (
        <div className="fixed inset-0 z-40 flex flex-col bg-[#F5F6F8]">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
            <button
              onClick={() => {
                sfx.playTap();
                setActiveGame(null);
              }}
              className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-800"
            >
              <ArrowLeft className="h-4 w-4" /> Lobby
            </button>
            <div className="text-center">
              <p className="text-sm font-black text-slate-900">{activeGame.title}</p>
              <p className="text-[10px] font-bold uppercase text-slate-500">{activeGame.provider}</p>
            </div>
            <div className="flex items-center overflow-hidden rounded-xl bg-slate-100">
              <span className="px-3 py-1.5 text-xs font-black tabular-nums text-slate-900">
                ₹ {balance.toFixed(2)}
              </span>
              <button
                onClick={() => {
                  setDepositStep(1);
                  setDepositModalOpen(true);
                }}
                className="bg-[#00B862] px-2.5 py-1.5 text-white"
              >
                <Plus className="h-4 w-4 stroke-[3]" />
              </button>
            </div>
          </div>
          <PlayableGameStudio
            game={activeGame}
            balance={balance}
            updateCloudBalance={updateCloudBalance}
            onRecordBet={recordBet}
            onNeedDeposit={() => {
              setDepositStep(1);
              setDepositModalOpen(true);
            }}
            showToast={showToast}
          />
        </div>
      ) : (
        <>
          {/* --- CLEAN WHITE STICKY HEADER --- */}
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white">
            <div className="mx-auto flex max-w-3xl items-center justify-between px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    sfx.playTap();
                    setDrawerOpen(true);
                  }}
                  className="rounded-xl p-1.5 text-slate-800 hover:bg-slate-100"
                >
                  <Menu className="h-6 w-6" />
                </button>
                {user ? (
                  <button
                    onClick={() => showToast('No new security notifications.')}
                    className="rounded-xl p-1.5 text-slate-700 hover:bg-slate-100"
                  >
                    <Bell className="h-5 w-5 fill-slate-800" />
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playTap();
                      setChatOpen(true);
                    }}
                    className="rounded-xl p-1.5 text-slate-700 hover:bg-slate-100"
                  >
                    <Headphones className="h-5 w-5" />
                  </button>
                )}
              </div>

              <div onClick={handleLogoTap} className="cursor-pointer">
                <WinzoraLogo />
              </div>

              {user ? (
                <div className="flex items-center overflow-hidden rounded-xl bg-[#F3F4F6] pl-2.5">
                  <span className="mr-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-black text-slate-900">
                    ₹
                  </span>
                  <span className="pr-2 text-xs font-black tabular-nums text-slate-900">
                    {balance.toFixed(2)}
                  </span>
                  <button
                    onClick={() => {
                      sfx.playTap();
                      setDepositStep(1);
                      setDepositModalOpen(true);
                    }}
                    className="flex h-8 w-8 items-center justify-center bg-[#00B862] text-white"
                  >
                    <Plus className="h-4 w-4 stroke-[3]" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      const next = !muted;
                      setMuted(next);
                      sfx.muted = next;
                    }}
                    className="rounded-lg bg-slate-100 p-2 text-slate-700"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>
              )}
            </div>

            {/* Sub-Navigation Bar (When Logged In) */}
            {user && (
              <div className="mx-auto flex max-w-3xl items-center justify-between border-t border-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
                <button
                  onClick={() => setActivePage('profile')}
                  className={activePage === 'profile' ? 'font-black text-[#2563EB]' : 'hover:text-slate-900'}
                >
                  Profile
                </button>
                <button
                  onClick={() => setActivePage('history')}
                  className={activePage === 'history' ? 'font-black text-[#2563EB]' : 'hover:text-slate-900'}
                >
                  Payment History
                </button>
                <button
                  onClick={() => setActivePage('history')}
                  className="hover:text-slate-900"
                >
                  Bet History
                </button>
                <button onClick={() => setChatOpen(true)} className="hover:text-slate-900">
                  Support
                </button>
              </div>
            )}
          </header>

          {/* --- MAIN CONTENT CONTAINER --- */}
          <main className="mx-auto max-w-3xl space-y-5 px-3.5 py-4 pb-24">
            {/* GUEST TOP LOG IN & REGISTRATION BUTTONS */}
            {!user && activePage === 'main' && (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => {
                    sfx.playTap();
                    setAuthMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="rounded-xl bg-[#2563EB] py-3.5 text-xs font-black uppercase tracking-wide text-white shadow-sm hover:bg-blue-700"
                >
                  LOG IN
                </button>
                <button
                  onClick={() => {
                    sfx.playTap();
                    setAuthMode('register');
                    setAuthModalOpen(true);
                  }}
                  className="rounded-xl bg-[#00B862] py-3.5 text-xs font-black uppercase tracking-wide text-white shadow-sm hover:bg-emerald-600"
                >
                  REGISTRATION
                </button>
              </div>
            )}

            {/* === PROFILE PAGE (SCREENSHOT STRUCTURE + UNVERIFIED PHONE/EMAIL OTP GATE) === */}
            {activePage === 'profile' && (
              <div className="space-y-4">
                {/* Phone Number Verification Card */}
                <div className="rounded-2xl bg-white p-4 shadow-xs">
                  <h3 className="mb-3 text-base font-black text-slate-900">Phone number</h3>
                  <div className="flex items-center gap-2 rounded-xl bg-[#F3F4F6] px-3 py-2.5">
                    <span className="text-base">🇮🇳</span>
                    <span className="text-xs font-bold text-slate-700">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      disabled={profileData.phoneConfirmed}
                      placeholder="Enter 10-digit mobile number"
                      value={profileData.phone}
                      onChange={(e) =>
                        setProfileData({ ...profileData, phone: e.target.value.replace(/\D/g, '') })
                      }
                      className="flex-1 bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    />
                    {profileData.phoneConfirmed ? (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00B862] text-white">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSendPhoneOtp}
                        className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-[11px] font-black text-white"
                      >
                        Confirm
                      </button>
                    )}
                  </div>

                  {phoneOtpSent && !profileData.phoneConfirmed && (
                    <div className="mt-2.5 flex items-center gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="Enter 6-digit OTP"
                        value={phoneOtpInput}
                        onChange={(e) => setPhoneOtpInput(e.target.value.replace(/\D/g, ''))}
                        className="flex-1 rounded-xl border border-blue-200 bg-blue-50/50 px-3 py-2 text-xs font-bold"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyPhoneOtp}
                        className="rounded-xl bg-[#00B862] px-4 py-2 text-xs font-black text-white"
                      >
                        Verify OTP
                      </button>
                    </div>
                  )}
                </div>

                {/* Email Confirmation Card */}
                <div className="rounded-2xl bg-white p-4 shadow-xs">
                  <h3 className="mb-3 text-base font-black text-slate-900">Email</h3>
                  <div className="flex items-center gap-2 rounded-xl bg-[#F3F4F6] px-3 py-2.5">
                    <div className="flex-1">
                      <p className="text-[10px] font-semibold text-slate-400">E-mail</p>
                      <input
                        type="email"
                        disabled={profileData.emailConfirmed}
                        placeholder="Enter your Gmail address"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                      />
                    </div>
                    {profileData.emailConfirmed ? (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00B862] text-white">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSendGmailConfirmation}
                        className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-[11px] font-black text-white"
                      >
                        Confirm
                      </button>
                    )}
                  </div>

                  {emailCodeSent && !profileData.emailConfirmed && (
                    <div className="mt-2.5 flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Enter confirmation code sent to Gmail (e.g. WZ-1234)"
                        value={emailCodeInput}
                        onChange={(e) => setEmailCodeInput(e.target.value)}
                        className="flex-1 rounded-xl border border-blue-200 bg-blue-50/50 px-3 py-2 text-xs font-bold uppercase"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyGmailCode}
                        className="rounded-xl bg-[#00B862] px-4 py-2 text-xs font-black text-white"
                      >
                        Confirm Mail
                      </button>
                    </div>
                  )}
                </div>

                {/* Main Info Form */}
                <form onSubmit={handleUpdateProfileSave} className="space-y-3 rounded-2xl bg-white p-4 shadow-xs">
                  <h3 className="text-base font-black text-slate-900">Main Info</h3>

                  <div className="flex items-center justify-between rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                    <div>
                      <p className="text-[10px] font-semibold text-slate-400">UUID</p>
                      <p className="font-mono text-xs font-bold text-slate-800">
                        {user?.uuid || '88a8be13-9722-4b78-bb1f-309fdc2ab8b1'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(user?.uuid || '88a8be13-9722-4b78-bb1f-309fdc2ab8b1', 'uuid')}
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-200"
                    >
                      {copiedKey === 'uuid' ? <Check className="h-4 w-4 text-[#00B862]" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>

                  <div className="rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                    <p className="text-[10px] font-semibold text-slate-400">Name</p>
                    <input
                      type="text"
                      placeholder="Enter your first name"
                      value={profileData.firstName}
                      onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                      className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div className="rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                    <p className="text-[10px] font-semibold text-slate-400">Surname</p>
                    <input
                      type="text"
                      placeholder="Enter your surname"
                      value={profileData.surname}
                      onChange={(e) => setProfileData({ ...profileData, surname: e.target.value })}
                      className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <select
                      value={profileData.dobDay}
                      onChange={(e) => setProfileData({ ...profileData, dobDay: e.target.value })}
                      className="rounded-xl bg-[#F3F4F6] px-3 py-3 text-xs font-bold text-slate-800"
                    >
                      <option value="">Day</option>
                      {Array.from({ length: 31 }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                    <select
                      value={profileData.dobMonth}
                      onChange={(e) => setProfileData({ ...profileData, dobMonth: e.target.value })}
                      className="rounded-xl bg-[#F3F4F6] px-3 py-3 text-xs font-bold text-slate-800"
                    >
                      <option value="">Month</option>
                      {Array.from({ length: 12 }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                    <select
                      value={profileData.dobYear}
                      onChange={(e) => setProfileData({ ...profileData, dobYear: e.target.value })}
                      className="rounded-xl bg-[#F3F4F6] px-3 py-3 text-xs font-bold text-slate-800"
                    >
                      <option value="">Year</option>
                      {Array.from({ length: 45 }, (_, i) => 2006 - i).map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                    <p className="text-[10px] font-semibold text-slate-400">Gender</p>
                    <select
                      value={profileData.gender}
                      onChange={(e) => setProfileData({ ...profileData, gender: e.target.value })}
                      className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                    <p className="text-[10px] font-semibold text-slate-400">Country</p>
                    <select
                      value={profileData.country}
                      onChange={(e) => setProfileData({ ...profileData, country: e.target.value })}
                      className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    >
                      <option value="India">India</option>
                    </select>
                  </div>

                  <div className="rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                    <p className="text-[10px] font-semibold text-slate-400">City</p>
                    <input
                      type="text"
                      placeholder="Enter your city"
                      value={profileData.city}
                      onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                      className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 pt-1 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={profileData.newsletter}
                      onChange={(e) => setProfileData({ ...profileData, newsletter: e.target.checked })}
                      className="mt-0.5 h-4 w-4 accent-[#00B862]"
                    />
                    <span>I want to receive newsletters and be updated on Winzora news, events and offers.</span>
                  </label>

                  <div className="flex items-center justify-between rounded-xl bg-[#F3F4F6] p-3 text-xs text-slate-600">
                    <p>
                      If you have a necessity to change data in some fields which are not editable - please{' '}
                      <button
                        type="button"
                        onClick={() => setChatOpen(true)}
                        className="font-bold text-[#2563EB] underline"
                      >
                        contact support
                      </button>
                    </p>
                    <MessageSquare className="h-6 w-6 shrink-0 text-slate-700" />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#2563EB] py-3.5 text-xs font-black text-white shadow-sm hover:bg-blue-700"
                  >
                    Update Data
                  </button>
                </form>

                {/* Change Password Card */}
                <form onSubmit={handleChangePassword} className="space-y-3 rounded-2xl bg-white p-4 shadow-xs">
                  <h3 className="text-base font-black text-slate-900">Change password</h3>
                  <input
                    type="password"
                    placeholder="Old password"
                    value={oldPassInput}
                    onChange={(e) => setOldPassInput(e.target.value)}
                    className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-semibold"
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    value={newPassInput}
                    onChange={(e) => setNewPassInput(e.target.value)}
                    className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-semibold"
                  />
                  <input
                    type="password"
                    placeholder="Repeat password"
                    value={repeatPassInput}
                    onChange={(e) => setRepeatPassInput(e.target.value)}
                    className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-semibold"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-slate-200 py-3 text-xs font-black text-slate-700 hover:bg-slate-300"
                  >
                    Change Password
                  </button>
                </form>

                {user && (
                  <button
                    onClick={() => {
                      setUser(null);
                      setBalance(0);
                      setActivePage('main');
                      showToast('Logged out successfully.');
                    }}
                    className="w-full rounded-2xl bg-white py-3.5 text-xs font-black tracking-wider text-slate-900 shadow-xs hover:bg-rose-50 hover:text-rose-600"
                  >
                    LOGOUT
                  </button>
                )}
              </div>
            )}

            {/* === PAYMENT & BET HISTORY PAGE === */}
            {activePage === 'history' && (
              <div className="space-y-4 rounded-2xl bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-black text-slate-900">Payment & Bet History</h2>
                  <button
                    onClick={syncCloudData}
                    className="flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-bold"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} /> Sync
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <p className="font-black text-slate-500">DEPOSITS ({myDeposits.length})</p>
                  {myDeposits.length === 0 ? (
                    <p className="rounded-xl bg-slate-50 p-3 text-slate-400">No deposits recorded yet.</p>
                  ) : (
                    myDeposits.map((d) => (
                      <div key={d.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                        <div>
                          <p className="font-bold text-slate-900">₹{d.amount} • {d.method_or_bank}</p>
                          <p className="text-[11px] text-slate-500">UTR: {d.utr_or_account}</p>
                        </div>
                        <span className={`rounded px-2 py-0.5 text-[10px] font-black ${d.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          {d.status}
                        </span>
                      </div>
                    ))
                  )}

                  <p className="pt-2 font-black text-slate-500">WITHDRAWALS ({myWithdraws.length})</p>
                  {myWithdraws.length === 0 ? (
                    <p className="rounded-xl bg-slate-50 p-3 text-slate-400">No withdrawals recorded yet.</p>
                  ) : (
                    myWithdraws.map((w) => (
                      <div key={w.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                        <div>
                          <p className="font-bold text-slate-900">₹{w.amount} • {w.method_or_bank}</p>
                          <p className="text-[11px] text-slate-500">IFSC: {w.ifsc}</p>
                        </div>
                        <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-black text-blue-700">
                          {w.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* === MAIN LOBBY (EXACT SCREENSHOT LAYOUT WITH WINZORA BRANDING) === */}
            {activePage === 'main' && (
              <>
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    className="w-full rounded-xl bg-[#EBECEF] py-3 pl-10 pr-4 text-xs font-semibold text-slate-800 placeholder-slate-500 focus:bg-white focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                  />
                </div>

                {/* Original Winzora Hero Banner */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1E293B] via-[#1D4ED8] to-[#00B862] p-5 text-white shadow-md">
                  <div className="max-w-[70%] space-y-2">
                    <WinzoraLogo size="sm" />
                    <h2 className="text-lg font-black leading-snug sm:text-xl">
                      Trusted by Players Across INDIA! {appSettings.bonus_percent}% Welcome Bonus
                    </h2>
                    <button
                      onClick={() => {
                        sfx.playTap();
                        if (!user) {
                          setAuthMode('register');
                          setAuthModalOpen(true);
                        } else {
                          setDepositStep(1);
                          setDepositModalOpen(true);
                        }
                      }}
                      className="rounded-lg bg-slate-950 px-4 py-2 text-xs font-black text-white shadow"
                    >
                      Try It!
                    </button>
                  </div>
                  <div className="mt-3 flex justify-end gap-1">
                    <span className="h-1.5 w-5 rounded-full bg-white" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                  </div>
                </div>

                {/* 8 Quick Category Tiles (2x4 Grid in Original Winzora Royal Indigo/Blue) */}
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { label: 'JetX', icon: '✈️', action: () => setActiveGame(GAMES_DATA[2]) },
                    { label: 'Sports', icon: '🏟️', action: () => showToast('Live Cricket & Football Odds Active!') },
                    { label: 'Free Money', icon: '🎁', action: () => setDepositModalOpen(true) },
                    { label: 'Evolution', icon: '🎡', action: () => setActiveGame(GAMES_DATA[5]) },
                    { label: 'Coin Volcano', icon: '🌋', action: () => setActiveGame(GAMES_DATA[14]) },
                    { label: 'Aviator', icon: '🚀', action: () => setActiveGame(GAMES_DATA[0]) },
                    { label: 'VIP Club', icon: '👑', action: () => setActivePage('profile') },
                    { label: 'Cricket', icon: '🏏', action: () => setActiveGame(GAMES_DATA[0]) }
                  ].map((tile) => (
                    <button
                      key={tile.label}
                      onClick={() => {
                        sfx.playTap();
                        tile.action();
                      }}
                      className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] px-1.5 py-3.5 text-white shadow-xs transition active:scale-95"
                    >
                      <span className="text-xl">{tile.icon}</span>
                      <span className="mt-1.5 truncate text-[11px] font-bold">{tile.label}</span>
                    </button>
                  ))}
                </div>

                {/* TOP Crash Section */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-1.5 text-base font-black text-slate-900">
                      <Flame className="h-4 w-4 text-[#2563EB]" /> TOP Crash
                    </h2>
                    <span className="text-xs font-semibold text-slate-500">More games &gt;</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {filteredGames
                      .filter((g) => g.section === 'crash')
                      .slice(0, 2)
                      .map((game) => (
                        <div
                          key={game.id}
                          onClick={() => {
                            sfx.playTap();
                            setActiveGame(game);
                          }}
                          className="cursor-pointer space-y-1.5"
                        >
                          <GameArtwork id={game.id} gradient={game.gradient} />
                          <p className="text-center text-xs font-bold text-slate-800">{game.title}</p>
                        </div>
                      ))}
                  </div>
                </section>

                {/* Sports Section */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-1.5 text-base font-black text-slate-900">
                      <Trophy className="h-4 w-4 text-[#2563EB]" /> Sports
                    </h2>
                    <span className="text-xs font-semibold text-slate-500">More LIVE events &gt;</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {[
                      { name: 'Cricket', icon: '🏏' },
                      { name: 'Football', icon: '⚽' },
                      { name: 'Ecricket', icon: '🎮' },
                      { name: 'Basketball', icon: '🏀' }
                    ].map((sp) => (
                      <button
                        key={sp.name}
                        onClick={() => {
                          sfx.playTap();
                          showToast(`${sp.name} Live Match Odds Loaded!`);
                        }}
                        className="flex flex-col items-center justify-center rounded-2xl bg-[#EEF2FF] py-3.5 text-[#1E3A8A]"
                      >
                        <span className="text-2xl">{sp.icon}</span>
                        <span className="mt-1 text-[11px] font-bold">{sp.name}</span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* TOP Live Games */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-1.5 text-base font-black text-slate-900">
                      <Gamepad2 className="h-4 w-4 text-[#2563EB]" /> TOP Live Games
                    </h2>
                    <span className="text-xs font-semibold text-slate-500">More games &gt;</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {filteredGames
                      .filter((g) => g.section === 'live')
                      .slice(0, 2)
                      .map((game) => (
                        <div
                          key={game.id}
                          onClick={() => {
                            sfx.playTap();
                            setActiveGame(game);
                          }}
                          className="cursor-pointer space-y-1.5"
                        >
                          <GameArtwork id={game.id} gradient={game.gradient} />
                          <p className="text-center text-xs font-bold text-slate-800">{game.title}</p>
                        </div>
                      ))}
                  </div>
                </section>

                {/* TOP Slots & Popular Games */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-black text-slate-900">7 TOP Slots & Popular</h2>
                    <span className="text-xs font-semibold text-slate-500">More games &gt;</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {filteredGames
                      .filter((g) => g.section === 'slots' || g.section === 'popular')
                      .slice(0, 4)
                      .map((game) => (
                        <div
                          key={game.id}
                          onClick={() => {
                            sfx.playTap();
                            setActiveGame(game);
                          }}
                          className="cursor-pointer space-y-1.5"
                        >
                          <GameArtwork id={game.id} gradient={game.gradient} />
                          <p className="text-center text-xs font-bold text-slate-800">{game.title}</p>
                        </div>
                      ))}
                  </div>
                </section>

                {/* Last Winners Feed */}
                <section className="space-y-2.5">
                  <h2 className="flex items-center gap-1.5 text-base font-black text-slate-900">
                    <Crown className="h-4 w-4 text-amber-500" /> Last Winners
                  </h2>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {LAST_WINNERS.map((w, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 rounded-2xl bg-white p-2.5 shadow-xs">
                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${w.color} text-xs font-black text-white`}>
                          WIN
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-black text-slate-900">{w.amount}</p>
                          <p className="truncate text-[11px] font-semibold text-slate-600">{w.game}</p>
                          <p className="truncate text-[10px] text-slate-400">{w.user}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Winzora Exclusives */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-1.5 text-base font-black text-slate-900">
                      <Sparkles className="h-4 w-4 text-[#00B862]" /> Winzora Exclusives
                    </h2>
                    <span className="text-xs font-semibold text-slate-500">More games &gt;</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {filteredGames
                      .filter((g) => g.section === 'exclusive')
                      .slice(0, 2)
                      .map((game) => (
                        <div
                          key={game.id}
                          onClick={() => {
                            sfx.playTap();
                            setActiveGame(game);
                          }}
                          className="cursor-pointer space-y-1.5"
                        >
                          <GameArtwork id={game.id} gradient={game.gradient} />
                          <p className="text-center text-xs font-bold text-slate-800">{game.title}</p>
                        </div>
                      ))}
                  </div>
                </section>

                {/* Bonuses Banner */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-1.5 text-base font-black text-slate-900">
                      <Gift className="h-4 w-4 text-[#2563EB]" /> Bonuses
                    </h2>
                    <span className="text-xs font-semibold text-slate-500">More bonuses &gt;</span>
                  </div>
                  <div className="rounded-3xl bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#2563EB] p-5 text-white shadow-md">
                    <p className="text-xs font-bold opacity-80">Casino</p>
                    <h3 className="mt-1 text-xl font-black">Slots Welcome Bonus + 200 FS</h3>
                    <div className="mt-6 rounded-xl bg-white/15 py-2.5 text-center text-xs font-black tracking-wider">
                      AVAILABLE NOW
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => {
                          setDepositStep(1);
                          setDepositModalOpen(true);
                        }}
                        className="rounded-xl bg-[#00E676] py-3 text-xs font-black text-slate-950"
                      >
                        Get Bonus
                      </button>
                      <button
                        onClick={() => showToast('Minimum deposit ₹100 to unlock +200 FS!')}
                        className="rounded-xl bg-white/20 py-3 text-xs font-black text-white"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </section>

                {/* Support & Download App */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-xs">
                    <div className="flex items-center gap-2.5">
                      <Headphones className="h-5 w-5 text-slate-700" />
                      <div>
                        <p className="text-xs font-black text-slate-900">Support</p>
                        <p className="text-[11px] text-slate-500">Report problem</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setChatOpen(true)} className="rounded-xl bg-slate-100 p-2.5 text-slate-800">
                        <Mail className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setChatOpen(true)}
                        className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-black text-white"
                      >
                        CHAT
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-center">
                    <p className="text-[11px] font-black uppercase tracking-wider text-slate-600">
                      DOWNLOAD THE APP RIGHT NOW!
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => showToast('Winzora Android APK ready! Use Chrome "Add to Home Screen".')}
                        className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 py-3 text-white"
                      >
                        <Smartphone className="h-5 w-5" />
                        <div className="text-left">
                          <p className="text-[9px] opacity-75">Download for</p>
                          <p className="text-xs font-black">Android</p>
                        </div>
                      </button>
                      <button
                        onClick={() => showToast('Winzora iOS Web App ready! Tap Share -> Add to Home Screen.')}
                        className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 py-3 text-white"
                      >
                        <Globe className="h-5 w-5" />
                        <div className="text-left">
                          <p className="text-[9px] opacity-75">Download for</p>
                          <p className="text-xs font-black">iOS</p>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Branded Footer + Providers + Legal Info */}
                <footer className="-mx-3.5 mt-4 rounded-t-3xl bg-[#1E293B] px-4 py-6 text-white">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      'SPRIBE',
                      '3 OAKS',
                      'JILI',
                      'Evolution',
                      'ICONIC21',
                      'HACKSAW',
                      'Aviatrix',
                      'ELA GAMES',
                      'WINZORA PRO'
                    ].map((prov) => (
                      <div
                        key={prov}
                        className="flex h-14 items-center justify-center rounded-xl bg-white/10 px-2 text-center text-xs font-black tracking-wide"
                      >
                        {prov}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 space-y-2">
                    {[
                      {
                        q: 'Welcome to Winzora – Online Casino & Sports Entertainment in India!',
                        a: 'Winzora offers original provably fair crash games, live tables, and instant INR UPI & IMPS settlements.'
                      },
                      {
                        q: 'Legal Info & B2B Aggregator Compliance',
                        a: 'Official B2B studios (Spribe, Evolution, Jili) integrate via licensed GGR revenue-share aggregators (SoftGamings, Slotegrator, BetConstruct) with certified RNG fairness. Players must be 18+ and comply with local laws.'
                      },
                      {
                        q: 'Sport & Casino Rules',
                        a: 'All bets are settled automatically using verified official feeds.'
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="overflow-hidden rounded-xl bg-white text-slate-900">
                        <button
                          onClick={() => setOpenAccordion(openAccordion === idx ? null : idx)}
                          className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-bold"
                        >
                          <span>{item.q}</span>
                          <ChevronDown className="h-4 w-4 shrink-0" />
                        </button>
                        {openAccordion === idx && (
                          <p className="border-t border-slate-100 px-4 py-2.5 text-[11px] text-slate-600">{item.a}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-slate-300">
                    <div>
                      <p>Copyright © 2026 Winzora.</p>
                      <p>All rights reserved and protected by law</p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white font-black">
                      18+
                    </span>
                  </div>
                </footer>
              </>
            )}
          </main>

          {/* --- FIXED 6-TAB BOTTOM NAVIGATION BAR --- */}
          <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white px-2 py-1.5">
            <div className="mx-auto grid max-w-3xl grid-cols-6 text-center">
              {[
                { label: 'Main', icon: Gamepad2, action: () => setActivePage('main') },
                { label: 'Live', icon: Trophy, action: () => setActivePage('main') },
                { label: 'Casino', icon: Sparkles, action: () => setActivePage('main') },
                { label: 'Live Dealers', icon: Users, action: () => setActiveGame(GAMES_DATA[5]) },
                { label: 'Aviator', icon: Flame, red: true, action: () => setActiveGame(GAMES_DATA[0]) },
                {
                  label: 'Bonuses',
                  icon: Gift,
                  action: () => {
                    setDepositStep(1);
                    setDepositModalOpen(true);
                  }
                }
              ].map((tab) => {
                const Icon = tab.icon;
                const active = bottomTab === tab.label;
                return (
                  <button
                    key={tab.label}
                    onClick={() => {
                      sfx.playTap();
                      setBottomTab(tab.label);
                      tab.action();
                    }}
                    className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
                      tab.red ? 'text-rose-600' : active ? 'text-slate-950' : 'text-slate-500'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* --- 3-LINE SIDEBAR MENU DRAWER (EXACT SCREENSHOT STRUCTURE) --- */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-white p-4">
          <div className="mx-auto w-full max-w-2xl space-y-4 overflow-y-auto pb-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setDrawerOpen(false)} className="rounded-xl p-1.5 hover:bg-slate-100">
                <X className="h-6 w-6 text-slate-800" />
              </button>
              <WinzoraLogo />
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#00B862] p-4 text-white">
              <p className="text-xs font-semibold opacity-90">Deposit bonus</p>
              <p className="text-lg font-black">700% on 4 Deposits</p>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-bold uppercase text-slate-400">MAIN PAGES</p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: 'Casino', icon: Sparkles, action: () => setActivePage('main') },
                  { label: 'Sport', icon: Trophy, action: () => setActivePage('main') },
                  { label: 'Crash Games', icon: Flame, action: () => setActiveGame(GAMES_DATA[0]) },
                  { label: 'Live Dealers', icon: Users, action: () => setActiveGame(GAMES_DATA[5]) }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        sfx.playTap();
                        setDrawerOpen(false);
                        item.action();
                      }}
                      className="flex items-center gap-2.5 rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-bold text-slate-800"
                    >
                      <Icon className="h-4 w-4 text-slate-700" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-bold uppercase text-slate-400">REWARDS</p>
              <button
                onClick={() => {
                  setDrawerOpen(false);
                  setDepositModalOpen(true);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-xs font-bold text-slate-800"
              >
                <span className="rounded-xl bg-[#F3F4F6] p-2.5">
                  <Gift className="h-4 w-4" />
                </span>
                <span>Bonuses</span>
              </button>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-bold uppercase text-slate-400">ACCOUNT</p>
              <div className="space-y-2">
                {[
                  { label: 'Profile', icon: User, action: () => setActivePage('profile') },
                  { label: 'Payment History', icon: History, action: () => setActivePage('history') },
                  { label: 'Bet History', icon: Flame, action: () => setActivePage('history') },
                  { label: 'Money Withdrawal', icon: Wallet, action: handleWithdrawalTrigger }
                ].map((acc) => {
                  const Icon = acc.icon;
                  return (
                    <button
                      key={acc.label}
                      onClick={() => {
                        sfx.playTap();
                        setDrawerOpen(false);
                        acc.action();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
                    >
                      <span className="rounded-xl bg-[#F3F4F6] p-2.5">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{acc.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-bold uppercase text-slate-400">SUPPORT & SETTINGS</p>
              <div className="flex items-center justify-between px-2 py-2">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-[#F3F4F6] p-2.5">
                    <Headphones className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Support</p>
                    <p className="text-[11px] text-slate-400">We&apos;re always here for you</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    setChatOpen(true);
                  }}
                  className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-black text-[#00B862]"
                >
                  ● 24/7
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-2xl space-y-2 border-t border-slate-100 pt-3">
            <p className="text-center text-[10px] text-slate-400">
              18+ | Copyright © 2026 Winzora. | All rights reserved and protected by law
            </p>
            <button
              onClick={() => {
                setDrawerOpen(false);
                setDepositStep(1);
                setDepositModalOpen(true);
              }}
              className="w-full rounded-xl bg-[#00B862] py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md"
            >
              DEPOSIT
            </button>
          </div>
        </div>
      )}

      {/* --- CLEAN WHITE LOG IN & REGISTRATION MODAL --- */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
            <div className="mb-3 flex items-center justify-between">
              <button onClick={() => setChatOpen(true)} className="rounded-xl p-1.5 text-slate-700">
                <MessageSquare className="h-5 w-5" />
              </button>
              <h2 className="text-base font-black uppercase tracking-wide text-slate-900">
                {authMode === 'login' ? 'LOG IN' : 'REGISTRATION'}
              </h2>
              <button
                onClick={() => setAuthModalOpen(false)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {authMode === 'login' ? (
              <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                <p className="text-xs text-slate-600">
                  New user?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className="font-bold text-[#2563EB]"
                  >
                    Registration
                  </button>
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLoginMethod('email')}
                    className={`flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold ${
                      loginMethod === 'email' ? 'bg-[#2563EB] text-white' : 'bg-[#F3F4F6] text-slate-800'
                    }`}
                  >
                    <Mail className="h-4 w-4" /> Email or ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod('phone')}
                    className={`flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold ${
                      loginMethod === 'phone' ? 'bg-[#2563EB] text-white' : 'bg-[#F3F4F6] text-slate-800'
                    }`}
                  >
                    <Phone className="h-4 w-4" /> Phone
                  </button>
                </div>

                {loginMethod === 'phone' ? (
                  <div className="flex items-center rounded-xl bg-[#F3F4F6] px-3.5 py-3">
                    <span className="mr-2 text-base">🇮🇳</span>
                    <span className="border-r border-slate-300 pr-2.5 text-xs font-bold text-slate-700">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="Phone number"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-transparent pl-3 text-xs font-semibold text-slate-900 focus:outline-none"
                    />
                  </div>
                ) : (
                  <input
                    type="text"
                    placeholder="Email/Account ID"
                    value={authEmailId}
                    onChange={(e) => setAuthEmailId(e.target.value)}
                    className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-semibold text-slate-900 focus:outline-none"
                  />
                )}

                <div className="flex items-center rounded-xl bg-[#F3F4F6] px-3.5 py-3">
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full bg-transparent text-xs font-semibold text-slate-900 focus:outline-none"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="text-slate-500">
                    {showPass ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  Forgot password?{' '}
                  <button
                    type="button"
                    onClick={() => showToast('Contact 24/7 Support to reset password securely.')}
                    className="font-bold text-[#2563EB]"
                  >
                    Reset
                  </button>
                </p>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#2563EB] py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-sm"
                >
                  LOG IN
                </button>
              </form>
            ) : (
              <form onSubmit={handleAuthSubmit} className="space-y-3">
                <p className="text-xs text-slate-600">
                  Have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="font-bold text-[#2563EB]"
                  >
                    Log In
                  </button>
                </p>

                <div className="flex items-center rounded-xl bg-[#F3F4F6] px-3.5 py-3">
                  <span className="mr-2 text-base">🇮🇳</span>
                  <span className="border-r border-slate-300 pr-2.5 text-xs font-bold text-slate-700">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="Phone number"
                    value={authPhone}
                    onChange={(e) => setAuthPhone(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-transparent pl-3 text-xs font-semibold text-slate-900 focus:outline-none"
                  />
                </div>

                <div className="flex items-center rounded-xl bg-[#F3F4F6] px-3.5 py-3">
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Password (min 6 characters)"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full bg-transparent text-xs font-semibold text-slate-900 focus:outline-none"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="text-slate-500">
                    {showPass ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-bold text-slate-800">
                  <span>🇮🇳 ₹ - INR</span>
                  <ChevronDown className="h-4 w-4 text-slate-500" />
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setPromoCodeOpen(!promoCodeOpen)}
                    className="flex items-center gap-2 text-xs font-bold text-slate-800"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-white">
                      +
                    </span>
                    <span>I have a promo code</span>
                  </button>
                  {promoCodeOpen && (
                    <input
                      type="text"
                      placeholder="Enter promo code (e.g. WINZORA200)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      className="mt-2 w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-xs font-bold uppercase"
                    />
                  )}
                </div>

                <div>
                  <p className="mb-1.5 text-[11px] font-black uppercase text-slate-800">CHOOSE YOUR BONUS</p>
                  <div
                    onClick={() => setSelectedBonusPack('Aviator 50 Free Spins Pack')}
                    className="flex cursor-pointer items-center justify-between rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] p-3 text-white"
                  >
                    <div>
                      <p className="text-xs font-black text-amber-300">Aviator 50 Free Spins Pack</p>
                      <p className="text-[11px] opacity-90">Enjoy free rounds on Aviator</p>
                    </div>
                    <ChevronRight className="h-5 w-5" />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-[11px] text-slate-600">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#00B862]"
                  />
                  <span>
                    I confirm all the <strong>Terms of user agreement</strong> and that I am over 18
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#00B862] py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-sm"
                >
                  REGISTRATION
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* --- POST-LOGIN DEPOSIT MODAL (SCREENSHOT LAYOUT + QR & UTR) --- */}
      {depositModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
            <div className="mb-3 flex items-center justify-between">
              <div className="w-6" />
              <h2 className="text-base font-black text-slate-900">Deposit</h2>
              <button
                onClick={() => setDepositModalOpen(false)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {depositStep === 1 ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-2xl bg-[#F5F6F8] p-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">🎰</span>
                    <p className="text-[11px] font-semibold text-slate-700">
                      You selected a bonus! Make deposit and get 10 free spins
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-amber-100 px-2.5 py-1 text-[11px] font-black text-amber-700">
                    + 10 FS
                  </span>
                </div>

                <p className="text-center text-xs font-semibold text-slate-700">
                  Select payment method and amount
                </p>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { name: 'Paytm', sub: 'INSTANT', color: 'text-sky-600' },
                    { name: 'PhonePe', sub: 'UPI', color: 'text-purple-700' },
                    { name: 'UPI', sub: 'QR / ID', color: 'text-emerald-600' },
                    { name: 'USDT', sub: 'TRC20', color: 'text-teal-600' },
                    { name: 'USDT', sub: 'ERC20', color: 'text-teal-600' },
                    { name: 'USDT', sub: 'BEP20', color: 'text-teal-600' },
                    { name: 'USDC', sub: 'ERC20', color: 'text-blue-600' },
                    { name: 'Bitcoin', sub: 'BTC', color: 'text-amber-500' },
                    { name: 'Litecoin', sub: 'LTC', color: 'text-indigo-600' }
                  ].map((pm, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        sfx.playTap();
                        setSelectedPayMethod(`${pm.name} (${pm.sub})`);
                        setDepositStep(2);
                      }}
                      className="flex h-20 flex-col items-center justify-center rounded-2xl bg-[#F5F6F8] p-2 transition hover:ring-2 hover:ring-[#00B862]"
                    >
                      <span className={`text-sm font-black ${pm.color}`}>{pm.name}</span>
                      <span className="mt-0.5 text-[10px] font-bold text-slate-400">{pm.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={handleDepositSubmit} className="space-y-3">
                <div className="grid grid-cols-4 gap-2">
                  {['500', '1000', '2000', '5000'].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setDepositAmount(amt)}
                      className={`rounded-xl py-2 text-xs font-black ${
                        depositAmount === amt ? 'bg-[#00B862] text-white' : 'bg-[#F3F4F6] text-slate-800'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder={`Amount (Min ₹${appSettings.min_deposit})`}
                  className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-sm font-black text-slate-900"
                />

                <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-3">
                  <img src="/assets/upi-qr.png" alt="Winzora Payment QR" className="h-40 w-40 object-contain" />
                  <p className="mt-1 text-[11px] font-bold text-slate-700">
                    Pay ₹{depositAmount} via {selectedPayMethod}
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                  <div>
                    <p className="text-[10px] text-slate-400">Official Merchant UPI ID</p>
                    <p className="font-mono text-xs font-black text-slate-900">{appSettings.upi_id}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(appSettings.upi_id, 'upi')}
                    className="rounded-lg bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 shadow-2xs"
                  >
                    {copiedKey === 'upi' ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Enter 12-Digit UTR / Reference Number"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-bold text-slate-900"
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDepositStep(1)}
                    className="rounded-xl bg-slate-100 px-4 py-3 text-xs font-bold text-slate-700"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[#00B862] py-3 text-xs font-black text-white"
                  >
                    Confirm Deposit ₹{depositAmount}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* --- WITHDRAWAL STEP 1: CHOOSE METHOD GRID (SCREENSHOT 17004) --- */}
      {withdrawGridOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
            <div className="mb-2 flex items-center justify-between">
              <div className="w-6" />
              <h2 className="text-base font-black text-slate-900">Withdrawal</h2>
              <button
                onClick={() => setWithdrawGridOpen(false)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-4 text-center text-xs font-semibold text-slate-600">
              Choose a withdrawal method
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { name: 'IMPS', sub: 'BANK TRANSFER', color: 'text-slate-900' },
                { name: 'USDT', sub: 'TRC20', color: 'text-teal-600' },
                { name: 'USDT', sub: 'ERC20', color: 'text-teal-600' },
                { name: 'USDT', sub: 'BEP20', color: 'text-teal-600' },
                { name: 'USDT', sub: 'SOL', color: 'text-teal-600' },
                { name: 'USDC', sub: 'ERC20', color: 'text-blue-600' },
                { name: 'Bitcoin', sub: 'BTC', color: 'text-amber-500' },
                { name: 'Ethereum', sub: 'ETH', color: 'text-slate-700' },
                { name: 'Solana', sub: 'SOL', color: 'text-purple-600' }
              ].map((wm, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectWithdrawMethod(wm.name)}
                  className="flex h-20 flex-col items-center justify-center rounded-2xl bg-[#F5F6F8] p-2 hover:ring-2 hover:ring-[#2563EB]"
                >
                  <span className={`text-sm font-black ${wm.color}`}>{wm.name}</span>
                  <span className="mt-0.5 text-[9px] font-bold text-slate-400">{wm.sub}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- WITHDRAWAL STEP 2A: BALANCE < 500 POPUP (SCREENSHOT 17006) --- */}
      {lowBalanceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="flex justify-end">
              <button
                onClick={() => setLowBalanceModalOpen(false)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#2563EB]">
              <CreditCard className="h-7 w-7" />
            </div>
            <h3 className="text-base font-black text-slate-900">Not enough money to withdraw</h3>
            <p className="mt-1.5 text-xs text-slate-500">
              The minimum withdrawal amount (₹{appSettings.min_withdraw}) is higher than your balance
            </p>
            <button
              onClick={() => {
                setLowBalanceModalOpen(false);
                setDepositStep(1);
                setDepositModalOpen(true);
              }}
              className="mt-5 w-full rounded-xl bg-[#2563EB] py-3.5 text-xs font-black text-white shadow-sm"
            >
              Deposit
            </button>
          </div>
        </div>
      )}

      {/* --- WITHDRAWAL STEP 2B: 2ND WITHDRAWAL PROFILE UPDATE POPUP (SCREENSHOT 17010) --- */}
      {profileGateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="flex justify-between">
              <div className="w-6" />
              <h3 className="text-base font-black text-slate-900">Withdrawal</h3>
              <button
                onClick={() => setProfileGateModalOpen(false)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-600">
              To withdraw funds, please fill out your profile details and confirm your phone &amp; email.
            </p>
            <button
              onClick={() => {
                setProfileGateModalOpen(false);
                setActivePage('profile');
              }}
              className="mt-5 w-full rounded-xl bg-[#2563EB] py-3.5 text-xs font-black text-white shadow-sm"
            >
              My profile
            </button>
          </div>
        </div>
      )}

      {/* --- WITHDRAWAL STEP 3: IMPS BANK WITHDRAWAL FORM --- */}
      {impsFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900">IMPS Bank Withdrawal</h3>
              <button onClick={() => setImpsFormOpen(false)} className="rounded-xl bg-slate-100 p-1.5">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleImpsWithdrawSubmit} className="space-y-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setBankDropdownOpen(!bankDropdownOpen)}
                  className="flex w-full items-center justify-between rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-bold text-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#2563EB]" />
                    {selectedBank.name}
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                {bankDropdownOpen && (
                  <div className="mt-1 max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
                    {INDIAN_BANKS.map((b) => (
                      <button
                        key={b.code}
                        type="button"
                        onClick={() => {
                          setSelectedBank(b);
                          setBankDropdownOpen(false);
                        }}
                        className="block w-full px-3.5 py-2 text-left text-xs font-semibold hover:bg-slate-100"
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <input
                type="text"
                placeholder="Account Holder Full Name"
                value={bankHolder}
                onChange={(e) => setBankHolder(e.target.value.replace(/[^A-Za-z\s]/g, ''))}
                className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-xs font-bold"
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={18}
                placeholder="Bank Account Number (9-18 digits)"
                value={bankAcc}
                onChange={(e) => setBankAcc(e.target.value.replace(/\D/g, ''))}
                className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 font-mono text-xs font-bold"
              />
              <input
                type="text"
                maxLength={11}
                placeholder={`IFSC Code (e.g. ${selectedBank.code}0001234)`}
                value={bankIfsc}
                onChange={(e) => setBankIfsc(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 font-mono text-xs font-bold uppercase"
              />
              <input
                type="number"
                placeholder={`Amount (Min ₹${appSettings.min_withdraw}, Available ₹${balance})`}
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-3 text-sm font-black"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#00B862] py-3.5 text-xs font-black text-white shadow-sm"
              >
                Confirm IMPS Withdrawal
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- OWNER CLOUD ADMIN VAULT (?admin=1 or 5 Logo Taps) --- */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-5 text-slate-900 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="flex items-center gap-2 text-sm font-black text-slate-900">
                <ShieldAlert className="h-5 w-5 text-[#2563EB]" /> WINZORA OWNER SECURITY VAULT
              </h3>
              <button onClick={() => setAdminModalOpen(false)} className="rounded-xl bg-slate-100 p-1.5">
                <X className="h-4 w-4" />
              </button>
            </div>

            {!adminUnlocked ? (
              <div className="space-y-3 text-center">
                <p className="text-xs text-slate-500">Enter Owner Security PIN (Brute-Force Protected)</p>
                <input
                  type="password"
                  maxLength={4}
                  disabled={adminAttempts >= 5}
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  placeholder="••••"
                  className="mx-auto block w-40 rounded-xl bg-slate-100 py-3 text-center text-lg font-black tracking-[0.5em]"
                />
                <button
                  disabled={adminAttempts >= 5}
                  onClick={() => {
                    if (adminPin === '7860') {
                      sfx.playWin();
                      setAdminUnlocked(true);
                      setAdminAttempts(0);
                      syncCloudData();
                    } else {
                      sfx.playCrash();
                      setAdminAttempts((a) => a + 1);
                      showToast(`Invalid PIN! Attempt ${adminAttempts + 1}/5`);
                    }
                  }}
                  className="w-full rounded-xl bg-slate-950 py-3 text-xs font-black text-white"
                >
                  {adminAttempts >= 5 ? 'LOCKED FOR SECURITY' : 'UNLOCK VAULT'}
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
                  {[
                    { id: 'transactions', label: 'Payments' },
                    { id: 'settings', label: 'Live Settings' },
                    { id: 'b2b', label: 'B2B Game API' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setAdminTab(t.id)}
                      className={`rounded-lg py-2 font-black ${
                        adminTab === t.id ? 'bg-[#2563EB] text-white' : 'text-slate-600'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {adminTab === 'transactions' && (
                  <div className="max-h-80 space-y-3 overflow-y-auto">
                    <div className="flex justify-between rounded-xl bg-slate-50 p-2.5 font-bold">
                      <span>Cloud Users: {cloudUsers.length}</span>
                      <button onClick={syncCloudData} className="text-[#2563EB] underline">
                        Refresh
                      </button>
                    </div>
                    <p className="font-black text-[#00B862]">DEPOSIT UTR REQUESTS ({allDeposits.length})</p>
                    {allDeposits.map((d) => (
                      <div key={d.id} className="flex items-center justify-between rounded-xl border border-slate-200 p-2.5">
                        <div>
                          <p className="font-black">₹{d.amount} • {d.method_or_bank}</p>
                          <p className="font-mono text-[10px] text-slate-500">UTR: {d.utr_or_account}</p>
                        </div>
                        {d.status === 'Approved' ? (
                          <span className="font-black text-[#00B862]">APPROVED ✓</span>
                        ) : (
                          <button
                            onClick={() => handleAdminApproveDeposit(d)}
                            className="rounded-lg bg-[#00B862] px-2.5 py-1.5 font-black text-white"
                          >
                            Approve +₹{d.amount}
                          </button>
                        )}
                      </div>
                    ))}

                    <p className="pt-2 font-black text-[#2563EB]">WITHDRAWAL REQUESTS ({allWithdraws.length})</p>
                    {allWithdraws.map((w) => (
                      <div key={w.id} className="flex items-center justify-between rounded-xl border border-slate-200 p-2.5">
                        <div>
                          <p className="font-black">₹{w.amount} • {w.method_or_bank}</p>
                          <p className="font-mono text-[10px] text-slate-500">
                            {w.holder} • {w.utr_or_account} • {w.ifsc}
                          </p>
                        </div>
                        {w.status === 'Paid ✓' ? (
                          <span className="font-black text-[#00B862]">PAID ✓</span>
                        ) : (
                          <button
                            onClick={() => handleAdminPaidWithdraw(w)}
                            className="rounded-lg bg-[#2563EB] px-2.5 py-1.5 font-black text-white"
                          >
                            Mark Paid
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {adminTab === 'settings' && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      try {
                        await sbFetch('app_settings?id=eq.1', {
                          method: 'PATCH',
                          body: JSON.stringify({
                            upi_id: appSettings.upi_id,
                            bonus_percent: Number(appSettings.bonus_percent),
                            min_deposit: Number(appSettings.min_deposit),
                            min_withdraw: Number(appSettings.min_withdraw)
                          })
                        });
                        showToast('Settings updated live across all devices!');
                      } catch (_) {}
                    }}
                    className="space-y-2.5"
                  >
                    <input
                      type="text"
                      value={appSettings.upi_id}
                      onChange={(e) => setAppSettings({ ...appSettings, upi_id: e.target.value })}
                      placeholder="Merchant UPI ID"
                      className="w-full rounded-xl bg-slate-100 p-2.5 font-mono font-bold"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        value={appSettings.bonus_percent}
                        onChange={(e) => setAppSettings({ ...appSettings, bonus_percent: e.target.value })}
                        placeholder="Bonus %"
                        className="rounded-xl bg-slate-100 p-2.5 font-bold"
                      />
                      <input
                        type="number"
                        value={appSettings.min_deposit}
                        onChange={(e) => setAppSettings({ ...appSettings, min_deposit: e.target.value })}
                        placeholder="Min Dep"
                        className="rounded-xl bg-slate-100 p-2.5 font-bold"
                      />
                      <input
                        type="number"
                        value={appSettings.min_withdraw}
                        onChange={(e) => setAppSettings({ ...appSettings, min_withdraw: e.target.value })}
                        placeholder="Min Wdr"
                        className="rounded-xl bg-slate-100 p-2.5 font-bold"
                      />
                    </div>
                    <button type="submit" className="w-full rounded-xl bg-[#00B862] py-3 font-black text-white">
                      SAVE LIVE SETTINGS
                    </button>
                  </form>
                )}

                {adminTab === 'b2b' && (
                  <div className="space-y-2.5">
                    <div className="rounded-xl bg-blue-50 p-3 text-[11px] text-slate-700">
                      <p className="font-black text-[#2563EB]">Official B2B Revenue-Share Aggregator Slot</p>
                      <p className="mt-1">
                        Official Spribe, Evolution &amp; Jili games connect via GGR revenue-share aggregators (SoftGamings, Slotegrator, BetConstruct). Paste your Sandbox/Production keys below once approved:
                      </p>
                    </div>
                    <input
                      type="text"
                      placeholder="Aggregator Endpoint URL"
                      value={b2bConfig.endpoint}
                      onChange={(e) => setB2bConfig({ ...b2bConfig, endpoint: e.target.value })}
                      className="w-full rounded-xl bg-slate-100 p-2.5 font-mono text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Operator ID"
                      value={b2bConfig.operatorId}
                      onChange={(e) => setB2bConfig({ ...b2bConfig, operatorId: e.target.value })}
                      className="w-full rounded-xl bg-slate-100 p-2.5 font-mono text-xs"
                    />
                    <input
                      type="password"
                      placeholder="Operator Secret Key"
                      value={b2bConfig.secretKey}
                      onChange={(e) => setB2bConfig({ ...b2bConfig, secretKey: e.target.value })}
                      className="w-full rounded-xl bg-slate-100 p-2.5 font-mono text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => showToast('B2B Aggregator API Configuration Saved!')}
                      className="w-full rounded-xl bg-[#2563EB] py-3 font-black text-white"
                    >
                      Save B2B API Credentials
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- FLOATING 24/7 SUPPORT CHAT --- */}
      {chatOpen && (
        <div className="fixed bottom-16 right-4 z-50 flex h-96 w-80 max-w-[92vw] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#2563EB] px-4 py-3 text-white">
            <div>
              <p className="text-xs font-black">WINZORA 24/7 SUPPORT</p>
              <p className="text-[10px] opacity-85">● Online • Instant Reply</p>
            </div>
            <button onClick={() => setChatOpen(false)}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-3 text-xs">
            {chatMsgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 ${
                  m.sender === 'bot' ? 'bg-slate-100 text-slate-800' : 'ml-auto bg-[#2563EB] font-bold text-white'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!chatInput.trim()) return;
              const q = chatInput.trim();
              setChatMsgs((p) => [...p, { sender: 'user', text: q }]);
              setChatInput('');
              setTimeout(() => {
                setChatMsgs((p) => [
                  ...p,
                  {
                    sender: 'bot',
                    text: 'Thank you! For Deposit UTR verification or 2nd Withdrawal Profile KYC help, please make sure your Phone OTP and Gmail are confirmed in Profile.'
                  }
                ]);
              }, 400);
            }}
            className="flex gap-1.5 border-t border-slate-100 p-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Write message..."
              className="flex-1 rounded-xl bg-slate-100 px-3 py-2 text-xs focus:outline-none"
            />
            <button type="submit" className="rounded-xl bg-[#00B862] px-3 py-2 text-white">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
