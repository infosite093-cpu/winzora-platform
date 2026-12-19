import React, { useState } from 'react';
import { X, Copy, Check, ArrowDownCircle, ArrowUpCircle, ShieldCheck } from 'lucide-react';

export default function WalletModal({ isOpen, onClose, balance, onDepositSuccess }) {
  const [tab, setTab] = useState('deposit');
  const [amount, setAmount] = useState('500');
  const [utr, setUtr] = useState('');
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [withdrawUpi, setWithdrawUpi] = useState('');

  if (!isOpen) return null;

  const upiId = '9251063557@mbk';

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeposit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) < 100) {
      setStatusMsg('Minimum deposit ₹100 hai.');
      return;
    }
    if (utr.trim().length < 8) {
      setStatusMsg('Sahi 12-digit UTR / Ref number daalein.');
      return;
    }
    onDepositSuccess(Number(amount), utr);
    setStatusMsg(`₹${amount} ki deposit request (UTR: ${utr}) submit ho gayi hai!`);
    setUtr('');
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) > balance) {
      setStatusMsg('Insufficient wallet balance.');
      return;
    }
    if (!withdrawUpi) {
      setStatusMsg('Apni UPI ID ya Bank details daalein.');
      return;
    }
    setStatusMsg(`₹${amount} ki withdrawal request submit ho gayi hai!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#0F141A] p-5 text-white shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <img src="/assets/logo-icon.png" alt="W" className="h-7 w-7 rounded" />
            <h2 className="text-lg font-bold tracking-wide text-[#D4AF37]">WINZORA WALLET</h2>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-gray-400 hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 rounded-xl border border-[#00E676]/30 bg-[#0A0E12] p-3 text-center">
          <p className="text-xs text-gray-400">Available Balance</p>
          <p className="text-2xl font-extrabold text-[#00E676]">₹{balance.toLocaleString('en-IN')}</p>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-[#0A0E12] p-1">
          <button
            onClick={() => { setTab('deposit'); setStatusMsg(''); }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition ${
              tab === 'deposit' ? 'bg-[#00E676] text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            <ArrowDownCircle className="h-4 w-4" /> Deposit
          </button>
          <button
            onClick={() => { setTab('withdraw'); setStatusMsg(''); }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition ${
              tab === 'withdraw' ? 'bg-[#D4AF37] text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            <ArrowUpCircle className="h-4 w-4" /> Withdraw
          </button>
        </div>

        {tab === 'deposit' ? (
          <form onSubmit={handleDeposit} className="space-y-3">
            <div className="flex flex-col items-center rounded-xl border border-white/10 bg-white p-3">
              <img src="/assets/upi-qr.png" alt="UPI QR Scanner" className="h-44 w-44 object-contain" />
              <p className="mt-1 text-[11px] font-semibold text-gray-700">Scan with PhonePe / GPay / Paytm / MobiKwik</p>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#0A0E12] px-3 py-2">
              <div>
                <p className="text-[10px] uppercase text-gray-400">Official UPI ID</p>
                <p className="font-mono text-sm font-bold text-[#D4AF37]">{upiId}</p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium hover:bg-white/20"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#00E676]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {['500', '1000', '2500', '5000'].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className={`rounded-lg border py-1.5 text-xs font-bold ${
                    amount === val
                      ? 'border-[#00E676] bg-[#00E676]/20 text-[#00E676]'
                      : 'border-white/10 bg-[#0A0E12] text-gray-300'
                  }`}
                >
                  +₹{val}
                </button>
              ))}
            </div>

            <input
              type="number"
              placeholder="Amount (₹)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#0A0E12] px-3 py-2 text-sm focus:border-[#00E676] focus:outline-none"
            />

            <input
              type="text"
              placeholder="Enter 12-digit UTR / Transaction Ref No."
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#0A0E12] px-3 py-2 text-sm focus:border-[#00E676] focus:outline-none"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-500 py-2.5 text-sm font-extrabold text-black shadow-lg hover:opacity-95"
            >
              Submit Deposit Request
            </button>
          </form>
        ) : (
          <form onSubmit={handleWithdraw} className="space-y-3">
            <input
              type="number"
              placeholder="Withdrawal Amount (₹)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#0A0E12] px-3 py-2 text-sm focus:border-[#D4AF37] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Your UPI ID (e.g. name@upi)"
              value={withdrawUpi}
              onChange={(e) => setWithdrawUpi(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#0A0E12] px-3 py-2 text-sm focus:border-[#D4AF37] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 py-2.5 text-sm font-extrabold text-black shadow-lg hover:opacity-95"
            >
              Request Instant Payout
            </button>
          </form>
        )}

        {statusMsg && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#00E676]/40 bg-[#00E676]/10 p-2.5 text-xs text-[#00E676]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
}
