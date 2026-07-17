# TripCraft AI ✈️

TripCraft AI is a premium, interview-grade travel planner application that generates structured travel itineraries using natural language inputs. The project is designed with a Node.js/Express backend, React frontend (Vite + Tailwind CSS), Zod schema validation, and includes a comprehensive Developer Debug Panel.

TripCraft AI transforms natural language travel requests into structured, editable itineraries. Unlike chatbot-style responses, the application validates AI output using Zod schemas before rendering an interactive travel planner.

---

## 🚀 Key Features

- **Gemini-Powered Generation**: Generates 100% structured JSON itineraries from freeform text descriptions.
- **Strict Response Validation**: Utilizes Zod schemas on both frontend and backend to validate structure, auto-assigning unique IDs and correcting minor AI omissions.
- **Interactive Daily Itinerary**: 
  - Expand/collapse days (accordion structure).
  - Inline edit and delete activities (with confirmation modals).
  - Drag and drop reordering of activities within days.
  - Drag and drop reordering of days.
  - Manual activity reordering (Move Up/Down controls).
- **Single-Day Regeneration**: Target a specific day's schedule and prompt the AI for localized tweaks (e.g. "make day 3 more relaxing") without affecting the rest of the trip.
- **Local Storage Cache**: Automatically saves and restores active itineraries on application reload.
- **Dashboard Metrics Panel**: Displays total days, budget estimates, activity counts, and live packing checklist progress.
- **Packing Checklist & Tips**: Interactive list of items with checking state and dynamic progress bar.
- **AI Confidence Badge**: Displays generation latency and Zod schema structural conformity metrics.
- **Developer Debug Panel**: Toggleable floating bug console showing the raw AI API response text, parsed JSON representation, Zod schema validation checks, and detailed validation mismatches/error logs.
- **Print / PDF Export**: Natives `@media print` CSS rules formatted to export clean, button-free PDF layouts when triggering "Export PDF".
- **Dark Mode**: Fully supports a sleek, custom theme toggler with default system theme matching.

---

## Tech Stack

Frontend
- React
- Vite
- Tailwind CSS
- Framer Motion
- Axios

Backend
- Node.js
- Express

AI
- Google Gemini API

Validation
- Zod

Deployment
- Vercel
- Render

## 🛠️ Architecture Flow

```
[ User Prompt Input ]
         │ (Submits description)
         ▼
 ┌───────────────┐
 │ React Client  │ <───────────┐ (Restores cache)
 └───────┬───────┘             │
         │ (POST /api/generate)│
         ▼                     │
 ┌───────────────┐      ┌──────┴──────┐
 │ Express Host  │ ───> │LocalStorage │ (Auto-saves itinerary state)
 └───────┬───────┘      └─────────────┘
         │ (Strict System Prompts & timeout race)
         ▼
 ┌───────────────┐
 │ Gemini API    │ (Returns structured JSON)
 └───────┬───────┘
         │
         ▼
[ Express Router ] ───> [ Zod Validator ] ───> [ Send to Frontend ]
```

---

## 📂 Folder Structure

```
TripCraft/
├── client/                     # Vite + React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/         # ErrorCard, SkeletonLoader, Spinner
│   │   │   ├── layout/         # Navbar, Footer
│   │   │   └── trip/           # TripInput, TripSummary, DayCard, ActivityCard,
│   │   │                       # EditModal, DeleteDialog, DeveloperPanel, ConfidenceBadge,
│   │   │                       # PackingChecklist, TravelTips, EmptyState
│   │   │   ├── context/        # ThemeContext
│   │   │   ├── hooks/          # useTrip (Core hooks, reordering, local storage)
│   │   │   ├── pages/          # Home Page Orchestrator
│   │   │   ├── schemas/        # Zod verification definitions
│   │   │   ├── services/       # Axios API bindings
│   │   │   └── utils/          # parseResponse helper
│   │   ├── App.jsx
│   │   ├── index.css           # Global glassmorphic & print styles
│   │   └── main.jsx
│   ├── index.html
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── server/                     # Node + Express Backend
    ├── routes/
    │   └── generateTrip.js     # /api/generate & /api/regenerate-day routes
    ├── schemas/
    │   └── tripSchema.js       # Shared validation schema
    ├── services/
    │   └── gemini.js           # Gemini API SDK integration and prompts
    ├── tests/
    │   └── test-gemini.js      # CLI script for testing Gemini key
    ├── .env.example
    └── index.js
```

---

## API Endpoints

POST /api/generate

Generates a complete itinerary.

POST /api/regenerate-day

Regenerates a single day's plan.

GET /api/health

Health check endpoint.

## Assignment Objectives Covered

✅ React Frontend

✅ Node.js + Express Backend

✅ Gemini AI Integration

✅ Structured JSON Output

✅ Interactive UI

✅ Error Handling

✅ Local Storage

✅ Responsive Design

## Deployment

Frontend

Vercel

Backend

Render

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- A Google Gemini API Key

### 1. Clone & Setup Backend
1. Open a terminal in the `server` directory:
   ```bash
   cd server
   ```
2. Install server dependencies:
   ```bash
   npm install
   ```
3. Copy environment sample:
   ```bash
   cp .env.example .env
   ```
4. Edit the `.env` file and insert your API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=5000
   CLIENT_URL=http://localhost:5173
   ```
5. Test the Gemini connection using the test script:
   ```bash
   node tests/test-gemini.js
   ```
6. Start the server in watch mode:
   ```bash
   npm run dev
   ```

### 2. Setup Frontend
1. Open a second terminal in the `client` directory:
   ```bash
   cd client
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
4. Access the web app at `http://localhost:5173`.

---

## 🧠 AI Prompting & Schema Validation

### Strict System Instruction Prompt
To guarantee syntactically correct JSON formats, the backend configures the Gemini API model with `responseMimeType: "application/json"` and wraps generation prompts with strict instructions:
1. **Raw JSON Only**: No Markdown wrappers, block quotes, or explanatory preambles.
2. **Strict Fields**: Empty string `""` or empty array `[]` default values instead of omitting keys or sending `null`.
3. **No Code Fences**: Prevents code blocks that cause standard JSON parsers to throw exceptions.

### Response Validator (Zod)
Before rendering any output, the payload is verified against a rigid Zod validator. If the schema contains malformed attributes:
- The backend returns an HTTP `422 Unprocessable Entity` response.
- The UI triggers an elegant `ErrorCard` with a detailed error trace and troubleshooting guide.
- The **Developer Debug Panel** flags the Zod mismatch and shows which schema fields are violating format bounds.

---

## 🛑 Limitations & Future Improvements
- **Rate-limiting Handlers**: Handled via HTTP `429` status indicators, but could benefit from a client-side wait countdown timer.
- **Advanced Maps Integration**: The place badges render locations, but future upgrades could integrate Google Maps API to plot coordinate pins.

---

## License

MIT License
