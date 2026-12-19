import React, { useState, useEffect } from 'react';
import {
  Wallet,
  Flame,
  Trophy,
  Gamepad2,
  MessageSquare,
  X,
  Send,
  Sparkles,
  CheckCircle2,
  Shield,
  Home,
  Gift,
  User,
  Plane,
  Bomb,
  Dices,
  Crown,
  Volume2
} from 'lucide-react';
import WalletModal from './components/WalletModal';

const GAMES_LIST = [
  {
    id: 'aviator',
    title: 'Aviator Crash',
    provider: 'Spribe Original',
    category: 'Crash',
    rtp: '98.5%',
    tag: 'HOT',
    players: '4,820',
    gradient: 'from-rose-600 via-red-800 to-slate-950',
    playable: true
  },
  {
    id: 'mines',
    title: 'Diamond Mines',
    provider: 'Winzora Originals',
    category: 'Crash',
    rtp: '99.0%',
    tag: '24x',
    players: '3,190',
    gradient: 'from-emerald-500 via-teal-800 to-slate-950',
    playable: true
  },
  {
    id: 'dice',
    title: 'Lucky 7 Dice',
    provider: 'Winzora Originals',
    category: 'Instant',
    rtp: '98.0%',
    tag: '2x',
    players: '2,410',
    gradient: 'from-amber-500 via-yellow-800 to-slate-950',
    playable: true
  },
  {
    id: 'teenpatti',
    title: 'Live Teen Patti',
    provider: 'Evolution Live',
    category: 'Live',
    rtp: '97.4%',
    tag: 'LIVE',
    players: '5,640',
    gradient: 'from-purple-600 via-indigo-900 to-slate-950',
    playable: false
  },
  {
    id: 'roulette',
    title: 'Lightning Roulette',
    provider: 'Evolution Live',
    category: 'Live',
    rtp: '97.3%',
    tag: '500x',
    players: '3,950',
    gradient: 'from-cyan-600 via-blue-900 to-slate-950',
    playable: false
  },
  {
    id: 'gates',
    title: 'Gates of Olympus',
    provider: 'Pragmatic Play',
    category: 'Slots',
    rtp: '96.5%',
    tag: 'MEGA',
    players: '6,120',
    gradient: 'from-yellow-500 via-amber-900 to-slate-950',
    playable: false
  }
];

const SPORTS_MATCHES = [
  { id: 'm1', sport: 'IPL / T20 Live', match: 'India vs Australia', time: 'LIVE • 16.4 Ov', home: 1.75, away: 2.10 },
  { id: 'm2', sport: 'T20 League', match: 'Mumbai Indians vs RCB', time: 'Today, 7:30 PM', home: 1.85, away: 1.95 },
  { id: 'm3', sport: 'Champions League', match: 'Real Madrid vs Man City', time: 'Tonight, 12:30 AM', home: 2.20, away: 2.85 }
];

const LIVE_WINNERS = [
  'Amit*** won ₹24,500 in Aviator Crash',
  'Vikram*** won ₹12,800 in Diamond Mines',
  'Sneha*** won ₹45,000 in Live Teen Patti',
  'Rohan*** won ₹9,200 in Lucky 7 Dice',
  'Karan*** won ₹68,000 in Lightning Roulette'
];

