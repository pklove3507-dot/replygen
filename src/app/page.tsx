"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import StitchShell from "../components/StitchShell";
import { storage, AppSettings, SavedReply, HistoryItem, LangMode, Tone, Platform, Intent, InquiryItem, ResponseStyle } from "../utils/storage";
import { Random } from "../utils/random";
import { STANDARD_POOL, EMOTIONAL_POOL } from "../data/responsePools";
import { v4 as uuidv4 } from 'uuid';

// CHEKLISTS (Preserved & Now Exported for usage if needed, but we pass it as prop)
const checklists: Record<string, Record<Intent, string[]>> = {
    ko: {
        delay: ["배송 흐름 및 현재 위치 조회", "택배사 공지사항(지연 이슈) 확인", "고객 안내 전 도착 예정일 재검토 (확정 금지)"],
        refund_req: ["반품 사유/귀책 사유 확인", "상품 상태(개봉/파손) 확인 필요성 안내", "환불 규정 및 소요 기간(영업일) 안내"],
        exchange_req: ["교환 사유(단순변심/불량) 확인", "대체 상품 재고 실시간 조회", "맞교환/회수 절차 안내"],
        return_req: ["반품 기간(7일) 준수 여부 확인", "회수지 주소 및 연락처 재확인", "택배사 수거 예약 접수 (또는 접수 방법 안내)"],
        wrong_missing: ["수령 상품 사진 요청 (오배송 확인)", "포장 CCTV/출고 내역 대조", "누락분 긴급 발송 또는 맞교환 접수"],
        damaged: ["파손 부위 사진 확보 (클레임용)", "겉박스 상태 확인 요청", "새 상품 선출고 가능 여부 확인"],
        out_of_stock: ["정확한 재입고 일정 확인", "대체 상품(유사 모델) 제안 준비", "즉시 취소/환불 절차 안내"],
        address_change: ["현재 배송 단계(출고전/배송중) 확인", "송장 출력 여부 확인", "변경 불가능 시 사후 조치 안내"],
        status_check: ["택배사 송장번호 조회", "배달 기사님 연락처 확인", "도착 예정 시간(오차 범위 포함) 안내"],
        coupon_comp: ["지급 가능한 쿠폰/적립금 확인", "발급 조건 및 유효기간 확인", "보상 규정 준수 여부 체크"],
        product_inq: ["상품 상세 스펙(사이즈/재질) 확인", "실시간 재고 현황 조회", "구매 후기 및 평점 참고 정보 제공"],
        as_service: ["구매 이력 및 보증 기간(Warranty) 조회", "A/S 접수 방법/센터 위치 안내", "유상/무상 수리 기준 사전 고지"]
    },
    en: {
        delay: ["Check current tracking status", "Verify carrier delay notices", "Estimate ETA (with buffer)"],
        refund_req: ["Verify reason for return", "Check item condition policy", "Explain refund timeline (business days)"],
        exchange_req: ["Confirm reason (defect/preference)", "Check replacement stock", "Initiate exchange process"],
        return_req: ["Check return window (e.g. 7 days)", "Verify pickup address", "Book carrier pickup"],
        wrong_missing: ["Request photo of received item", "Check packing logs/CCTV", "Arrange reshipment or swap"],
        damaged: ["Request photo of damage", "Check box condition", "Initiate replacement/claim"],
        out_of_stock: ["Check restock date", "Prepare alternatives", "Offer immediate refund/cancel"],
        address_change: ["Check fulfillment status", "Verify label printing", "Explain limitations if shipped"],
        status_check: ["Track via carrier API", "Find driver contact", "Provide estimated delivery window"],
        coupon_comp: ["Check user eligibility", "Verify validity terms", "Follow compensation policy"],
        product_inq: ["Verify product specs", "Check live inventory", "Provide sizing/material details"],
        as_service: ["Check purchase date/Warranty", "Provide repair center info", "Explain paid/free repair scope"]
    }
} as any;

