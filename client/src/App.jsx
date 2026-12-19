import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Wallet,
  Plus,
  ArrowUpRight,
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
  Clock,
  LogOut,
  ChevronRight,
  Plane,
  Fish,
  Bomb,
  Dices,
  Sparkles,
  Crown
} from 'lucide-react';

// --- GAME CATALOG WITH RICH CUSTOM SVG THUMBNAILS ---
const GAMES = [
  {
    id: 'aviator',
    title: 'Aviator',
    provider: 'SPRIBE • CRASH',
    category: 'Crash',
    rtp: '98.5%',
    badge: 'LIVE MULTIPLIER',
    players: '6,420',
    accent: '#FF2E4C',
    bg: 'from-[#3B0914] via-[#1B0B14] to-[#0B0F17]',
    playable: true
  },
  {
    id: 'icefishing',
    title: 'Ice Fishing Live',
    provider: 'WINZORA • ARCADE',
    category: 'Fishing',
    rtp: '97.8%',
    badge: 'HOT',
    players: '4,180',
    accent: '#00E5FF',
    bg: 'from-[#062C43] via-[#0B1E2D] to-[#0B0F17]',
    playable: true
  },
  {
    id: 'mines',
    title: 'Diamond Mines',
    provider: 'WINZORA • ORIGINALS',
    category: 'Crash',
    rtp: '99.0%',
    badge: '24x MAX',
    players: '3,890',
    accent: '#00E676',
    bg: 'from-[#073322] via-[#0B1D1A] to-[#0B0F17]',
    playable: true
  },
  {
    id: 'dice',
    title: 'Lucky 7 Dice',
    provider: 'WINZORA • INSTANT',
    category: 'Casino',
    rtp: '98.0%',
    badge: '2x PAYOUT',
    players: '2,740',
    accent: '#D4AF37',
    bg: 'from-[#382908] via-[#1C160C] to-[#0B0F17]',
    playable: true
  },
  {
    id: 'teenpatti',
    title: 'Royal Teen Patti',
    provider: 'EVOLUTION • LIVE DEALER',
    category: 'Live Dealer',
    rtp: '97.4%',
    badge: 'LIVE HD',
    players: '5,910',
    accent: '#A855F7',
    bg: 'from-[#2A0E4A] via-[#160D29] to-[#0B0F17]',
    playable: false
  },
  {
    id: 'roulette',
    title: 'Lightning Roulette',
    provider: 'EVOLUTION • LIVE DEALER',
    category: 'Live Dealer',
    rtp: '97.3%',
    badge: '500x',
    players: '4,530',
    accent: '#F59E0B',
    bg: 'from-[#3A2006] via-[#1D130B] to-[#0B0F17]',
    playable: false
  }
];

const SPORTS_ODDS = [
  { id: 's1', league: 'IPL 2026 • T20 LIVE', match: 'India vs Australia', status: 'LIVE • 17.4 Ov', t1: 'IND', o1: 1.72, t2: 'AUS', o2: 2.18 },
  { id: 's2', league: 'T20 PREMIER', match: 'Mumbai Indians vs CSK', status: 'Today • 7:30 PM', t1: 'MI', o1: 1.88, t2: 'CSK', o2: 1.94 },
  { id: 's3', league: 'UEFA CHAMPIONS', match: 'Real Madrid vs Barcelona', status: 'Tonight • 12:30 AM', t1: 'RMA', o1: 2.05, t2: 'BAR', o2: 3.10 }
];

