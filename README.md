# 🌍 StellarLingua

> **Learn languages. Earn rewards. Build community.**

StellarLingua is a decentralized, open-source language learning platform where learners earn micro-rewards in XLM for completing lessons, community contributors build and verify content, and native speakers are compensated for their knowledge — all powered by the Stellar blockchain.

Think **Duolingo × Open Source × Stellar** — with a special focus on underrepresented and indigenous languages like Yoruba, Igbo, Hausa, and more.

---

## ✨ Why StellarLingua?

Most language apps are closed ecosystems. StellarLingua is different:

- **Community-owned lessons** — anyone can contribute a lesson, vote on quality, and earn rewards
- **Micro-rewards on Stellar** — learners earn real XLM for real progress (not fake coins)
- **Culture-first learning** — lessons are structured around food, music, proverbs, and festivals — not just grammar
- **Indigenous language preservation** — a platform built to give underrepresented languages a home
- **Contributor-friendly** — tasks are broken into bite-sized GitHub issues for all skill levels

---

## 🧠 How It Works

```
Learner                     Contributor                  Native Speaker Verifier
   │                              │                               │
   ▼                              ▼                               ▼
Pick a language          Submit a lesson               Review & verify content
Complete exercises        Get community votes            Earn XLM for approvals
Earn XLM rewards          Earn XLM on approval          Build reputation score
Track streaks             Build contributor rank         Unlock governance rights
```

### Core User Flows

1. **Learner** picks a language → completes vocabulary, listening, or sentence-building exercises → earns micro-rewards (e.g. 0.01 XLM per lesson)
2. **Contributor** submits a new lesson → community votes on quality → smart contract releases reward on approval
3. **Verifier** (native speaker) reviews lesson accuracy → earns XLM for verified approvals

---

## 🏗 Architecture

StellarLingua is a **monorepo** built for scale and contributor-friendliness.

```
stellarlingua/
├── apps/
│   ├── web/                  # React frontend (Next.js)
│   │   └── src/
│   │       ├── components/   # Reusable UI components
│   │       ├── pages/        # App routes
│   │       ├── hooks/        # Custom React hooks
│   │       ├── store/        # Global state (Zustand)
│   │       └── styles/       # Tailwind CSS
│   ├── api/                  # NestJS backend
│   │   └── src/
│   │       ├── auth/         # Auth module (JWT + Stellar wallet)
│   │       ├── lessons/      # Lesson CRUD module
│   │       ├── rewards/      # Reward distribution module
│   │       ├── users/        # User profiles & progress
│   │       ├── votes/        # Community voting module
│   │       └── languages/    # Language & curriculum data
│   └── contracts/            # Stellar smart contracts (Soroban)
│       ├── reward-pool/      # Lesson completion rewards
│       ├── governance/       # Community voting
│       └── verification/     # Native speaker verification
├── packages/
│   ├── ui/                   # Shared component library
│   ├── types/                # Shared TypeScript types
│   ├── config/               # Shared ESLint, TSConfig, etc.
│   └── utils/                # Shared utility functions
├── docs/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── README.md
```

---

## 🛠 Tech Stack

| Layer               | Technology                                           |
| ------------------- | ---------------------------------------------------- |
| **Frontend**        | Next.js 14, React, TypeScript, Tailwind CSS, Zustand |
| **Backend**         | NestJS, TypeORM, PostgreSQL                          |
| **Blockchain**      | Stellar (Soroban smart contracts), stellar-sdk       |
| **Auth**            | JWT + Stellar wallet signature                       |
| **Testing**         | Jest, React Testing Library, Playwright (E2E)        |
| **Infra**           | Docker, GitHub Actions CI/CD                         |
| **Package Manager** | pnpm workspaces                                      |

---

## 🌐 Languages We're Building For

| Region      | Languages                                     |
| ----------- | --------------------------------------------- |
| West Africa | Yoruba, Igbo, Hausa, Twi, Wolof               |
| East Africa | Swahili, Amharic, Tigrinya                    |
| Global      | Spanish, French, Portuguese, Arabic, Mandarin |
| Indigenous  | Community-nominated each quarter              |

> 💡 Want to add a language? Open a Language Request issue

---

## 🎮 Gamification

- 🔥 **Streaks** — keep a daily learning streak
- 🏆 **Leaderboard** — compete with learners in your language
- 🎖 **NFT Badges** — earn on-chain badges for fluency milestones
- 📜 **Certificates** — on-chain proof of language completion
- 💰 **Reward Pool** — top contributors earn from a shared monthly pool

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+
- PostgreSQL 15+
- Docker (optional but recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/stellarlingua.git
cd stellarlingua

# Install all dependencies
pnpm install

# Set up environment variables
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# Start the database
docker-compose up -d postgres

# Run database migrations
pnpm --filter api run migration:run

# Start all apps in development mode
pnpm dev
```

### Running Individual Apps

```bash
pnpm --filter web dev    # Frontend → http://localhost:3000
pnpm --filter api dev    # Backend  → http://localhost:4000
pnpm test                # Run all tests
```

---

## 🗺 Roadmap

### Phase 1 — Foundation _(Current)_

- [ ] Core lesson engine (vocabulary, listening, sentences)
- [ ] User authentication
- [ ] Streak & progress tracking
- [ ] Basic leaderboard
- [ ] Initial languages: Yoruba, Spanish, French

### Phase 2 — Rewards

- [ ] Stellar wallet integration
- [ ] Lesson completion micro-rewards
- [ ] Contributor reward system
- [ ] Native speaker verification flow

### Phase 3 — Governance

- [ ] Community voting on lessons
- [ ] DAO-style contributor governance
- [ ] Language nomination process
- [ ] On-chain certificates & NFT badges

### Phase 4 — Intelligence

- [ ] AI pronunciation feedback
- [ ] Adaptive lesson difficulty
- [ ] Peer-to-peer speaking rooms
- [ ] Offline-first mobile support

---

## 🤝 Contributing

Good first issues are always tagged → [`good first issue`](https://github.com/your-username/stellarlingua/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)

Please read [**CONTRIBUTING.md**](./CONTRIBUTING.md) before opening a pull request.

---

## 📄 License

[MIT](./LICENSE) — free to use, fork, and build on.

---

<p align="center">
  Made with ❤️ for language learners and open-source contributors everywhere.<br/>
  <strong>Let's preserve languages. Let's reward knowledge. Let's build together.</strong>
</p>