function detectLang(text: string): LangMode {
    const t = text.trim();
    if (!t) return "EN";
    if (/[가-힣]/.test(t)) return "KO";
    if (/[ぁ-んァ-ン]/.test(t)) return "JA";
    if (/[\u4e00-\u9fa5]/.test(t)) return "ZH-CN";
    return "EN";
}

function detectIntent(text: string): Intent {
    const t = text.toLowerCase();
    if (/환불|refund|退款|返金/.test(t)) return "refund_req";
    if (/반품|return|退货|返品/.test(t)) return "return_req";
    if (/교환|exchange|换货/.test(t)) return "exchange_req";
    if (/파손|깨졌|부서|damaged|broken|defect|破损|坏了|破損|壊れ/.test(t)) return "damaged";
    if (/오배송|누락|안 왔|빠졌|wrong item|missing|incorrect|发错|少发|误配送|不足/.test(t)) return "wrong_missing";
    if (/지연|늦|안 와|안 오|delayed|late|still waiting|迟|届かない|遅延/.test(t)) return "delay";
    if (/주소|배송지|address|shipping|地址|住所/.test(t) && /변경|바꾸|change|update|修改/.test(t)) return "address_change";
    if (/품절|재고|stock|sold out|out of stock|缺货|在庫/.test(t)) return "out_of_stock";
    if (/쿠폰|적립금|포인트|보상|coupon|points|reward|优惠券|クーポン/.test(t)) return "coupon_comp";
    if (/수리|고장|as|repair|warranty|维修|修理/.test(t)) return "as_service";
    if (/어디|위치|조회|where|track|status|location|物流|哪里|追跡/.test(t)) return "status_check";
    if (/사이즈|크기|재질|size|material|detail|尺寸|サイズ/.test(t)) return "product_inq";
    return "delay";
}

