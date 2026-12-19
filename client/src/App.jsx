import React, { useState } from 'react';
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
  Shield
} from 'lucide-react';
import WalletModal from './components/WalletModal';

const CASINO_GAMES = [
  { id: 'g1', title: 'Royal Obsidian Slots', category: 'Slots', rtp: '96.5%', tag: 'HOT', multiplier: '5000x' },
  { id: 'g2', title: 'Emerald Roulette Live', category: 'Live Casino', rtp: '97.3%', tag: 'LIVE', multiplier: '36x' },
  { id: 'g3', title: 'Gold Rush Aviator Crash', category: 'Crash Games', rtp: '98.0%', tag: 'TOP', multiplier: '1000x' },
  { id: 'g4', title: 'VIP Diamond Blackjack', category: 'Table Games', rtp: '99.5%', tag: 'VIP', multiplier: '3:2' },
  { id: 'g5', title: 'Winzora Mega Fortune', category: 'Slots', rtp: '96.8%', tag: 'NEW', multiplier: '2500x' },
  { id: 'g6', title: 'Lightning Teen Patti', category: 'Live Casino', rtp: '97.1%', tag: 'DESI', multiplier: '50x' },
];

const SPORTS_MATCHES = [
  { id: 'm1', sport: 'Cricket • T20 International', match: 'India vs Australia', time: 'LIVE • 18.2 Ov', home: 1.72, away: 2.15 },
  { id: 'm2', sport: 'Cricket • IPL Special', match: 'Mumbai Indians vs CSK', time: 'Today, 7:30 PM', home: 1.88, away: 1.92 },
  { id: 'm3', sport: 'Football • La Liga', match: 'Real Madrid vs Barcelona', time: 'Tonight, 11:30 PM', home: 1.95, away: 3.40 },
];

