import React, { useState, useRef } from 'react';

// --- TYPES & INTERFACES ---
interface AnimationItem {
  id: string;
  prompt: string;
  svg: string;
  css: string;
  status: 'success' | 'error' | 'loading' | 'queued';
  errorMsg: string;
  type?: string;
  category?: string;
}

interface LogItem {
  time: string;
  message: string;
  type: 'info' | 'success' | 'error';
  suggestion?: string;
}

interface KeyStatusItem {
  key: string;
  status: 'Valid' | 'Limit' | 'Invalid' | 'Error';
}

// --- ICONS (Inline SVG untuk kemandirian file tunggal) ---
const RefreshIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const FullScreenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

const ListPlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <path d="M3 16v6" />
    <path d="M0 19h6" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const KeyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
  </svg>
);

const RobotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v4" />
    <line x1="8" y1="16" x2="8.01" y2="16" />
    <line x1="16" y1="16" x2="16.01" y2="16" />
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </svg>
);

const AlertCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

// --- GLOBAL FUNCTIONS & CONSTANTS ---
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const generateId = () => typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
const VALID_LICENSES = ["akusukambg", "sayaakanlawan", "ha??????"];

const fetchAnimationData = async (
  promptText: string,
  motionType: string,
  category: string,
  getKeyFn: () => string | null
): Promise<{ svg: string; css: string }> => {
    let extraRules = "";
    if (motionType === "Text Effect Motion") {
        extraRules = "CRITICAL: You MUST generate typography/text (e.g., 'SALE', 'PROMO', 'DISCOUNT', or words from the prompt). Use <text> elements with bold geometric fonts. Add small decorative elements around it. DO NOT generate realistic real-world objects.";
    } else if (motionType === "Object Motion") {
        extraRules = "CRITICAL: Generate a specific real-world object (e.g., house, car, bag, building, item, nature object). NO text or words allowed. Focus on object geometry and depth.";
    } else if (motionType === "Background Animation") {
        extraRules = "CRITICAL: Generate a full-screen abstract background design covering the entire 1280x720 canvas. Focus on abstract shapes, waves, grids, or particles. NO standalone objects. NO text or words allowed.";
    } else if (motionType === "Outline Animation") {
        extraRules = "CRITICAL: You MUST use ONLY thin lines/strokes (fill='none' stroke='color'). Draw the object using clean outlines. NO solid filled shapes. NO text or words allowed.";
    } else if (motionType === "Icon Motion") {
        extraRules = "CRITICAL: Generate a simple UI/UX icon (e.g., calendar, note, edit, gear, document, cart). Keep it clean, flat or slightly 3D. Not a realistic scene, just a UI icon. NO text or words allowed.";
    } else if (motionType === "Logo Motion") {
        extraRules = "CRITICAL: Generate a modern logo/symbol (abstract mark, crest, or geometric emblem). Keep it centered and iconic. NO text or words allowed unless it's a single initial letter.";
    }

    const systemPrompt = `You are an elite vector animator. Build a premium modern minimalist SVG animation.
    CRITICAL REQUIREMENTS:
    1. CATEGORY THEME: The visual MUST strongly represent the category: "${category}". Design choices (colors, elements, theme) must perfectly match this category.
    2. LOGIC & ACCURACY: Shapes must be mathematically perfect and neatly structured. Use ONLY standard basic shapes (<circle>, <rect>, <polygon>, or VERY simple <path>). DO NOT use chaotic, broken, messy, or complex intersecting paths. Keep the visual extremely clean, logical, and structured.
    3. STYLE: Modern minimalist. Apply smooth 3D-like depths, neat isometric projections, vivid gradients, or clean neon glows (feGaussianBlur). 
    4. PHYSICS: Ensure object motion, gravity, bouncy curves, and rotations are realistic, fluid, and perfectly looped.
    5. FORMAT: Return ONLY raw JSON (no markdown formatting) containing keys: "svg" and "css".
    6. RATIO: Widescreen viewBox="0 0 1280 720".
    7. SPEED: CSS @keyframes must be optimized, clean, infinitely looping, and highly fluid.
    ${extraRules}
    
    Example Output:
    {"svg": "<svg viewBox='0 0 1280 720'><defs><filter id='glow'><feGaussianBlur stdDeviation='5' result='blur'/><feMerge><feMergeNode in='blur'/><feMergeNode in='SourceGraphic'/></feMerge></filter></defs><circle class='ball' cx='640' cy='360' r='80' fill='url(#grad)' filter='url(#glow)'/></svg>", "css": ".ball { animation: bounce 1.2s infinite ease-in-out alternate; } @keyframes bounce { to { transform: translateY(-80px); } }"}`;

    const payload = {
        contents: [{ parts: [{ text: promptText }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: { responseMimeType: "application/json" }
    };

    try {
        const getUrlFn = () => {
            const key = getKeyFn();
            if (!key) throw new Error("No API Key available");
            return `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${key}`;
        };
        return await performApiRequest(getUrlFn, payload, true);
    } catch (error) {
        throw error;
    }
};

const fetchOmonPrompt = async (
  motionType: string,
  month: string,
  category: string,
  count: number,
  getKeyFn: () => string | null
): Promise<string> => {
    let extraContext = "";
    if (motionType === "Text Effect Motion") {
        extraContext = "Fokus pada teks/kata promosi atau tipografi komersial yang populer di Adobe Stock (misal: 'Flash Sale', 'Big Discount', 'New Arrival', 'Best Price').";
    } else if (motionType === "Object Motion") {
        extraContext = "Fokus pada nama objek fungsional/benda nyata yang paling banyak dicari pembeli microstock di kehidupan sehari-hari (misal: 'Coffee on table', 'Handphone missedcall', 'Laptop monitor open', 'Delivery van', 'Desk lamp', 'Coffee cup'). Tanpa teks.";
    } else if (motionType === "Background Animation") {
        extraContext = "Fokus pada pola latar belakang abstrak fungsional untuk banner/microstock (misal: 'Tech abstract grid', 'Neon glowing wave', 'Liquid smooth flow', 'Geometric pattern'). Tanpa teks dan tanpa objek spesifik.";
    } else if (motionType === "Outline Animation") {
        extraContext = "Fokus pada garis tipis pembentuk benda populer (misal: 'Outline Coffee', 'Line art camera', 'Minimalist phone stroke'). Tanpa teks.";
    } else if (motionType === "Icon Motion") {
        extraContext = "Fokus pada ikon UI/UX modern yang esensial (misal: 'Calendar booking icon', 'Setting cogwheel rotating', 'Cart shopping loading'). Tanpa teks.";
    } else if (motionType === "Logo Motion") {
        extraContext = "Fokus pada simbol, maskot, atau lambang yang akrab di branding perusahaan (misal: 'Tech infinite logo', 'Finance growth emblem'). Tanpa teks.";
    }

    const systemPrompt = `Anda adalah ahli riset tren kata kunci mikrostock komersial (Adobe Stock, Shutterstock) yang berspesialisasi dalam animasi vektor SVG.
    ATURAN STRICT:
    1. Buat TEPAT ${count} baris ide dalam Bahasa Inggris.
    2. MAKSIMAL 3 KATA PER BARIS. (Gunakan kata-kata yang SANGAT familiar, realistis, logis, dan umum digunakan di pasar komersial seperti: "Coffee on table", "Handphone missedcall", "Laptop monitor open", "Shopping cart loading", "Delivery truck driving").
    3. HANYA pisahkan antar baris menggunakan single enter (\\n).
    4. KATEGORI: Tema ide HARUS merepresentasikan kategori komersial "${category}".
    5. TIPE ANIMASI: ${extraContext}
    6. JANGAN gunakan penomoran, bullet points, atau simbol apa pun.
    7. CLEAN TEXT: Hanya huruf dan spasi. Tanpa tanda kutip, tebal, atau awalan.`;

    const randomSeed = Math.floor(Math.random() * 1000000) + "-" + Date.now();
    const userQuery = `Buatkan Ide animasi vektor SVG untuk:
- Tipe Animasi: ${motionType}
- Bulan: ${month}
- Kategori: ${category}
- Target Jumlah Baris: TEPAT ${count} baris ide
- Seed Unik: ${randomSeed} (PENTING: Hasilkan ide yang SANGAT BERBEDA, acak, unik dan kreatif dari sebelumnya)
Ingat: TEPAT ${count} baris, MAKSIMAL 3 KATA per baris, clean text bahasa inggris komersial.`;

    const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: { temperature: 0.9 }
    };

    try {
        const getUrlFn = () => {
            const key = getKeyFn();
            if (!key) throw new Error("No API Key available");
            return `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${key}`;
        };
        return await performApiRequest(getUrlFn, payload, false);
    } catch (error) {
        throw error;
    }
};

const performApiRequest = async (
  getUrlFn: () => string,
  payload: any,
  isJson: boolean
): Promise<any> => {
    let retries = 0;
    const maxRetries = 3; 
    const delays = [1500, 3000, 6000];

    while (retries < maxRetries) {
        try {
            const url = getUrlFn();
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                const errMsg = errData?.error?.message || response.statusText;
                if (response.status === 429 || errMsg.toLowerCase().includes('quota')) {
                    throw new Error(`QUOTA_EXCEEDED: ${errMsg}`);
                }
                throw new Error(`HTTP ${response.status} - ${errMsg}`);
            }
            
            const result = await response.json();
            let textResponse = result.candidates?.[0]?.content?.parts?.[0]?.text;
            
            if (textResponse) {
                if (isJson) {
                    try {
                        return JSON.parse(textResponse);
                    } catch (e) {
                        return JSON.parse(textResponse.replace(/```json\n?|\n?```/g, '').trim());
                    }
                } else {
                    textResponse = textResponse.replace(/[*_"`]/g, '').replace(/^[0-9]+[\.\)]\s*/gm, '').replace(/^[-•]\s*/gm, '').trim();
                    const lines = textResponse.split('\n').filter((line: string) => line.trim() !== '').slice(0, 10);
                    if (lines.length === 0) throw new Error("Format ide kosong dari respon AI.");
                    return lines.join('\n');
                }
            }
            throw new Error("Respon API kosong dari server.");
        } catch (error: any) {
            retries++;
            if (retries >= maxRetries) throw error;
            await sleep(delays[retries - 1]);
        }
    }
};

// --- MAIN COMPONENT ---
export default function App() {
    const [isLicensed, setIsLicensed] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        const stored = localStorage.getItem('gibranimasi_license_key');
        return stored ? VALID_LICENSES.includes(stored) : false;
    });
    const [licenseInput, setLicenseInput] = useState<string>("");
    const [licenseError, setLicenseError] = useState<string>("");

    const [inputText, setInputText] = useState<string>("");
    const [animations, setAnimations] = useState<AnimationItem[]>([]);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [fullscreenItem, setFullscreenItem] = useState<AnimationItem | null>(null);
    const [isPlayingPreview, setIsPlayingPreview] = useState<boolean>(true);
    const [logs, setLogs] = useState<LogItem[]>([]);
    
    const [omonMotion, setOmonMotion] = useState<string>("Object Motion");
    const [omonMonth, setOmonMonth] = useState<string>("Januari");
    const [omonCategory, setOmonCategory] = useState<string>("Marketing");
    const [omonCount, setOmonCount] = useState<number>(5);
    const [isGeneratingOmon, setIsGeneratingOmon] = useState<boolean>(false);
    const [showInfoModal, setShowInfoModal] = useState<boolean>(false);

    const [isAutoPilot, setIsAutoPilot] = useState<boolean>(false);
    const [autoPilotTarget, setAutoPilotTarget] = useState<number>(5);
    const [autoPilotProgress, setAutoPilotProgress] = useState<number>(0);
    const autoPilotStopFlag = useRef<boolean>(false);

    const [downloadQueue, setDownloadQueue] = useState<AnimationItem[]>([]);
    const [isBatchDownloading, setIsBatchDownloading] = useState<boolean>(false);
    const [recordingId, setRecordingId] = useState<string | null>(null);
    const [recordingProgress, setRecordingProgress] = useState<number>(0);

    const [apiKeysInput, setApiKeysInput] = useState<string>("");
    const [validApiKeys, setValidApiKeys] = useState<string[]>([]);
    const [isValidatingKeys, setIsValidatingKeys] = useState<boolean>(false);
    const [keyStatuses, setKeyStatuses] = useState<KeyStatusItem[]>([]);
    const [isApiKeyVisible, setIsApiKeyVisible] = useState<boolean>(false);
    const activeKeyIndex = useRef<number>(0);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const getNextApiKey = () => {
        if (validApiKeys.length === 0) return null;
        const key = validApiKeys[activeKeyIndex.current];
        activeKeyIndex.current = (activeKeyIndex.current + 1) % validApiKeys.length;
        return key;
    };

    const addLog = (message: string, type: 'info' | 'success' | 'error' = 'info', suggestion = '') => {
        let finalSuggestion = suggestion;
        if (message.includes('429') || message.includes('QUOTA_EXCEEDED') || message.toLowerCase().includes('quota')) {
            finalSuggestion = "Token API Key habis/limit. Silakan ganti dengan API Key yang baru.";
        }
        const now = new Date();
        const timeString = now.toTimeString().split(' ')[0];
        setLogs(prev => [{ time: timeString, message, type, suggestion: finalSuggestion }, ...prev]);
    };

    const handleValidateKeys = async () => {
        setIsValidatingKeys(true);
        const rawKeys = apiKeysInput.split('\n').map(k => k.trim()).filter(k => k.length > 0).slice(0, 10);
        
        if (rawKeys.length === 0) {
            setKeyStatuses([]);
            setValidApiKeys([]);
            setIsValidatingKeys(false);
            addLog("Tidak ada API Key yang dimasukkan.", "error");
            return;
        }

        addLog(`Memvalidasi ${rawKeys.length} API Key (Maks 10)...`, "info");
        const newStatuses: KeyStatusItem[] = [];
        const newValidKeys: string[] = [];

        for (let i = 0; i < rawKeys.length; i++) {
            const key = rawKeys[i];
            try {
                const payload = { contents: [{ parts: [{ text: "test" }] }], generationConfig: { maxOutputTokens: 1 } };
                const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${key}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                const responseText = await res.text().catch(() => "");
                let isInvalid = false;
                let isLimit = false;

                if (res.status === 429) {
                    isLimit = true;
                } else {
                    try {
                        const errData = JSON.parse(responseText);
                        const errMsg = errData?.error?.message || "";
                        const errReason = errData?.error?.details?.[0]?.reason || "";
                        const errStatus = errData?.error?.status || "";
                        
                        if (errReason === "API_KEY_INVALID" || errMsg.toLowerCase().includes("api key not valid") || errMsg.toLowerCase().includes("invalid api key")) {
                            isInvalid = true;
                        } else if (errStatus === "RESOURCE_EXHAUSTED" || errMsg.toLowerCase().includes("quota") || errMsg.toLowerCase().includes("limit")) {
                            isLimit = true;
                        }
                    } catch (e) {
                        if (responseText.toLowerCase().includes("api key not valid") || responseText.includes("API_KEY_INVALID")) {
                            isInvalid = true;
                        }
                    }
                }

                if (isLimit) {
                    newStatuses.push({ key: key.substring(0, 12) + '...', status: 'Limit' });
                } else if (isInvalid) {
                    newStatuses.push({ key: key.substring(0, 12) + '...', status: 'Invalid' });
                } else {
                    newStatuses.push({ key: key.substring(0, 12) + '...', status: 'Valid' });
                    newValidKeys.push(key);
                }
            } catch (err) {
                newStatuses.push({ key: key.substring(0, 12) + '...', status: 'Error' });
            }
            await sleep(1000); 
        }

        setKeyStatuses(newStatuses);
        setValidApiKeys(newValidKeys);
        setIsValidatingKeys(false);
        activeKeyIndex.current = 0;
        
        if (newValidKeys.length > 0) {
            addLog(`${newValidKeys.length} API Key berhasil divalidasi (Sistem Rotasi aktif).`, "success");
        } else {
            addLog("Semua API Key yang diinput tidak valid.", "error", "Periksa kembali input API Key Anda.");
        }
    };

    const handleRecheckKeys = async () => {
        if (validApiKeys.length === 0) {
            addLog("Tidak ada API Key yang tersimpan untuk dicek.", "error");
            return;
        }
        setIsValidatingKeys(true);
        addLog(`Mengecek ulang ${validApiKeys.length} API Key...`, "info");
        const newStatuses: KeyStatusItem[] = [];
        const newValidKeys: string[] = [];

        for (let i = 0; i < validApiKeys.length; i++) {
            const key = validApiKeys[i];
            try {
                const payload = { contents: [{ parts: [{ text: "test" }] }], generationConfig: { maxOutputTokens: 1 } };
                const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${key}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                const responseText = await res.text().catch(() => "");
                let isInvalid = false;
                let isLimit = false;

                if (res.status === 429) {
                    isLimit = true;
                } else {
                    try {
                        const errData = JSON.parse(responseText);
                        const errMsg = errData?.error?.message || "";
                        const errReason = errData?.error?.details?.[0]?.reason || "";
                        const errStatus = errData?.error?.status || "";
                        
                        if (errReason === "API_KEY_INVALID" || errMsg.toLowerCase().includes("api key not valid") || errMsg.toLowerCase().includes("invalid api key")) {
                            isInvalid = true;
                        } else if (errStatus === "RESOURCE_EXHAUSTED" || errMsg.toLowerCase().includes("quota") || errMsg.toLowerCase().includes("limit")) {
                            isLimit = true;
                        }
                    } catch (e) {
                        if (responseText.toLowerCase().includes("api key not valid") || responseText.includes("API_KEY_INVALID")) {
                            isInvalid = true;
                        }
                    }
                }

                if (isLimit) {
                    newStatuses.push({ key: key.substring(0, 12) + '...', status: 'Limit' });
                } else if (isInvalid) {
                    newStatuses.push({ key: key.substring(0, 12) + '...', status: 'Invalid' });
                } else {
                    newStatuses.push({ key: key.substring(0, 12) + '...', status: 'Valid' });
                    newValidKeys.push(key);
                }
            } catch (err) {
                newStatuses.push({ key: key.substring(0, 12) + '...', status: 'Error' });
            }
            await sleep(1000); 
        }

        setKeyStatuses(newStatuses);
        setValidApiKeys(newValidKeys);
        setIsValidatingKeys(false);
        activeKeyIndex.current = 0;
        
        if (newValidKeys.length > 0) {
            addLog(`Cek ulang selesai. ${newValidKeys.length} API Key masih valid.`, "success");
        } else {
            addLog("Semua API Key sudah tidak valid.", "error");
        }
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
            const content = evt?.target?.result;
            if (typeof content === 'string') {
                setInputText(content);
                addLog("File notepad (.txt) berhasil diunggah dan dimuat ke kolom input.", "success");
            }
        };
        reader.onerror = () => {
            addLog("Gagal membaca file notepad.", "error");
        };
        reader.readAsText(file);
    };

    const getTargetMonths = () => {
        const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
        const currentMonthIndex = new Date().getMonth();
        return [
            months[currentMonthIndex],
            months[(currentMonthIndex + 1) % 12],
            months[(currentMonthIndex + 2) % 12]
        ];
    };

    const startAutoPilot = async () => {
        if (validApiKeys.length === 0) {
            addLog("Auto Pilot dibatalkan: Tidak ada API Key valid.", "error");
            return;
        }

        setIsAutoPilot(true);
        autoPilotStopFlag.current = false;
        let currentProgress = autoPilotProgress;
        addLog(`[Auto Pilot] Memulai operasi untuk target ${autoPilotTarget} video...`, "info");

        const motionTypes = ["Object Motion", "Text Effect Motion", "Background Animation", "Outline Animation", "Icon Motion", "Logo Motion"];
        const categories = ["Marketing", "Promotion", "Education", "Architecture", "Industry", "Fashion", "Technology", "Food", "Drink", "Company", "Nature"];
        const targetMonths = getTargetMonths();

        let errorCount = 0;
        const maxConsecutiveErrors = 3; 

        while (!autoPilotStopFlag.current && currentProgress < autoPilotTarget) {
            const randomType = motionTypes[Math.floor(Math.random() * motionTypes.length)];
            const randomMonth = targetMonths[Math.floor(Math.random() * targetMonths.length)];
            const randomCategory = categories[Math.floor(Math.random() * categories.length)];
            
            setOmonMotion(randomType);
            setOmonMonth(randomMonth);
            setOmonCategory(randomCategory);

            addLog(`[Auto Pilot] Meriset siklus baru: ${randomType}, ${randomCategory}, ${randomMonth}`, "info");

            let promptText = "";
            try {
                promptText = await fetchOmonPrompt(randomType, randomMonth, randomCategory, omonCount, getNextApiKey);
                errorCount = 0; 
            } catch (error: any) {
                errorCount++;
                addLog(`[Auto Pilot] Gagal riset Ide (${error.message}). Percobaan gagal: ${errorCount}/${maxConsecutiveErrors}`, "error");
                
                if (errorCount >= maxConsecutiveErrors) {
                    addLog(`[Auto Pilot] Dihentikan otomatis karena gagal 3x berturut-turut.`, "error", "Periksa koneksi atau API Key Anda.");
                    break;
                }
                await sleep(3000);
                continue;
            }

            if (autoPilotStopFlag.current) break;
            
            setInputText(promptText); 
            
            const prompts = promptText.split('\n').map(p => p.trim()).filter(p => p.length > 0);
            
            for (let i = 0; i < prompts.length; i++) {
                if (autoPilotStopFlag.current || currentProgress >= autoPilotTarget) break;

                const prompt = prompts[i];
                const newId = generateId();
                
                setAnimations(prev => [{
                    id: newId, prompt, svg: '', css: '', status: 'loading', errorMsg: '', type: randomType, category: randomCategory
                }, ...prev]);

                setIsGenerating(true);
                let animData = null;
                try {
                    animData = await fetchAnimationData(prompt, randomType, randomCategory, getNextApiKey);
                    setAnimations(prev => prev.map(a => a.id === newId ? { ...a, svg: animData.svg, css: animData.css, status: 'success' } : a));
                    addLog(`[Auto Pilot] Render SVG sukses: "${prompt.substring(0,20)}..."`, 'success');
                } catch (error: any) {
                    setAnimations(prev => prev.map(a => a.id === newId ? { ...a, status: 'error', errorMsg: error.message } : a));
                    addLog(`[Auto Pilot] Gagal render animasi. Melewati ke selanjutnya.`, 'error');
                    await sleep(3000); 
                    continue;
                }

                if (autoPilotStopFlag.current) break;
                
                addLog(`[Auto Pilot] Mengekspor MP4: "${prompt.substring(0,20)}..."`, 'info');
                const isDownloaded = await handleDownloadMp4({ id: newId, prompt, svg: animData.svg, css: animData.css, status: 'success', errorMsg: '' });
                
                if (isDownloaded) {
                    currentProgress++;
                    setAutoPilotProgress(currentProgress);
                    addLog(`[Auto Pilot] Video berhasil diunduh. Progress: ${currentProgress}/${autoPilotTarget}`, 'success');
                }

                await sleep(2500);
            }
        }

        setIsAutoPilot(false);
        setIsGenerating(false);
        if (currentProgress >= autoPilotTarget) {
            addLog(`[Auto Pilot] Target ${autoPilotTarget} video telah tercapai dan selesai!`, "success");
        } else if (autoPilotStopFlag.current) {
            addLog(`[Auto Pilot] Dihentikan secara manual.`, "info");
        }
    };

    const stopAutoPilot = () => {
        autoPilotStopFlag.current = true;
        addLog("Mengirim sinyal berhenti ke sistem Auto Pilot...", "info");
    };

    const handleGenerateOmonPrompt = async () => {
        if (validApiKeys.length === 0) {
            addLog("Gagal: Tidak ada API Key valid.", "error"); return;
        }
        setIsGeneratingOmon(true);
        try {
            const resultText = await fetchOmonPrompt(omonMotion, omonMonth, omonCategory, omonCount, getNextApiKey);
            setInputText(resultText); 
            addLog("Ide berhasil didapatkan.", "success");
        } catch (error) {
            addLog("Gagal menghasilkan Ide.", "error");
        }
        setIsGeneratingOmon(false);
    };

    const handleGenerate = async () => {
        if (validApiKeys.length === 0) return addLog("Gagal: Tidak ada API Key.", "error");
        
        const prompts = inputText.split('\n').map(p => p.trim()).filter(p => p.length > 0);
        if (prompts.length === 0) return;

        setIsGenerating(true);
        
        const newAnimations: AnimationItem[] = prompts.map(prompt => ({
            id: generateId(), prompt, svg: '', css: '', status: 'queued', errorMsg: '', type: omonMotion, category: omonCategory
        }));
        setAnimations(newAnimations);

        for (let index = 0; index < prompts.length; index++) {
            const prompt = prompts[index];
            const animId = newAnimations[index].id;
            
            setAnimations(prev => prev.map(a => a.id === animId ? { ...a, status: 'loading' } : a));

            try {
                const data = await fetchAnimationData(prompt, omonMotion, omonCategory, getNextApiKey);
                setAnimations(prev => prev.map(a => a.id === animId ? { ...a, svg: data.svg, css: data.css, status: 'success' } : a));
                addLog(`Sukses: "${prompt}"`, 'success');
            } catch (error: any) {
                setAnimations(prev => prev.map(a => a.id === animId ? { ...a, status: 'error', errorMsg: error.message } : a));
                addLog(`Gagal: "${prompt}"`, 'error');
            }
            
            if (index < prompts.length - 1) await sleep(2500); 
        }
        setIsGenerating(false);
    };

    const handleRetry = async (anim: AnimationItem) => {
        if (validApiKeys.length === 0) return addLog("Gagal Retry: Tidak ada API Key.", "error");
        
        setAnimations(prev => prev.map(a => a.id === anim.id ? { ...a, status: 'loading', svg: '', css: '', errorMsg: '' } : a));
        
        try {
            const typeToUse = anim.type || omonMotion;
            const categoryToUse = anim.category || omonCategory;
            const data = await fetchAnimationData(anim.prompt, typeToUse, categoryToUse, getNextApiKey);
            setAnimations(prev => prev.map(a => a.id === anim.id ? { ...a, svg: data.svg, css: data.css, status: 'success' } : a));
            addLog(`Retry Sukses: "${anim.prompt}"`, 'success');
        } catch (error: any) {
            setAnimations(prev => prev.map(a => a.id === anim.id ? { ...a, status: 'error', errorMsg: error.message } : a));
            addLog(`Retry Gagal: "${anim.prompt}"`, 'error');
        }
    };

    const handleReset = () => {
        setOmonMotion("Object Motion");
        setOmonMonth("Januari");
        setOmonCategory("Marketing");
        setOmonCount(5);
        setInputText("");
        setAnimations([]);
        addLog("Setelan parameter Ide dan hasil animasi telah direset.", "info");
    };

    const getOverrideCss = (css: string, elapsedMs: number): string => {
        const doc = new DOMParser().parseFromString(`<html><head><style>${css}</style></head><body></body></html>`, 'text/html');
        const styleEl = doc.head.querySelector('style');
        const sheet = styleEl?.sheet;
        let overrideCss = '';
        if (sheet) {
            try {
                for (let i = 0; i < sheet.cssRules.length; i++) {
                    const rule = sheet.cssRules[i];
                    if (rule instanceof CSSStyleRule) {
                        const selector = rule.selectorText;
                        const animationDelay = rule.style.animationDelay || '';
                        let delayMs = 0;
                        if (animationDelay) {
                            if (animationDelay.includes('ms')) {
                                delayMs = parseFloat(animationDelay);
                            } else if (animationDelay.includes('s')) {
                                delayMs = parseFloat(animationDelay) * 1000;
                            }
                        } else {
                            const animationAttr = rule.style.animation || '';
                            const times = animationAttr.match(/[-+]?[0-9]*\.?[0-9]+m?s/g);
                            if (times && times.length >= 2) {
                                const delayStr = times[1];
                                if (delayStr.endsWith('ms')) delayMs = parseFloat(delayStr);
                                else if (delayStr.endsWith('s')) delayMs = parseFloat(delayStr) * 1000;
                            }
                        }
                        const newDelay = delayMs - elapsedMs;
                        overrideCss += `${selector} { animation-delay: ${newDelay}ms !important; animation-play-state: paused !important; }\n`;
                    }
                }
            } catch (e) {
                overrideCss = `* { animation-delay: -${elapsedMs}ms !important; animation-play-state: paused !important; }`;
            }
        }
        if (!overrideCss) {
            overrideCss = `* { animation-delay: -${elapsedMs}ms !important; animation-play-state: paused !important; }`;
        }
        return overrideCss;
    };

    const handleDownloadMp4 = (anim: AnimationItem): Promise<boolean> => {
        return new Promise(async (resolve) => {
            setRecordingId(anim.id);
            setRecordingProgress(0);

            try {
                let styledSvg = anim.svg;
                const styleTag = `<style>${anim.css}</style>`;
                if (styledSvg.includes('<svg')) styledSvg = styledSvg.replace(/(<svg[^>]*>)/, `$1${styleTag}`);
                else styledSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">${styleTag}${styledSvg}</svg>`;
                if (!styledSvg.includes('xmlns=')) styledSvg = styledSvg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');

                const canvas = document.createElement('canvas');
                canvas.width = 1280; canvas.height = 720;
                const ctx = canvas.getContext('2d');
                if (!ctx) throw new Error("Could not get canvas context");
                const img = new Image();
                img.style.position = 'fixed'; img.style.top = '-9999px'; img.style.width = '1280px'; img.style.height = '720px';
                document.body.appendChild(img);

                const chunks: Blob[] = [];
                // @ts-ignore
                const stream = canvas.captureStream(60); 
                
                let options = { mimeType: 'video/mp4;codecs=avc1', videoBitsPerSecond: 18000000 };
                // @ts-ignore
                if (!window.MediaRecorder || !MediaRecorder.isTypeSupported(options.mimeType)) {
                    options = { mimeType: 'video/webm;codecs=vp9', videoBitsPerSecond: 18000000 };
                }
                
                // @ts-ignore
                const recorder = new MediaRecorder(stream, options);
                recorder.ondataavailable = (e: any) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

                const fps = 60; const totalFrames = 10 * fps; 
                let frameCount = 0;
                recorder.start();

                const drawFrame = async () => {
                    const elapsed = frameCount * (1000 / fps);
                    setRecordingProgress(Math.round(Math.min((frameCount / totalFrames) * 100, 100)));
                    
                    const frameStyle = `<style>\n${getOverrideCss(anim.css, elapsed)}\n</style>`;
                    const frameSvg = styledSvg.replace(/(<\/svg>)/i, `${frameStyle}$1`);
                    const frameBlob = new Blob([frameSvg], { type: 'image/svg+xml;charset=utf-8' });
                    const frameUrl = URL.createObjectURL(frameBlob);

                    let isLoaded = false;
                    await new Promise<void>(r => { 
                        img.onload = () => { isLoaded=true; r(); }; 
                        img.onerror = () => { isLoaded=false; r(); }; 
                        img.src = frameUrl; 
                    });

                    ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, canvas.width, canvas.height);
                    if (isLoaded) try { ctx.drawImage(img, 0, 0, canvas.width, canvas.height); } catch (err) {}
                    
                    URL.revokeObjectURL(frameUrl);
                    frameCount++;

                    if (frameCount < totalFrames) {
                        requestAnimationFrame(drawFrame);
                    } else {
                        recorder.stop();
                        setTimeout(() => {
                            const isWebm = options.mimeType.includes('webm');
                            const videoBlob = new Blob(chunks, { type: isWebm ? 'video/webm' : 'video/mp4' });
                            const videoUrl = URL.createObjectURL(videoBlob);
                            const downloadLink = document.createElement('a');
                            downloadLink.href = videoUrl; 
                            downloadLink.download = `animasi-${anim.prompt.substring(0,10).replace(/[^a-zA-Z0-9]/g,'')}-${anim.id.slice(0, 4)}.${isWebm ? 'webm' : 'mp4'}`;
                            document.body.appendChild(downloadLink); downloadLink.click(); document.body.removeChild(downloadLink);
                            URL.revokeObjectURL(videoUrl); document.body.removeChild(img);
                            setRecordingId(null); resolve(true);
                        }, 250);
                    }
                };
                requestAnimationFrame(drawFrame);
            } catch (err) {
                setRecordingId(null); addLog(`Gagal ekspor: "${anim.prompt}"`, 'error'); resolve(false);
            }
        });
    };

    if (!isLicensed) {
        return (
            <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))] flex items-center justify-center p-4 font-sans select-none text-slate-200">
                <div className="w-full max-w-[380px] bg-slate-900/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-7 shadow-2xl shadow-black/50 flex flex-col gap-6 relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
                    
                    <div className="bg-slate-950/50 border border-indigo-500/10 rounded-2xl p-4 flex gap-4 items-start shadow-inner">
                        <div className="bg-emerald-500/10 text-emerald-400 p-2.5 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm shadow-emerald-500/10">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-emerald-400 font-extrabold text-xs tracking-widest uppercase">LISENSI SEUMUR HIDUP</h3>
                            <p className="text-slate-400 text-[11px] mt-1.5 leading-relaxed font-medium">
                                Sekali aktivasi untuk akses selamanya tanpa biaya langganan bulanan.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-between items-end px-2">
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500">METODE PEMBAYARAN</span>
                        <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Rp 50.000</span>
                    </div>

                    <div className="bg-black/20 border border-white/5 rounded-2xl p-4 flex flex-col gap-3 shadow-inner">
                        <div>
                            <span className="text-[10px] font-bold text-sky-400 tracking-wider block">BRI (676701018421533)</span>
                            <span className="text-sm font-extrabold text-slate-200 tracking-wide uppercase block mt-1">WAHYU MIFTAKHUL HUDA</span>
                        </div>
                        <div className="border-t border-white/5 pt-3">
                            <span className="text-[10px] font-bold text-emerald-400 tracking-wider block">GoPay / DANA (081326187769)</span>
                            <span className="text-sm font-extrabold text-slate-200 tracking-wide uppercase block mt-1">WAHYU MIFTAKHUL HUDA</span>
                        </div>
                    </div>

                    <a 
                        href="https://drive.google.com/file/d/1CzzmF526EFoAdKg0l0TgCCCUCPt1qQF0/view?usp=sharing" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2.5 shadow-lg shadow-indigo-500/25 transition-all text-xs uppercase tracking-widest text-center hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Bayar Dengan QRIS
                    </a>

                    <a 
                        href="https://wa.me/6281326187769?text=Halo%20Gan,%20saya%20ingin%20mengonfirmasi%20pembayaran%20lisensi%20GiBRAnimasi%20Premium." 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-white/10 hover:bg-white/15 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2.5 shadow-sm transition-all text-xs uppercase tracking-widest text-center hover:scale-[1.02] active:scale-[0.98] border border-white/10"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        Konfirmasi Whatsapp
                    </a>

                    <div className="border-t border-white/5 my-0.5"></div>

                    <div className="flex flex-col gap-2">
                        <input 
                            type="text"
                            placeholder="Paste License Key Here"
                            className="bg-black/40 border border-white/10 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 text-center text-white py-3.5 px-4 rounded-xl text-xs placeholder-slate-600 focus:outline-none transition-all font-mono shadow-inner"
                            value={licenseInput}
                            onChange={(e) => setLicenseInput(e.target.value)}
                        />
                        {licenseError && (
                            <span className="text-red-400 text-[10px] text-center font-bold px-2 mt-1 bg-red-400/10 py-1.5 rounded-lg border border-red-400/20">
                                ⚠️ {licenseError}
                            </span>
                        )}
                    </div>

                    <button 
                        onClick={() => {
                            const cleanKey = licenseInput.trim();
                            if (VALID_LICENSES.includes(cleanKey)) { 
                                localStorage.setItem('gibranimasi_license_key', cleanKey); 
                                setIsLicensed(true); 
                            } else {
                                setLicenseError("Kunci lisensi salah atau tidak terdaftar!");
                            }
                        }}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-extrabold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/25 active:scale-[0.98] text-xs uppercase tracking-widest hover:scale-[1.02]"
                    >
                        Aktivasi Premium ↗
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#030712] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] text-slate-200 font-sans pb-24 selection:bg-indigo-500/30">
            <style>{`@keyframes strike { to { width: 100%; } }`}</style>
            
            <header className="border-b border-white/5 bg-[#030712]/60 backdrop-blur-xl sticky top-0 z-30 shadow-sm shadow-black/50">
                <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col justify-center relative">
                    <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 flex items-center gap-2 tracking-tight">
                        <SparklesIcon /> GIBRAnimasi
                    </h1>
                    <p className="text-[13px] mt-1.5 text-slate-400 font-medium">
                        Ciptakan 19 Juta <span className="relative inline-block font-bold text-slate-200 mx-1">
                            Lapangan Pekerjaan
                            <span className="absolute left-0 top-1/2 h-[2px] bg-rose-500 w-0 shadow-[0_0_8px_rgba(244,63,94,0.8)]" style={{ animation: 'strike 0.5s ease-in-out 0.5s forwards' }}></span>
                        </span> Rejeki Orang Kreatif
                    </p>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
                
                {/* --- SEKSI 0: API KEY MANAGER --- */}
                <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-7 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
                    <h2 className="text-sm font-bold mb-5 text-amber-400 flex items-center gap-2 tracking-wide">
                        <KeyIcon /> KONFIGURASI API KEY (MAKS 10)
                        <button 
                            onClick={() => setIsApiKeyVisible(!isApiKeyVisible)} 
                            className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 p-1.5 rounded-full transition-colors ml-auto" 
                            title={isApiKeyVisible ? "Sembunyikan API Key" : "Tampilkan API Key"}
                        >
                            {isApiKeyVisible ? <EyeOffIcon /> : <EyeIcon />}
                        </button>
                    </h2>
                    <div className="flex flex-col md:flex-row gap-5">
                        <textarea 
                            className="flex-1 bg-black/40 border border-white/10 rounded-2xl p-5 text-sm font-mono text-slate-200 resize-none focus:ring-1 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all shadow-inner" 
                            style={{ WebkitTextSecurity: isApiKeyVisible ? 'none' : 'disc' } as React.CSSProperties}
                            rows={4} 
                            placeholder="Masukkan API Key (pisahkan dengan enter)..." 
                            value={apiKeysInput} 
                            onChange={(e) => setApiKeysInput(e.target.value)} 
                            disabled={isValidatingKeys || isAutoPilot} 
                        />
                        <div className="w-full md:w-1/3 flex flex-col gap-3">
                            <div className="flex gap-2">
                                <button onClick={handleValidateKeys} disabled={isValidatingKeys || isAutoPilot || !apiKeysInput.trim()} className="flex-1 py-3.5 bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-500 hover:to-orange-400 disabled:opacity-50 text-white rounded-xl text-sm font-bold shadow-lg shadow-amber-600/20 transition-all active:scale-[0.98] hover:scale-[1.02]">
                                    {isValidatingKeys ? "Memproses..." : "Validasi & Simpan"}
                                </button>
                                {validApiKeys.length > 0 && (
                                    <button onClick={handleRecheckKeys} disabled={isValidatingKeys || isAutoPilot} className="py-3.5 px-4 bg-slate-800 hover:bg-slate-700 border border-white/10 text-white rounded-xl transition-all shadow-lg active:scale-[0.98] hover:scale-[1.05]" title="Cek Ulang API Key Valid">
                                        <RefreshIcon />
                                    </button>
                                )}
                            </div>
                            {keyStatuses.length > 0 && (
                                <div className="bg-black/40 border border-white/5 rounded-xl p-4 overflow-y-auto max-h-[100px] text-[11px] font-mono shadow-inner scrollbar-thin">
                                    {keyStatuses.map((ks, i) => (
                                        <div key={i} className="flex justify-between py-1.5 border-b border-white/5 last:border-0 items-center">
                                            <span className="text-slate-400 truncate pr-2">{ks.key}</span>
                                            <span className={`px-2 py-0.5 rounded font-bold ${ks.status === 'Valid' ? 'bg-emerald-500/10 text-emerald-400' : ks.status === 'Limit' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-400'}`}>{ks.status}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* --- SEKSI 1: AUTO PILOT --- */}
                <div className="bg-slate-900/40 backdrop-blur-md border border-emerald-500/20 rounded-3xl shadow-2xl shadow-emerald-900/10 overflow-hidden relative">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
                    <div className="bg-emerald-950/10 p-7 flex flex-col md:flex-row gap-6 items-center justify-between">
                        <div>
                            <h2 className="text-sm font-bold flex items-center gap-2 text-emerald-400 tracking-wide uppercase"><RobotIcon /> Mode Auto Pilot Cerdas</h2>
                            <p className="text-xs text-slate-400 mt-2 leading-relaxed">Sistem otomatis riset ide, render animasi, dan ekspor MP4 beruntun.</p>
                        </div>
                        <div className="flex items-center gap-3 w-full md:w-auto bg-black/40 p-2.5 rounded-2xl border border-white/10 shadow-inner">
                            <span className="text-xs text-slate-400 px-2 font-bold tracking-wide">Target:</span>
                            <input type="number" min="1" max="100" value={autoPilotTarget} onChange={e=>setAutoPilotTarget(Number(e.target.value))} disabled={isAutoPilot} className="w-20 bg-slate-900/80 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all font-bold" />
                            {isAutoPilot ? (
                                <button onClick={stopAutoPilot} className="px-5 py-2 bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30 rounded-xl text-sm font-bold transition-all active:scale-[0.98]">Stop Manual</button>
                            ) : (
                                <button onClick={startAutoPilot} className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-emerald-500/25 active:scale-[0.98] hover:scale-[1.02]">Mulai Pilot</button>
                            )}
                        </div>
                    </div>
                    {isAutoPilot && (
                        <div className="px-7 pb-7 bg-emerald-950/10">
                            <div className="flex justify-between text-[11px] text-emerald-400 font-bold mb-2.5 uppercase tracking-wider">
                                <span>Progress Eksekusi</span>
                                <span>{autoPilotProgress} / {autoPilotTarget} Video Sukses</span>
                            </div>
                            <div className="w-full bg-black/40 rounded-full h-4 border border-white/5 overflow-hidden relative shadow-inner p-0.5">
                                <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500 relative" style={{ width: `${(autoPilotProgress/autoPilotTarget)*100}%` }}>
                                    <div className="absolute inset-0 bg-white/20 w-full h-full" style={{ animation: 'pulse 2s infinite' }}></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* --- SEKSI 2: MANUAL OMON-OMON --- */}
                <div className={`bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-all relative ${isAutoPilot ? 'opacity-50 pointer-events-none' : ''}`}>
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"></div>
                    <div className="p-7 border-b border-white/5">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                            {/* Dropdown Motion */}
                            <select value={omonMotion} onChange={e=>setOmonMotion(e.target.value)} className="bg-black/40 border border-white/10 rounded-xl p-3.5 text-sm font-semibold text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 appearance-none shadow-inner">
                                <option value="Object Motion">Object Motion</option>
                                <option value="Text Effect Motion">Text Effect Motion</option>
                                <option value="Background Animation">Background Animation</option>
                                <option value="Outline Animation">Outline Animation</option>
                                <option value="Icon Motion">Icon Motion</option>
                                <option value="Logo Motion">Logo Motion</option>
                            </select>
                            
                            {/* Dropdown Bulan */}
                            <select value={omonMonth} onChange={e=>setOmonMonth(e.target.value)} className="bg-black/40 border border-white/10 rounded-xl p-3.5 text-sm font-semibold text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 appearance-none shadow-inner">
                                {["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"].map(m=><option key={m} value={m}>{m}</option>)}
                            </select>
                            
                            {/* Dropdown Kategori */}
                            <select value={omonCategory} onChange={e=>setOmonCategory(e.target.value)} className="bg-black/40 border border-white/10 rounded-xl p-3.5 text-sm font-semibold text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 appearance-none shadow-inner">
                                {["Marketing","Promotion","Education","Architecture","Industry","Fashion","Technology","Food","Drink","Company","Nature"].map(c=><option key={c} value={c}>{c}</option>)}
                            </select>

                            {/* Dropdown Jumlah Ide */}
                            <div className="flex items-center bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 shadow-inner">
                                <span className="text-[11px] font-bold text-slate-400 mr-2 whitespace-nowrap">Jumlah Ide:</span>
                                <select value={omonCount} onChange={e=>setOmonCount(Number(e.target.value))} className="bg-transparent border-none text-sm font-semibold text-slate-200 focus:outline-none w-full cursor-pointer">
                                    {[3, 5, 7, 10].map(n=><option key={n} value={n} className="bg-slate-900">{n} Ide</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="mt-5 flex gap-3 justify-end items-center">
                            {/* Tombol Tanda Seru Info Ide */}
                            <button 
                                onClick={() => setShowInfoModal(!showInfoModal)} 
                                className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 p-2.5 rounded-xl border border-indigo-500/20 transition-all flex items-center justify-center gap-1.5 text-xs font-bold"
                                title="Panduan Ide Adobe Stock"
                            >
                                <AlertCircleIcon /> Panduan Riset Ide
                            </button>
                            <button onClick={handleReset} className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 transition-all flex items-center gap-2 active:scale-[0.98]">
                                <RefreshIcon /> Reset Setelan
                            </button>
                            <button onClick={handleGenerateOmonPrompt} disabled={isGeneratingOmon} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl px-6 py-2.5 text-sm font-bold transition-all shadow-lg shadow-indigo-500/25 active:scale-[0.98] hover:scale-[1.02]">
                                {isGeneratingOmon ? "Meriset Ide..." : "Riset Ide Animasi"}
                            </button>
                        </div>
                    </div>

                    {/* Jendela Informasi Kriteria Ide Sukses (Toggle Card) */}
                    {showInfoModal && (
                        <div className="m-7 p-6 bg-indigo-950/20 border border-indigo-500/20 rounded-2xl text-xs leading-relaxed space-y-3 relative shadow-inner">
                            <button onClick={() => setShowInfoModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white font-bold">✕</button>
                            <h3 className="font-extrabold text-indigo-300 text-sm tracking-wide uppercase flex items-center gap-2"><SparklesIcon/> FORMULA EMAS IDE ADOBE STOCK</h3>
                            <ul className="list-disc pl-5 space-y-2 text-slate-300">
                                <li>
                                    <strong className="text-white">Mengapa Maksimal 3 Kata?</strong> 
                                    Menghindari prompt yang terlalu deskriptif dan rumit. AI akan menghasilkan grafis yang bersih, minimalis, dan geometris sempurna daripada bentuk abstrak yang bertabrakan.
                                </li>
                                <li>
                                    <strong className="text-white">Mengapa Objek Harus Umum & Familier?</strong> 
                                    Pencari microstock mencari objek sehari-hari untuk mendukung materi marketing mereka. Contoh: <code className="bg-black/40 px-1.5 py-0.5 rounded text-indigo-400 font-mono">Coffee in table</code>, <code className="bg-black/40 px-1.5 py-0.5 rounded text-indigo-400 font-mono">Handphone missedcall</code>, <code className="bg-black/40 px-1.5 py-0.5 rounded text-indigo-400 font-mono">Laptop monitor open</code>, atau <code className="bg-black/40 px-1.5 py-0.5 rounded text-indigo-400 font-mono">Delivery van driving</code>.
                                </li>
                                <li>
                                    <strong className="text-white">Konsistensi Parameter</strong>: 
                                    Gunakan korelasi yang masuk akal. Misal, jika Anda memilih kategori <code className="text-indigo-400 font-bold">Food</code> dengan tipe <code className="text-indigo-400 font-bold">Outline Motion</code>, ide idealnya adalah siluet cangkir kopi mengepul yang bergoyang anggun.
                                </li>
                            </ul>
                        </div>
                    )}

                    <div className="p-7 bg-black/10">
                        <textarea 
                            className="w-full bg-black/50 border border-white/10 rounded-2xl p-5 text-sm font-mono text-slate-200 resize-none focus:ring-1 focus:ring-purple-500/50 focus:border-purple-500/50 shadow-inner" 
                            rows={5} 
                            value={inputText} 
                            onChange={(e)=>setInputText(e.target.value)} 
                            placeholder="Tulis Ide secara manual, riset ide secara otomatis, atau unggah file notepad (.txt)..." 
                        />
                        <div className="flex flex-col sm:flex-row justify-between items-center mt-5 gap-4">
                            {/* Unggah File Notepad (.txt) */}
                            <div className="w-full sm:w-auto">
                                <input 
                                    type="file" 
                                    accept=".txt" 
                                    ref={fileInputRef} 
                                    onChange={handleFileUpload} 
                                    className="hidden" 
                                />
                                <button 
                                    onClick={() => fileInputRef.current && fileInputRef.current.click()} 
                                    className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/5 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                                >
                                    <UploadIcon /> Unggah File Notepad (.txt)
                                </button>
                            </div>
                            
                            <button onClick={handleGenerate} disabled={isGenerating || !inputText} className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-pink-500/25 active:scale-[0.98] hover:scale-[1.02]">
                                Mulai Render Berurutan
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- SEKSI 3: TERMINAL & DAFTAR ANTREAN --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 font-mono text-[11px] flex flex-col h-72 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-500/30 to-transparent"></div>
                        <div className="pb-3 border-b border-white/5 mb-3 text-slate-400 font-bold tracking-widest uppercase flex items-center gap-2">
                            <CodeIcon/> Terminal Log Sistem
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-1.5 scrollbar-thin pr-2">
                            {logs.map((log, i) => (
                                <div key={i} className={`p-2 rounded-lg bg-black/20 border border-white/5 ${log.type === 'error' ? 'text-rose-400' : log.type === 'success' ? 'text-emerald-400' : 'text-slate-300'}`}>
                                    <span className="text-slate-500 font-bold">[{log.time}]</span> {log.message}
                                    {log.suggestion && <div className="text-amber-400/90 text-[10px] mt-1.5 flex items-start gap-1.5 font-sans">💡 {log.suggestion}</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 flex flex-col h-72 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
                        <div className="pb-3 border-b border-white/5 mb-3 flex justify-between items-center text-slate-400 font-bold tracking-widest uppercase">
                            <span className="flex items-center gap-2"><ListPlusIcon/> Antrean Unduh</span>
                            {downloadQueue.length > 0 && (
                                <button 
                                    onClick={async () => {
                                        setIsBatchDownloading(true);
                                        const queue = [...downloadQueue];
                                        for (let i = 0; i < queue.length; i++) {
                                            await handleDownloadMp4(queue[i]);
                                            setDownloadQueue(prev => prev.filter(a => a.id !== queue[i].id));
                                            await sleep(1500);
                                        }
                                        setIsBatchDownloading(false);
                                    }} 
                                    disabled={isBatchDownloading}
                                    className="bg-blue-600 hover:bg-blue-500 text-white text-[10px] px-3 py-1.5 rounded-lg font-bold shadow-md transition-all active:scale-[0.95]"
                                >
                                    {isBatchDownloading ? "MENGUNDUH..." : "UNDUH SEMUA"}
                                </button>
                            )}
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin">
                            {downloadQueue.length === 0 ? (
                                <div className="h-full flex items-center justify-center text-slate-600 italic text-xs font-medium">Belum ada antrean...</div>
                            ) : (
                                downloadQueue.map((anim, idx) => (
                                    <div key={anim.id} className="bg-black/30 border border-white/5 p-3 rounded-xl flex justify-between items-center group hover:bg-black/40 transition-colors">
                                        <span className="text-xs truncate flex-1 font-medium text-slate-300">{idx+1}. {anim.prompt}</span>
                                        <button onClick={() => setDownloadQueue(prev => prev.filter(a => a.id !== anim.id))} className="text-rose-400/50 hover:text-rose-400 ml-3 p-1 transition-colors"><TrashIcon/></button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* --- SEKSI 4: PREVIEW GRID --- */}
                {animations.length > 0 && (
                    <div className="pt-4 border-t border-white/5">
                        <h2 className="text-sm font-bold mb-6 text-slate-300 flex items-center gap-2 tracking-wide"><SparklesIcon/> HASIL RENDER ANIMASI</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {animations.map(anim => (
                                <div key={anim.id} className="bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-2xl group transition-all hover:border-indigo-500/30 hover:shadow-indigo-500/10">
                                    <div className="bg-black/40 px-5 py-3 text-xs font-medium truncate text-slate-300 border-b border-white/5">{anim.prompt}</div>
                                    <div className="aspect-video relative bg-[#0a0a0a] border-b border-white/5">
                                        {anim.status === 'success' ? (
                                            <>
                                                <iframe srcDoc={`<!DOCTYPE html><html><head><style>body{margin:0;display:flex;justify-content:center;align-items:center;height:100vh;background:#0a0a0a;}svg{width:100%;height:100%;}${anim.css}</style></head><body>${anim.svg}</body></html>`} className="w-full h-full border-none pointer-events-none" />
                                                {recordingId === anim.id && <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center gap-2"><div className="w-8 h-8 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div><span className="text-purple-400 font-bold text-[11px] tracking-widest">{recordingProgress}% EKSKPOR</span></div>}
                                            </>
                                        ) : (
                                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0a0a0a]">
                                                {anim.status === 'loading' ? (
                                                    <><div className="w-6 h-6 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div><span className="text-[10px] font-bold text-indigo-400 tracking-widest">MEMPROSES...</span></>
                                                ) : anim.status === 'queued' ? (
                                                    <span className="text-[10px] font-bold text-slate-500 tracking-widest px-3 py-1 rounded-full border border-slate-700">MENGANTRE</span>
                                                ) : (
                                                    <span className="text-[10px] font-bold text-rose-500 text-center px-4 font-mono">GAGAL: {anim.errorMsg}</span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="p-3 grid grid-cols-4 gap-2 bg-slate-900/80">
                                        <button onClick={() => handleRetry(anim)} disabled={anim.status === 'loading' || anim.status === 'queued'} className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-[10px] py-2.5 rounded-xl font-bold disabled:opacity-30 transition-all border border-amber-500/20 flex items-center justify-center gap-1.5" title="Render Ulang"><RefreshIcon/> Ulang</button>
                                        <button onClick={() => handleDownloadMp4(anim)} disabled={anim.status !== 'success' || recordingId !== null} className="bg-white/5 hover:bg-white/10 text-[10px] py-2.5 rounded-xl text-slate-200 font-bold disabled:opacity-30 transition-all border border-white/5 flex items-center justify-center gap-1.5"><DownloadIcon/> MP4</button>
                                        <button onClick={() => { if(!downloadQueue.find(q=>q.id===anim.id)) setDownloadQueue([...downloadQueue, anim]); }} disabled={anim.status !== 'success' || recordingId !== null} className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-[10px] py-2.5 rounded-xl font-bold disabled:opacity-30 transition-all border border-emerald-500/20 flex items-center justify-center gap-1.5"><ListPlusIcon/> Antre</button>
                                        <button onClick={() => { setFullscreenItem(anim); setIsPlayingPreview(true); }} disabled={anim.status !== 'success'} className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-[10px] py-2.5 rounded-xl font-bold disabled:opacity-30 transition-all border border-indigo-500/20 flex items-center justify-center gap-1.5"><FullScreenIcon/> Zoom</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- MODAL DETAIL PREVIEW --- */}
                {fullscreenItem && (
                    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300">
                        <div className="w-full max-w-5xl bg-slate-900/80 border border-white/10 rounded-[2rem] overflow-hidden flex flex-col shadow-2xl shadow-black">
                            
                            <div className="bg-black/50 px-7 py-5 flex justify-between items-center border-b border-white/5 backdrop-blur-xl">
                                <div className="truncate flex-1 pr-4">
                                    <span className="text-[10px] text-indigo-400 font-black tracking-widest uppercase block mb-1">Preview Resolusi Tinggi</span>
                                    <h3 className="text-base font-bold text-slate-200 truncate">{fullscreenItem.prompt}</h3>
                                </div>
                                <button 
                                    onClick={() => { setFullscreenItem(null); setIsPlayingPreview(true); }}
                                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all duration-200 border border-white/5"
                                >
                                    <CloseIcon />
                                </button>
                            </div>

                            <div className="aspect-video w-full bg-[#050505] relative flex items-center justify-center">
                                <iframe 
                                    srcDoc={`<!DOCTYPE html><html><head><style>
                                        body { margin:0; display:flex; justify-content:center; align-items:center; height:100vh; background:#050505; overflow:hidden; }
                                        svg { width:100%; height:100%; }
                                        * { animation-play-state: ${isPlayingPreview ? 'running' : 'paused'} !important; }
                                        ${fullscreenItem.css}
                                    </style></head><body>${fullscreenItem.svg}</body></html>`} 
                                    className="w-full h-full border-none" 
                                />
                            </div>

                            <div className="bg-black/50 px-7 py-5 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-5 backdrop-blur-xl">
                                <div className="flex items-center gap-4">
                                    <button 
                                        onClick={() => setIsPlayingPreview(!isPlayingPreview)}
                                        className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 border ${isPlayingPreview ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'}`}
                                    >
                                        {isPlayingPreview ? (
                                            <>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                                                Jeda Animasi
                                            </>
                                        ) : (
                                            <>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                                                Putar Animasi
                                            </>
                                        )}
                                    </button>
                                    <div className="text-[11px] font-mono text-slate-400 bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 flex items-center gap-2">
                                        <CodeIcon/> <span className="text-indigo-400 font-bold">10 Detik</span> (60 FPS, 18 Mbps)
                                    </div>
                                </div>
                                <div className="flex gap-3 w-full sm:w-auto">
                                    <button 
                                        onClick={() => { handleDownloadMp4(fullscreenItem); setFullscreenItem(null); }}
                                        className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 px-6 rounded-xl text-xs transition-all duration-200 shadow-lg shadow-indigo-500/25 active:scale-[0.98] hover:scale-[1.02] flex items-center justify-center gap-2"
                                    >
                                        <DownloadIcon/> Unduh Kualitas Tinggi
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}
