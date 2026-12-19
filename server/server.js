const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PAYMENT_CONFIG = {
  upiId: '9251063557@mbk',
  qrPath: '/assets/upi-qr.png'
};

let wallet = {
  balance: 25000,
  currency: 'INR',
  deposits: [],
  withdrawals: []
};

app.get('/api/health', (_, res) => res.json({ status: 'ok', brand: 'WINZORA' }));

app.get('/api/payment-info', (_, res) => {
  res.json(PAYMENT_CONFIG);
});

app.post('/api/wallet/deposit', (req, res) => {
  const { amount, utr } = req.body;
  if (!amount || !utr) {
    return res.status(400).json({ error: 'Amount aur UTR number zaroori hai' });
  }
  const request = {
    id: 'DEP' + Date.now(),
    amount: Number(amount),
    utr,
    upiId: PAYMENT_CONFIG.upiId,
    status: 'Pending Verification',
    date: new Date().toISOString()
  };
  wallet.deposits.unshift(request);
  res.json({ message: 'Deposit request submit ho gayi hai', request });
});

app.get('/api/games', (_, res) => {
  res.json({
    categories: [
      { id: 'slots', name: 'Slots', count: 420 },
      { id: 'live', name: 'Live Casino', count: 85 },
      { id: 'crash', name: 'Crash Games', count: 18 },
      { id: 'table', name: 'Table Games', count: 64 }
    ],
    games: [
      { id: 'g1', title: 'Royal Obsidian Slots', category: 'slots', rtp: '96.5%' },
      { id: 'g2', title: 'Emerald Roulette Live', category: 'live', rtp: '97.3%' },
      { id: 'g3', title: 'Gold Rush Crash', category: 'crash', rtp: '98.0%' },
      { id: 'g4', title: 'VIP Blackjack', category: 'table', rtp: '99.5%' }
    ]
  });
});

app.get('/api/sports/odds', (_, res) => {
  res.json({
    matches: [
      { id: 'm1', sport: 'Cricket', match: 'India vs Australia', home: 1.72, away: 2.15 },
      { id: 'm2', sport: 'Football', match: 'Real Madrid vs Barcelona', home: 1.95, away: 3.40 }
    ]
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Winzora Server running on port ${PORT}`));
