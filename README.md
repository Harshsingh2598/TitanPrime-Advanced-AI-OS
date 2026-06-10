# 🪐 TitanPrime OS — Advanced Enterprise AI Analytics Platform
> **Kernel v4.2.1 Stable** | Client-Side RAG Engine | Gemini Generative AI Handshake

TitanPrime is a next-generation React & Vite business intelligence platform designed with a high-fidelity cyberpunk HUD aesthetic. It operates as a local neural analytics hub allowing analysts to upload custom datasets (CSV/Excel), perform automated Exploratory Data Analysis (EDA), run predictive machine learning model configurations, and query their data using a conversational RAG (Retrieval-Augmented Generation) chat or voice speech assistant.

The platform functions in two configurations: **Simulated Core** (offline-first mock data & fuzzy statistial query parser) and **Gemini Neural API** (direct client-side Generative AI integration with data context loading).

---

## 🚀 Key Modules & Feature Set

### 1. Neural HUD (Operations Dashboard)
- **Financial Synchronization:** Interactive KPIs rendering revenue streams, operating profits, and conversion velocities using dynamic spring-animated counters (`Framer Motion`).
- **Data Visualizations:** Live Area, Bar, and Line charts powered by `Recharts` rendering multi-cluster revenue patterns.
- **Anomalies Feed:** Real-time log monitoring mapping target discrepancies (e.g. West Region discount overheads).

### 2. Deep Query (Custom RAG Chat)
- **Active Context Loading:** Detects uploaded datasets and binds them directly into the conversational scope.
- **Dual Inference Engine:**
  - **Gemini API Mode:** Packages the dataset's column profile metadata, ranges, null percentages, statistical averages, and a JSON slice of raw sample rows directly into the Gemini model prompt.
  - **Simulated Fallback Mode:** A client-side query matcher parsing questions (e.g., *“What is the average of [ColumnName]?”* or *“Which has the lowest [ColumnName]?”*). It extracts arithmetic mean, range, and completeness stats on the fly using fuzzy match indexing.
- **Vector Nodes Panel:** Dynamic sidebar showing active data cluster linkages (e.g. `Dataset: sales.csv`).

### 3. Vocal Link (Voice Speech Assistant)
- **Web Speech API Speech-to-Text:** Implements local transcription capturing input speech patterns.
- **Clean Verbalization Synthesis (TTS):** Routes audio transcripts directly to the RAG pipeline. The response is cleaned of Markdown tags, bold markers, bullet points, code ticks, and emojis before feeding it into the browser's `SpeechSynthesisUtterance` for high-quality speech generation.
- **Interactive Orb & Waveform:** Micro-animations displaying voice frequency rings and listening/speaking waveform oscillations.

### 4. Data Core (Automated Exploratory Data Analysis)
- **Client-Side File Parsing:** High-performance, memory-efficient data loading using `PapaParse` for CSVs and dynamic lazy-loading imports of SheetJS (`xlsx`) for Excel worksheets.
- **Automated Profile Generation:** Runs data-type classification (numeric, categorical, text), computes completeness (null count/percentages), cardinality (unique values), ranges, standard deviations, and constructs histogram frequency bins.
- **PDF Report Export:** Dynamically captures visual canvas plots and appends data summary tables into a multi-page document using `jsPDF` and `html2canvas` for offline sharing.

### 5. ML Logic & Timeline Forecast
- **Model Inference Configuration:** Mock model parameters specifying algorithms (XGBoost, Random Forest, Neural Net), features selector checkboxes, and cross-validation train/test splits.
- **Performance Evaluation Gauges:** Interactive SVG radial gauges plotting confidence intervals, $R^2$ scores, RMSE, and feature importance bar matrices.
- **Temporal Forecasts:** Hybrid ARIMA-XGBoost trajectory projections drawing confidence interval upper/lower margin overlays.

### 6. Diagnostics & Telemetry
- **Resource Monitor:** Live SVG gauges tracking GPU utilization, CPU loads, memory blocks, and network ping latency.
- **Live Logging:** Streaming background event logger capturing authentication logs, connection latency spikes, and vector indexes.

---

## 🛠️ Architecture & Technology Stack

| Layer | Technology Used | Description |
|---|---|---|
| **Core Architecture** | React 18, Vite | Bundling pipeline, hot-reloading, component tree |
| **Animation Engine** | Framer Motion | Settings drawer transitions, counter interpolation, tab viewport slides |
| **Data Parsing** | PapaParse, SheetJS (`xlsx`) | CSV parsing and dynamic Excel binary stream mapping |
| **Reporting / Export** | jsPDF, html2canvas | Client-side visual page composition & file generation |
| **Chart Elements** | Recharts, SVG | SVG responsive layout plots, telemetry dials, performance indicators |
| **Icon Set** | Lucide React | Hardware telemetry and folder index icons |
| **Direct AI Endpoint** | Google Generative Language REST | Direct client-to-model REST fetch routing |
| **Styling Paradigm** | Vanilla CSS variables | Responsive HUD system, glassmorphism layers, neon glow filters |

---

## 📂 Project Structure

```
TitanPrime_Advanced_AI_App/
│
├── index.html                  # Core HTML mount point
├── package.json                # Project configurations & dependency tree
├── package-lock.json           # Locked node packages registry
├── README.md                   # Platform documentation
│
└── src/
    ├── main.jsx                # DOM client root renderer
    ├── App.jsx                 # Consolidated state machine, view routing & components
    └── App.css                 # Color tokens, animations, custom drawer CSS layout
```

---

## ⚙️ Getting Started & Run Instructions

To deploy the workspace locally on your system, execute the following commands in your shell:

### 1. Extract and Navigate
If using the compiled ZIP, extract it and navigate to the project directory:
```bash
cd TitanPrime_Advanced_AI_App
```

### 2. Install Package Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 4. Build Production Bundle
To compile optimized, code-split production bundles under `dist/`:
```bash
npm run build
```

---

## 💡 Technical Interview Highlights (How It Works Under the Hood)

If discussing the implementation with your **Technical Head**, here are key architectural details to highlight:

1. **Client-Side Privacy (Key Security):**
   The Gemini API Key is entered via a custom password input in the **Neural Config** settings panel. It is stored exclusively in the browser's local cache (`localStorage`) and sent *directly* to the `generativelanguage.googleapis.com` endpoint. No middleware or intermediate servers intercept user credentials.
   
2. **Context-Aware Prompts (Dynamic RAG):**
   When a user uploads a sheet in **Data Core**, we perform a client-side statistical pass to calculate numeric means, ranges, and null rates. Instead of overloading the LLM context with thousands of raw data lines, we serialize the statistical profile alongside a small JSON sample (first 4 rows). This provides context-aware, low-latency, and cost-effective dataset analysis.

3. **Fallback Simulation Engine:**
   To guarantee platform operations when offline or when no API Key is available, a regex-based parser inspects user messages. It fuzzy-matches keywords like `"average"`, `"min"`, `"max"`, or `"completeness"` against the calculated column profiles, immediately extracting accurate spreadsheet figures.

4. **Speech Sanitization Pipeline:**
   Before text is verbalized via the Web Speech API, a cleanup function runs through regex replacements to remove markdown elements (asterisks, hashes, list bullet symbols, code ticks). This prevents the Text-to-Speech synthesizer from reading formatting characters, ensuring natural narration.