export default function App() {
  const [balance, setBalance] = useState(2500);
  const [walletOpen, setWalletOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedBet, setSelectedBet] = useState(null);
  const [betStake, setBetStake] = useState('500');
  const [toast, setToast] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Namaste! Winzora VIP Support mein aapka swagat hai. Deposit ya game mein koi madad chahiye?' }
  ]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const handleDepositSuccess = (amount, utr) => {
    setBalance((prev) => prev + amount);
    showToast(`₹${amount} deposit request (UTR: ${utr}) received!`);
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
          text: 'Aapki query note kar li gayi hai. Instant UPI deposit ke liye Wallet > Deposit par click karke 9251063557@mbk par pay karein.'
        }
      ]);
    }, 600);
  };

  const filteredGames =
    activeTab === 'All' ? CASINO_GAMES : CASINO_GAMES.filter((g) => g.category === activeTab);

  return (
    <div className="min-h-screen bg-[#0A0E12] text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-20 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#00E676] bg-[#0F141A] px-5 py-2.5 text-xs font-bold text-[#00E676] shadow-2xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0E12]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <img src="/assets/logo-icon.png" alt="Winzora Icon" className="h-9 w-9 rounded-lg object-contain" />
            <img src="/assets/logo-wordmark.png" alt="WINZORA" className="h-8 object-contain" />
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#121820] px-3 py-1.5">
              <Wallet className="h-4 w-4 text-[#D4AF37]" />
              <span className="text-sm font-extrabold text-[#00E676]">₹{balance.toLocaleString('en-IN')}</span>
            </div>
            <button
              onClick={() => setWalletOpen(true)}
              className="rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-500 px-4 py-2 text-xs font-extrabold text-black shadow-lg shadow-[#00E676]/20 transition hover:scale-105"
            >
              + DEPOSIT
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#121A22] via-[#0A0E12] to-[#0E2419] p-6 md:p-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00E676]/40 bg-[#00E676]/10 px-3 py-1 text-xs font-bold text-[#00E676]">
                <Sparkles className="h-3.5 w-3.5" /> INSTANT UPI DEPOSIT & FAST PAYOUTS
              </div>
              <h1 className="text-3xl font-black tracking-tight md:text-5xl">
                Play Royal. <span className="text-[#00E676]">Win Big.</span>
              </h1>
              <p className="max-w-lg text-sm text-gray-300 md:text-base">
                India ka sabse trusted premium Casino aur Live Sports Betting platform. 200% Welcome Bonus ke saath aaj hi shuru karein!
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1 md:justify-start">
                <button
                  onClick={() => setWalletOpen(true)}
                  className="rounded-xl bg-[#00E676] px-6 py-3 text-sm font-extrabold text-black shadow-lg hover:bg-emerald-400"
                >
                  Deposit via UPI QR
                </button>
                <a
                  href="#casino"
                  className="rounded-xl border border-[#D4AF37] bg-[#D4AF37]/10 px-6 py-3 text-sm font-bold text-[#D4AF37] hover:bg-[#D4AF37]/20"
                >
                  Explore Games
                </a>
              </div>
            </div>

            <div className="shrink-0">
              <img
                src="/assets/logo-emblem.png"
                alt="Winzora Emblem"
                className="h-44 w-44 rounded-2xl object-contain drop-shadow-[0_0_25px_rgba(0,230,118,0.35)] md:h-56 md:w-56"
              />
            </div>
          </div>
        </section>

        {/* Casino Games Section */}
        <section id="casino" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Gamepad2 className="h-6 w-6 text-[#00E676]" />
              <h2 className="text-xl font-extrabold tracking-wide">POPULAR CASINO GAMES</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Slots', 'Live Casino', 'Crash Games', 'Table Games'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    activeTab === tab
                      ? 'bg-[#D4AF37] text-black'
                      : 'border border-white/10 bg-[#121820] text-gray-300 hover:border-[#D4AF37]/50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {filteredGames.map((game) => (
              <div
                key={game.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#151C24] to-[#0E1318] p-4 transition hover:border-[#00E676]/60"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded bg-[#00E676]/20 px-2 py-0.5 text-[10px] font-extrabold text-[#00E676]">
                      {game.tag}
                    </span>
                    <span className="text-[11px] font-semibold text-[#D4AF37]">Max {game.multiplier}</span>
                  </div>
                  <h3 className="text-sm font-extrabold text-white group-hover:text-[#00E676] md:text-base">
                    {game.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    {game.category} • RTP {game.rtp}
                  </p>
                </div>

                <button
                  onClick={() => showToast(`Launching ${game.title}...`)}
                  className="mt-4 w-full rounded-xl bg-white/10 py-2 text-xs font-bold text-white transition group-hover:bg-[#00E676] group-hover:text-black"
                >
                  PLAY NOW
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Sports Betting Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-[#D4AF37]" />
            <h2 className="text-xl font-extrabold tracking-wide">LIVE SPORTS ODDS</h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SPORTS_MATCHES.map((m) => (
              <div key={m.id} className="rounded-2xl border border-white/10 bg-[#121820] p-4">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-gray-400">{m.sport}</span>
                  <span className="flex items-center gap-1 font-bold text-[#00E676]">
                    <Flame className="h-3.5 w-3.5" /> {m.time}
                  </span>
                </div>
                <p className="mb-3 text-sm font-extrabold">{m.match}</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedBet({ match: m.match, pick: 'Team 1 Win', odds: m.home })}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A0E12] px-3 py-2 text-xs font-bold hover:border-[#00E676]"
                  >
                    <span className="text-gray-400">1</span>
                    <span className="text-[#00E676]">{m.home}</span>
                  </button>
                  <button
                    onClick={() => setSelectedBet({ match: m.match, pick: 'Team 2 Win', odds: m.away })}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A0E12] px-3 py-2 text-xs font-bold hover:border-[#00E676]"
                  >
                    <span className="text-gray-400">2</span>
                    <span className="text-[#00E676]">{m.away}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {selectedBet && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37] bg-[#141B24] p-4">
              <div>
                <p className="text-xs text-[#D4AF37]">{selectedBet.match}</p>
                <p className="text-sm font-bold">
                  {selectedBet.pick} @ <span className="text-[#00E676]">{selectedBet.odds}x</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={betStake}
                  onChange={(e) => setBetStake(e.target.value)}
                  className="w-24 rounded-lg border border-white/20 bg-[#0A0E12] px-2.5 py-1.5 text-sm font-bold"
                />
                <button
                  onClick={handlePlaceBet}
                  className="rounded-lg bg-[#00E676] px-4 py-1.5 text-xs font-extrabold text-black"
                >
                  Place Bet (Win ₹{Math.round(Number(betStake || 0) * selectedBet.odds)})
                </button>
                <button onClick={() => setSelectedBet(null)} className="p-1 text-gray-400 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-white/10 bg-[#070A0D] py-6 text-center text-xs text-gray-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4">
          <div className="flex items-center gap-1.5 text-[#D4AF37]">
            <Shield className="h-4 w-4" />
            <span className="font-bold">100% Secure UPI Payments • 18+ Responsible Gaming</span>
          </div>
          <p>© {new Date().getFullYear()} WINZORA. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Floating Support Chat */}
      <div className="fixed bottom-5 right-5 z-40">
        {chatOpen ? (
          <div className="w-80 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#0F141A] shadow-2xl">
            <div className="flex items-center justify-between bg-[#151D26] px-4 py-3">
              <span className="text-xs font-extrabold text-[#D4AF37]">WINZORA LIVE SUPPORT</span>
              <button onClick={() => setChatOpen(false)}>
                <X className="h-4 w-4 text-gray-400" />
              </button>
            </div>
            <div className="h-56 space-y-2 overflow-y-auto p-3 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-2.5 ${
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
                placeholder="Type message..."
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
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37] text-black shadow-xl transition hover:scale-110"
          >
            <MessageSquare className="h-6 w-6" />
          </button>
        )}
      </div>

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
