# 🪐 TitanPrime OS — Technical System Documentation & Reference Manual
> **System Architecture, State Flow Pipelines, and Algorithmic Design**

This document provides a comprehensive technical breakdown of the architecture, data flows, and code patterns implemented inside the **TitanPrime Advanced AI OS**. It is intended as a deep-dive reference manual for system reviews, technical interviews, and portfolio analysis.

---

## 🗺️ Architectural Topology & State Flow

The application is structured as a **Single-Page Application (SPA)** utilizing a unified state machine located in the root [App.jsx](file:///c:/Users/Harsh%20singh/Downloads/TitanPrime_Advanced_AI_App/TitanPrime_Advanced_AI_App/src/App.jsx). Below is the logical data-flow hierarchy showing how data is processed client-side:

```mermaid
graph TD
    A[User Files: CSV/Excel] -->|Upload via Data Core| B(Data Core EDA Engine)
    B -->|Parse with PapaParse/SheetJS| C{Generate Col Profiles}
    C -->|Calculate Stats| D[State Elevation: uploadedData]
    D -->|Prop Drilled Context| E[Deep Query: RAG Chat]
    D -->|Prop Drilled Context| F[Vocal Link: Voice AI]
    
    G[Settings Drawer: UI] -->|API Key & Mode Select| H[LocalStorage Sync]
    H -->|Sync API Credentials| E
    H -->|Sync API Credentials| F
    
    E -->|askTitanAI Query| I{API Mode Toggle}
    F -->|Speech Query| I
    
    I -->|Gemini API Mode| J[Google Generative Language API]
    I -->|Simulator Mode| K[Fuzzy Match Stats Parser]
```

---

## 💾 State Lifecycle & Local Cache Persistence

To ensure responsive view switching without data loss, core variables are elevated to the top-level [App](file:///c:/Users/Harsh%20singh/Downloads/TitanPrime_Advanced_AI_App/TitanPrime_Advanced_AI_App/src/App.jsx#L134) component. The local storage hooks are integrated using `React.useEffect` to cache parameters:

- **`uploadedData`**: The object holding all parsed profiles, range outputs, histogram metrics, and summary stats.
- **`uploadedFileName`**: String tracker for the active dataset.
- **`apiKey`** (`titan_api_key`): Persistent caching of user API keys in local cache storage.
- **`apiMode`** (`titan_api_mode`): Persisted operational state toggling between Simulated and API modes.
- **`model`** (`titan_model`): Holds model targets (`gemini-2.5-flash`, `gemini-2.5-pro`, or `gemini-1.5-flash`).

---

## 🤖 AI Routing Pipeline & Algorithmic Designs

### 1. Unified RAG Context Constructor (`askTitanAI`)
The core utility orchestrates fetches directly to Google's REST gateways. When sending queries with an active dataset loaded, the system injects a comprehensive statistical payload instead of uploading raw rows. This avoids context bloating and reduces latency:

```javascript
// System prompt construction in askTitanAI()
let systemPrompt = `You are Titan Prime, the Advanced AI Neural Intelligence Core...`;
if (uploadedData) {
  systemPrompt += `\nDataset Loaded: ${uploadedFileName}
Dimensions: ${uploadedData.rowCount} rows x ${uploadedData.colCount} cols
Profiles: ${JSON.stringify(uploadedData.colProfiles.map(p => ({
  column: p.col, type: p.dtype, null_pct: p.nullPct,
  min: p.min, max: p.max, mean: p.mean
})))}
First 4 Rows: ${JSON.stringify(uploadedData.rows.slice(0, 4))}`;
}
```

### 2. Client-Side Fuzzy Simulated Core (`getSimulatedResponse`)
When in simulator mode, the system analyzes user string queries by converting inputs and column headers into alphanumeric keys:
```javascript
const cleanQ = query.toLowerCase().replace(/[^a-z0-9]/g, '');
```
It iterates over dataset columns to detect matches. If the query asks for `mean`, `min`, `max`, or `null` for a matched column, it immediately formats a markdown report based on pre-compiled stats.

### 3. Speech Audio Sanitizer (Voice TTS Cleaning)
Raw markdown outputs are highly disruptive for standard Speech synthesis engines, which will read symbols like `*` or `#` aloud. The Voice assistant uses a sanitization sequence to scrub text before speaking:
```javascript
const speechText = res
  .replace(/\*\*|__/g, '')     // Strips bold formatting markers
  .replace(/###|##|#/g, '')    // Strips markdown headers
  .replace(/`([^`]+)`/g, '$1')  // Strips code ticks, keeping inner text
  .replace(/[-*]\s+/g, '')     // Strips bullet list symbols
  .replace(/🤖|⚠|✓/g, '');      // Strips HUD emojis
```

---

## 📊 Automated Exploratory Data Analysis (EDA) Math

When a sheet is processed inside [DataCore](file:///c:/Users/Harsh%20singh/Downloads/TitanPrime_Advanced_AI_App/TitanPrime_Advanced_AI_App/src/App.jsx#L1275), the following passes compile metrics:

1. **Type Inference Pass:** Matches column contents against numerical values. If $>70\%$ of the cells parse as numbers, the column datatype is cast to `numeric`. Otherwise, if unique counts are $\le15$, it is set as `categorical`, and above that, as `text`.
2. **Mean and Standard Deviation Calculations:**
   $$\mu = \frac{1}{N}\sum_{i=1}^{N} x_i$$
   $$\sigma = \sqrt{\frac{1}{N}\sum_{i=1}^{N} (x_i - \mu)^2}$$
3. **Histogram Binning:** Creates 10 discrete intervals between the computed minimum and maximum values of the first numeric feature, tracking the frequency counts within each bin.

---

## 🎨 UI/UX Design System Tokens

The layout is built entirely on custom CSS variables to maintain a cohesive, futuristic aesthetic:

- **Backdrop Filters:** Glassmorphism overlay panels utilize `backdrop-filter: blur(24px) saturate(180%)` combined with borders using semitransparent alpha values (`rgba(255,255,255,0.08)`).
- **Core Theme Gradients:**
  - Neon Cyan (`#00f5ff`) and Neon Magenta (`#ff00c8`) drive the primary brand HUD look.
  - Success elements use Green (`#00ff85`), while failures/warnings trigger Red (`#ff3366`).
- **Typography Layout:**
  - **Interface Titles:** `Outfit` (sans-serif) for high-impact metric counters.
  - **Body Elements:** `Space Grotesk` (sans-serif) for general HUD text.
  - **Console Logs & Metrics:** `JetBrains Mono` (monospace) for telemetry displays.