export default function Page() {
    const [activeView, setActiveView] = useState<"generator" | "saved" | "settings" | "history">("generator");

    const [settings, setSettings] = useState<AppSettings>({
        defaultLang: "Auto",
        defaultPlatform: "coupang",
        defaultTone: "polite",
        defaultIntent: "delay",
        defaultStyle: "standard",
        autoGen: false,
    });

    const [lang, setLang] = useState<LangMode>("Auto");
    const [tone, setTone] = useState<Tone>("polite");
    const [platform, setPlatform] = useState<Platform>("coupang");
    const [intent, setIntent] = useState<Intent>("delay");

    const [msg, setMsg] = useState("");
    const [orderNum, setOrderNum] = useState("");
    const [productName, setProductName] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [trackingNum, setTrackingNum] = useState("");

    const [outA, setOutA] = useState("");
    const [outB, setOutB] = useState("");
    const [isLoadingA, setIsLoadingA] = useState(false);
    const [isLoadingB, setIsLoadingB] = useState(false);
    const [isLoadingGlobal, setIsLoadingGlobal] = useState(false);

    const [savedList, setSavedList] = useState<SavedReply[]>([]);
    const [historyList, setHistoryList] = useState<HistoryItem[]>([]);

    const [seedA, setSeedA] = useState(0);
    const [seedB, setSeedB] = useState(0);

    useEffect(() => {
        const loadedSettings = storage.getSettings();
        if (loadedSettings) {
            setSettings(loadedSettings);
            setLang(loadedSettings.defaultLang || "Auto");
            setPlatform(loadedSettings.defaultPlatform || "coupang");
            setTone(loadedSettings.defaultTone || "polite");
            setIntent(loadedSettings.defaultIntent || "delay");
            if (!loadedSettings.defaultStyle) loadedSettings.defaultStyle = "standard";
        } else {
            setPlatform("coupang");
        }

        setSavedList(storage.getSavedReplies());
        setHistoryList(storage.getHistory());
    }, []);

    const effectiveLang = useMemo(() => {
        return (lang === "Auto" ? detectLang(msg) : lang) || "EN";
    }, [lang, msg]);

    const activeChecklist = useMemo(() => {
        const lKey = effectiveLang === "KO" ? "ko" : "en";
        return checklists[lKey]?.[intent] || checklists[lKey]?.['delay'] || [];
    }, [effectiveLang, intent]);

    useEffect(() => {
        if (!msg?.trim()) return;
        const detected = detectIntent(msg);
        if (detected !== intent) setIntent(detected || "delay");
    }, [msg, intent]);

    const applySafetyFilter = (text: string, lang: string) => {
        if (lang !== "KO") return text; // Currently only applying to Korean as requested

        // Liability & Promise Mitigation Rules
        let safe = text;
        safe = safe.replace(/내일 도착합니다/g, "내일 도착 예정입니다");
        safe = safe.replace(/오늘 도착합니다/g, "오늘 도착 예정입니다");
        safe = safe.replace(/확실히 처리하겠습니다/g, "꼼꼼히 확인 후 처리 도와드리겠습니다");
        safe = safe.replace(/무조건/g, "가능한 한");
        safe = safe.replace(/100% 보장/g, "최대 한도 내에서 보장");
        safe = safe.replace(/약속드립니다/g, "약속드릴 수 있도록 최선을 다하겠습니다");
        safe = safe.replace(/즉시 환불해드립니다/g, "절차에 따라 신속히 환불 도와드리겠습니다");
        safe = safe.replace(/바로 해결됩니다/g, "빠르게 해결될 수 있도록 조치하겠습니다");
        safe = safe.replace(/책임지고/g, "성심성의껏");

        return safe;
    };

    const generateText = useCallback((mode: "standard" | "tone", seed: number) => {
        const rng = new Random(seed);
        const lKey = effectiveLang === "KO" ? "KO" : "EN";
        const i = intent || "delay";

        const POOL = mode === "standard" ? STANDARD_POOL : EMOTIONAL_POOL;
        if (!POOL) return "Error: Pool not found";

        const getList = (cat: any, specificIntent: Intent, defaultIntent: string = "default"): string[] => {
            if (!cat) return [];
            const byIntent = cat?.[specificIntent] || cat?.[defaultIntent];
            return byIntent?.[lKey] || byIntent?.["EN"] || [];
        };

        const poolA = POOL?.A?.[lKey] || POOL?.A?.EN || [];
        const poolB = getList(POOL?.B, i);
        const poolC = getList(POOL?.C, i);
        const poolD = getList(POOL?.D, i);
        const poolE = getList(POOL?.E, i);
        const poolF = POOL?.F?.[lKey] || POOL?.F?.EN || [];

        let selA = rng.pick<string>(poolA as string[]);
        let selB = rng.pick<string>(poolB);
        let selC = rng.pick<string>(poolC);
        let selD = rng.pick<string>(poolD);
        let selE = rng.pick<string>(poolE);
        let selF = rng.pick<string>(poolF as string[]);

        selA = selA || ""; selB = selB || ""; selC = selC || "";
        selD = selD || ""; selE = selE || ""; selF = selF || "";

        let finalRaw = "";
        if (mode === "standard") {
            finalRaw = format(lKey, [selA, selB, selC, selE, selF], productName, customerName, trackingNum, orderNum);
        } else {
            if (tone === "friendly" && lKey === "KO") {
                if (!selA.includes("😍")) selA += " 🥰";
                selF = "오늘하루도 파이팅하세요! 💪 " + selF;
            }
            if (tone === "sales" && lKey === "KO") {
                selF += "\n(잠깐! 스토어 알림받기 하시면 5% 할인 쿠폰이 쏙!)";
            }
            finalRaw = format(lKey, [selA, selB, selC, selD, selE, selF], productName, customerName, trackingNum, orderNum);
        }

        return applySafetyFilter(finalRaw, lKey);

    }, [effectiveLang, intent, tone, productName, customerName, trackingNum, orderNum]);

    const format = (lang: string, parts: string[], prod: string, cust: string, track: string, ord: string) => {
        let body = parts.filter(p => p).join("\n\n");
        if (prod) body = body.replace(/상품/g, prod).replace(/product/gi, prod);

        let header = "";
        if (cust) header += `${cust}${lang === "KO" ? "님" : ""}, `;
        if (ord) header += `[${lang === "KO" ? "주문번호" : "Order"}: ${ord}] `;
        if (track) header += `(${lang === "KO" ? "송장" : "Track"}: ${track})`;

        return (header ? header + "\n\n" : "") + body;
    };

    const activeGen = (mode: "A" | "B" | "BOTH") => {
        const newSeedA = Math.floor(Math.random() * 1000000);
        const newSeedB = Math.floor(Math.random() * 1000000) + 7;

        if (mode === "A" || mode === "BOTH") {
            setIsLoadingA(true);
            setSeedA(newSeedA);
            setTimeout(() => {
                setOutA(generateText("standard", newSeedA));
                setIsLoadingA(false);
            }, 500);
        }
        if (mode === "B" || mode === "BOTH") {
            setIsLoadingB(true);
            setSeedB(newSeedB);
            setTimeout(() => {
                setOutB(generateText("tone", newSeedB));
                setIsLoadingB(false);
            }, 600);
        }

        if (mode === "BOTH") setIsLoadingGlobal(true);
        setTimeout(() => setIsLoadingGlobal(false), 600);

        if (mode === "BOTH") {
            storage.addToHistory({
                id: uuidv4(),
                created_at: Date.now(),
                msg_preview: msg.substring(0, 30),
                out_text: "Generated Pairs",
                meta: { lang: effectiveLang, tone, intent }
            });
            setHistoryList(storage.getHistory());
        }
    }

    return (
        <StitchShell
            activeView={activeView}
            setActiveView={(v) => setActiveView(v as any)}

            lang={lang}
            tone={tone}
            intent={intent}
            platform={platform}

            setLang={(v: any) => setLang(v)}
            setTone={(v: any) => setTone(v)}
            setIntent={(v: any) => setIntent(v)}
            setPlatform={(v: any) => setPlatform(v)}

            inputText={msg}
            setInputText={setMsg}

            outA={outA}
            outB={outB}
            isLoadingGlobal={isLoadingGlobal}
            isLoadingA={isLoadingA}
            isLoadingB={isLoadingB}

            historyList={historyList}
            savedList={savedList}
            currentSettings={settings}
            checklist={activeChecklist} // NEW: Passing checklist to shell

            onGenerate={(mode) => activeGen(mode || "BOTH")}
            onCopy={(txt) => {
                navigator.clipboard.writeText(txt);
            }}
            onSaveReply={(text, type) => {
                const success = storage.saveReply({
                    id: uuidv4(),
                    created_at: Date.now(),
                    title: type,
                    content: text,
                    tags: { lang: effectiveLang, tone, intent }
                });
                if (success) {
                    storage.addToHistory({
                        id: uuidv4(),
                        created_at: Date.now(),
                        msg_preview: `SAVED: ${type}`,
                        out_text: text,
                        meta: { lang: effectiveLang, tone, intent }
                    });
                    setHistoryList(storage.getHistory());
                    setSavedList(storage.getSavedReplies());
                    return true;
                } else {
                    return false;
                }
            }}
            onDeleteSaved={(id) => {
                storage.deleteReply(id);
                setSavedList(storage.getSavedReplies());
            }}
            onDeleteHistoryItem={(id: string) => {
                storage.deleteHistoryItem(id);
                setHistoryList(storage.getHistory());
            }}
            onClearHistory={() => {
                storage.clearHistory();
                setHistoryList([]);
            }}
            onSaveSettings={(newSettings: AppSettings) => {
                storage.saveSettings(newSettings);
                setSettings(newSettings);
                alert("설정이 저장되었습니다. 다음 방문 시 적용됩니다.");
            }}
            onSendInquiry={(email, title, content) => {
                storage.saveInquiry({
                    id: uuidv4(),
                    created_at: Date.now(),
                    email,
                    title,
                    content,
                    status: "sent"
                });
                return true;
            }}

            orderNum={orderNum}
            setOrderNum={setOrderNum}
            productName={productName}
            setProductName={setProductName}
            customerName={customerName}
            setCustomerName={setCustomerName}
            trackingNum={trackingNum}
            setTrackingNum={setTrackingNum}
        />
    );
}