// --- REAL CANVAS AVIATOR GAME COMPONENT ---
function AviatorCanvasGame({ balance, setBalance, onRecordBet, onNeedDeposit, showToast }) {
  const canvasRef = useRef(null);
  const [stake, setStake] = useState('100');
  const [multiplier, setMultiplier] = useState(1.0);
  const [phase, setPhase] = useState('waiting'); // waiting | flying | crashed
  const [countdown, setCountdown] = useState(4);
  const [hasBet, setHasBet] = useState(false);
  const [cashedOutAt, setCashedOutAt] = useState(null);
  const [historyPills, setHistoryPills] = useState([2.45, 1.18, 6.82, 1.94, 12.4, 1.52]);

  const phaseRef = useRef(phase);
  const multRef = useRef(multiplier);
  phaseRef.current = phase;
  multRef.current = multiplier;

  // Game Round State Machine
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
          : Number((1.8 + Math.random() * 6.5).toFixed(2));

      interval = setInterval(() => {
        setMultiplier((prev) => {
          const step = prev < 2 ? 0.03 : prev < 5 ? 0.07 : 0.14;
          const next = Number((prev + step).toFixed(2));
          if (next >= targetCrash) {
            clearInterval(interval);
            setPhase('crashed');
            setHistoryPills((h) => [targetCrash, ...h.slice(0, 7)]);
            setHasBet(false);
            return targetCrash;
          }
          return next;
        });
      }, 80);
    } else if (phase === 'crashed') {
      const timeout = setTimeout(() => {
        setPhase('waiting');
      }, 2800);
      return () => clearTimeout(timeout);
    }
    return () => clearInterval(interval);
  }, [phase]);

  // HTML5 Canvas Flight Curve Animation
  useEffect(() => {
    let animId;
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Subtle Radar Grid
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 35) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (phaseRef.current === 'flying' || phaseRef.current === 'crashed') {
        const progress = Math.min((multRef.current - 1) / 4, 1);
        const endX = 35 + progress * (w - 85);
        const endY = h - 28 - Math.pow(progress, 0.85) * (h - 65);

        // Red Glow Area Under Curve
        const grad = ctx.createLinearGradient(0, endY, 0, h);
        grad.addColorStop(0, 'rgba(255, 46, 76, 0.38)');
        grad.addColorStop(1, 'rgba(255, 46, 76, 0.0)');

        ctx.beginPath();
        ctx.moveTo(20, h - 20);
        ctx.quadraticCurveTo(endX * 0.55, h - 22, endX, endY);
        ctx.lineTo(endX, h - 20);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Red Flight Curve Line
        ctx.beginPath();
        ctx.moveTo(20, h - 20);
        ctx.quadraticCurveTo(endX * 0.55, h - 22, endX, endY);
        ctx.strokeStyle = '#FF2E4C';
        ctx.lineWidth = 3.5;
        ctx.stroke();

        // Plane Marker if still flying
        if (phaseRef.current === 'flying') {
          ctx.fillStyle = '#FF2E4C';
          ctx.beginPath();
          ctx.arc(endX, endY, 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 16px sans-serif';
          ctx.fillText('✈️', endX - 10, endY - 8);
        }
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePlaceAviatorBet = () => {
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
    <div className="space-y-3">
      {/* Recent Multipliers Strip */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {historyPills.map((val, i) => (
          <span
            key={i}
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
              val >= 2 ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' : 'bg-cyan-500/15 text-cyan-300'
            }`}
          >
            {val.toFixed(2)}x
          </span>
        ))}
      </div>

      {/* Live Flight Radar Screen */}
      <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070A10]">
        <canvas ref={canvasRef} width={420} height={208} className="h-full w-full" />

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {phase === 'waiting' && (
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Next Flight In</p>
              <p className="text-4xl font-black text-white">{countdown}s</p>
            </div>
          )}
          {phase === 'flying' && (
            <p className="text-5xl font-black tracking-tight text-white drop-shadow-[0_0_20px_rgba(255,46,76,0.7)]">
              {multiplier.toFixed(2)}x
            </p>
          )}
          {phase === 'crashed' && (
            <div className="text-center">
              <p className="text-sm font-black uppercase tracking-widest text-[#FF2E4C]">FLEW AWAY!</p>
              <p className="text-4xl font-black text-[#FF2E4C]">{multiplier.toFixed(2)}x</p>
            </div>
          )}
        </div>
      </div>

      {/* Bet & Cashout Controls */}
      <div className="rounded-2xl border border-white/10 bg-[#121824] p-3">
        <div className="mb-2.5 flex items-center gap-2">
          <input
            type="number"
            value={stake}
            onChange={(e) => setStake(e.target.value)}
            disabled={hasBet}
            className="w-28 rounded-xl border border-white/15 bg-[#090D14] px-3 py-2 text-sm font-black text-white"
          />
          <div className="grid flex-1 grid-cols-4 gap-1.5">
            {['100', '500', '1000', '2500'].map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={hasBet}
                onClick={() => setStake(preset)}
                className="rounded-lg bg-white/10 py-2 text-[11px] font-bold hover:bg-white/20"
              >
                ₹{preset}
              </button>
            ))}
          </div>
        </div>

        {hasBet && phase === 'flying' ? (
          <button
            onClick={handleCashout}
            className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 py-3 text-sm font-black text-black shadow-lg"
          >
            CASHOUT ₹{Math.round(Number(stake) * multiplier)} ({multiplier.toFixed(2)}x)
          </button>
        ) : hasBet && phase === 'waiting' ? (
          <button
            disabled
            className="w-full rounded-xl bg-amber-500/20 py-3 text-xs font-extrabold text-[#D4AF37]"
          >
            BET LOCKED FOR NEXT FLIGHT (₹{stake})
          </button>
        ) : (
          <button
            onClick={handlePlaceAviatorBet}
            className="w-full rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-3 text-sm font-black text-black shadow-lg"
          >
            BET ₹{stake} {phase === 'flying' ? '(NEXT ROUND)' : ''}
          </button>
        )}
      </div>
    </div>
  );
}

// --- REAL INTERACTIVE ICE FISHING LIVE GAME ---
function IceFishingGame({ balance, setBalance, onRecordBet, onNeedDeposit, showToast }) {
  const [stake, setStake] = useState('100');
  const [fishes, setFishes] = useState([
    { id: 1, name: 'Arctic Trout', mult: 1.5, icon: '🐟', top: '22%', left: '15%' },
    { id: 2, name: 'Golden Koi', mult: 3.0, icon: '🐠', top: '52%', left: '62%' },
    { id: 3, name: 'King Shark', mult: 8.0, icon: '🦈', top: '72%', left: '28%' },
    { id: 4, name: 'Ice Pearl', mult: 2.0, icon: '🐡', top: '34%', left: '72%' }
  ]);

  useEffect(() => {
    const t = setInterval(() => {
      setFishes((prev) =>
        prev.map((f) => ({
          ...f,
          top: `${15 + Math.floor(Math.random() * 68)}%`,
          left: `${10 + Math.floor(Math.random() * 72)}%`
        }))
      );
    }, 1600);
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
    const caught = Math.random() < 0.55;
    if (caught) {
      const win = Math.round(amt * fish.mult);
      setBalance((b) => b + win);
      onRecordBet(`Ice Fishing (${fish.name})`, amt, `${fish.mult}x`, win, 'Won');
      showToast(`Caught ${fish.name}! Won ₹${win} (${fish.mult}x)`);
    } else {
      onRecordBet(`Ice Fishing (${fish.name})`, amt, `${fish.mult}x`, 0, 'Lost');
      showToast(`${fish.name} escaped! Try shooting again.`);
    }
  };

  return (
    <div className="space-y-3">
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-b from-[#063654] via-[#041D30] to-[#020E18]">
        <p className="absolute left-3 top-2.5 text-[11px] font-bold text-cyan-300">
          🎯 Tap swimming fish to cast net (Bet: ₹{stake})
        </p>
        {fishes.map((fish) => (
          <button
            key={fish.id}
            onClick={() => catchFish(fish)}
            style={{ top: fish.top, left: fish.left }}
            className="absolute flex flex-col items-center transition-all duration-1000 hover:scale-125"
          >
            <span className="text-3xl drop-shadow-lg">{fish.icon}</span>
            <span className="rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-black text-[#00E676]">
              {fish.mult}x
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#121824] p-2.5">
        <span className="text-xs font-bold text-gray-400">Net Bet:</span>
        {['50', '100', '500', '1000'].map((v) => (
          <button
            key={v}
            onClick={() => setStake(v)}
            className={`flex-1 rounded-lg py-1.5 text-xs font-extrabold ${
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
  // User & Auth State (Starts Logged Out or Register-First)
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState('register');
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPass, setFormPass] = useState('');
  const [kycPan, setKycPan] = useState('');
  const [kycVerified, setKycVerified] = useState(false);

  // Zero Default Balance
  const [balance, setBalance] = useState(0);

  // Navigation & Drawers
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('lobby'); // lobby | profile | history | bonus
  const [historyTab, setHistoryTab] = useState('deposits'); // deposits | withdraws | bets
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Deposit Modal (2-Step CroreBet Flow)
  const [depositOpen, setDepositOpen] = useState(false);
  const [depositStep, setDepositStep] = useState(1); // 1: Method & Amount | 2: QR & UTR
  const [payMethod, setPayMethod] = useState('PhonePe');
  const [depositAmount, setDepositAmount] = useState('500');
  const [utrInput, setUtrInput] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Withdraw Modal (Bank Account + IFSC + Holder Name, Blocked on ₹0)
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [bankHolder, setBankHolder] = useState('');
  const [bankAcc, setBankAcc] = useState('');
  const [bankIfsc, setBankIfsc] = useState('');
  const [withdrawAmt, setWithdrawAmt] = useState('');

  // Histories
  const [depositHistory, setDepositHistory] = useState([]);
  const [withdrawHistory, setWithdrawHistory] = useState([]);
  const [betHistory, setBetHistory] = useState([]);

  // Active Game Modal
  const [activeGame, setActiveGame] = useState(null);
  const [mineStake, setMineStake] = useState('100');
  const [mineGrid, setMineGrid] = useState([]);
  const [bombIdx, setBombIdx] = useState(3);
  const [diceStake, setDiceStake] = useState('100');

  // Sports Slip
  const [betSlip, setBetSlip] = useState(null);
  const [sportsStake, setSportsStake] = useState('500');

  // Smart Contextual Support Bot
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMsgs, setChatMsgs] = useState([
    {
      sender: 'bot',
      text: 'Hello! Welcome to WINZORA VIP Support. How can I assist you today? (Ask about Deposit, Withdraw, KYC, or Games)'
    }
  ]);

  const [toast, setToast] = useState('');
  const upiId = '9251063557@mbk';

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  // Auth Handler (Opens Deposit Flow right after Register like CroreBet)
  const handleAuth = (e) => {
    e.preventDefault();
    if (formPhone.trim().length < 10) {
      triggerToast('Sahi 10-digit mobile number daalein.');
      return;
    }
    const newUser = {
      id: 'WZ' + Math.floor(100000 + Math.random() * 900000),
      name: formName.trim() || 'VIP Player',
      phone: formPhone.trim(),
      email: formEmail.trim() || `${formPhone.trim()}@winzora.in`
    };
    setUser(newUser);
    setAuthModalOpen(false);
    triggerToast(`Account Ready! Welcome ${newUser.name}`);
    if (authTab === 'register') {
      setDepositStep(1);
      setDepositOpen(true);
    }
  };

  // Record Bet Helper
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

  // Deposit Submit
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
    triggerToast(`₹${amt} Deposit submitted! Admin verification ke baad balance update hoga.`);
  };

  // Open Withdraw Check (Blocks when balance is ₹0)
  const handleOpenWithdraw = () => {
    if (balance <= 0) {
      triggerToast('Withdraw unavailable: Aapka wallet balance ₹0 hai. Pehle Deposit karein!');
      setDepositStep(1);
      setDepositOpen(true);
      return;
    }
    setWithdrawOpen(true);
  };

  // Submit Bank Withdraw
  const handleConfirmWithdraw = (e) => {
    e.preventDefault();
    const amt = Number(withdrawAmt);
    if (!amt || amt < 500) {
      triggerToast('Minimum withdrawal ₹500 hai.');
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

  // Smart Support Replies
  const handleSupportSend = (e) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setChatMsgs((prev) => [...prev, { sender: 'user', text }]);
    setChatInput('');

    const q = text.toLowerCase();
    let reply =
      'Please apna issue thoda detail mein batayein (jaise Deposit UTR, Bank Withdrawal, KYC, ya Game issue) taaki main turant madad kar sakun.';

    if (q.includes('hi') || q.includes('hello') || q.includes('namaste')) {
      reply = 'Hello! How can I assist you today? Kya aapko Deposit, Bank Withdraw, ya kisi Game mein madad chahiye?';
    } else if (q.includes('deposit') || q.includes('qr') || q.includes('upi') || q.includes('utr') || q.includes('paise')) {
      reply = `Deposit ke liye top '+' button dabayein, PhonePe/Paytm/UPI aur amount chunein, aur ${upiId} par pay karke 12-digit UTR submit karein. 2-5 minute mein balance add ho jayega.`;
    } else if (q.includes('withdraw') || q.includes('bank') || q.includes('nikal')) {
      reply =
        'Bank Withdrawal ke liye aapke wallet mein minimum ₹500 balance hona zaroori hai. Menu > Withdraw mein apna Account Number, IFSC Code aur Holder Name bharein.';
    } else if (q.includes('kyc') || q.includes('verify') || q.includes('profile')) {
      reply =
        'ID Verification ke liye Left Menu (3 lines) > ID Verification mein apna PAN / ID number submit karein.';
    } else if (q.includes('game') || q.includes('aviator') || q.includes('fish')) {
      reply =
        'Hamare paas Live Aviator Crash, Ice Fishing Live, Diamond Mines aur Lucky 7 Dice real-time mode mein available hain. Kisi bhi game card par click karke khelna shuru karein!';
    }

    setTimeout(() => {
      setChatMsgs((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 450);
  };

  // Mines & Dice Helpers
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
    <div className="min-h-screen bg-[#080C13] text-white">
      {/* Toast Banner */}
      {toast && (
        <div className="fixed left-1/2 top-16 z-50 flex w-[92%] max-w-md -translate-x-1/2 items-center gap-2 rounded-xl border border-[#00E676] bg-[#0F1622] px-4 py-3 text-xs font-bold text-[#00E676] shadow-2xl">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Header (CroreBet Style with 3-Line Menu + Balance + Plus Deposit) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B111B]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setDrawerOpen(true)}
              className="rounded-xl border border-white/10 bg-[#141D2B] p-2 text-gray-200 hover:border-[#D4AF37]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div
              onClick={() => setActiveSection('lobby')}
              className="flex cursor-pointer items-center gap-2"
            >
              <img src="/assets/logo-icon.png" alt="W" className="h-8 w-8 rounded-lg object-contain" />
              <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-6 object-contain sm:h-7" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Balance Box + Plus Deposit Button */}
            <div className="flex items-center overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#131B28]">
              <div className="px-3 py-1.5 text-xs font-black text-[#00E676]">
                ₹{balance.toLocaleString('en-IN')}
              </div>
              <button
                onClick={() => {
                  setDepositStep(1);
                  setDepositOpen(true);
                }}
                className="flex items-center gap-1 bg-gradient-to-r from-[#00E676] to-emerald-500 px-2.5 py-1.5 text-xs font-black text-black"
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

      {/* 3-LINE SIDEBAR DRAWER (CroreBet Style Navigation + Profile + KYC + Histories) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/75 backdrop-blur-xs">
          <div className="flex h-full w-72 flex-col justify-between border-r border-white/10 bg-[#0D1420] p-4">
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-6" />
                <button onClick={() => setDrawerOpen(false)}>
                  <X className="h-5 w-5 text-gray-400" />
                </button>
              </div>

              {/* User Summary Card */}
              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#141D2D] p-3">
                {user ? (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-white">{user.name}</span>
                      <span className="rounded bg-[#00E676]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#00E676]">
                        {kycVerified ? 'KYC Verified' : 'ID: ' + user.id}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400">+91 {user.phone}</p>
                    <p className="text-[11px] text-gray-400">{user.email}</p>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-300">Guest Player</span>
                    <button
                      onClick={() => {
                        setDrawerOpen(false);
                        setAuthTab('register');
                        setAuthModalOpen(true);
                      }}
                      className="rounded-lg bg-[#00E676] px-2.5 py-1 text-[11px] font-black text-black"
                    >
                      Register
                    </button>
                  </div>
                )}
              </div>

              {/* Wallet Quick Actions */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    setDepositStep(1);
                    setDepositOpen(true);
                  }}
                  className="rounded-xl bg-[#00E676] py-2 text-xs font-black text-black"
                >
                  + Deposit
                </button>
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    handleOpenWithdraw();
                  }}
                  className="flex items-center justify-center gap-1 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/15 py-2 text-xs font-black text-[#D4AF37]"
                >
                  {balance <= 0 && <Lock className="h-3 w-3" />} Withdraw
                </button>
              </div>

              {/* Menu Links */}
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

              {/* Game Categories */}
              <div className="border-t border-white/10 pt-3">
                <p className="mb-2 px-2 text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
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
                      <span className="text-[10px] text-[#00E676]">LIVE</span>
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
                className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 py-2 text-xs font-bold text-red-400"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            )}
          </div>
          <div className="flex-1" onClick={() => setDrawerOpen(false)} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="mx-auto max-w-6xl space-y-6 px-3 py-5">
        {/* SECTION 1: PROFILE & ID VERIFICATION */}
        {activeSection === 'profile' && (
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0F1622] p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-lg font-black text-[#D4AF37]">Account Profile & ID Verification</h2>
              <button
                onClick={() => setActiveSection('lobby')}
                className="rounded-lg bg-white/10 px-3 py-1 text-xs font-bold"
              >
                Back to Games
              </button>
            </div>

            {!user ? (
              <div className="py-8 text-center">
                <p className="mb-3 text-sm text-gray-300">Profile dekhne ke liye pehle Login ya Register karein.</p>
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="rounded-xl bg-[#00E676] px-5 py-2.5 text-xs font-black text-black"
                >
                  Login / Register Now
                </button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#090D14] p-4 text-xs">
                  <p className="text-gray-400">Player ID: <span className="font-bold text-white">{user.id}</span></p>
                  <p className="text-gray-400">Account Name: <span className="font-bold text-white">{user.name}</span></p>
                  <p className="text-gray-400">Registered Phone: <span className="font-bold text-white">+91 {user.phone}</span></p>
                  <p className="text-gray-400">Registered Email: <span className="font-bold text-white">{user.email}</span></p>
                  <p className="text-gray-400">Wallet Balance: <span className="font-black text-[#00E676]">₹{balance}</span></p>
                </div>

                <div className="space-y-3 rounded-xl border border-[#D4AF37]/30 bg-[#090D14] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#D4AF37]">ID VERIFICATION (KYC)</span>
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${kycVerified ? 'bg-[#00E676]/20 text-[#00E676]' : 'bg-amber-500/20 text-amber-400'}`}>
                      {kycVerified ? 'VERIFIED' : 'PENDING'}
                    </span>
                  </div>
                  <input
                    type="text"
                    placeholder="Enter PAN / Aadhaar Number"
                    value={kycPan}
                    onChange={(e) => setKycPan(e.target.value)}
                    disabled={kycVerified}
                    className="w-full rounded-xl border border-white/15 bg-[#111826] px-3 py-2 text-xs"
                  />
                  <button
                    onClick={() => {
                      if (kycPan.trim().length < 8) {
                        triggerToast('Valid ID number daalein.');
                        return;
                      }
                      setKycVerified(true);
                      triggerToast('KYC ID Verification Submitted!');
                    }}
                    className="w-full rounded-xl bg-[#D4AF37] py-2 text-xs font-black text-black"
                  >
                    {kycVerified ? 'ID Verified ✓' : 'Verify Identity'}
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* SECTION 2: DEPOSIT / WITHDRAW / BET HISTORY */}
        {activeSection === 'history' && (
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0F1622] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-[#D4AF37]">Transaction & Bet History</h2>
              <button
                onClick={() => setActiveSection('lobby')}
                className="rounded-lg bg-white/10 px-3 py-1 text-xs font-bold"
              >
                Back to Lobby
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#090D14] p-1">
              {[
                { id: 'deposits', label: `Deposit History (${depositHistory.length})` },
                { id: 'withdraws', label: `Withdraw History (${withdrawHistory.length})` },
                { id: 'bets', label: `Bet History (${betHistory.length})` }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setHistoryTab(t.id)}
                  className={`rounded-lg py-2 text-[11px] font-extrabold ${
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
                  <p className="py-6 text-center text-gray-400">Abhi tak koi deposit record nahi hai.</p>
                ) : (
                  depositHistory.map((d) => (
                    <div key={d.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#090D14] p-3">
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
                  <p className="py-6 text-center text-gray-400">Abhi tak koi withdrawal record nahi hai.</p>
                ) : (
                  withdrawHistory.map((w) => (
                    <div key={w.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#090D14] p-3">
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
                    <div key={b.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#090D14] p-3">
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

        {/* SECTION 3: MAIN LOBBY (CroreBet Style Banner + Games + Sports) */}
        {(activeSection === 'lobby' || activeSection === 'bonus') && (
          <>
            {/* Hero Promo Banner */}
            <section className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#131E30] via-[#0E1B18] to-[#231907] p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/20 px-2.5 py-0.5 text-[10px] font-black text-[#D4AF37]">
                    <Crown className="h-3 w-3" /> WINZORA VIP WELCOME OFFER
                  </span>
                  <h1 className="text-2xl font-black sm:text-4xl">
                    200% First Deposit Bonus up to <span className="text-[#00E676]">₹50,000</span>
                  </h1>
                  <p className="text-xs text-gray-300">
                    PhonePe • Paytm • Instant UPI QR • Fast Bank Account Payouts
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      onClick={() => {
                        setDepositStep(1);
                        setDepositOpen(true);
                      }}
                      className="rounded-xl bg-[#00E676] px-4 py-2 text-xs font-black text-black shadow-lg"
                    >
                      Deposit Now
                    </button>
                    <button
                      onClick={() => setActiveSection('history')}
                      className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white"
                    >
                      Payment & Bet History
                    </button>
                  </div>
                </div>
                <img
                  src="/assets/logo-emblem.png"
                  alt="Winzora"
                  className="h-24 w-24 shrink-0 object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.4)] sm:h-36 sm:w-36"
                />
              </div>
            </section>

            {/* Category Filter Strip */}
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {['All', 'Crash', 'Fishing', 'Live Dealer', 'Casino'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`shrink-0 rounded-xl px-4 py-2 text-xs font-black transition ${
                    categoryFilter === cat
                      ? 'bg-[#D4AF37] text-black'
                      : 'border border-white/10 bg-[#111826] text-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Game Cards Grid with Custom Artwork */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-black">
                  <Flame className="h-5 w-5 text-[#FF2E4C]" /> LIVE CASINO & CRASH GAMES
                </h2>
                <span className="text-[11px] font-bold text-[#00E676]">Real-Time Engines</span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {visibleGames.map((game) => (
                  <div
                    key={game.id}
                    onClick={() => setActiveGame(game)}
                    className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${game.bg} p-4 transition hover:scale-[1.02] hover:border-[#00E676]`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        style={{ color: game.accent }}
                        className="rounded bg-black/60 px-2 py-0.5 text-[10px] font-black"
                      >
                        {game.badge}
                      </span>
                      <span className="text-[10px] font-semibold text-gray-300">● {game.players}</span>
                    </div>

                    {/* Custom Game Visual Emblem */}
                    <div
                      style={{ borderColor: game.accent }}
                      className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border bg-black/40 shadow-inner"
                    >
                      {game.id === 'aviator' && <Plane className="h-8 w-8 text-[#FF2E4C]" />}
                      {game.id === 'icefishing' && <Fish className="h-8 w-8 text-[#00E5FF]" />}
                      {game.id === 'mines' && <Bomb className="h-8 w-8 text-[#00E676]" />}
                      {game.id === 'dice' && <Dices className="h-8 w-8 text-[#D4AF37]" />}
                      {!game.playable && <Sparkles className="h-8 w-8 text-purple-400" />}
                    </div>

                    <h3 className="text-sm font-black text-white">{game.title}</h3>
                    <p className="text-[10px] font-semibold text-gray-400">{game.provider}</p>

                    <button className="mt-3 w-full rounded-xl bg-white/15 py-2 text-xs font-black text-white transition group-hover:bg-[#00E676] group-hover:text-black">
                      PLAY NOW
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Live Sports Exchange */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-black">
                  <Trophy className="h-5 w-5 text-[#D4AF37]" /> LIVE SPORTSBOOK
                </h2>
                <span className="text-[11px] font-bold text-[#00E676]">Instant Settlement</span>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {SPORTS_ODDS.map((m) => (
                  <div key={m.id} className="rounded-2xl border border-white/10 bg-[#0F1622] p-3.5">
                    <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold">
                      <span className="text-gray-400">{m.league}</span>
                      <span className="text-[#00E676]">{m.status}</span>
                    </div>
                    <p className="mb-3 text-sm font-extrabold">{m.match}</p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setBetSlip({ match: m.match, pick: m.t1, odds: m.o1 })}
                        className="flex items-center justify-between rounded-xl bg-[#172234] px-3 py-2 text-xs font-black hover:ring-1 hover:ring-[#00E676]"
                      >
                        <span className="text-gray-400">{m.t1}</span>
                        <span className="text-[#00E676]">{m.o1}</span>
                      </button>
                      <button
                        onClick={() => setBetSlip({ match: m.match, pick: m.t2, odds: m.o2 })}
                        className="flex items-center justify-between rounded-xl bg-[#172234] px-3 py-2 text-xs font-black hover:ring-1 hover:ring-[#00E676]"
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

      {/* --- PLAYABLE GAME MODAL --- */}
      {activeGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-[#D4AF37]/40 bg-[#0E1522] p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
              <div>
                <h3 className="text-sm font-black text-[#D4AF37]">{activeGame.title}</h3>
                <p className="text-[11px] text-gray-400">
                  Balance: <span className="font-bold text-[#00E676]">₹{balance}</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setDepositStep(1);
                    setDepositOpen(true);
                  }}
                  className="rounded-lg bg-[#00E676] px-2.5 py-1 text-[11px] font-black text-black"
                >
                  + Deposit
                </button>
                <button onClick={() => setActiveGame(null)}>
                  <X className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </div>

            {activeGame.id === 'aviator' && (
              <AviatorCanvasGame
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
              <IceFishingGame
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
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
                    <button
                      key={cell}
                      onClick={() => handleMineClick(cell)}
                      className={`flex h-16 items-center justify-center rounded-xl border text-xl font-black ${
                        mineGrid.includes(cell)
                          ? 'border-[#00E676] bg-[#00E676]/20 text-[#00E676]'
                          : 'border-white/10 bg-[#162032] hover:border-[#D4AF37]'
                      }`}
                    >
                      {mineGrid.includes(cell) ? '💎' : '?'}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={mineStake}
                    onChange={(e) => setMineStake(e.target.value)}
                    className="w-28 rounded-xl border border-white/15 bg-[#080C13] px-3 py-2 text-sm font-bold"
                  />
                  <button
                    onClick={handleMineCashout}
                    className="flex-1 rounded-xl bg-[#00E676] py-2.5 text-xs font-black text-black"
                  >
                    CASHOUT WINNINGS
                  </button>
                </div>
              </div>
            )}

            {activeGame.id === 'dice' && (
              <div className="space-y-3 text-center">
                <div className="rounded-xl border border-[#D4AF37]/30 bg-[#080C13] p-5">
                  <Dices className="mx-auto h-10 w-10 text-[#D4AF37]" />
                  <p className="mt-1 text-xs text-gray-300">Roll 1–12 • Instant 2x Payout</p>
                </div>
                <input
                  type="number"
                  value={diceStake}
                  onChange={(e) => setDiceStake(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2 text-center text-sm font-bold"
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleDicePlay('under')}
                    className="rounded-xl bg-[#D4AF37] py-2.5 text-xs font-black text-black"
                  >
                    UNDER 7 (2x)
                  </button>
                  <button
                    onClick={() => handleDicePlay('over')}
                    className="rounded-xl bg-[#00E676] py-2.5 text-xs font-black text-black"
                  >
                    7 & ABOVE (2x)
                  </button>
                </div>
              </div>
            )}

            {!activeGame.playable && (
              <div className="py-8 text-center space-y-3">
                <p className="text-sm font-bold text-gray-200">
                  {activeGame.title} Live Table requires minimum ₹100 wallet balance.
                </p>
                <button
                  onClick={() => {
                    setActiveGame(null);
                    setDepositStep(1);
                    setDepositOpen(true);
                  }}
                  className="rounded-xl bg-[#00E676] px-5 py-2.5 text-xs font-black text-black"
                >
                  Deposit to Join Live Table
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- 2-STEP CROREBET DEPOSIT MODAL (Method/Amount -> QR + UTR) --- */}
      {depositOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#0E1522] p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-black text-[#D4AF37]">
                {depositStep === 1 ? 'Step 1: Select Payment & Amount' : `Step 2: Scan & Pay ₹${depositAmount}`}
              </h3>
              <button onClick={() => setDepositOpen(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {depositStep === 1 ? (
              <div className="space-y-4">
                <div>
                  <p className="mb-2 text-xs font-bold text-gray-400">Payment Method</p>
                  <div className="grid grid-cols-3 gap-2">
                    {['PhonePe', 'UPI QR', 'Paytm'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setPayMethod(m)}
                        className={`rounded-xl border py-2.5 text-xs font-black transition ${
                          payMethod === m
                            ? 'border-[#00E676] bg-[#00E676]/20 text-[#00E676]'
                            : 'border-white/10 bg-[#080C13] text-gray-300'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-gray-400">Select Amount (INR)</p>
                  <div className="grid grid-cols-3 gap-2">
                    {['500', '700', '1000', '1500', '3000', '5000'].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setDepositAmount(amt)}
                        className={`rounded-xl border py-2 text-xs font-black ${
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
                  placeholder="Custom Amount (Min ₹100)"
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-sm font-bold"
                />

                <button
                  onClick={() => {
                    if (!depositAmount || Number(depositAmount) < 100) {
                      triggerToast('Minimum deposit ₹100 hai.');
                      return;
                    }
                    setDepositStep(2);
                  }}
                  className="w-full rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-3 text-sm font-black text-black"
                >
                  Deposit ₹{depositAmount} via {payMethod} →
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmDeposit} className="space-y-3">
                <div className="flex flex-col items-center rounded-xl bg-white p-3">
                  <img src="/assets/upi-qr.png" alt="Winzora QR" className="h-44 w-44 object-contain" />
                  <p className="mt-1 text-[11px] font-extrabold text-gray-800">
                    Pay ₹{depositAmount} using {payMethod} / Any UPI App
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#080C13] px-3 py-2">
                  <div>
                    <p className="text-[10px] text-gray-400">UPI ID</p>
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
                  placeholder="Enter 12-digit UTR / Ref Number"
                  value={utrInput}
                  onChange={(e) => setUtrInput(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-sm"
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
                    Submit Payment Proof
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* --- BANK WITHDRAW MODAL (Account Number + IFSC + Holder Name) --- */}
      {withdrawOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#0E1522] p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-black text-[#D4AF37]">Bank Account Withdrawal</h3>
              <button onClick={() => setWithdrawOpen(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleConfirmWithdraw} className="space-y-3">
              <div className="rounded-xl bg-[#080C13] p-2.5 text-xs">
                Withdrawable Balance: <span className="font-black text-[#00E676]">₹{balance}</span>
              </div>
              <input
                type="text"
                placeholder="Account Holder Full Name"
                value={bankHolder}
                onChange={(e) => setBankHolder(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-xs"
              />
              <input
                type="text"
                placeholder="Bank Account Number"
                value={bankAcc}
                onChange={(e) => setBankAcc(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-xs"
              />
              <input
                type="text"
                placeholder="IFSC Code (e.g. SBIN0001234)"
                value={bankIfsc}
                onChange={(e) => setBankIfsc(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-xs uppercase"
              />
              <input
                type="number"
                placeholder="Withdraw Amount (Min ₹500)"
                value={withdrawAmt}
                onChange={(e) => setWithdrawAmt(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 py-3 text-xs font-black text-black"
              >
                Confirm Bank Withdrawal
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- UNIQUE PREMIUM LOGIN / REGISTER MODAL --- */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-[#D4AF37]/50 bg-gradient-to-b from-[#131C2E] to-[#0A0F18] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/assets/logo-icon.png" alt="W" className="h-7 w-7" />
                <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-5" />
              </div>
              <button onClick={() => setAuthModalOpen(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            <div className="mb-4 grid grid-cols-2 rounded-xl bg-[#080C13] p-1">
              <button
                onClick={() => setAuthTab('register')}
                className={`rounded-lg py-2 text-xs font-black ${
                  authTab === 'register' ? 'bg-[#00E676] text-black' : 'text-gray-400'
                }`}
              >
                Registration
              </button>
              <button
                onClick={() => setAuthTab('login')}
                className={`rounded-lg py-2 text-xs font-black ${
                  authTab === 'login' ? 'bg-[#D4AF37] text-black' : 'text-gray-400'
                }`}
              >
                Login
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-3">
              {authTab === 'register' && (
                <>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-xs"
                  />
                  <input
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-xs"
                  />
                </>
              )}
              <input
                type="tel"
                placeholder="Mobile Number (+91)"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-xs"
              />
              <input
                type="password"
                placeholder="Password"
                value={formPass}
                onChange={(e) => setFormPass(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080C13] px-3 py-2.5 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-3 text-xs font-black text-black shadow-lg"
              >
                {authTab === 'register' ? 'REGISTER & DEPOSIT' : 'LOGIN TO ACCOUNT'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- LARGE INTERACTIVE LIVE SUPPORT CHAT WIDGET --- */}
      <div className="fixed bottom-4 right-4 z-40">
        {chatOpen ? (
          <div className="flex h-[420px] w-[340px] max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#0D1420] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#141E30] px-4 py-3">
              <div>
                <p className="text-xs font-black text-[#D4AF37]">WINZORA 24/7 LIVE SUPPORT</p>
                <p className="text-[10px] text-[#00E676]">● Online • Instant Assistant</p>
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
                    m.sender === 'bot'
                      ? 'bg-[#172236] text-gray-100'
                      : 'ml-auto bg-[#00E676] font-bold text-black'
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