export default function App() {
  // Default Zero Balance
  const [balance, setBalance] = useState(0);
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('register');
  const [phoneInput, setPhoneInput] = useState('');
  const [passInput, setPassInput] = useState('');

  const [walletOpen, setWalletOpen] = useState(false);
  const [navTab, setNavTab] = useState('home');
  const [gameCategory, setGameCategory] = useState('All');
  const [activeGame, setActiveGame] = useState(null);

  // Playable Mini-Game States
  const [betAmount, setBetAmount] = useState('100');
  const [multiplier, setMultiplier] = useState(1.0);
  const [isFlying, setIsFlying] = useState(false);
  const [crashed, setCrashed] = useState(false);
  const [revealedCells, setRevealedCells] = useState([]);
  const [mineIndex, setMineIndex] = useState(4);

  // Sports Bet Slip
  const [selectedBet, setSelectedBet] = useState(null);
  const [betStake, setBetStake] = useState('500');

  const [toast, setToast] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Welcome to WINZORA VIP! Deposit karne ke liye + Deposit button par click karein.' }
  ]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  // Aviator Game Loop
  useEffect(() => {
    let timer;
    if (isFlying && !crashed) {
      const crashPoint = Number((1.3 + Math.random() * 4.5).toFixed(2));
      timer = setInterval(() => {
        setMultiplier((prev) => {
          const next = Number((prev + 0.07).toFixed(2));
          if (next >= crashPoint) {
            setCrashed(true);
            setIsFlying(false);
            showToast(`Crashed at ${crashPoint}x!`);
            return crashPoint;
          }
          return next;
        });
      }, 120);
    }
    return () => clearInterval(timer);
  }, [isFlying, crashed]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (phoneInput.length < 10) {
      showToast('Sahi 10-digit mobile number daalein');
      return;
    }
    setUser({ phone: phoneInput, id: 'WZ' + Math.floor(10000 + Math.random() * 90000) });
    setAuthOpen(false);
    showToast(`Welcome to Winzora! ID: WZ-${phoneInput.slice(-4)}`);
  };

  const handleDepositSuccess = (amount, utr) => {
    showToast(`₹${amount} deposit request (UTR: ${utr}) verification ke liye bhej di gayi hai!`);
  };

  const openGame = (game) => {
    if (!game.playable) {
      if (balance <= 0) {
        showToast('Is game ko khelne ke liye pehle Deposit karein!');
        setWalletOpen(true);
      } else {
        showToast(`${game.title} server se connect ho raha hai...`);
      }
      return;
    }
    setMultiplier(1.0);
    setIsFlying(false);
    setCrashed(false);
    setRevealedCells([]);
    setMineIndex(Math.floor(Math.random() * 9));
    setActiveGame(game);
  };

  const startAviator = () => {
    const stake = Number(betAmount);
    if (stake <= 0 || stake > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      setWalletOpen(true);
      return;
    }
    setBalance((b) => b - stake);
    setMultiplier(1.0);
    setCrashed(false);
    setIsFlying(true);
  };

  const cashoutAviator = () => {
    if (!isFlying) return;
    const win = Math.round(Number(betAmount) * multiplier);
    setBalance((b) => b + win);
    setIsFlying(false);
    showToast(`Cashed Out! You won ₹${win} (${multiplier}x)`);
  };

  const clickMineCell = (idx) => {
    const stake = Number(betAmount);
    if (revealedCells.length === 0) {
      if (stake <= 0 || stake > balance) {
        showToast('Insufficient Balance! Pehle Deposit karein.');
        setWalletOpen(true);
        return;
      }
      setBalance((b) => b - stake);
    }
    if (revealedCells.includes(idx)) return;
    if (idx === mineIndex) {
      showToast('Boom! Bomb mil gaya. Dobara try karein!');
      setRevealedCells([]);
      setMineIndex(Math.floor(Math.random() * 9));
    } else {
      const next = [...revealedCells, idx];
      setRevealedCells(next);
      const win = Math.round(stake * (1 + next.length * 0.35));
      showToast(`Diamond! Current Win: ₹${win}`);
    }
  };

  const cashoutMines = () => {
    if (revealedCells.length === 0) return;
    const win = Math.round(Number(betAmount) * (1 + revealedCells.length * 0.35));
    setBalance((b) => b + win);
    setRevealedCells([]);
    setMineIndex(Math.floor(Math.random() * 9));
    showToast(`Mines Cashout: +₹${win}!`);
  };

  const playDice = (choice) => {
    const stake = Number(betAmount);
    if (stake <= 0 || stake > balance) {
      showToast('Insufficient Balance! Pehle Deposit karein.');
      setWalletOpen(true);
      return;
    }
    setBalance((b) => b - stake);
    const roll = Math.floor(Math.random() * 12) + 1;
    const won = (choice === 'high' && roll >= 7) || (choice === 'low' && roll < 7);
    if (won) {
      const win = stake * 2;
      setBalance((b) => b + win);
      showToast(`Dice Rolled ${roll}! You Won ₹${win}!`);
    } else {
      showToast(`Dice Rolled ${roll}. Better luck next time!`);
    }
  };

  const handlePlaceBet = () => {
    const stake = Number(betStake);
    if (!stake || stake <= 0) return;
    if (stake > balance) {
      showToast('Insufficient balance! Pehle deposit karein.');
      setWalletOpen(true);
      return;
    }
    setBalance((prev) => prev - stake);
    showToast(`Bet Placed: ${selectedBet.pick} @ ${selectedBet.odds} (₹${stake})`);
    setSelectedBet(null);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setMessages((prev) => [...prev, { from: 'user', text: userMsg }]);
    setChatInput('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: 'Deposit ke liye upar + DEPOSIT button dabakar 9251063557@mbk par UPI karein aur UTR number submit karein.'
        }
      ]);
    }, 500);
  };

  const filteredGames =
    gameCategory === 'All' ? GAMES_LIST : GAMES_LIST.filter((g) => g.category === gameCategory);

  return (
    <div className="min-h-screen bg-[#090D12] pb-20 text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-16 z-50 flex w-[90%] max-w-sm -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-[#00E676] bg-[#0F141A] px-4 py-2.5 text-center text-xs font-bold text-[#00E676] shadow-2xl">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Header (CroreBet Style) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1017]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2.5">
          <div className="flex items-center gap-2">
            <img src="/assets/logo-icon.png" alt="W" className="h-8 w-8 rounded-lg object-contain" />
            <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-6 object-contain sm:h-7" />
          </div>

          <div className="flex items-center gap-2">
            {/* Wallet Balance Pill (Starts at ₹0) */}
            <button
              onClick={() => setWalletOpen(true)}
              className="flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#131A24] px-2.5 py-1.5"
            >
              <Wallet className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="text-xs font-extrabold text-[#00E676]">₹{balance.toLocaleString('en-IN')}</span>
            </button>

            <button
              onClick={() => setWalletOpen(true)}
              className="rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-500 px-3 py-1.5 text-xs font-black text-black shadow-md shadow-[#00E676]/20"
            >
              + Deposit
            </button>

            {!user ? (
              <button
                onClick={() => { setAuthMode('login'); setAuthOpen(true); }}
                className="rounded-xl border border-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1.5 text-xs font-bold text-[#D4AF37]"
              >
                Login
              </button>
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37] text-xs font-black text-black">
                {user.phone.slice(-2)}
              </div>
            )}
          </div>
        </div>

        {/* Live Winners Ticker */}
        <div className="flex items-center gap-2 overflow-hidden border-t border-white/5 bg-[#070A0E] px-3 py-1.5 text-[11px]">
          <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
          <div className="flex gap-6 overflow-x-auto whitespace-nowrap text-gray-300 no-scrollbar">
            {LIVE_WINNERS.map((w, i) => (
              <span key={i} className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E676]" />
                {w}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl space-y-6 px-3 pt-4">
        {/* CroreBet-Style VIP Promo Banner */}
        <section className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#131C28] via-[#0E1916] to-[#1D1709] p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/20 px-2.5 py-0.5 text-[10px] font-extrabold text-[#D4AF37]">
                <Crown className="h-3 w-3" /> FIRST DEPOSIT BONUS 200%
              </span>
              <h1 className="text-2xl font-black leading-tight sm:text-4xl">
                Deposit ₹500 & Play with <span className="text-[#00E676]">₹1,500</span>
              </h1>
              <p className="text-xs text-gray-300 sm:text-sm">
                Instant UPI Deposit • 5 Min Auto Withdrawal • 1000+ Live Games
              </p>
              <div className="flex gap-2.5 pt-1">
                <button
                  onClick={() => setWalletOpen(true)}
                  className="rounded-xl bg-[#00E676] px-4 py-2 text-xs font-black text-black shadow-lg"
                >
                  DEPOSIT NOW
                </button>
                {!user && (
                  <button
                    onClick={() => { setAuthMode('register'); setAuthOpen(true); }}
                    className="rounded-xl border border-[#D4AF37] px-4 py-2 text-xs font-bold text-[#D4AF37]"
                  >
                    REGISTER
                  </button>
                )}
              </div>
            </div>

            <img
              src="/assets/logo-emblem.png"
              alt="Winzora Emblem"
              className="h-28 w-28 shrink-0 object-contain drop-shadow-[0_0_20px_rgba(0,230,118,0.4)] sm:h-40 sm:w-40"
            />
          </div>
        </section>

        {/* Quick Category Strip */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {['All', 'Crash', 'Instant', 'Live', 'Slots'].map((cat) => (
            <button
              key={cat}
              onClick={() => setGameCategory(cat)}
              className={`shrink-0 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                gameCategory === cat
                  ? 'bg-gradient-to-r from-[#D4AF37] to-amber-500 text-black'
                  : 'border border-white/10 bg-[#121822] text-gray-300'
              }`}
            >
              {cat === 'All' ? '🔥 All Games' : cat}
            </button>
          ))}
        </div>

        {/* Rich Game Cards Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 text-base font-black tracking-wide">
              <Gamepad2 className="h-5 w-5 text-[#00E676]" /> TRENDING GAMES
            </h2>
            <span className="text-[11px] font-semibold text-[#D4AF37]">Tap to Play</span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filteredGames.map((game) => (
              <div
                key={game.id}
                onClick={() => openGame(game)}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${game.gradient} p-3.5 shadow-lg transition hover:scale-[1.02] hover:border-[#00E676]`}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-md bg-black/50 px-2 py-0.5 text-[10px] font-black text-[#00E676] backdrop-blur-sm">
                    {game.tag}
                  </span>
                  <span className="text-[10px] font-bold text-white/80">🟢 {game.players}</span>
                </div>

                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
                  {game.id === 'aviator' && <Plane className="h-7 w-7 text-white" />}
                  {game.id === 'mines' && <Bomb className="h-7 w-7 text-[#00E676]" />}
                  {game.id === 'dice' && <Dices className="h-7 w-7 text-[#D4AF37]" />}
                  {!game.playable && <Sparkles className="h-7 w-7 text-[#D4AF37]" />}
                </div>

                <h3 className="text-sm font-black text-white">{game.title}</h3>
                <p className="text-[11px] text-white/70">{game.provider}</p>

                <button className="mt-3 w-full rounded-xl bg-white/20 py-1.5 text-xs font-extrabold text-white backdrop-blur-sm group-hover:bg-[#00E676] group-hover:text-black">
                  {game.playable ? 'PLAY LIVE' : 'OPEN'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Live Sports Exchange Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 text-base font-black tracking-wide">
              <Trophy className="h-5 w-5 text-[#D4AF37]" /> CRICKET & SPORTS EXCHANGE
            </h2>
            <span className="rounded bg-[#00E676]/15 px-2 py-0.5 text-[10px] font-bold text-[#00E676]">IN-PLAY</span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SPORTS_MATCHES.map((m) => (
              <div key={m.id} className="rounded-2xl border border-white/10 bg-[#121822] p-3.5">
                <div className="mb-1.5 flex items-center justify-between text-[11px]">
                  <span className="text-gray-400">{m.sport}</span>
                  <span className="flex items-center gap-1 font-bold text-[#00E676]">
                    <Flame className="h-3 w-3" /> {m.time}
                  </span>
                </div>
                <p className="mb-3 text-sm font-extrabold">{m.match}</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedBet({ match: m.match, pick: 'Team 1', odds: m.home })}
                    className="flex items-center justify-between rounded-xl bg-[#1A2433] px-3 py-2 text-xs font-bold hover:ring-1 hover:ring-[#00E676]"
                  >
                    <span className="text-gray-400">BACK 1</span>
                    <span className="text-[#00E676]">{m.home}</span>
                  </button>
                  <button
                    onClick={() => setSelectedBet({ match: m.match, pick: 'Team 2', odds: m.away })}
                    className="flex items-center justify-between rounded-xl bg-[#1A2433] px-3 py-2 text-xs font-bold hover:ring-1 hover:ring-[#00E676]"
                  >
                    <span className="text-gray-400">BACK 2</span>
                    <span className="text-[#00E676]">{m.away}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {selectedBet && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37] bg-[#161F2C] p-3.5">
              <div>
                <p className="text-[11px] text-[#D4AF37]">{selectedBet.match}</p>
                <p className="text-xs font-bold">
                  {selectedBet.pick} @ <span className="text-[#00E676]">{selectedBet.odds}x</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={betStake}
                  onChange={(e) => setBetStake(e.target.value)}
                  className="w-20 rounded-lg border border-white/20 bg-[#090D12] px-2 py-1 text-xs font-bold"
                />
                <button
                  onClick={handlePlaceBet}
                  className="rounded-lg bg-[#00E676] px-3 py-1.5 text-xs font-black text-black"
                >
                  Bet (Win ₹{Math.round(Number(betStake || 0) * selectedBet.odds)})
                </button>
                <button onClick={() => setSelectedBet(null)}>
                  <X className="h-4 w-4 text-gray-400" />
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Playable Game Modal (Aviator / Mines / Dice) */}
      {activeGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/50 bg-[#10161F] p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-black text-[#D4AF37]">{activeGame.title}</h3>
                <p className="text-[11px] text-gray-400">Wallet Balance: ₹{balance}</p>
              </div>
              <button onClick={() => { setIsFlying(false); setActiveGame(null); }}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {/* Aviator Play Screen */}
            {activeGame.id === 'aviator' && (
              <div className="space-y-4 text-center">
                <div className="flex h-40 flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-gradient-to-b from-rose-950/50 to-[#090D12]">
                  <Plane className={`h-10 w-10 text-rose-500 ${isFlying ? 'animate-bounce' : ''}`} />
                  <p className={`mt-2 text-4xl font-black ${crashed ? 'text-rose-500' : 'text-[#00E676]'}`}>
                    {multiplier.toFixed(2)}x
                  </p>
                  <p className="text-xs text-gray-400">{crashed ? 'FLEW AWAY!' : isFlying ? 'Flying...' : 'Ready for Takeoff'}</p>
                </div>

                <div className="flex gap-2">
                  <input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                    className="w-28 rounded-xl border border-white/15 bg-[#090D12] px-3 py-2 text-sm font-bold"
                  />
                  {!isFlying ? (
                    <button
                      onClick={startAviator}
                      className="flex-1 rounded-xl bg-[#00E676] py-2.5 text-sm font-black text-black"
                    >
                      BET ₹{betAmount}
                    </button>
                  ) : (
                    <button
                      onClick={cashoutAviator}
                      className="flex-1 rounded-xl bg-[#D4AF37] py-2.5 text-sm font-black text-black"
                    >
                      CASHOUT ₹{Math.round(Number(betAmount) * multiplier)}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Mines Play Screen */}
            {activeGame.id === 'mines' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
                    <button
                      key={cell}
                      onClick={() => clickMineCell(cell)}
                      className={`flex h-16 items-center justify-center rounded-xl border text-lg font-black ${
                        revealedCells.includes(cell)
                          ? 'border-[#00E676] bg-[#00E676]/20 text-[#00E676]'
                          : 'border-white/10 bg-[#182230] hover:border-[#D4AF37]'
                      }`}
                    >
                      {revealedCells.includes(cell) ? '💎' : '?'}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                    className="w-28 rounded-xl border border-white/15 bg-[#090D12] px-3 py-2 text-sm font-bold"
                  />
                  <button
                    onClick={cashoutMines}
                    className="flex-1 rounded-xl bg-[#00E676] py-2.5 text-xs font-black text-black"
                  >
                    CASHOUT WINNINGS
                  </button>
                </div>
              </div>
            )}

            {/* Lucky 7 Dice Play Screen */}
            {activeGame.id === 'dice' && (
              <div className="space-y-4 text-center">
                <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#090D12] p-6">
                  <Dices className="mx-auto h-12 w-12 text-[#D4AF37]" />
                  <p className="mt-2 text-xs text-gray-300">Predict Dice Roll (2x Instant Payout)</p>
                </div>
                <input
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#090D12] px-3 py-2 text-center text-sm font-bold"
                />
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => playDice('low')}
                    className="rounded-xl bg-[#D4AF37] py-3 text-xs font-black text-black"
                  >
                    UNDER 7 (2x)
                  </button>
                  <button
                    onClick={() => playDice('high')}
                    className="rounded-xl bg-[#00E676] py-3 text-xs font-black text-black"
                  >
                    7 & ABOVE (2x)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Login / Register Modal */}
      {authOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-[#D4AF37]/40 bg-[#10161F] p-5">
            <div className="mb-4 flex items-center justify-between">
              <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-6" />
              <button onClick={() => setAuthOpen(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            <div className="mb-4 grid grid-cols-2 rounded-xl bg-[#090D12] p-1">
              <button
                onClick={() => setAuthMode('login')}
                className={`rounded-lg py-1.5 text-xs font-bold ${authMode === 'login' ? 'bg-[#D4AF37] text-black' : 'text-gray-400'}`}
              >
                Login
              </button>
              <button
                onClick={() => setAuthMode('register')}
                className={`rounded-lg py-1.5 text-xs font-bold ${authMode === 'register' ? 'bg-[#00E676] text-black' : 'text-gray-400'}`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              <input
                type="tel"
                placeholder="Mobile Number (+91)"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#090D12] px-3 py-2.5 text-sm"
              />
              <input
                type="password"
                placeholder="Password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#090D12] px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#00E676] py-2.5 text-sm font-black text-black"
              >
                {authMode === 'login' ? 'LOGIN NOW' : 'CREATE ACCOUNT'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Support Button */}
      <div className="fixed bottom-20 right-4 z-40">
        {chatOpen ? (
          <div className="w-72 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#0F141A] shadow-2xl">
            <div className="flex items-center justify-between bg-[#151D26] px-3 py-2.5">
              <span className="text-xs font-extrabold text-[#D4AF37]">WINZORA SUPPORT</span>
              <button onClick={() => setChatOpen(false)}>
                <X className="h-4 w-4 text-gray-400" />
              </button>
            </div>
            <div className="h-48 space-y-2 overflow-y-auto p-3 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-2 ${
                    m.from === 'bot' ? 'bg-white/10 text-gray-200' : 'ml-6 bg-[#00E676] font-semibold text-black'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="flex border-t border-white/10 p-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 bg-transparent px-2 text-xs focus:outline-none"
              />
              <button type="submit" className="rounded-lg bg-[#00E676] p-1.5 text-black">
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D4AF37] text-black shadow-xl"
          >
            <MessageSquare className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* CroreBet Style Fixed Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#0B1017]/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-md grid-cols-5 py-2 text-center text-[10px] font-bold">
          <button
            onClick={() => { setNavTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className={`flex flex-col items-center gap-0.5 ${navTab === 'home' ? 'text-[#00E676]' : 'text-gray-400'}`}
          >
            <Home className="h-4 w-4" /> Home
          </button>
          <button
            onClick={() => { setNavTab('casino'); setGameCategory('All'); }}
            className={`flex flex-col items-center gap-0.5 ${navTab === 'casino' ? 'text-[#00E676]' : 'text-gray-400'}`}
          >
            <Gamepad2 className="h-4 w-4" /> Casino
          </button>
          <button
            onClick={() => setWalletOpen(true)}
            className="flex flex-col items-center gap-0.5 text-[#D4AF37]"
          >
            <div className="-mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#00E676] to-emerald-500 text-black shadow-lg">
              <Wallet className="h-4 w-4" />
            </div>
            Deposit
          </button>
          <button
            onClick={() => showToast('200% First Deposit Bonus Active!')}
            className="flex flex-col items-center gap-0.5 text-gray-400"
          >
            <Gift className="h-4 w-4" /> Promo
          </button>
          <button
            onClick={() => setAuthOpen(true)}
            className="flex flex-col items-center gap-0.5 text-gray-400"
          >
            <User className="h-4 w-4" /> Account
          </button>
        </div>
      </nav>

      {/* Wallet Modal with your MobiKwik QR & 9251063557@mbk */}
      <WalletModal
        isOpen={walletOpen}
        onClose={() => setWalletOpen(false)}
        balance={balance}
        onDepositSuccess={handleDepositSuccess}
      />
    </div>
  );
}
