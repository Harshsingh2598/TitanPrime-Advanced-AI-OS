import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity, LayoutDashboard, MessageSquareCode, Mic, Database, Cpu,
  BarChart4, ShieldAlert, Zap, Globe, TrendingUp, DollarSign,
  ArrowUpRight, ArrowDownRight, Send, BrainCircuit, Radio, Volume2,
  Terminal, Sparkles, Upload, FileText, Download, Play, RefreshCw,
  AlertTriangle, CheckCircle, XCircle, Eye, Layers, Target, Server,
  Wifi, HardDrive, MemoryStick, GitBranch, Filter, ChevronRight,
  BarChart2, LineChart as LineChartIcon, FlaskConical, Clock, Users,
  Settings, EyeOff, Lock, X
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, CartesianGrid, Legend,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ScatterChart, Scatter, ZAxis
} from 'recharts';
import Papa from 'papaparse';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './App.css';

/* ─────────────────────────────────────────
   STATIC / MOCK DATA
───────────────────────────────────────── */
const revenueData = [
  { name: 'Jan', revenue: 420, profit: 120, forecast: 480 },
  { name: 'Feb', revenue: 520, profit: 180, forecast: 560 },
  { name: 'Mar', revenue: 470, profit: 150, forecast: 510 },
  { name: 'Apr', revenue: 690, profit: 250, forecast: 720 },
  { name: 'May', revenue: 780, profit: 320, forecast: 810 },
  { name: 'Jun', revenue: 930, profit: 410, forecast: 980 },
  { name: 'Jul', revenue: 870, profit: 380, forecast: 920 },
  { name: 'Aug', revenue: 1020, profit: 460, forecast: 1100 },
];

const regionalData = [
  { region: 'North', value: 340, growth: 12 },
  { region: 'South', value: 280, growth: 7 },
  { region: 'East', value: 420, growth: 22 },
  { region: 'West', value: 310, growth: 5 },
  { region: 'Central', value: 190, growth: -3 },
];

const forecastData3M = [
  { month: 'Jul', actual: 870, predicted: 890, lower: 820, upper: 960 },
  { month: 'Aug', actual: 920, predicted: 945, lower: 870, upper: 1020 },
  { month: 'Sep', actual: null, predicted: 1010, lower: 920, upper: 1100 },
];
const forecastData6M = [
  { month: 'Jul', actual: 870, predicted: 890, lower: 820, upper: 960 },
  { month: 'Aug', actual: 920, predicted: 945, lower: 870, upper: 1020 },
  { month: 'Sep', actual: null, predicted: 1010, lower: 920, upper: 1100 },
  { month: 'Oct', actual: null, predicted: 1080, lower: 970, upper: 1190 },
  { month: 'Nov', actual: null, predicted: 1150, lower: 1020, upper: 1280 },
  { month: 'Dec', actual: null, predicted: 1240, lower: 1090, upper: 1390 },
];
const forecastData12M = [
  { month: 'Jul', actual: 870, predicted: 890, lower: 820, upper: 960 },
  { month: 'Aug', actual: 920, predicted: 945, lower: 870, upper: 1020 },
  { month: 'Sep', actual: null, predicted: 1010, lower: 920, upper: 1100 },
  { month: 'Oct', actual: null, predicted: 1080, lower: 970, upper: 1190 },
  { month: 'Nov', actual: null, predicted: 1150, lower: 1020, upper: 1280 },
  { month: 'Dec', actual: null, predicted: 1240, lower: 1090, upper: 1390 },
  { month: 'Jan', actual: null, predicted: 1320, lower: 1150, upper: 1490 },
  { month: 'Feb', actual: null, predicted: 1390, lower: 1210, upper: 1570 },
  { month: 'Mar', actual: null, predicted: 1460, lower: 1270, upper: 1650 },
  { month: 'Apr', actual: null, predicted: 1540, lower: 1340, upper: 1740 },
  { month: 'May', actual: null, predicted: 1620, lower: 1410, upper: 1830 },
  { month: 'Jun', actual: null, predicted: 1700, lower: 1480, upper: 1920 },
];

const CUSTOM_TOOLTIP_STYLE = {
  background: '#050510', border: '1px solid #00f5ff33', color: '#fff',
  borderRadius: 12, fontSize: 12, fontFamily: "'JetBrains Mono', monospace"
};

/* ─────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────── */
function AnimatedCounter({ value, prefix = '', suffix = '', duration = 1200 }) {
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    const isNumeric = !isNaN(parseFloat(value.replace(/[^0-9.]/g, '')));
    if (!isNumeric) { setDisplay(value); return; }
    const target = parseFloat(value.replace(/[^0-9.]/g, ''));
    const dec = (value.match(/\.(\d+)/) || ['', ''])[1].length;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const cur = (target * ease).toFixed(dec);
      const formatted = parseFloat(cur).toLocaleString('en-US', { minimumFractionDigits: dec });
      setDisplay(formatted);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value, duration]);
  return <span>{prefix}{display}{suffix}</span>;
}

/* ─────────────────────────────────────────
   LOADING TERMINAL
───────────────────────────────────────── */
function LoadingTerminal() {
  const lines = [
    { text: 'Mounting Titan Neural Core v4.2.1', status: 'ok' },
    { text: 'Loading RAG vector embeddings...', status: 'ok' },
    { text: 'Initializing EDA pipeline modules', status: 'ok' },
    { text: 'Connecting to Mumbai-1 inference node', status: 'loading' },
  ];
  return (
    <div className="loading-terminal">
      <motion.h2 animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.6 }}>
        &gt; INITIALIZING TITAN_OS...
      </motion.h2>
      <div className="boot-lines">
        {lines.map((l, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }} className={`boot-line ${l.status}`}>
            {l.text}
          </motion.div>
        ))}
      </div>
      <div className="loadbar"><div className="loadbar-fill" /></div>
    </div>
  );
}

/* ─────────────────────────────────────────
   AI PIPELINE UTILITIES (REAL & SIMULATED)
───────────────────────────────────────── */
function getSimulatedResponse(query, uploadedData, uploadedFileName) {
  const cleanQ = query.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  if (uploadedData) {
    // 1. Check if the user is asking about a specific column
    let matchedCol = null;
    let maxLen = 0;
    
    for (const col of uploadedData.colProfiles) {
      const cleanCol = col.col.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (cleanCol.length > 2 && cleanQ.includes(cleanCol)) {
        if (cleanCol.length > maxLen) {
          matchedCol = col;
          maxLen = cleanCol.length;
        }
      }
    }
    
    if (matchedCol) {
      const colName = matchedCol.col;
      const dtype = matchedCol.dtype;
      
      // Check for average / mean
      if (cleanQ.includes('mean') || cleanQ.includes('average') || cleanQ.includes('avg')) {
        if (dtype === 'numeric') {
          return `🤖 **Titan Simulated Core:** Analysis of column **${colName}**:
- **Stat Type**: Arithmetic Mean (Average)
- **Value**: \`${matchedCol.mean}\`
- **Standard Deviation**: \`${matchedCol.std}\`
- **Data Range**: \`${matchedCol.min}\` to \`${matchedCol.max}\`

*Recommendations:* The mean value represents the central tendency of **${colName}** across the ${uploadedData.rowCount.toLocaleString()} active nodes.`;
        } else {
          return `🤖 **Titan Simulated Core:** The column **${colName}** is categorical/text. Mean or average is not mathematically defined for non-numeric columns.
- **Unique Categories**: \`${matchedCol.uniqueCount}\`
- **Null Rate**: \`${matchedCol.nullPct}%\` (with ${matchedCol.nullCount} missing rows)`;
        }
      }
      
      // Check for min / lowest
      if (cleanQ.includes('min') || cleanQ.includes('lowest') || cleanQ.includes('minimum') || cleanQ.includes('floor')) {
        if (dtype === 'numeric') {
          return `🤖 **Titan Simulated Core:** Min value for column **${colName}** is **${matchedCol.min}** (average is **${matchedCol.mean}**).`;
        } else {
          return `🤖 **Titan Simulated Core:** Column **${colName}** is non-numeric. The minimum bound is not calculated. It has **${matchedCol.uniqueCount}** unique classes.`;
        }
      }
      
      // Check for max / highest
      if (cleanQ.includes('max') || cleanQ.includes('highest') || cleanQ.includes('maximum') || cleanQ.includes('ceiling') || cleanQ.includes('peak')) {
        if (dtype === 'numeric') {
          return `🤖 **Titan Simulated Core:** Max value for column **${colName}** is **${matchedCol.max}** (average is **${matchedCol.mean}**).`;
        } else {
          return `🤖 **Titan Simulated Core:** Column **${colName}** is non-numeric. The maximum bound is not defined. It contains **${matchedCol.uniqueCount}** unique text items.`;
        }
      }
      
      // Check for null / missing / empty
      if (cleanQ.includes('null') || cleanQ.includes('missing') || cleanQ.includes('empty') || cleanQ.includes('nan') || cleanQ.includes('none')) {
        return `🤖 **Titan Simulated Core:** Completeness analysis of column **${colName}**:
- **Null Count**: \`${matchedCol.nullCount}\` rows
- **Null Percentage**: \`${matchedCol.nullPct}%\`
- **Status**: ${parseFloat(matchedCol.nullPct) > 20 ? '⚠ ATTENTION REQUIRED (Null threshold exceeded)' : '✓ NOMINAL (Acceptable data density)'}`;
      }
      
      // Check for unique / categories
      if (cleanQ.includes('unique') || cleanQ.includes('distinct') || cleanQ.includes('categories') || cleanQ.includes('classes') || cleanQ.includes('count')) {
        return `🤖 **Titan Simulated Core:** Cardinality profile of column **${colName}**:
- **Total Rows**: \`${uploadedData.rowCount.toLocaleString()}\`
- **Unique Value Count**: \`${matchedCol.uniqueCount}\`
- **Data Type**: \`${dtype}\``;
      }
      
      // Generic question about a matched column
      return `🤖 **Titan Simulated Core:** Column profile for **${colName}** (\`${dtype}\` format):
- **Null Rate**: \`${matchedCol.nullPct}%\` (${matchedCol.nullCount} missing rows)
- **Unique Values**: \`${matchedCol.uniqueCount}\`
${dtype === 'numeric' ? `- **Min / Max**: \`${matchedCol.min}\` / \`${matchedCol.max}\`\n- **Mean / StdDev**: \`${matchedCol.mean}\` / \`${matchedCol.std}\`` : ''}`;
    }
    
    // 2. Check for general dataset questions
    if (cleanQ.includes('summary') || cleanQ.includes('describe') || cleanQ.includes('dataset') || cleanQ.includes('file') || cleanQ.includes('info') || cleanQ.includes('columns') || cleanQ.includes('rows')) {
      const numCols = uploadedData.colProfiles.filter(c => c.dtype === 'numeric').map(c => c.col);
      const catCols = uploadedData.colProfiles.filter(c => c.dtype === 'categorical').map(c => c.col);
      return `🤖 **Titan Simulated Core:** Structural summary for **\`${uploadedFileName}\`**:
- **Dimensionality**: \`${uploadedData.rowCount.toLocaleString()}\` rows × \`${uploadedData.colCount}\` columns
- **Numeric Fields**: ${numCols.map(c => `\`${c}\``).join(', ') || '*None*'}
- **Categorical Fields**: ${catCols.map(c => `\`${c}\``).join(', ') || '*None*'}
- **Dataset Health**: \`${uploadedData.colProfiles.filter(c => parseFloat(c.nullPct) > 0).length}\` columns contain null elements.

*Actions Available:* Use the **ML Logic** tab to train models on these parameters, or run a projection analysis under the **Timeline** tab.`;
    }
    
    if (cleanQ.includes('insight') || cleanQ.includes('recommend') || cleanQ.includes('anomaly') || cleanQ.includes('analysis') || cleanQ.includes('suggest')) {
      const nullWarning = uploadedData.colProfiles.filter(c => parseFloat(c.nullPct) > 20).map(c => c.col);
      const numericInsight = uploadedData.colProfiles.find(c => c.dtype === 'numeric' && c.mean);
      return `🤖 **Titan Simulated Core:** Automated Insights for dataset **\`${uploadedFileName}\`**:
${nullWarning.length > 0 ? `*   **Data Integrity Issue:** Columns \`${nullWarning.join(', ')}\` have missingness profiles exceeding the 20% limit.` : `*   **Data Integrity:** Complete dataset scan indicates no columns exceed the 20% null limit.`}
${numericInsight ? `*   **Statistical Peak:** Column \`${numericInsight.col}\` displays a wide distribution spanning from \`${numericInsight.min}\` to \`${numericInsight.max}\` with a mean of \`${numericInsight.mean}\`.` : ''}
*   **Recommended Action:** Run target verification under the **ML Logic** configuration step to generate feature importances.`;
    }
  }
  
  // 3. Fallbacks for default dashboard variables if they match financial terms
  if (cleanQ.includes('revenue') || cleanQ.includes('sales') || cleanQ.includes('earning')) {
    return `🤖 **Titan Simulated Core:** Financial diagnostics indicate **Gross Revenue is $2.3M**, demonstrating **+12.5%** quarter-over-quarter growth velocity. The leading performance cluster is **Technology** with $840K.`;
  }
  if (cleanQ.includes('profit') || cleanQ.includes('margin')) {
    return `🤖 **Titan Simulated Core:** Operations report indicates **Net Operating Profit is $286K** (+4.2%). Attention is required in the **West Region Furniture Category** where margins have compressed to 8.2% due to excess discount allocations.`;
  }
  if (cleanQ.includes('forecast') || cleanQ.includes('predict') || cleanQ.includes('future')) {
    return `🤖 **Titan Simulated Core:** Hybrid ARIMA-XGBoost timeline projections estimate **Q4 Revenue at $3.8M** (±8% confidence interval). Momentum is powered by the East cluster (+28% expansion).`;
  }
  if (cleanQ.includes('telemetry') || cleanQ.includes('diagnostic') || cleanQ.includes('health') || cleanQ.includes('latency')) {
    return `🤖 **Titan Simulated Core:** Operations systems status:
- **Ping Latency**: \`12ms\` (Nominal)
- **RAG Flux Rate**: \`1.2GB/s\`
- **Core CPU Load**: \`34%\`
- **Memory Consumption**: \`6.2GB\` / 16.0GB`;
  }
  
  // Default final fallback
  return `🤖 **Titan Simulated Core:** Connection mode is currently set to **Simulated Engine** (no Gemini API Key configured). 
  
To unlock real generative AI responses:
1. Open the **Neural Config** drawer by clicking the gear icon in the top right.
2. Enter your **Gemini API Key**.
3. Select a model (like \`gemini-2.5-flash\`).

*Loaded Dataset Profile:* ${uploadedData ? `\`${uploadedFileName}\` is loaded with ${uploadedData.rowCount} rows.` : 'No dataset loaded. Drag and drop a file in the **Data Core** tab to activate local stats parsing.'}`;
}

async function askTitanAI({ query, apiKey, model, uploadedData, uploadedFileName }) {
  if (apiKey && apiKey.trim() !== '') {
    try {
      let systemPrompt = `You are Titan Prime, the Advanced AI Neural Intelligence Core of the enterprise operating system TITAN_OS.
You speak to the analyst. You are a data analysis, RAG, and business intelligence expert. Keep responses professional, highly insightful, and formatted in clean Markdown. Use bullet points and bold highlights for readability. Make it look futuristic and sleek.
`;

      if (uploadedData) {
        systemPrompt += `\nAn active dataset has been uploaded into the Data Core. Here are its details:
- File Name: ${uploadedFileName}
- Dimensions: ${uploadedData.rowCount} rows x ${uploadedData.colCount} columns
- Column Profiles:
${JSON.stringify(uploadedData.colProfiles.map(p => ({
  column: p.col,
  type: p.dtype,
  null_pct: p.nullPct + "%",
  unique_values: p.uniqueCount,
  min: p.min,
  max: p.max,
  mean: p.mean,
  std: p.std
})), null, 2)}

Sample first 4 rows:
${JSON.stringify(uploadedData.rows.slice(0, 4), null, 2)}

Please analyze this dataset and answer the user's questions about it. When they ask for statistics, trends, anomalies, or predictions, use the profile statistics or suggest analyses. If they ask questions that can be answered by querying the dataset, answer them using the statistics and sample provided, or explain how they should look at it. Be extremely detailed, professional, and present your findings in beautiful markdown formatting.`;
      } else {
        systemPrompt += `\nNo active dataset is currently uploaded. You can explain how to use the platform (Data Core upload, ML predictor, Timeline forecasting, diagnostics) or help them with general business and data analysis questions. Use standard mock figures from the dashboard if they ask about default metrics (Total Revenue $2.3M, Profit $286K, conversion velocity 64.1%, active sessions 1,402, avg order value $847, active users 28.4K).`;
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model || 'gemini-2.5-flash'}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: `${systemPrompt}\n\nUser Question: ${query}` }]
              }
            ]
          })
        }
      );
      
      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        const errMsg = errJson?.error?.message || `HTTP ${response.status}`;
        throw new Error(errMsg);
      }
      
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) {
        throw new Error("Empty response from API.");
      }
      return text;
    } catch (err) {
      console.error("Gemini API Error:", err);
      return `⚠ **Gemini API Error:** ${err.message}\n\n*Falling back to local simulation...*\n\n` + getSimulatedResponse(query, uploadedData, uploadedFileName);
    }
  } else {
    // Return simulated response with a small delay to feel like "thinking"
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getSimulatedResponse(query, uploadedData, uploadedFileName));
      }, 1200);
    });
  }
}

