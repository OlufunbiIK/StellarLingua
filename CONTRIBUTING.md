# 🤝 Contributing to StellarLingua

First off — **thank you for being here.** StellarLingua is community-powered, and every contribution matters whether you're fixing a comma or building a smart contract.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Ways to Contribute](#ways-to-contribute)
- [Before You Start](#before-you-start)
- [Development Setup](#development-setup)
- [Finding Issues to Work On](#finding-issues-to-work-on)
- [Issue Label System](#issue-label-system)
- [Branching & Commits](#branching--commits)
- [Pull Request Process](#pull-request-process)
- [Code Style Guide](#code-style-guide)
- [Testing Requirements](#testing-requirements)
- [Submitting a Lesson](#submitting-a-lesson)
- [Getting Help](#getting-help)

---

## 📜 Code of Conduct

By participating, you agree to uphold our [Code of Conduct](./CODE_OF_CONDUCT.md). TL;DR: Be kind. Be constructive. Be human.

---

## 🌟 Ways to Contribute

| Contribution Type | Who It's For |
|---|---|
| Fix a bug | All levels |
| Improve documentation | Beginners welcome |
| Add a UI component | Frontend devs |
| Write/review tests | All levels |
| Submit or review a lesson | Native speakers, educators |
| Build API endpoints | Backend devs |
| Work on Soroban contracts | Blockchain/Rust devs |
| Report bugs | Everyone |

---

## 🚦 Before You Start

1. **Check existing issues** before opening a new one
2. **Comment on an issue** to claim it before starting work
3. **Ask questions** — open a Discussion if you're unsure
4. **Start small** — your first PR doesn't need to be massive

---

## 🛠 Development Setup

### Prerequisites

- **Node.js** v18+
- **pnpm** v8+ (`npm install -g pnpm`)
- **PostgreSQL** v15+
- **Docker** (optional, recommended)
```bash
# 1. Fork then clone your fork
git clone https://github.com/YOUR_USERNAME/stellarlingua.git
cd stellarlingua

# 2. Add upstream remote
git remote add upstream https://github.com/MAINTAINER_USERNAME/stellarlingua.git

# 3. Install dependencies
pnpm install

# 4. Set up environment variables
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# 5. Start PostgreSQL
docker-compose up -d postgres

# 6. Run migrations and seed
pnpm --filter api run migration:run
pnpm --filter api run seed

# 7. Start dev servers
pnpm dev
# Frontend → http://localhost:3000
# Backend  → http://localhost:4000
# API Docs → http://localhost:4000/api/docs
```

---

## 🔍 Finding Issues to Work On

- **Beginners** → [`good first issue`](https://github.com/your-username/stellarlingua/issues?q=label%3A%22good+first+issue%22)
- **Intermediate** → [`help wanted`](https://github.com/your-username/stellarlingua/issues?q=label%3A%22help+wanted%22)
- **Advanced** → [`area: contracts`](https://github.com/your-username/stellarlingua/issues?q=label%3A%22area%3A+contracts%22)

---

## 🏷 Issue Label System

### Difficulty
| Label | Meaning |
|---|---|
| `good first issue` | Self-contained, beginner-friendly |
| `intermediate` | Requires some codebase familiarity |
| `advanced` | Complex logic or blockchain work |

### Area
| Label | Meaning |
|---|---|
| `area: frontend` | React / Next.js |
| `area: backend` | NestJS / TypeORM / PostgreSQL |
| `area: contracts` | Soroban smart contracts |
| `area: ui` | Shared UI components |
| `area: docs` | Documentation |
| `area: lesson` | Lesson content |

### Type
| Label | Meaning |
|---|---|
| `type: bug` | Something is broken |
| `type: feature` | New functionality |
| `type: enhancement` | Improving existing functionality |
| `type: chore` | Maintenance / refactoring |
| `type: test` | Adding or improving tests |

---

## 🌿 Branching & Commits

### Branch Naming
```
feat/short-description
fix/short-description
chore/short-description
docs/short-description
test/short-description
```

### Commit Messages (Conventional Commits)
```
feat(web): add vocabulary card flip animation
fix(api): correct XLM reward calculation for streaks
docs: update wallet setup instructions
chore(deps): upgrade stellar-sdk to v11
test(api): add unit tests for reward distribution service
```

**Format:** `type(scope): short description`

Valid scopes: `web`, `api`, `contracts`, `ui`, `types`, `config`, `utils`

---

## 📬 Pull Request Process

1. Sync your fork: `git fetch upstream && git merge upstream/main`
2. Create a branch from `main`
3. Make focused, single-purpose changes
4. Write or update tests
5. Run checks: `pnpm lint && pnpm typecheck && pnpm test`
6. Open a PR — link the issue with `Closes #123`
7. Respond to review feedback

### PR Checklist

- [ ] Follows the style guide
- [ ] Tests added or updated
- [ ] All tests pass
- [ ] TypeScript types are correct
- [ ] Linting passes
- [ ] Branch is up to date with `main`

---

## 🎨 Code Style Guide

### React / Frontend
```tsx
// ✅ Typed props, named export
interface VocabularyCardProps {
  word: string;
  translation: string;
  onComplete: () => void;
}

export const VocabularyCard = ({ word, translation, onComplete }: VocabularyCardProps) => {
  // component logic
};
```

- Use Tailwind CSS — avoid inline styles
- Co-locate tests: `ComponentName.test.tsx` next to `ComponentName.tsx`

### NestJS / Backend
```typescript
// ✅ Service handles logic, controller handles HTTP
@Injectable()
export class RewardService {
  constructor(
    @InjectRepository(Reward)
    private readonly rewardRepository: Repository<Reward>,
    private readonly stellarService: StellarService,
  ) {}

  async distributeReward(userId: string, amount: number): Promise<Reward> {
    // business logic only — no HTTP concerns here
  }
}
```

- All DB access through TypeORM repositories in services — never in controllers
- Use DTOs with `class-validator` for all request bodies
- All endpoints must have Swagger decorators (`@ApiOperation`, `@ApiResponse`)

### Naming Conventions

| Item | Convention | Example |
|---|---|---|
| React Components | PascalCase | `VocabularyCard` |
| Hooks | camelCase + `use` | `useStreak` |
| NestJS Services | PascalCase + `Service` | `RewardService` |
| NestJS Controllers | PascalCase + `Controller` | `LessonController` |
| TypeORM Entities | PascalCase | `UserProgress` |
| DTOs | PascalCase + `Dto` | `CreateLessonDto` |
| Files (frontend) | kebab-case | `vocabulary-card.tsx` |
| Files (backend) | kebab-case | `reward.service.ts` |

---

## 🧪 Testing Requirements
```bash
pnpm --filter web test          # Frontend unit tests
pnpm --filter api test          # Backend unit tests
pnpm --filter api test:cov      # Coverage report
```

All PRs must maintain or improve test coverage.

---

## 📚 Submitting a Lesson

1. Open a [Lesson Submission issue](https://github.com/your-username/stellarlingua/issues/new?template=lesson_submission.md)
2. Fill in the template (language, topic, exercises, cultural context)
3. A native speaker verifier reviews within 5–7 days
4. On approval, a developer implements the lesson
5. Both submitter and verifier earn XLM rewards on merge

---

## 💬 Getting Help

- Open a **Discussion** for general questions
- **Comment on the issue** you're working on
- **Tag the maintainer** if you've been blocked for 2+ days

Thank you for helping build something that matters. 🌍
