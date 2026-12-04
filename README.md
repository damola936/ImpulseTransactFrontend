# ImpulseTransact Frontend

Frontend web application for **Impulse Transact**, a modern microfinance and multi-currency banking platform built with **Next.js (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, consuming the **ImpulseTransactBackend** API.

---

## Features

- **Landing Page (`/`)**
  - Product overview featuring hero section, live metrics, step-by-step onboarding guide, and security highlights.
  - Automatically redirects authenticated users with a valid session cookie to `/user`.

- **Authentication (`/authentication`)**
  - **Sign In & Sign Up** flows validated with Zod (`schemas/schema.ts`).
  - Account creation supports choosing an initial **Account Type** (`Child`, `Savings`, `Current`), **Currency** (`NGN`, `USD`, `GBP`, `EUR`, `JPY`), and uploading a profile image (up to `5 MB`).
  - Session tokens (`accessToken`, `refreshToken`, `accessTokenExpiresAt`, `userEmail`) are stored in `httpOnly`, `secure` cookies via Next.js Server Actions.

- **End-to-End Payload Encryption (`lib/api.ts` & `lib/crypto.ts`)**
  - Outgoing JSON request bodies and incoming `{ payload }` responses are automatically encrypted/decrypted via Axios interceptors using **AES-GCM** (`crypto.subtle`) with a shared 256-bit hex key (`NEXT_PUBLIC_PAYLOAD_KEY`).
  - File endpoints (`/files`) bypass JSON payload encryption to support binary/image retrieval.

- **Account Dashboard (`/user`)**
  - Multi-account selector dropdown displaying account name, masked account number, balance, account type, currency, and account status (`Active`, `Frozen`, `Closed`, `Suspended`).
  - Recent transactions card showing incoming/outgoing activity and FX-converted amounts (`fxAmount`) for cross-currency transfers.
  - Interactive first-time onboarding walkthrough powered by **Driver.js** (`lib/tour.js`).

- **Fund Transfers (`components/account/TransactionForm.tsx`)**
  - Recipient account verification by account number before submission.
  - Self-transfer prevention, Zod validation, and automatic `Idempotency-key` (`crypto.randomUUID()`) generation on `POST /transactions`.

- **Transactions History (`/user/transactions`)**
  - Powered by **TanStack Table v9** (`@tanstack/react-table`) with column sorting, filtering by transaction type and status, column visibility toggles, pagination, and quick actions (e.g., copy transaction ID).

- **Settings (`/user/settings`)**
  - Theme switching between **Light**, **Dark**, and **System** modes via `next-themes`.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js `16.3.7` (App Router & Server Actions) |
| UI Library | React `19.2.8`, TypeScript `5` |
| Styling & Components | Tailwind CSS `v4`, `shadcn/ui` (`base-maia`), `@base-ui/react`, `tw-animate-css` |
| Icons | Hugeicons (`@hugeicons/react`, `@hugeicons/core-free-icons`) |
| Data Table | `@tanstack/react-table` `v9` |
| HTTP & Security | `axios`, Web Crypto API (`AES-GCM`) |
| Validation | `zod` |
| UX & Notifications | `sonner`, `driver.js`, `next-themes` |

---

## Project Structure

```text
impulsetransact/
├── actions/
│   └── actions.ts             # Next.js Server Actions (auth, users, accounts, transactions, files)
├── app/
│   ├── authentication/        # Login & Sign Up page
│   ├── user/                  # Protected dashboard layout & pages
│   │   ├── settings/          # Theme settings page
│   │   ├── transactions/      # TanStack Table columns, features & transactions page
│   │   ├── layout.tsx         # Auth guard & sidebar shell
│   │   └── page.tsx           # Account overview page
│   ├── globals.css
│   ├── layout.tsx             # Root layout, fonts, ThemeProvider & Toaster
│   └── page.tsx               # Public landing page
├── components/
│   ├── account/               # AccountOverview, TransactionForm, TransactionsCard
│   ├── authentication/        # Login & SignUp forms
│   ├── form/                  # FormContainer, SubmitButton, CustomDropdown
│   ├── global/                # ThemeProvider, LoadingComponent
│   ├── sidebar/               # AppSidebar, NavItems, NavUser, SidebarHeader
│   └── ui/                    # Reusable UI primitives (Base UI / shadcn)
├── Data/                      # Static landing page & navigation data
├── hooks/                     # Custom React hooks (e.g. use-mobile)
├── lib/
│   ├── api.ts                 # Axios instance + AES-GCM request/response interceptors
│   ├── crypto.ts              # Web Crypto AES-GCM encrypt/decrypt helpers
│   ├── tour.js                # Driver.js guided onboarding tour
│   └── utils.ts               # Enum label/style maps & balance formatting
├── public/                    # Logos & static assets
├── schemas/
│   └── schema.ts              # Zod validation schemas
├── types/
│   └── types.ts               # TypeScript models & domain enums
├── next.config.ts             # Remote image domains & 5MB server action body limit
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended) and **npm**
- A running instance of the **ImpulseTransactBackend** API

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` (or `.env.local`) file in the project root (`impulsetransact/`) with the following variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:<backend-port>/api
NEXT_PUBLIC_PAYLOAD_KEY=<64-character-hex-aes-256-key>
```

- **`NEXT_PUBLIC_API_URL`**: Base URL of the ImpulseTransactBackend API.
- **`NEXT_PUBLIC_PAYLOAD_KEY`**: 64-character hexadecimal string (32 bytes) matching the backend's AES-GCM payload encryption key.

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint across the project |

---

## Notes on Configuration

- **Server Actions Body Limit**: Configured in `next.config.ts` (`experimental.serverActions.bodySizeLimit: '5mb'`) to accommodate profile image uploads during registration.
- **Remote Images**: `res.cloudinary.com` and `images.unsplash.com` are enabled under `images.remotePatterns` in `next.config.ts`.