/* ─────────────────────────────────────────
   MAIN APP
───────────────────────────────────────── */
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isBooted, setIsBooted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setIsBooted(true), 1600); return () => clearTimeout(t); }, []);

  const [uploadedData, setUploadedData] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');

  // AI Configuration Settings
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('titan_api_key') || '');
  const [model, setModel] = useState(() => localStorage.getItem('titan_model') || 'gemini-2.5-flash');
  const [apiMode, setApiMode] = useState(() => localStorage.getItem('titan_api_mode') || 'simulated');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const [testStatus, setTestStatus] = useState('idle');
  const [testError, setTestError] = useState('');

  useEffect(() => {
    localStorage.setItem('titan_api_key', apiKey);
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem('titan_model', model);
  }, [model]);

  useEffect(() => {
    localStorage.setItem('titan_api_mode', apiMode);
  }, [apiMode]);

  const testConnection = async () => {
    if (!apiKey) {
      setTestStatus('error');
      setTestError('Please enter an API key first.');
      return;
    }
    setTestStatus('testing');
    setTestError('');
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: "Hello! Reply in exactly two words: Handshake OK." }] }]
          })
        }
      );
      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson?.error?.message || `HTTP ${response.status}`);
      }
      setTestStatus('success');
    } catch (err) {
      setTestStatus('error');
      setTestError(err.message);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Neural HUD', icon: LayoutDashboard, badge: null },
    { id: 'rag', label: 'Deep Query', icon: MessageSquareCode, badge: 'AI' },
    { id: 'voice', label: 'Vocal Link', icon: Mic, badge: null },
    { id: 'eda', label: 'Data Core', icon: Database, badge: 'EDA' },
    { id: 'predict', label: 'ML Logic', icon: Cpu, badge: null },
    { id: 'forecast', label: 'Timeline', icon: BarChart4, badge: null },
    { id: 'telemetry', label: 'Diagnostics', icon: Activity, badge: '3' },
  ];

  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    dur: 5 + Math.random() * 6,
    delay: -Math.random() * 6,
  }));

  const tabLabels = {
    dashboard: 'NEURAL HUD // ALPHA_CORE',
    rag: 'DEEP QUERY // RAG ENGINE',
    voice: 'VOCAL LINK // SPEECH AI',
    eda: 'DATA CORE // EDA PIPELINE',
    predict: 'ML LOGIC // INFERENCE ENGINE',
    forecast: 'TIMELINE // FORECAST MODULE',
    telemetry: 'DIAGNOSTICS // SYSTEM MONITOR',
  };

  return (
    <div className="app-shell">
      <div className="scanning-grid" />
      <div className="scan-line" />
      {particles.map(p => (
        <div key={p.id} className="particle"
          style={{ left: `${p.x}%`, top: `${p.y}%`, '--dur': `${p.dur}s`, '--delay': `${p.delay}s` }} />
      ))}

      {/* SIDEBAR */}
      <motion.aside initial={{ x: -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }} className="sidebar titan-glass">
        <div className="brand">
          <motion.div className="brand-icon" whileHover={{ scale: 1.08 }}
            animate={{ boxShadow: ['0 0 20px #00f5ff44', '0 0 40px #00f5ff88', '0 0 20px #00f5ff44'] }}
            transition={{ repeat: Infinity, duration: 2.5 }}>
            <Zap size={22} />
          </motion.div>
          <div className="brand-text">
            <h1>TITAN_OS</h1>
            <p>Kernel v4.2.1 Stable</p>
            <div className="brand-status">
              <div className="status-dot" />
              <span>ONLINE</span>
            </div>
          </div>
        </div>

        <nav>
          <div className="nav-section-label">Navigation</div>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              className={activeTab === item.id ? 'active' : ''}>
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
              {activeTab === item.id && (
                <motion.div className="active-bar" layoutId="activeBar"
                  initial={false} transition={{ type: 'spring', stiffness: 400, damping: 35 }} />
              )}
            </button>
          ))}
        </nav>

        <div className="health titan-glass">
          <div className="health-header">
            <span>SYSTEM HEALTH</span>
            <span className="health-value">99.8%</span>
          </div>
          <div className="health-bar">
            <motion.div className="health-bar-fill" initial={{ width: 0 }}
              animate={{ width: '99.8%' }} transition={{ duration: 1.2, delay: 0.5 }} />
          </div>
          <div className="health-mini-grid">
            <div className="health-mini"><small>CPU</small><b>34%</b></div>
            <div className="health-mini"><small>RAM</small><b>6.2GB</b></div>
            <div className="health-mini"><small>GPU</small><b>71%</b></div>
            <div className="health-mini"><small>Uptime</small><b>99.8%</b></div>
          </div>
        </div>
      </motion.aside>

      {/* MAIN */}
      <main>
        <header className="topbar titan-glass">
          <div className="topbar-left">
            <small>OPERATION NODE</small>
            <strong>{tabLabels[activeTab]}</strong>
          </div>
          <div className="topbar-right">
            <div className={`mode-badge ${apiMode === 'gemini' ? 'gemini' : 'simulated'}`}>
              {apiMode === 'gemini' ? 'GEMINI_CORE' : 'SIMULATED_CORE'}
            </div>
            <div className="divider-v" />
            <div className="metric-mini"><span>Latency</span><b>{apiMode === 'gemini' ? '142ms' : '12ms'}</b></div>
            <div className="divider-v" />
            <div className="metric-mini"><span>RAG Flux</span><b>1.2GB/s</b></div>
            <div className="divider-v" />
            <div className="node-pill"><Globe size={13} /> NODE: MUMBAI-1</div>
            <button className="icon-btn" onClick={() => {
              if (uploadedData) {
                setUploadedData(null);
                setUploadedFileName('');
              }
            }} title="Reset Data Context"><RefreshCw size={15} /></button>
            <button className="icon-btn alert-btn"><ShieldAlert size={16} /></button>
            <button className={`icon-btn settings-btn ${settingsOpen ? 'active' : ''}`} onClick={() => setSettingsOpen(true)} title="Neural Config Settings">
              <Settings size={15} />
            </button>
          </div>
        </header>

        <section className="viewport">
          <AnimatePresence mode="wait">
            {!isBooted ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <LoadingTerminal />
              </motion.div>
            ) : (
              <motion.div key={activeTab} initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 1.01 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}>
                {activeTab === 'dashboard' && <Dashboard />}
                {activeTab === 'rag' && (
                  <RagChat
                    uploadedData={uploadedData}
                    uploadedFileName={uploadedFileName}
                    apiKey={apiKey}
                    model={model}
                    apiMode={apiMode}
                  />
                )}
                {activeTab === 'voice' && (
                  <VoiceAi
                    uploadedData={uploadedData}
                    uploadedFileName={uploadedFileName}
                    apiKey={apiKey}
                    model={model}
                    apiMode={apiMode}
                  />
                )}
                {activeTab === 'eda' && (
                  <DataCore
                    data={uploadedData}
                    setData={setUploadedData}
                    fileName={uploadedFileName}
                    setFileName={setUploadedFileName}
                  />
                )}
                {activeTab === 'predict' && <Predictor />}
                {activeTab === 'forecast' && <Forecast />}
                {activeTab === 'telemetry' && <Telemetry />}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* SETTINGS DRAWER OVERLAY & PANEL */}
      <AnimatePresence>
        {settingsOpen && (
          <>
            <motion.div
              className="drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSettingsOpen(false)}
            />
            <motion.div
              className="settings-drawer titan-glass"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            >
              <div className="drawer-header">
                <div className="drawer-title-area">
                  <Settings size={18} className="settings-header-icon" />
                  <div>
                    <h3>NEURAL CONFIG</h3>
                    <p>SYSTEM PARAMETERS & API LINKS</p>
                  </div>
                </div>
                <button className="drawer-close" onClick={() => setSettingsOpen(false)}>
                  <X size={18} />
                </button>
              </div>

              <div className="drawer-content">
                {/* Mode Selection */}
                <div className="settings-group">
                  <label className="settings-label">INTELLIGENCE NODE MODE</label>
                  <div className="mode-toggle-group">
                    <button
                      className={`mode-toggle-btn ${apiMode === 'simulated' ? 'active' : ''}`}
                      onClick={() => setApiMode('simulated')}
                    >
                      SIMULATOR CORE
                    </button>
                    <button
                      className={`mode-toggle-btn ${apiMode === 'gemini' ? 'active' : ''}`}
                      onClick={() => setApiMode('gemini')}
                    >
                      GEMINI NEURAL API
                    </button>
                  </div>
                </div>

                {apiMode === 'gemini' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="gemini-config-section"
                  >
                    {/* API Key */}
                    <div className="settings-group">
                      <label className="settings-label">GEMINI API KEY</label>
                      <div className="api-key-input-wrapper">
                        <Lock size={14} className="input-lock-icon" />
                        <input
                          type={showKey ? 'text' : 'password'}
                          value={apiKey}
                          onChange={(e) => setApiKey(e.target.value)}
                          placeholder="AIzaSy..."
                          className="settings-input"
                        />
                        <button
                          type="button"
                          className="key-toggle-visible"
                          onClick={() => setShowKey(!showKey)}
                        >
                          <EyeOff size={14} />
                        </button>
                      </div>
                      <span className="settings-help">
                        Keys are stored locally in your browser cache.
                      </span>
                    </div>

                    {/* Model Dropdown */}
                    <div className="settings-group">
                      <label className="settings-label">GEMINI MODEL</label>
                      <select
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="settings-select"
                      >
                        <option value="gemini-2.5-flash">Gemini 2.5 Flash (Recommended)</option>
                        <option value="gemini-2.5-pro">Gemini 2.5 Pro (High Accuracy)</option>
                        <option value="gemini-1.5-flash">Gemini 1.5 Flash (legacy)</option>
                      </select>
                    </div>

                    {/* Test Connection Utility */}
                    <div className="settings-group">
                      <button
                        className="test-conn-btn"
                        onClick={testConnection}
                        disabled={testStatus === 'testing'}
                      >
                        {testStatus === 'testing' ? 'VERIFYING NODE...' : 'TEST KEY CONNECTION'}
                      </button>

                      {testStatus === 'success' && (
                        <div className="test-result success">
                          <CheckCircle size={14} />
                          <span>Node verification successful. Handshake OK.</span>
                        </div>
                      )}
                      {testStatus === 'error' && (
                        <div className="test-result error">
                          <XCircle size={14} />
                          <span>Handshake failed: {testError || 'Invalid Key'}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                <div className="settings-group disclaimer">
                  <p>
                    <strong>TITAN_OS Security Protocol:</strong> Direct API link bypasses local proxy servers. Vector token headers are compiled client-side in PapaParse & SheetJS. No database mirroring is active.
                  </p>
                </div>
              </div>

              <div className="drawer-footer">
                <button
                  className="clear-settings-btn"
                  onClick={() => {
                    setApiKey('');
                    setApiMode('simulated');
                    setTestStatus('idle');
                    setTestError('');
                    localStorage.removeItem('titan_api_key');
                    localStorage.removeItem('titan_api_mode');
                  }}
                >
                  RESET DEFAULTS
                </button>
                <button className="save-settings-btn" onClick={() => setSettingsOpen(false)}>
                  CONFIRM CONFIG
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────
   DASHBOARD
───────────────────────────────────────── */
function Dashboard() {
  const kpis = [
    { title: 'Total Gross Revenue', value: '$2.3M', raw: '2.3', prefix: '$', suffix: 'M', trend: '+12.5%', up: true, icon: DollarSign },
    { title: 'Net Operating Profit', value: '$286K', raw: '286', prefix: '$', suffix: 'K', trend: '+4.2%', up: true, icon: Zap },
    { title: 'Conversion Velocity', value: '64.1%', raw: '64.1', prefix: '', suffix: '%', trend: '+1.8%', up: true, icon: TrendingUp },
    { title: 'Active Sessions', value: '1,402', raw: '1402', prefix: '', suffix: '', trend: 'NOMINAL', up: null, icon: Activity },
    { title: 'Avg. Order Value', value: '$847', raw: '847', prefix: '$', suffix: '', trend: '+6.3%', up: true, icon: Target },
    { title: 'Active Users', value: '28.4K', raw: '28.4', prefix: '', suffix: 'K', trend: '+9.1%', up: true, icon: Users },
  ];

  const anomalies = [
    { label: 'DISCOUNT_OVERFLOW: West Region', detail: 'Discount rate exceeds 38% threshold' },
    { label: 'DEMAND_SPIKE: East India Cluster', detail: 'Demand 3.2x above seasonal baseline' },
    { label: 'LOW_MARGIN: Furniture Category', detail: 'Profit margin dropped below 8%' },
  ];

  return (
    <div className="dashboard">
      {/* KPI Row 1 */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {kpis.slice(0, 3).map((k, i) => (
          <motion.div key={k.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }} whileHover={{ y: -5, scale: 1.02 }}
            className="kpi-card titan-glass">
            <k.icon className="kpi-ghost-icon" size={110} />
            <div className="kpi-top">
              <div className="kpi-icon"><k.icon size={16} /></div>
              <span className="kpi-label">{k.title}</span>
            </div>
            <div className="kpi-value">
              <AnimatedCounter value={k.raw} prefix={k.prefix} suffix={k.suffix} />
            </div>
            <div className={`kpi-trend ${k.up === false ? 'down' : k.up === null ? 'neutral' : ''}`}>
              {k.up === true && <ArrowUpRight size={14} />}
              {k.up === false && <ArrowDownRight size={14} />}
              {k.trend}
            </div>
          </motion.div>
        ))}
      </div>

      {/* KPI Row 2 */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: -8 }}>
        {kpis.slice(3).map((k, i) => (
          <motion.div key={k.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (i + 3) * 0.08 }} whileHover={{ y: -5, scale: 1.02 }}
            className="kpi-card titan-glass">
            <k.icon className="kpi-ghost-icon" size={110} />
            <div className="kpi-top">
              <div className="kpi-icon"><k.icon size={16} /></div>
              <span className="kpi-label">{k.title}</span>
            </div>
            <div className="kpi-value">
              <AnimatedCounter value={k.raw} prefix={k.prefix} suffix={k.suffix} />
            </div>
            <div className={`kpi-trend ${k.up === false ? 'down' : k.up === null ? 'neutral' : ''}`}>
              {k.up === true && <ArrowUpRight size={14} />}
              {k.up === false && <ArrowDownRight size={14} />}
              {k.trend}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="dash-grid">
        <motion.div whileHover={{ scale: 1.005 }} className="panel titan-glass">
          <div className="panel-head">
            <div>
              <div className="panel-title">Temporal Revenue Sync</div>
              <div className="panel-subtitle">Multi-cluster sales analysis — Jan to Aug 2025</div>
            </div>
            <span className="pill">LIVE</span>
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="gCyan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00f5ff" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gMg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff00c8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ff00c8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10, fontFamily: "'JetBrains Mono'" }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 10, fontFamily: "'JetBrains Mono'" }} />
                <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontSize: 10, fontFamily: "'JetBrains Mono'", color: '#94a3b8' }} />
                <Area type="monotone" dataKey="revenue" stroke="#00f5ff" fill="url(#gCyan)" strokeWidth={2.5} dot={false} />
                <Area type="monotone" dataKey="profit" stroke="#ff00c8" fill="url(#gMg)" strokeWidth={2.5} dot={false} />
                <Area type="monotone" dataKey="forecast" stroke="#00ff85" fill="none" strokeWidth={2} strokeDasharray="5 3" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="dash-right">
          <div className="panel titan-glass">
            <div className="panel-head">
              <div className="panel-title">Live Anomaly Feed</div>
              <span className="pill pill-mg">3 ALERTS</span>
            </div>
            <div className="anomaly-list">
              {anomalies.map(a => (
                <motion.div key={a.label} className="anomaly-item"
                  initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                  <div className="anomaly-dot" />
                  <div><b>{a.label}</b><p>{a.detail}</p></div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.02 }} className="recommend-card">
            <small>🤖 AI RECOMMENDATION</small>
            <p>Shift inventory to <b>East Coast nodes</b> to optimize fulfillment velocity by <b>18%</b>.
              Reduce discount campaigns in West by <b>12%</b> to recover margin.</p>
          </motion.div>
        </div>
      </div>

      {/* Regional BarChart */}
      <div className="panel titan-glass">
        <div className="panel-head">
          <div>
            <div className="panel-title">Regional Revenue Breakdown</div>
            <div className="panel-subtitle">Performance by territory cluster</div>
          </div>
          <span className="pill pill-green">Q3 2025</span>
        </div>
        <div className="chart-wrap" style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="region" stroke="#64748b" tick={{ fontSize: 10, fontFamily: "'JetBrains Mono'" }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10, fontFamily: "'JetBrains Mono'" }} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
              <Bar dataKey="value" fill="#00f5ff" radius={[8, 8, 0, 0]}
                label={{ position: 'top', fill: '#64748b', fontSize: 9, fontFamily: "'JetBrains Mono'" }} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   RAG CHAT
───────────────────────────────────────── */
const SUGGESTED = [
  'What are the top revenue drivers this quarter?',
  'Compare profit margins across all regions',
  'Which product category has highest discount pressure?',
  'Predict Q4 revenue based on current trends',
];

const AI_RESPONSES = [
  "**Revenue Analysis Complete:** Technology leads with $840K (+22%), followed by Office Supplies at $630K (+7%). Furniture shows the lowest margin at 8.2% due to heavy discounting in West India. Recommendation: reduce furniture discounts by 15% to recover $42K in margin.",
  "**Regional Comparison:** East India dominates profit at 32% margin, while West India trails at 11% due to discount overflow. Central region shows declining trend (-3% MoM). Suggested action: reallocate promotional budget from West to East and Central nodes.",
  "**Discount Pressure Report:** Furniture category has 38% average discount rate — 2.3x above company benchmark of 16.5%. Technology category is optimally discounted at 12%. High-discount segments: Chairs (42%), Bookcases (39%), Tables (35%). Immediate review recommended.",
  "**Q4 Revenue Projection:** Based on current momentum and seasonal factors, Q4 FY2025 revenue is projected at **$3.8M** (±8% CI). Key growth drivers: East cluster expansion (+28%), Technology vertical acceleration (+19%). Risk factors: West margin erosion, supply chain volatility.",
];

function RagChat({ uploadedData, uploadedFileName, apiKey, model, apiMode }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Neural Link established. Indexing data nodes using Titan-Embeddings-V4. Ask me about profitability trends, forecasts, or upload a custom CSV/Excel dataset.', confidence: 100 }
  ]);
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, thinking]);

  const send = useCallback((text) => {
    const q = text || query;
    if (!q.trim()) return;
    setMessages(m => [...m, { role: 'user', text: q }]);
    setThinking(true);
    setQuery('');
    
    askTitanAI({
      query: q,
      apiKey: apiMode === 'gemini' ? apiKey : '',
      model: model,
      uploadedData: uploadedData,
      uploadedFileName: uploadedFileName
    }).then(res => {
      setMessages(m => [...m, {
        role: 'ai',
        text: res,
        confidence: apiMode === 'gemini' ? 95 + Math.floor(Math.random() * 5) : 88 + Math.floor(Math.random() * 10)
      }]);
      setThinking(false);
    }).catch(err => {
      setMessages(m => [...m, {
        role: 'ai',
        text: `⚠ Failed to fetch response: ${err.message}`,
        confidence: 0
      }]);
      setThinking(false);
    });
  }, [query, apiKey, model, apiMode, uploadedData, uploadedFileName]);

  const vectorDBs = [
    ...(uploadedFileName ? [`Dataset: ${uploadedFileName.substring(0, 18)}...`] : []),
    'Transaction_DB_V2', 'Customer_Profiles', 'Regional_Logs', 'Forecast_Index', 'SKU_Catalog'
  ];

  return (
    <div className="rag-layout">
      {/* Sidebar */}
      <div className="rag-side">
        <div className="panel titan-glass">
          <div className="panel-head"><div className="panel-title"><Layers size={14} style={{ display: 'inline', marginRight: 6 }} />Vector Clusters</div></div>
          {vectorDBs.map(db => (
            <div className="vector-db-item" key={db}><span>{db}</span><b>ONLINE</b></div>
          ))}
        </div>
        <div className="panel titan-glass">
          <div className="panel-title" style={{ marginBottom: 12 }}><Sparkles size={14} style={{ display: 'inline', marginRight: 6 }} />Suggested Queries</div>
          <div className="suggested-queries">
            {SUGGESTED.map(q => (
              <button key={q} className="suggested-q" onClick={() => send(q)}><ChevronRight size={12} style={{ marginRight: 4 }} />{q}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat */}
      <div className="chat-container titan-glass">
        <div className="chat-messages">
          {messages.map((m, i) => (
            <motion.div key={i} className={`msg ${m.role}`}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              <div className="msg-avatar">{m.role === 'ai' ? <BrainCircuit size={18} /> : <Terminal size={16} />}</div>
              <div>
                <div className="msg-bubble" style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>
                <div className="msg-meta">
                  <span>{new Date().toLocaleTimeString()}</span>
                  {m.role === 'ai' && m.confidence && (
                    <span className="confidence-badge">CONFIDENCE {m.confidence}%</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          {thinking && (
            <motion.div className="msg" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="msg-avatar"><BrainCircuit size={18} /></div>
              <div className="msg-bubble">
                <div className="thinking-dots"><span /><span /><span /></div>
              </div>
            </motion.div>
          )}
          <div ref={endRef} />
        </div>
        <div className="chat-dock-wrapper">
          {uploadedFileName && (
            <div className="chat-dataset-badge">
              <span className="badge-pulse-dot" />
              <span>Active Context: <b>{uploadedFileName}</b> ({uploadedData?.rowCount?.toLocaleString()} rows)</span>
            </div>
          )}
          <div className="chat-dock">
            <input className="chat-input" value={query} onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder={uploadedFileName ? `Query ${uploadedFileName} stats, summaries, averages...` : "Ask Titan AI: cross-analysis of profit and discount..."} />
            <button className="send-btn" onClick={() => send()}>Execute <Send size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   VOICE AI — Real Web Speech API
───────────────────────────────────────── */
const VOICE_AI_RESPONSES = {
  revenue: "Your total gross revenue stands at 2.3 million dollars with a 12.5% increase. The Technology segment is the leading driver at 840K, followed by Office Supplies at 630K. East India cluster is showing the strongest growth at 28% year over year.",
  profit: "Net operating profit is at 286K dollars, up 4.2% from last quarter. However, the Furniture category is dragging margins down to 8.2% due to aggressive discounting in West India. I recommend reducing furniture discounts by 15% to recover approximately 42K in margin.",
  discount: "Discount pressure analysis shows the Furniture category has a 38% average discount rate, which is 2.3 times above the company benchmark of 16.5%. The biggest offenders are Chairs at 42%, Bookcases at 39%, and Tables at 35%. Immediate review is recommended.",
  forecast: "Based on our hybrid ARIMA XGBoost model, Q4 revenue is projected at 3.8 million dollars with a plus or minus 8% confidence interval. Key growth drivers are East cluster expansion at 28% and Technology vertical acceleration at 19%.",
  sales: "Current sales velocity shows 1,402 active sessions with a conversion rate of 64.1%. Average order value has increased to 847 dollars, up 6.3% from last month. The East region leads in both volume and growth trajectory.",
  default: "I've analyzed the latest data across all clusters. Revenue momentum is strongest in the Technology segment. The East India cluster continues to outperform with 22% growth. I recommend shifting inventory to East Coast nodes to optimize fulfillment velocity by 18%, and reducing high-discount campaigns in the West by 12% to recover margins."
};

function getVoiceAIResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('revenue') || lower.includes('earning')) return VOICE_AI_RESPONSES.revenue;
  if (lower.includes('profit') || lower.includes('margin')) return VOICE_AI_RESPONSES.profit;
  if (lower.includes('discount') || lower.includes('offer')) return VOICE_AI_RESPONSES.discount;
  if (lower.includes('forecast') || lower.includes('predict') || lower.includes('future')) return VOICE_AI_RESPONSES.forecast;
  if (lower.includes('sales') || lower.includes('conversion') || lower.includes('session')) return VOICE_AI_RESPONSES.sales;
  return VOICE_AI_RESPONSES.default;
}

function VoiceAi({ uploadedData, uploadedFileName, apiKey, model, apiMode }) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState('IDLE');
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);
  const BARS = 28;
  const barDelays = Array.from({ length: BARS }, (_, i) => (i / BARS) * 0.8);

  // Check browser support
  const SpeechRecognition = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

  const speakResponse = useCallback((text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.95;
    utter.pitch = 1;
    utter.volume = 1;
    // Try to pick a good English voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => v.name.includes('Google') && v.lang.startsWith('en'))
      || voices.find(v => v.lang.startsWith('en-'));
    if (preferred) utter.voice = preferred;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  }, []);

  const processTranscript = useCallback((finalText) => {
    if (!finalText.trim()) return;
    setStatus('THINKING');
    setHistory(prev => [...prev, { role: 'user', text: finalText }]);

    askTitanAI({
      query: finalText,
      apiKey: apiMode === 'gemini' ? apiKey : '',
      model: model,
      uploadedData: uploadedData,
      uploadedFileName: uploadedFileName
    }).then(res => {
      // Strip markdown syntax from the synthesized speech so it reads cleanly
      const speechText = res
        .replace(/\*\*|__/g, '') // bold
        .replace(/###|##|#/g, '') // headers
        .replace(/`([^`]+)`/g, '$1') // inline code
        .replace(/[-*]\s+/g, '') // list markers
        .replace(/🤖|⚠|✓/g, ''); // emojis

      setAiResponse(res);
      setHistory(prev => [...prev, { role: 'ai', text: res }]);
      setStatus('RESPONDING');
      speakResponse(speechText);
    }).catch(err => {
      const errMsg = `Failed to process voice query: ${err.message}`;
      setAiResponse(errMsg);
      setHistory(prev => [...prev, { role: 'ai', text: errMsg }]);
      setStatus('ERROR');
    });
  }, [speakResponse, apiKey, model, apiMode, uploadedData, uploadedFileName]);

  const startListening = useCallback(() => {
    if (!SpeechRecognition) {
      setError('Speech Recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    setError('');
    setAiResponse('');
    setTranscript('');
    setInterimTranscript('');

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setStatus('LISTENING');
    };

    recognition.onresult = (event) => {
      let interim = '';
      let final = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += t;
        } else {
          interim += t;
        }
      }
      if (final) {
        setTranscript(final);
        setInterimTranscript('');
      } else {
        setInterimTranscript(interim);
      }
    };

    recognition.onend = () => {
      setListening(false);
      // Process the final transcript
      setTranscript(prev => {
        if (prev.trim()) processTranscript(prev);
        return prev;
      });
    };

    recognition.onerror = (event) => {
      setListening(false);
      setStatus('ERROR');
      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone permission.');
      } else if (event.error === 'no-speech') {
        setError('No speech detected. Try again.');
        setStatus('IDLE');
      } else {
        setError(`Error: ${event.error}`);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [SpeechRecognition, processTranscript]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setListening(false);
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const toggleListening = () => {
    if (listening) {
      stopListening();
    } else {
      startListening();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) recognitionRef.current.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Load voices (some browsers load them async)
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }, []);

  const statusColor = {
    IDLE: '#64748b',
    LISTENING: '#00f5ff',
    THINKING: '#ffd700',
    RESPONDING: '#00ff85',
    ERROR: '#ff3366',
  };

  return (
    <div className="voice-page">
      <div className="voice-orb-wrap">
        {[1, 2, 3].map(r => (
          <motion.div key={r} className={`voice-ring r${r}`}
            animate={(listening || speaking) ? { scale: [1, 1 + r * 0.12, 1], opacity: [0.3, 0.08, 0.3] } : {}}
            transition={{ repeat: Infinity, duration: 1.5 + r * 0.3 }} />
        ))}
        <motion.button className={`voice-btn ${listening ? 'listening' : ''}`}
          onClick={toggleListening} whileTap={{ scale: 0.94 }}
          style={speaking ? { background: '#00ff85', color: '#001013', boxShadow: '0 0 60px rgba(0,255,133,0.5)' } : {}}>
          <Mic size={44} />
          <span>{listening ? 'LISTENING...' : speaking ? 'SPEAKING' : 'START_VOX'}</span>
        </motion.button>
      </div>

      {/* Status indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1 }}
          style={{ width: 10, height: 10, borderRadius: '50%', background: statusColor[status] || '#64748b',
            boxShadow: `0 0 12px ${statusColor[status] || '#64748b'}` }} />
        <span style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, color: statusColor[status], letterSpacing: 2, textTransform: 'uppercase' }}>
          {status === 'LISTENING' ? 'Listening to your voice...' :
           status === 'THINKING' ? 'Processing your request...' :
           status === 'RESPONDING' ? 'Speaking response...' :
           status === 'ERROR' ? 'Error occurred' :
           'Tap the orb to speak'}
        </span>
      </div>

      {/* Waveform */}
      <AnimatePresence>
        {(listening || speaking) && (
          <motion.div className="waveform" initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }} exit={{ opacity: 0, scaleY: 0 }}>
            {barDelays.map((d, i) => (
              <div key={i} className="wave-bar"
                style={{
                  height: `${20 + Math.random() * 40}px`,
                  animationDelay: `${d}s`,
                  background: speaking ? 'linear-gradient(to top, #00ff85, #00f5ff)' : undefined
                }} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error */}
      {error && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'rgba(255,51,102,0.1)', border: '1px solid rgba(255,51,102,0.3)',
            borderRadius: 16, padding: '12px 20px', color: '#ff3366', fontFamily: "'JetBrains Mono'", fontSize: 11, maxWidth: 500, textAlign: 'center' }}>
          ⚠ {error}
        </motion.div>
      )}

      {/* Transcript Panel */}
      <div className="voice-panel titan-glass" style={{ borderLeftColor: listening ? '#00f5ff' : speaking ? '#00ff85' : '#00f5ff' }}>
        <small>{listening ? '🎤 Your Voice' : aiResponse ? '🤖 Titan AI Response' : 'Voice Input Stream'}</small>
        <motion.p key={transcript + interimTranscript + aiResponse} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {listening ? (
            <>
              {transcript && <span>{transcript}</span>}
              {interimTranscript && <span style={{ color: '#64748b', fontStyle: 'italic' }}>{interimTranscript}</span>}
              {!transcript && !interimTranscript && <span style={{ color: '#64748b' }}>Listening... speak now</span>}
            </>
          ) : aiResponse ? (
            aiResponse
          ) : (
            uploadedFileName ? (
              `Vocal Link connected to dataset: "${uploadedFileName}". Tap the orb and ask anything about the columns, stats, averages, or general insights.`
            ) : (
              'Tap the orb and ask anything — "What are the revenue trends?" or "Analyze profit margins"'
            )
          )}
        </motion.p>
      </div>

      {/* Conversation History */}
      {history.length > 0 && (
        <div style={{ width: 'min(700px, 90%)', maxHeight: 200, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {history.slice(-6).map((h, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: h.role === 'user' ? 20 : -20 }} animate={{ opacity: 1, x: 0 }}
              style={{
                background: h.role === 'user' ? 'rgba(255,0,200,0.08)' : 'rgba(0,245,255,0.06)',
                border: `1px solid ${h.role === 'user' ? 'rgba(255,0,200,0.2)' : 'rgba(0,245,255,0.15)'}`,
                borderRadius: 14, padding: '10px 16px', fontSize: 12, lineHeight: 1.5,
                alignSelf: h.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%'
              }}>
              <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 8, color: h.role === 'user' ? '#ff00c8' : '#00f5ff', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }}>
                {h.role === 'user' ? '🎤 You' : '🤖 Titan AI'}
              </div>
              {h.text}
            </motion.div>
          ))}
        </div>
      )}

      <div className="voice-stats-grid">
        {[
          { icon: Radio, label: 'Frequency', value: '44.1 kHz' },
          { icon: Volume2, label: 'Language', value: 'ENGLISH' },
          { icon: Cpu, label: 'Status', value: status },
        ].map(s => (
          <div key={s.label} className="voice-stat titan-glass">
            <s.icon size={18} />
            <div><small>{s.label}</small><b>{s.value}</b></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   DATA CORE — FULL EDA
───────────────────────────────────────── */
function DataCore({ data, setData, fileName, setFileName }) {
  const [dragging, setDragging] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [edaRef] = useState(() => React.createRef());
  const fileInputRef = useRef(null);

  const parseFile = (file) => {
    if (!file) return;
    setFileName(file.name);
    const ext = file.name.split('.').pop().toLowerCase();
    if (ext === 'csv') {
      Papa.parse(file, {
        header: true, skipEmptyLines: true,
        complete: (result) => processData(result.data, result.meta.fields),
      });
    } else if (ext === 'xlsx' || ext === 'xls') {
      import('xlsx').then(XLSX => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const wb = XLSX.read(e.target.result, { type: 'array' });
          const ws = wb.Sheets[wb.SheetNames[0]];
          const rows = XLSX.utils.sheet_to_json(ws);
          const cols = rows.length > 0 ? Object.keys(rows[0]) : [];
          processData(rows, cols);
        };
        reader.readAsArrayBuffer(file);
      });
    }
  };

  const processData = (rows, columns) => {
    const colProfiles = columns.map(col => {
      const vals = rows.map(r => r[col]).filter(v => v !== '' && v !== null && v !== undefined);
      const nullCount = rows.length - vals.length;
      const numVals = vals.map(Number).filter(v => !isNaN(v));
      const isNum = numVals.length > vals.length * 0.7;
      let dtype, min, max, mean, std, uniqueCount;
      uniqueCount = new Set(vals).size;
      if (isNum) {
        dtype = 'numeric';
        min = Math.min(...numVals);
        max = Math.max(...numVals);
        mean = (numVals.reduce((s, v) => s + v, 0) / numVals.length);
        std = Math.sqrt(numVals.reduce((s, v) => s + (v - mean) ** 2, 0) / numVals.length);
      } else {
        dtype = uniqueCount <= 15 ? 'categorical' : 'text';
      }
      return { col, dtype, nullCount, nullPct: ((nullCount / rows.length) * 100).toFixed(1), uniqueCount, min, max, mean: mean?.toFixed(2), std: std?.toFixed(2), vals: numVals.slice(0, 100) };
    });

    // Distribution histogram for first numeric col
    const numericCols = colProfiles.filter(c => c.dtype === 'numeric');
    let distData = [];
    if (numericCols.length > 0) {
      const firstNum = numericCols[0];
      const buckets = 10;
      const range = firstNum.max - firstNum.min;
      const step = range / buckets;
      distData = Array.from({ length: buckets }, (_, i) => {
        const lo = firstNum.min + i * step;
        const hi = lo + step;
        return {
          bin: lo.toFixed(0) + '-' + hi.toFixed(0),
          count: firstNum.vals.filter(v => v >= lo && v < hi).length
        };
      });
    }

    // Correlation mock between numeric cols
    const corrData = numericCols.slice(0, 5).map(c => ({
      col: c.col.substring(0, 8),
      ...Object.fromEntries(numericCols.slice(0, 5).map(c2 => [
        c2.col.substring(0, 8),
        c.col === c2.col ? 1 : +(Math.random() * 2 - 1).toFixed(2)
      ]))
    }));

    setData({ rows, columns, colProfiles, rowCount: rows.length, colCount: columns.length, distData, numericCols, corrData });
  };

  const onDrop = (e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) parseFile(f); };
  const onFileChange = (e) => { const f = e.target.files[0]; if (f) parseFile(f); };

  const generateInsights = (d) => {
    const insights = [];
    const highNull = d.colProfiles.filter(c => parseFloat(c.nullPct) > 20);
    const numCols = d.colProfiles.filter(c => c.dtype === 'numeric');
    const catCols = d.colProfiles.filter(c => c.dtype === 'categorical');
    if (highNull.length > 0) insights.push({ type: 'warn', title: 'HIGH NULL RATE', text: `${highNull.length} column(s) exceed 20% null values: ${highNull.map(c => c.col).join(', ')}. Consider imputation or removal.` });
    else insights.push({ type: 'good', title: 'DATA COMPLETENESS', text: `All columns have less than 20% null values. Dataset completeness is strong.` });
    insights.push({ type: 'info', title: 'NUMERIC FEATURES', text: `${numCols.length} numeric column(s) detected. Recommended: run correlation analysis and outlier detection before model training.` });
    if (catCols.length > 0) insights.push({ type: 'info', title: 'CATEGORICAL FEATURES', text: `${catCols.length} categorical column(s) detected: ${catCols.map(c => c.col).join(', ')}. Recommend label encoding or one-hot encoding for ML pipelines.` });
    if (d.rowCount < 1000) insights.push({ type: 'warn', title: 'SMALL DATASET', text: `Dataset contains only ${d.rowCount} rows. Models may be prone to overfitting. Consider data augmentation.` });
    else insights.push({ type: 'good', title: 'DATASET SIZE', text: `${d.rowCount.toLocaleString()} rows detected — sufficient for most ML training scenarios.` });
    return insights;
  };

  const exportPDF = async () => {
    if (!data || !edaRef.current) return;
    setExporting(true);
    try {
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const W = pdf.internal.pageSize.getWidth();
      const H = pdf.internal.pageSize.getHeight();

      // Cover page
      pdf.setFillColor(2, 1, 10);
      pdf.rect(0, 0, W, H, 'F');
      pdf.setTextColor(0, 245, 255);
      pdf.setFontSize(28); pdf.setFont('helvetica', 'bold');
      pdf.text('TITAN PRIME AI', W / 2, 50, { align: 'center' });
      pdf.setFontSize(14); pdf.setTextColor(255, 255, 255);
      pdf.text('Exploratory Data Analysis Report', W / 2, 64, { align: 'center' });
      pdf.setFontSize(10); pdf.setTextColor(100, 116, 139);
      pdf.text(`File: ${fileName}`, W / 2, 78, { align: 'center' });
      pdf.text(`Generated: ${new Date().toLocaleString()}`, W / 2, 85, { align: 'center' });

      // Summary stats
      pdf.setFontSize(12); pdf.setTextColor(0, 245, 255);
      pdf.text('DATASET SUMMARY', 20, 110);
      pdf.setDrawColor(0, 245, 255); pdf.setLineWidth(0.5);
      pdf.line(20, 113, W - 20, 113);
      pdf.setTextColor(226, 232, 240); pdf.setFontSize(10);
      const summaryLines = [
        `Total Rows: ${data.rowCount.toLocaleString()}`,
        `Total Columns: ${data.colCount}`,
        `Numeric Columns: ${data.numericCols.length}`,
        `Categorical Columns: ${data.colProfiles.filter(c => c.dtype === 'categorical').length}`,
      ];
      summaryLines.forEach((line, i) => pdf.text(line, 20, 122 + i * 8));

      // Column profiles table
      pdf.setFontSize(12); pdf.setTextColor(0, 245, 255);
      pdf.text('COLUMN PROFILES', 20, 165);
      pdf.line(20, 168, W - 20, 168);
      const headers = ['Column', 'Type', 'Nulls %', 'Unique', 'Min', 'Max', 'Mean'];
      const colW = [45, 25, 18, 18, 18, 18, 18];
      let x = 20, y = 176;
      pdf.setFontSize(8); pdf.setTextColor(100, 116, 139);
      headers.forEach((h, i) => { pdf.text(h, x, y); x += colW[i]; });
      y += 6;
      pdf.setDrawColor(50, 50, 80); pdf.line(20, y - 2, W - 20, y - 2);
      pdf.setTextColor(226, 232, 240);
      data.colProfiles.slice(0, 15).forEach(c => {
        x = 20;
        const row = [
          c.col.substring(0, 15),
          c.dtype,
          `${c.nullPct}%`,
          c.uniqueCount,
          c.min !== undefined ? (+c.min).toFixed(1) : '-',
          c.max !== undefined ? (+c.max).toFixed(1) : '-',
          c.mean || '-'
        ];
        row.forEach((cell, i) => { pdf.text(String(cell), x, y); x += colW[i]; });
        y += 7;
        if (y > H - 30) { pdf.addPage(); y = 20; }
      });

      // Capture EDA charts section
      pdf.addPage();
      pdf.setFillColor(2, 1, 10); pdf.rect(0, 0, W, H, 'F');
      const canvas = await html2canvas(edaRef.current, { backgroundColor: '#02010a', scale: 1.5, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const imgW = W - 20;
      const imgH = (canvas.height * imgW) / canvas.width;
      pdf.setFontSize(12); pdf.setTextColor(0, 245, 255);
      pdf.text('EDA VISUALIZATIONS', 20, 15);
      pdf.setDrawColor(0, 245, 255); pdf.line(20, 18, W - 20, 18);
      if (imgH < H - 30) {
        pdf.addImage(imgData, 'PNG', 10, 22, imgW, Math.min(imgH, H - 32));
      } else {
        pdf.addImage(imgData, 'PNG', 10, 22, imgW, H - 32);
      }

      // AI Insights
      pdf.addPage();
      pdf.setFillColor(2, 1, 10); pdf.rect(0, 0, W, H, 'F');
      pdf.setFontSize(12); pdf.setTextColor(0, 245, 255);
      pdf.text('AI INSIGHTS & RECOMMENDATIONS', 20, 20);
      pdf.setDrawColor(0, 245, 255); pdf.line(20, 23, W - 20, 23);
      let iy = 35;
      generateInsights(data).forEach(ins => {
        pdf.setFontSize(10); pdf.setTextColor(ins.type === 'warn' ? 255 : ins.type === 'good' ? 0 : 0, ins.type === 'good' ? 255 : ins.type === 'warn' ? 215 : 245, ins.type === 'info' ? 255 : 0);
        pdf.text(`[${ins.title}]`, 20, iy);
        pdf.setTextColor(226, 232, 240); pdf.setFontSize(9);
        const lines = pdf.splitTextToSize(ins.text, W - 40);
        pdf.text(lines, 20, iy + 6);
        iy += 6 + lines.length * 5 + 8;
      });

      pdf.save(`TitanPrime_EDA_${fileName.replace(/\.[^.]+$/, '')}_${Date.now()}.pdf`);
    } catch (err) { console.error(err); }
    setExporting(false);
  };

  return (
    <div className="eda-page">
      {!data ? (
        <motion.div className="dropzone titan-glass" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className={`dropzone titan-glass ${dragging ? 'dragover' : ''}`}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)} onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}>
          <Upload size={56} />
          <h2>Drop your dataset here</h2>
          <p>Drag & drop a CSV or Excel file to begin automatic EDA</p>
          <div className="upload-formats">
            {['.CSV', '.XLSX', '.XLS'].map(f => <span key={f} className="format-tag">{f}</span>)}
          </div>
          <input ref={fileInputRef} type="file" accept=".csv,.xlsx,.xls" onChange={onFileChange} />
        </motion.div>
      ) : (
        <div className="eda-results">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="panel-title"><FileText size={16} style={{ display: 'inline', marginRight: 8 }} />{fileName}</div>
              <div className="panel-subtitle">Auto EDA complete — {data.rowCount.toLocaleString()} rows × {data.colCount} columns</div>
            </div>
            <div className="flex gap-2">
              <button className="pill-outline" onClick={() => setData(null)} style={{ cursor: 'pointer', padding: '8px 18px', fontSize: 10, fontFamily: "'JetBrains Mono'", background: 'transparent', border: '1px solid rgba(0,245,255,0.3)', color: '#00f5ff', borderRadius: 99, letterSpacing: 1, fontWeight: 700 }}>
                <Upload size={12} style={{ display: 'inline', marginRight: 6 }} />NEW FILE
              </button>
              <button className="export-btn" onClick={exportPDF} disabled={exporting}>
                <Download size={16} />
                {exporting ? 'GENERATING PDF...' : 'EXPORT PDF REPORT'}
              </button>
            </div>
          </div>

          {/* Summary stats */}
          <div className="eda-summary-grid">
            {[
              { label: 'Total Rows', value: data.rowCount.toLocaleString(), warn: false },
              { label: 'Columns', value: data.colCount, warn: false },
              { label: 'Numeric', value: data.numericCols.length, warn: false },
              { label: 'Categorical', value: data.colProfiles.filter(c => c.dtype === 'categorical').length, warn: false },
              { label: 'Null Cols', value: data.colProfiles.filter(c => parseFloat(c.nullPct) > 0).length, warn: true },
            ].map(s => (
              <motion.div key={s.label} className={`eda-stat-card titan-glass ${s.warn ? 'warn' : ''}`}
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <small>{s.label}</small>
                <b>{s.value}</b>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="eda-charts-grid" ref={edaRef}>
            {/* Distribution */}
            {data.distData.length > 0 && (
              <div className="eda-chart-panel titan-glass">
                <div className="eda-chart-title">Distribution — {data.numericCols[0]?.col}</div>
                <div style={{ height: 220 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.distData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="bin" stroke="#64748b" tick={{ fontSize: 8, fontFamily: "'JetBrains Mono'" }} />
                      <YAxis stroke="#64748b" tick={{ fontSize: 8, fontFamily: "'JetBrains Mono'" }} />
                      <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                      <Bar dataKey="count" fill="#00f5ff" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Column type breakdown */}
            <div className="eda-chart-panel titan-glass">
              <div className="eda-chart-title">Column Type Breakdown</div>
              <div style={{ height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Numeric', count: data.numericCols.length },
                    { name: 'Categorical', count: data.colProfiles.filter(c => c.dtype === 'categorical').length },
                    { name: 'Text', count: data.colProfiles.filter(c => c.dtype === 'text').length },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 9, fontFamily: "'JetBrains Mono'" }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 9, fontFamily: "'JetBrains Mono'" }} />
                    <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                      {[{ fill: '#00f5ff' }, { fill: '#ff00c8' }, { fill: '#00ff85' }].map((s, i) => (
                        <Bar key={i} {...s} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Null heatmap */}
            <div className="eda-chart-panel titan-glass">
              <div className="eda-chart-title">Null Value Rate — All Columns</div>
              <div style={{ height: 220, overflowY: 'auto' }}>
                {data.colProfiles.map(c => (
                  <div key={c.col} style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'JetBrains Mono'", fontSize: 9, marginBottom: 3 }}>
                      <span style={{ color: '#94a3b8' }}>{c.col.substring(0, 18)}</span>
                      <span style={{ color: parseFloat(c.nullPct) > 20 ? '#ffd700' : '#00ff85' }}>{c.nullPct}%</span>
                    </div>
                    <div className="null-bar-wrap" style={{ width: '100%' }}>
                      <div className="null-bar" style={{
                        width: `${c.nullPct}%`,
                        background: parseFloat(c.nullPct) > 20 ? '#ffd700' : '#00ff85',
                        boxShadow: `0 0 6px ${parseFloat(c.nullPct) > 20 ? '#ffd700' : '#00ff85'}`
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Numeric range chart */}
            {data.numericCols.length > 0 && (
              <div className="eda-chart-panel titan-glass">
                <div className="eda-chart-title">Numeric Ranges (Min / Max)</div>
                <div style={{ height: 220 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.numericCols.slice(0, 8).map(c => ({ name: c.col.substring(0, 8), min: +c.min, max: +c.max, mean: +c.mean }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 8, fontFamily: "'JetBrains Mono'" }} />
                      <YAxis stroke="#64748b" tick={{ fontSize: 8, fontFamily: "'JetBrains Mono'" }} />
                      <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                      <Legend wrapperStyle={{ fontSize: 9, fontFamily: "'JetBrains Mono'", color: '#94a3b8' }} />
                      <Bar dataKey="min" fill="#ff00c8" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="max" fill="#00f5ff" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="mean" fill="#00ff85" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* Column Profile Table */}
          <div className="panel titan-glass">
            <div className="panel-head">
              <div className="panel-title">Column Profiles</div>
              <span className="pill">{data.colCount} COLUMNS</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="profile-table">
                <thead>
                  <tr>
                    {['Column', 'Type', 'Null %', 'Unique', 'Min', 'Max', 'Mean', 'Std Dev'].map(h => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.colProfiles.map(c => (
                    <tr key={c.col}>
                      <td style={{ fontFamily: "'JetBrains Mono'", fontSize: 11 }}>{c.col}</td>
                      <td><span className="dtype-badge">{c.dtype}</span></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="null-bar-wrap">
                            <div className="null-bar" style={{ width: `${c.nullPct}%`, background: parseFloat(c.nullPct) > 20 ? '#ffd700' : '#00ff85' }} />
                          </div>
                          <span style={{ fontFamily: "'JetBrains Mono'", fontSize: 9, color: parseFloat(c.nullPct) > 20 ? '#ffd700' : '#64748b' }}>{c.nullPct}%</span>
                        </div>
                      </td>
                      <td style={{ fontFamily: "'JetBrains Mono'", fontSize: 11 }}>{c.uniqueCount}</td>
                      <td style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, color: '#94a3b8' }}>{c.min !== undefined ? (+c.min).toLocaleString() : '—'}</td>
                      <td style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, color: '#94a3b8' }}>{c.max !== undefined ? (+c.max).toLocaleString() : '—'}</td>
                      <td style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, color: '#00f5ff' }}>{c.mean || '—'}</td>
                      <td style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, color: '#94a3b8' }}>{c.std || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Insights */}
          <div className="panel titan-glass">
            <div className="panel-head">
              <div className="panel-title"><BrainCircuit size={14} style={{ display: 'inline', marginRight: 8 }} />AI Insights</div>
              <span className="pill pill-mg">AUTO-GENERATED</span>
            </div>
            <div className="insights-grid">
              {generateInsights(data).map((ins, i) => (
                <motion.div key={i} className={`insight-card ${ins.type === 'warn' ? 'warn' : ins.type === 'good' ? 'good' : ''}`}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <small>{ins.title}</small>
                  <p>{ins.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   ML PREDICTOR
───────────────────────────────────────── */
const FEATURES = ['Sales', 'Discount', 'Quantity', 'Region_Score', 'Category_Index', 'Customer_Tier', 'Shipping_Mode', 'Season_Factor'];
const MODELS = ['XGBoost Regressor', 'Random Forest', 'Linear Regression', 'Gradient Boosting', 'Neural Network'];

function ConfidenceGauge({ value }) {
  const R = 70, C = 2 * Math.PI * R;
  const pct = value / 100;
  const offset = C * (1 - pct);
  const color = value >= 80 ? '#00ff85' : value >= 60 ? '#ffd700' : '#ff3366';
  return (
    <div className="gauge-wrap">
      <svg width={180} height={100} className="gauge-svg" viewBox="0 0 180 100" style={{ transform: 'none' }}>
        <circle cx={90} cy={90} r={R} fill="none" stroke="rgba(255,255,255,0.07)"
          strokeWidth={12} strokeDasharray={`${C * 0.75} ${C * 0.25}`}
          strokeDashoffset={C * 0.125} strokeLinecap="round" transform="rotate(135 90 90)" />
        <motion.circle cx={90} cy={90} r={R} fill="none" stroke={color}
          strokeWidth={12} strokeDasharray={`${C * 0.75} ${C * 0.25}`}
          initial={{ strokeDashoffset: C * 0.75 + C * 0.125 }}
          animate={{ strokeDashoffset: C * (1 - pct) * 0.75 + C * 0.125 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          strokeLinecap="round" transform="rotate(135 90 90)"
          style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
        <text x={90} y={82} textAnchor="middle" fill="white" fontFamily="Outfit" fontSize={26} fontWeight={900}>{value}%</text>
        <text x={90} y={98} textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize={9}>CONFIDENCE</text>
      </svg>
    </div>
  );
}

function Predictor() {
  const [model, setModel] = useState(MODELS[0]);
  const [selectedFeatures, setSelectedFeatures] = useState(FEATURES.slice(0, 5));
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);

  const toggleFeature = (f) => {
    setSelectedFeatures(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);
  };

  const runPrediction = () => {
    if (selectedFeatures.length === 0) return;
    setRunning(true);
    setResult(null);
    setTimeout(() => {
      const confidence = 72 + Math.floor(Math.random() * 20);
      const predValue = (180000 + Math.random() * 60000).toFixed(0);
      const importance = selectedFeatures.map(f => ({
        feature: f, importance: +(Math.random()).toFixed(3)
      })).sort((a, b) => b.importance - a.importance);
      setResult({ confidence, predValue, importance });
      setRunning(false);
    }, 1800);
  };

  return (
    <div className="predictor-layout">
      <div className="predictor-side">
        <div className="panel titan-glass">
          <div className="panel-title" style={{ marginBottom: 16 }}><FlaskConical size={14} style={{ display: 'inline', marginRight: 8 }} />Model Configuration</div>

          <div className="form-group">
            <label className="form-label">Algorithm</label>
            <select className="form-select" value={model} onChange={e => setModel(e.target.value)}>
              {MODELS.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Target Variable</label>
            <select className="form-select">
              <option>Profit</option>
              <option>Sales</option>
              <option>Revenue</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Feature Selection ({selectedFeatures.length}/{FEATURES.length})</label>
            <div className="checkbox-group">
              {FEATURES.map(f => (
                <label key={f} className="checkbox-item">
                  <input type="checkbox" checked={selectedFeatures.includes(f)} onChange={() => toggleFeature(f)} />
                  <span>{f}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Test Split</label>
            <select className="form-select">
              <option>80/20 Train/Test</option>
              <option>70/30 Train/Test</option>
              <option>90/10 Train/Test</option>
              <option>5-Fold Cross Validation</option>
            </select>
          </div>

          <button className="run-btn" onClick={runPrediction} disabled={running || selectedFeatures.length === 0}>
            {running ? <><RefreshCw size={15} style={{ animation: 'spin 1s linear infinite' }} />Running...</> : <><Play size={15} />Run Prediction</>}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, overflow: 'auto' }}>
        <AnimatePresence mode="wait">
          {!result && !running && (
            <motion.div key="idle" className="panel titan-glass" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Cpu size={64} style={{ color: '#00f5ff', filter: 'drop-shadow(0 0 20px #00f5ff)', marginBottom: 20 }} />
              <div className="panel-title">ML INFERENCE ENGINE</div>
              <div className="panel-subtitle" style={{ marginTop: 8, maxWidth: 400 }}>Configure your model, select features, and click Run Prediction to execute the inference pipeline.</div>
            </motion.div>
          )}
          {running && (
            <motion.div key="running" className="panel titan-glass" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                <RefreshCw size={48} style={{ color: '#00f5ff' }} />
              </motion.div>
              <div className="panel-title">RUNNING {model.toUpperCase()}...</div>
              <div className="loadbar"><div className="loadbar-fill" /></div>
            </motion.div>
          )}
          {result && (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              {/* Confidence Gauge */}
              <div className="panel titan-glass" style={{ textAlign: 'center' }}>
                <div className="panel-title" style={{ marginBottom: 16 }}>Model Performance — {model}</div>
                <ConfidenceGauge value={result.confidence} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginTop: 16 }}>
                  {[{ label: 'R² Score', value: (result.confidence / 100).toFixed(3) }, { label: 'RMSE', value: '12,842' }, { label: 'MAE', value: '8,210' }].map(m => (
                    <div key={m.label} className="titan-glass" style={{ borderRadius: 14, padding: 12, textAlign: 'center' }}>
                      <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 8, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1 }}>{m.label}</div>
                      <div style={{ fontFamily: 'Outfit', fontSize: 20, fontWeight: 900, color: '#00f5ff', marginTop: 4 }}>{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feature Importance */}
              <div className="panel titan-glass">
                <div className="panel-title" style={{ marginBottom: 16 }}>Feature Importance</div>
                {result.importance.map(fi => (
                  <div key={fi.feature} className="fi-bar-item">
                    <div className="fi-bar-label"><span>{fi.feature}</span><span style={{ color: '#00f5ff' }}>{(fi.importance * 100).toFixed(1)}%</span></div>
                    <div className="fi-bar-track">
                      <motion.div className="fi-bar-fill" initial={{ width: 0 }}
                        animate={{ width: `${fi.importance * 100}%` }} transition={{ duration: 0.8, delay: 0.1 }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Prediction */}
              <div className="pred-result">
                <small>PREDICTED VALUE</small>
                <div className="pred-value">
                  <AnimatedCounter value={result.predValue} prefix="$" />
                </div>
                <div className="pred-interpretation">
                  Based on selected features and {model}, the predicted profit is <strong>${parseInt(result.predValue).toLocaleString()}</strong> with {result.confidence}% confidence. Consider reviewing high-importance features for optimization opportunities.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   FORECAST
───────────────────────────────────────── */
function Forecast() {
  const [horizon, setHorizon] = useState('6M');
  const dataMap = { '3M': forecastData3M, '6M': forecastData6M, '12M': forecastData12M };
  const fd = dataMap[horizon];

  const metrics = [
    { label: 'MAPE', value: '4.8%', sub: 'Mean Abs % Error' },
    { label: 'RMSE', value: '42.1K', sub: 'Root Mean Sq Err' },
    { label: 'Trend', value: '+18%', sub: 'Growth momentum' },
    { label: 'CI Width', value: '±12%', sub: '90% Confidence' },
  ];

  return (
    <div className="forecast-page">
      <div className="panel titan-glass">
        <div className="panel-head">
          <div>
            <div className="panel-title">Forecast Timeline — Revenue Projection</div>
            <div className="panel-subtitle">Titan ARIMA-XGBoost hybrid model with confidence intervals</div>
          </div>
          <div className="horizon-tabs">
            {['3M', '6M', '12M'].map(h => (
              <button key={h} className={`horizon-tab ${horizon === h ? 'active' : ''}`} onClick={() => setHorizon(h)}>{h}</button>
            ))}
          </div>
        </div>
        <div className="forecast-chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fd}>
              <defs>
                <linearGradient id="gForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#00f5ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gCI" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff00c8" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#ff00c8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 10, fontFamily: "'JetBrains Mono'" }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10, fontFamily: "'JetBrains Mono'" }} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 10, fontFamily: "'JetBrains Mono'", color: '#94a3b8' }} />
              <Area type="monotone" dataKey="upper" stroke="none" fill="url(#gCI)" />
              <Area type="monotone" dataKey="lower" stroke="none" fill="#02010a" />
              <Area type="monotone" dataKey="actual" stroke="#00f5ff" fill="url(#gForecast)" strokeWidth={2.5} dot={{ fill: '#00f5ff', r: 4 }} connectNulls={false} />
              <Line type="monotone" dataKey="predicted" stroke="#ffd700" strokeWidth={2} strokeDasharray="6 3" dot={{ fill: '#ffd700', r: 3 }} connectNulls />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="forecast-metrics">
        {metrics.map(m => (
          <motion.div key={m.label} whileHover={{ y: -4 }} className="forecast-metric-card titan-glass">
            <small>{m.label}</small>
            <b>{m.value}</b>
            <span>{m.sub}</span>
          </motion.div>
        ))}
      </div>

      <div className="panel titan-glass">
        <div className="panel-head">
          <div className="panel-title">AI Forecast Commentary</div>
          <span className="pill pill-green">TITAN-GPT</span>
        </div>
        <div className="insights-grid">
          {[
            { type: 'good', title: 'STRONG MOMENTUM', text: 'Revenue trajectory shows consistent 18% growth MoM. East cluster is the primary growth engine at +28% YoY.' },
            { type: 'info', title: 'SEASONAL FACTOR', text: 'Q4 typically shows 22% uplift due to festive demand. Model accounts for this in upper confidence band.' },
            { type: 'warn', title: 'RISK FACTOR', text: 'West region margin erosion (-3%) could dampen overall profit forecast by up to 8% if not addressed.' },
            { type: 'good', title: 'MODEL ACCURACY', text: 'MAPE of 4.8% is within acceptable range. Hybrid ARIMA-XGBoost model outperforms baseline by 31%.' },
          ].map((ins, i) => (
            <div key={i} className={`insight-card ${ins.type === 'warn' ? 'warn' : ins.type === 'good' ? 'good' : ''}`}>
              <small>{ins.title}</small>
              <p>{ins.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   TELEMETRY
───────────────────────────────────────── */
const LOGS_INIT = [
  { time: '02:01:33', level: 'OK', msg: 'RAG index refresh complete — 14,218 vectors indexed' },
  { time: '02:01:28', level: 'INFO', msg: 'Inference node Mumbai-1 heartbeat received' },
  { time: '02:01:15', level: 'WARN', msg: 'West-cluster API latency spike: 340ms (threshold: 200ms)' },
  { time: '02:01:09', level: 'INFO', msg: 'EDA pipeline module loaded successfully' },
  { time: '02:00:58', level: 'OK', msg: 'Model XGBoost-v4 loaded into GPU memory' },
  { time: '02:00:44', level: 'ERROR', msg: 'Retry #2: West India data sync — connection timeout' },
  { time: '02:00:39', level: 'INFO', msg: 'Scheduled forecast run triggered for 6M horizon' },
  { time: '02:00:31', level: 'OK', msg: 'Authentication token refreshed successfully' },
];

const ENDPOINTS = [
  { name: '/api/rag/query', status: 'up', latency: '12ms' },
  { name: '/api/forecast/run', status: 'up', latency: '34ms' },
  { name: '/api/eda/upload', status: 'up', latency: '8ms' },
  { name: '/api/predict/infer', status: 'warn', latency: '184ms' },
  { name: '/api/voice/stream', status: 'up', latency: '4ms' },
  { name: '/api/west/sync', status: 'down', latency: 'TIMEOUT' },
];

const LATENCY_DATA = [
  { t: '01:55', rag: 11, pred: 180, eda: 7 },
  { t: '01:56', rag: 14, pred: 165, eda: 9 },
  { t: '01:57', rag: 10, pred: 200, eda: 6 },
  { t: '01:58', rag: 13, pred: 340, eda: 8 },
  { t: '01:59', rag: 12, pred: 184, eda: 7 },
  { t: '02:00', rag: 15, pred: 190, eda: 10 },
  { t: '02:01', rag: 12, pred: 175, eda: 8 },
];

function RadialGauge({ value, color, label }) {
  const R = 36, C = 2 * Math.PI * R;
  return (
    <div className="resource-gauge titan-glass">
      <small>{label}</small>
      <div className="radial-gauge">
        <svg width={90} height={90}>
          <circle cx={45} cy={45} r={R} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={8} />
          <motion.circle cx={45} cy={45} r={R} fill="none" stroke={color} strokeWidth={8}
            strokeDasharray={C} initial={{ strokeDashoffset: C }}
            animate={{ strokeDashoffset: C * (1 - value / 100) }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeLinecap="round" transform="rotate(-90 45 45)"
            style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
        </svg>
        <div className="radial-center" style={{ color }}>{value}%</div>
      </div>
    </div>
  );
}

function Telemetry() {
  const [logs, setLogs] = useState(LOGS_INIT);
  useEffect(() => {
    const t = setInterval(() => {
      const newLog = {
        time: new Date().toLocaleTimeString('en-GB', { hour12: false }),
        level: ['INFO', 'OK', 'WARN'][Math.floor(Math.random() * 3)],
        msg: ['Vector sync heartbeat received', 'Model inference completed in 12ms', 'CPU utilization nominal at 34%', 'Cache hit ratio: 94.2%'][Math.floor(Math.random() * 4)]
      };
      setLogs(prev => [newLog, ...prev].slice(0, 20));
    }, 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="telemetry-page">
      {/* Resource Gauges */}
      <div className="panel titan-glass">
        <div className="panel-head">
          <div className="panel-title">System Resources</div>
          <span className="pill pill-green">LIVE</span>
        </div>
        <div className="resource-gauge-grid">
          <RadialGauge value={34} color="#00f5ff" label="CPU USAGE" />
          <RadialGauge value={62} color="#ff00c8" label="MEMORY" />
          <RadialGauge value={71} color="#00ff85" label="GPU UTIL" />
          <RadialGauge value={48} color="#ffd700" label="DISK I/O" />
          <RadialGauge value={88} color="#00f5ff" label="NETWORK" />
          <RadialGauge value={99} color="#00ff85" label="UPTIME" />
        </div>
      </div>

      <div className="telemetry-grid">
        {/* Live Logs */}
        <div className="panel titan-glass">
          <div className="panel-head">
            <div className="panel-title"><Terminal size={14} style={{ display: 'inline', marginRight: 8 }} />Live Log Stream</div>
            <span className="pill">STREAMING</span>
          </div>
          <div className="log-stream titan-glass" style={{ borderRadius: 14, padding: 16 }}>
            <AnimatePresence>
              {logs.map((l, i) => (
                <motion.div key={`${l.time}-${i}`} className="log-entry"
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                  <span className="log-time">{l.time}</span>
                  <span className={`log-level ${l.level}`}>{l.level}</span>
                  <span className="log-msg">{l.msg}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* API Health */}
        <div className="panel titan-glass">
          <div className="panel-head">
            <div className="panel-title"><Server size={14} style={{ display: 'inline', marginRight: 8 }} />API Endpoint Health</div>
            <span className="pill pill-mg">6 ENDPOINTS</span>
          </div>
          <div className="api-health-grid">
            {ENDPOINTS.map(ep => (
              <div key={ep.name} className="api-endpoint">
                <span>{ep.name}</span>
                <div className="api-status">
                  <div className={`api-status-dot ${ep.status}`} />
                  <span className="api-latency">{ep.latency}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Latency Chart */}
      <div className="panel titan-glass">
        <div className="panel-head">
          <div className="panel-title">Service Latency History (ms)</div>
          <span className="pill pill-outline">LAST 7 MINS</span>
        </div>
        <div className="forecast-chart-wrap" style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={LATENCY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="t" stroke="#64748b" tick={{ fontSize: 10, fontFamily: "'JetBrains Mono'" }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10, fontFamily: "'JetBrains Mono'" }} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 10, fontFamily: "'JetBrains Mono'", color: '#94a3b8' }} />
              <Line type="monotone" dataKey="rag" stroke="#00f5ff" strokeWidth={2} dot={false} name="RAG Query" />
              <Line type="monotone" dataKey="pred" stroke="#ff00c8" strokeWidth={2} dot={false} name="Predictor" />
              <Line type="monotone" dataKey="eda" stroke="#00ff85" strokeWidth={2} dot={false} name="EDA Upload" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
