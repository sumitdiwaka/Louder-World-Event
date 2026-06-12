# ✦ AI Event Concierge

> Plan your perfect corporate offsite in plain English — get instant AI-curated venue proposals for both India and international destinations, priced in ₹.

🔗 **Live Demo:** [https://louder-world-event.vercel.app/](https://louder-world-event.vercel.app/)

---

## 📸 Overview

AI Event Concierge is a full-stack AI-powered platform built for the FSI Technical Assignment. Users describe their corporate event in natural language and receive two structured venue proposals instantly — one in India and one international — both priced in Indian Rupees.

---

## ✨ Features

- 🤖 **AI-Generated Proposals** — Powered by OpenRouter (free LLM tier) with automatic model fallback chain
- 🇮🇳 **India + Global** — Every search returns one Indian venue and one international venue, both in ₹
- 💾 **Persistent History** — All searches saved to MongoDB Atlas, visible on page refresh
- ⚡ **Real-time Loading** — Animated spinner with rotating status messages while AI processes
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- 🎨 **Clean Professional UI** — Gold-accented design with Inter + Syne typography

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router, TypeScript) |
| **AI** | OpenRouter API — free LLM models (DeepSeek, Llama, Qwen) |
| **Database** | MongoDB Atlas (Mongoose ODM) |
| **Styling** | Tailwind CSS v4 + Inline styles |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
event-concierge/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── suggest/
│   │   │   │   └── route.ts        # POST: AI venue suggestion endpoint
│   │   │   └── history/
│   │   │       └── route.ts        # GET: fetch all past searches
│   │   ├── layout.tsx
│   │   ├── page.tsx                # Main UI — search + results + history
│   │   └── globals.css
│   ├── lib/
│   │   ├── mongodb.ts              # MongoDB singleton connection
│   │   └── gemini.ts               # OpenRouter AI helper with fallback chain
│   ├── models/
│   │   └── EventSearch.ts          # Mongoose schema
│   └── types/
│       └── index.ts                # TypeScript interfaces
├── .env.local                      # Secret keys (never commit)
├── .env.example                    # Key template for contributors
└── README.md
```

---

## 🚀 Run Locally

### Prerequisites

- Node.js 18+
- A free [OpenRouter](https://openrouter.ai) account (no credit card needed)
- A free [MongoDB Atlas](https://cloud.mongodb.com) cluster

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/event-concierge.git
cd event-concierge
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/event-concierge?retryWrites=true&w=majority
OPENROUTER_API_KEY=sk-or-your_openrouter_key_here
```

**Getting your keys:**

| Key | Steps |
|---|---|
| **OpenRouter (Free)** | Go to [openrouter.ai](https://openrouter.ai) → Sign up → Keys → Create Key |
| **MongoDB Atlas (Free)** | Go to [cloud.mongodb.com](https://cloud.mongodb.com) → Create M0 cluster → Connect → Copy URI |

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔌 API Reference

### `POST /api/suggest`

Generate venue proposals for an event.

**Request Body:**
```json
{
  "query": "Team offsite for 15 people in Goa, 2 nights, budget ₹2 lakh"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "userQuery": "Team offsite for 15 people in Goa...",
    "proposal": {
      "indian": {
        "venueName": "Taj Exotica Resort & Spa",
        "location": "Benaulim, Goa, India",
        "estimatedCost": "₹1,60,000 - ₹2,00,000 total",
        "whyItFits": "Ideal beachfront resort for 15 people..."
      },
      "international": {
        "venueName": "Amari Phuket",
        "location": "Patong, Phuket, Thailand",
        "estimatedCost": "₹1,80,000 - ₹2,20,000 total (approx)",
        "whyItFits": "A comparable international option..."
      }
    },
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### `GET /api/history`

Fetch all past searches (newest first, max 50).

**Response:**
```json
{
  "success": true,
  "data": [ ...array of EventSearch objects... ]
}
```

---

## 🧠 AI Prompt Engineering

The LLM is given a strict system prompt that:
- Enforces JSON-only output (no markdown, no preamble)
- Requires exactly two venues: one Indian, one international
- Mandates all costs in Indian Rupees (₹)
- Requires `whyItFits` to reference specific user details
- Uses real, existing venue names only

A fallback chain of free models is tried in order:
1. `openrouter/auto` (auto-selects best available free model)
2. `deepseek/deepseek-r1:free`
3. `deepseek/deepseek-chat-v3-0324:free`
4. `meta-llama/llama-4-maverick:free`
5. `qwen/qwen3-8b:free`

---

## ☁️ Deployment

Deployed on **Vercel** with the following environment variables set in the Vercel dashboard:

```
MONGODB_URI
OPENROUTER_API_KEY
```

Steps to redeploy:
1. Push code to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add environment variables in Project Settings → Environment Variables
4. Deploy

---

## 📄 License

MIT — free to use, modify, and distribute.