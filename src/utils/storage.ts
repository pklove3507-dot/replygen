// STORAGE.TS UPDATE
export interface AppSettings {
    defaultLang: LangMode;
    defaultPlatform: Platform;
    defaultTone: Tone;
    defaultIntent: Intent;
    defaultStyle: ResponseStyle;
    autoGen: boolean;
}

export interface SavedReply {
    id: string;
    created_at: number;
    title: string;
    content: string;
    tags: { lang: string; tone: string; intent: string };
}

export interface HistoryItem {
    id: string;
    created_at: number;
    msg_preview: string;
    out_text: string;
    meta: { lang: string; tone: string; intent: string };
}

export interface InquiryItem {
    id: string;
    created_at: number;
    email: string; // NEW
    title: string;
    content: string;
    status: "sent" | "pending";
}

export type LangMode = "Auto" | "KO" | "EN" | "JA" | "ZH-CN";
export type Tone = "polite" | "friendly" | "firm" | "sales";
export type Platform = "general" | "coupang" | "naver" | "instagram" | "kakao" | "other";
export type ResponseStyle = "standard" | "detailed" | "concise";
export type Intent = "delay" | "refund_req" | "return_req" | "exchange_req" | "wrong_missing" | "damaged" | "out_of_stock" | "address_change" | "status_check" | "coupon_comp" | "product_inq" | "as_service";

const KEYS = {
    SETTINGS: "replygen_settings",
    SAVED: "replygen_saved",
    HISTORY: "replygen_history",
    INQUIRY: "replygen_inquiries"
};

export const storage = {
    // Settings
    getSettings: (): AppSettings | null => {
        if (typeof window === "undefined") return null;
        try {
            const s = localStorage.getItem(KEYS.SETTINGS);
            return s ? JSON.parse(s) : null;
        } catch (e) { return null; }
    },
    saveSettings: (settings: AppSettings) => {
        if (typeof window === "undefined") return;
        localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    },

    // Saved Replies
    getSavedReplies: (): SavedReply[] => {
        if (typeof window === "undefined") return [];
        try {
            const s = localStorage.getItem(KEYS.SAVED);
            return s ? JSON.parse(s) : [];
        } catch (e) { return []; }
    },
    saveReply: (reply: SavedReply): boolean => {
        if (typeof window === "undefined") return false;
        try {
            const list = storage.getSavedReplies();
            list.unshift(reply);
            localStorage.setItem(KEYS.SAVED, JSON.stringify(list));
            return true;
        } catch (e) { return false; }
    },
    deleteReply: (id: string) => {
        if (typeof window === "undefined") return;
        const list = storage.getSavedReplies().filter(i => i.id !== id);
        localStorage.setItem(KEYS.SAVED, JSON.stringify(list));
    },

    // History
    getHistory: (): HistoryItem[] => {
        if (typeof window === "undefined") return [];
        try {
            const s = localStorage.getItem(KEYS.HISTORY);
            return s ? JSON.parse(s) : [];
        } catch (e) { return []; }
    },
    addToHistory: (item: HistoryItem) => {
        if (typeof window === "undefined") return;
        try {
            const list = storage.getHistory();
            const newList = [item, ...list].slice(0, 50);
            localStorage.setItem(KEYS.HISTORY, JSON.stringify(newList));
        } catch (e) { }
    },
    deleteHistoryItem: (id: string) => {
        if (typeof window === "undefined") return;
        const list = storage.getHistory().filter(i => i.id !== id);
        localStorage.setItem(KEYS.HISTORY, JSON.stringify(list));
    },
    clearHistory: () => {
        if (typeof window === "undefined") return;
        localStorage.removeItem(KEYS.HISTORY);
    },

    // Inquiries
    saveInquiry: (item: InquiryItem) => {
        if (typeof window === "undefined") return;
        try {
            const s = localStorage.getItem(KEYS.INQUIRY);
            const list = s ? JSON.parse(s) : [];
            list.unshift(item);
            localStorage.setItem(KEYS.INQUIRY, JSON.stringify(list));
        } catch (e) { }
    }
};
