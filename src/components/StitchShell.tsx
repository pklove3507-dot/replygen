"use client";

import React, { useState, useEffect } from 'react';
import { AppSettings } from '../utils/storage';

interface StitchShellProps {
    inputText: string;
    setInputText: (text: string) => void;
    lang: string;
    setLang: (lang: string) => void;
    tone: string;
    setTone: (tone: string) => void;
    intent: string;
    setIntent: (intent: string) => void;
    platform: string;
    setPlatform: (platform: string) => void;

    orderNum: string;
    setOrderNum: (v: string) => void;
    productName: string;
    setProductName: (v: string) => void;
    customerName: string;
    setCustomerName: (v: string) => void;
    trackingNum: string;
    setTrackingNum: (v: string) => void;

    outA: string;
    outB: string;

    isLoadingGlobal: boolean;
    isLoadingA?: boolean;
    isLoadingB?: boolean;

    activeView: string;
    setActiveView: (view: string) => void;

    historyList: any[];
    savedList: any[];
    currentSettings: AppSettings;
    checklist?: string[]; // Received from page.tsx

    onGenerate: (mode?: "A" | "B" | "BOTH") => void;
    onCopy: (text: string) => void;
    onSaveReply: (text: string, tags: string) => boolean;
    onDeleteSaved: (id: string) => void;
    onDeleteHistoryItem: (id: string) => void;
    onClearHistory: () => void;
    onSaveSettings: (settings: AppSettings) => void;
    onSendInquiry: (email: string, title: string, content: string) => boolean;

    [key: string]: any;
}

const INTENT_OPTIONS = [
    { value: 'delay', label: '배송 지연 (Delay)' },
    { value: 'refund_req', label: '환불 요청 (Refund)' },
    { value: 'return_req', label: '반품 요청 (Return)' },
    { value: 'exchange_req', label: '교환 요청 (Exchange)' },
    { value: 'wrong_missing', label: '오배송/누락 (Wrong)' },
    { value: 'damaged', label: '파손/불량 (Damaged)' },
    { value: 'out_of_stock', label: '재고 품절 (Stock)' },
    { value: 'address_change', label: '주소 변경 (Address)' },
    { value: 'status_check', label: '배송 조회 (Status)' },
    { value: 'coupon_comp', label: '쿠폰/보상 (Coupon)' },
    { value: 'product_inq', label: '상품 문의 (Product)' },
    { value: 'as_service', label: 'A/S 문의 (Service)' },
];

const PLATFORM_OPTIONS = [
    { value: 'general', label: 'General (기타)' },
    { value: 'coupang', label: 'Coupang (쿠팡)' },
    { value: 'naver', label: 'Naver (네이버)' },
    { value: 'instagram', label: 'Instagram (인스타그램)' },
    { value: 'kakao', label: 'KakaoTalk (카카오톡)' },
];

const menuItems = [
    { id: 'generator', icon: 'auto_awesome', label: 'GENERATE' },
    { id: 'history', icon: 'history', label: 'HISTORY' },
    { id: 'saved', icon: 'bookmark', label: 'SAVED' },
    { id: 'settings', icon: 'settings', label: 'SETTINGS' },
];

// SKELETON LOADER COMPONENT
const SkeletonLoader = () => (
    <div className="animate-pulse space-y-3 p-1">
        <div className="h-4 bg-slate-100 rounded w-3/4"></div>
        <div className="h-4 bg-slate-100 rounded w-full"></div>
        <div className="h-4 bg-slate-100 rounded w-5/6"></div>
        <div className="h-4 bg-slate-100 rounded w-2/3"></div>
    </div>
);

export default function StitchShell(props: StitchShellProps) {
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [formSettings, setFormSettings] = useState<AppSettings>({ ...props.currentSettings });

    // Modal State
    const [isInquiryOpen, setIsInquiryOpen] = useState(false);
    const [inquiryEmail, setInquiryEmail] = useState("");
    const [inquiryTitle, setInquiryTitle] = useState("");
    const [inquiryContent, setInquiryContent] = useState("");
    const [isSendingInquiry, setIsSendingInquiry] = useState(false);

    useEffect(() => {
        if (props.currentSettings) setFormSettings({ ...props.currentSettings });
    }, [props.currentSettings]);

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 1200);
    };

    const handleCopy = (text: string) => {
        if (!text) return;
        props.onCopy(text);
        showToast("진심이 복사되었습니다! ❤️");
    };

    const handleSaveReply = (text: string, tags: string) => {
        if (!text) return;
        const success = props.onSaveReply(text, tags);
        if (success) {
            showToast("답변이 저장되었습니다! 💾");
        } else {
            showToast("저장 실패 (저장 공간 부족)");
        }
    };

    const handleSendInquiry = () => {
        if (!inquiryEmail.trim() || !inquiryTitle.trim() || !inquiryContent.trim()) {
            alert("이메일, 제목, 내용을 모두 입력해주세요.");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(inquiryEmail)) {
            alert("올바른 이메일 주소를 입력해주세요.");
            return;
        }

        setIsSendingInquiry(true);
        setTimeout(() => {
            const success = props.onSendInquiry(inquiryEmail, inquiryTitle, inquiryContent);
            setIsSendingInquiry(false);
            if (success) {
                setIsInquiryOpen(false);
                setInquiryEmail("");
                setInquiryTitle("");
                setInquiryContent("");
                showToast("Inquiry Sent Successfully! 🚀");
            } else {
                alert("Failed to send inquiry. Please try again.");
            }
        }, 1200);
    };

    const renderContent = () => {
        if (props.activeView === 'history') {
            return (
                <div className="space-y-6 animate-fadeIn">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-slate-700 tracking-tight">Recent Generations</h2>
                        <button onClick={props.onClearHistory} className="px-4 py-2 bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-600 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 border border-slate-200 hover:border-red-200">
                            <span className="material-symbols-outlined text-sm">delete_sweep</span>
                            Clear All
                        </button>
                    </div>
                    {props.historyList && props.historyList.length > 0 ? (
                        <div className="grid gap-4">
                            {props.historyList.map((item: any) => (
                                <div key={item.id} className="bg-white rounded-xl p-5 border border-slate-100 flex justify-between items-start shadow-sm group hover:shadow-md transition-all relative overflow-hidden">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-100 group-hover:bg-blue-500 transition-colors"></div>
                                    <div className="flex-1 pl-3">
                                        <div className="flex gap-2 items-center mb-2">
                                            <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${item.msg_preview.startsWith("SAVED:") ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                                                {item.msg_preview.startsWith("SAVED:") ? "SAVED" : "LOG"}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{new Date(item.created_at).toLocaleString()}</span>
                                        </div>
                                        <p className="text-sm font-medium text-slate-700 line-clamp-2 leading-relaxed">{item.out_text}</p>
                                    </div>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); props.onDeleteHistoryItem(item.id); }}
                                        className="text-slate-300 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 ml-2"
                                        title="Delete Log"
                                    >
                                        <span className="material-symbols-outlined text-[18px]">delete</span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 text-slate-400">
                            <span className="material-symbols-outlined text-4xl mb-3 opacity-20">history_toggle_off</span>
                            <p className="text-sm font-medium">히스토리가 비어있습니다.</p>
                        </div>
                    )}
                </div>
            );
        }

        if (props.activeView === 'saved') {
            return (
                <div className="space-y-6 animate-fadeIn">
                    <h2 className="text-xl font-bold text-slate-700 mb-4 tracking-tight">Saved Replies</h2>
                    {props.savedList && props.savedList.length > 0 ? (
                        <div className="grid gap-4">
                            {props.savedList.map((item: any) => (
                                <div key={item.id} className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all group relative">
                                    <div className="flex justify-between items-start mb-4 border-b border-slate-50 pb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 bg-blue-500 rounded-full ring-2 ring-blue-100"></div>
                                            <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{item.title}</span>
                                        </div>
                                        <button onClick={() => props.onDeleteSaved(item.id)} className="text-slate-300 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded-lg">
                                            <span className="material-symbols-outlined text-[20px]">delete</span>
                                        </button>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-relaxed mb-5 whitespace-pre-wrap">{item.content}</p>
                                    <button onClick={() => handleCopy(item.content)} className="w-full py-2.5 bg-slate-50 text-slate-600 text-xs font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2 border border-slate-100 hover:border-blue-600">
                                        <span className="material-symbols-outlined text-sm">content_copy</span>
                                        Copy to Clipboard
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 text-slate-400">
                            <span className="material-symbols-outlined text-4xl mb-3 opacity-20">bookmarks</span>
                            <p className="text-sm font-medium">저장된 답변이 없습니다.</p>
                        </div>
                    )}
                </div>
            );
        }

        if (props.activeView === 'settings') {
            return (
                <div className="space-y-8 animate-fadeIn">
                    <h2 className="text-xl font-bold text-slate-700 tracking-tight">Global Preferences</h2>
                    <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm space-y-8">
                        <div className="space-y-6">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3">Default Startup Configuration</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <SelectField label="Default Language (기본 언어)">
                                    <select
                                        value={formSettings.defaultLang}
                                        onChange={(e) => setFormSettings({ ...formSettings, defaultLang: e.target.value as any })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                    >
                                        <option value="Auto">Auto Detect (자동 감지)</option>
                                        <option value="KO">Korean (한국어)</option>
                                        <option value="EN">English (영어)</option>
                                        <option value="JA">Japanese (일본어)</option>
                                        <option value="ZH-CN">Chinese (중국어 간체)</option>
                                    </select>
                                </SelectField>
                                <SelectField label="Default Platform (기본 플랫폼)">
                                    <select
                                        value={formSettings.defaultPlatform}
                                        onChange={(e) => setFormSettings({ ...formSettings, defaultPlatform: e.target.value as any })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                    >
                                        {PLATFORM_OPTIONS.map(o => (
                                            <option key={o.value} value={o.value}>{o.label}</option>
                                        ))}
                                    </select>
                                </SelectField>
                                <SelectField label="Default Tone (기본 톤)">
                                    <select
                                        value={formSettings.defaultTone}
                                        onChange={(e) => setFormSettings({ ...formSettings, defaultTone: e.target.value as any })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                    >
                                        <option value="polite">Polite (정중하게)</option>
                                        <option value="friendly">Friendly (친근하게)</option>
                                        <option value="firm">Firm (단호하게)</option>
                                        <option value="sales">Sales (판매유도)</option>
                                    </select>
                                </SelectField>
                                <SelectField label="Response Style (답변 스타일)">
                                    <select
                                        value={formSettings.defaultStyle || "standard"}
                                        onChange={(e) => setFormSettings({ ...formSettings, defaultStyle: e.target.value as any })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                    >
                                        <option value="standard">Standard (기본)</option>
                                        <option value="detailed">Detailed (상세하게)</option>
                                        <option value="concise">Concise (간결하게)</option>
                                    </select>
                                </SelectField>
                            </div>
                        </div>
                        <div className="pt-6 border-t border-slate-100 flex justify-end">
                            <button
                                onClick={() => props.onSaveSettings(formSettings)}
                                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:-translate-y-0.5 transition-all text-sm"
                            >
                                SAVE SETTINGS (설정 저장)
                            </button>
                        </div>
                    </div>

                    {/* Contact Support Section */}
                    <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                            <div className="p-2 bg-blue-50 rounded-lg">
                                <span className="material-symbols-outlined text-blue-600">support_agent</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-700">Contact Support</h3>
                        </div>
                        <div className="space-y-4">
                            <p className="text-sm font-medium text-slate-600">
                                시스템 이용 중 불편한 점은 <span className="text-blue-600 font-bold">pklove29@naver.com</span>으로 문의해 주세요.
                            </p>
                            <button
                                onClick={() => setIsInquiryOpen(true)}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 hover:border-blue-300 transition-all text-sm shadow-sm"
                            >
                                <span className="material-symbols-outlined text-lg">edit_note</span>
                                Write Inquiry
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        // GENERATOR VIEW
        return (
            <div className="space-y-6 animate-fadeIn">
                {/* 1. Controls Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <SelectField label="언어 (Language)">
                        <select
                            value={props.lang}
                            onChange={(e) => props.setLang(e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer hover:border-blue-400 transition-all outline-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[right_1rem_center] bg-no-repeat pr-10 shadow-sm"
                        >
                            <option value="Auto">Auto Detect (자동 감지)</option>
                            <option value="KO">Korean (한국어)</option>
                            <option value="EN">English (영어)</option>
                            <option value="JA">Japanese (일본어)</option>
                            <option value="ZH-CN">Chinese (중국어 간체)</option>
                        </select>
                    </SelectField>

                    <SelectField label="톤 (Tone)">
                        <select
                            value={props.tone}
                            onChange={(e) => props.setTone(e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-purple-500 appearance-none cursor-pointer hover:border-purple-400 transition-all outline-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[right_1rem_center] bg-no-repeat pr-10 shadow-sm"
                        >
                            <option value="polite">Polite (정중하게)</option>
                            <option value="friendly">Friendly (친근하게)</option>
                            <option value="firm">Firm (단호하게)</option>
                            <option value="sales">Sales (판매유도)</option>
                        </select>
                    </SelectField>

                    <SelectField label="문의 유형 (Intent)">
                        <select
                            value={props.intent}
                            onChange={(e) => props.setIntent(e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer hover:border-indigo-400 transition-all outline-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[right_1rem_center] bg-no-repeat pr-10 shadow-sm"
                        >
                            {INTENT_OPTIONS.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </SelectField>

                    <SelectField label="플랫폼 (Platform)">
                        <select
                            value={props.platform}
                            onChange={(e) => props.setPlatform(e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer hover:border-indigo-400 transition-all outline-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[right_1rem_center] bg-no-repeat pr-10 shadow-sm"
                        >
                            {PLATFORM_OPTIONS.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </SelectField>
                </div>

                {/* 2. Main Input & Checklist */}
                <div className="flex flex-col gap-4">
                    {/* COMPACT CHECKLIST BOX (New Requirement) */}
                    {props.checklist && props.checklist.length > 0 && (
                        <div className="bg-[#FFFDF5] border border-amber-100 rounded-xl p-4 animate-fadeIn">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-2 flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm">lightbulb</span>
                                Check Points
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                                {props.checklist.map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                                        <span className="text-amber-400 mt-0.5">•</span>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="relative group">
                        <textarea
                            className="w-full h-40 p-5 bg-white border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-700 placeholder-slate-300 text-sm leading-relaxed shadow-sm transition-all"
                            placeholder="고객의 문의 내용을 여기에 붙여넣으세요..."
                            value={props.inputText}
                            onChange={(e) => props.setInputText(e.target.value)}
                        />
                        <div className="absolute bottom-4 right-4 text-xs font-bold text-slate-300 pointer-events-none">
                            {props.inputText.length} chars
                        </div>
                    </div>
                </div>

                {/* 3. Detail Fields */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <InputField
                        label="고객명 (Customer)"
                        placeholder="홍길동"
                        value={props.customerName}
                        onChange={props.setCustomerName}
                    />
                    <InputField
                        label="상품명 (Product)"
                        placeholder="울트라 패딩"
                        value={props.productName}
                        onChange={props.setProductName}
                    />
                    <InputField
                        label="주문번호 (Order #)"
                        placeholder="20240203001"
                        value={props.orderNum}
                        onChange={props.setOrderNum}
                    />
                    <InputField
                        label="송장번호 (Tracking #)"
                        placeholder="1234567890"
                        value={props.trackingNum}
                        onChange={props.setTrackingNum}
                    />
                </div>

                {/* 4. Main Action Button */}
                <button
                    onClick={() => props.onGenerate("BOTH")}
                    disabled={props.isLoadingGlobal || !props.inputText.trim()}
                    className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-500/20 transform transition-all duration-200 flex items-center justify-center gap-2
                        ${props.isLoadingGlobal || !props.inputText.trim()
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-blue-500/40 hover:-translate-y-0.5 active:scale-[0.98]"}`}
                >
                    {props.isLoadingGlobal ? (
                        <span className="material-symbols-outlined text-[20px] animate-spin">refresh</span>
                    ) : (
                        <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                    )}
                    답변 생성하기 (무제한)
                </button>
            </div>
        );
    };

    return (
        <div className="min-h-screen w-full text-slate-800 p-4 md:p-6 lg:p-8 flex items-center justify-center relative font-sans selection:bg-blue-100">

            {toastMessage && (
                <div className="absolute top-10 left-1/2 transform -translate-x-1/2 z-50 animate-bounceIn">
                    <div className="bg-slate-800 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3">
                        <span className="material-symbols-outlined text-green-400">check_circle</span>
                        <span className="font-bold text-sm tracking-wide">{toastMessage}</span>
                    </div>
                </div>
            )}

            {isInquiryOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsInquiryOpen(false)}></div>
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fadeIn border border-slate-100">
                        <button
                            onClick={() => setIsInquiryOpen(false)}
                            className="absolute top-6 right-6 text-slate-300 hover:text-slate-600 transition-colors"
                        >
                            <span className="material-symbols-outlined text-2xl">close</span>
                        </button>

                        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                <span className="material-symbols-outlined text-blue-600">edit_note</span>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">Support Inquiry</h3>
                                <p className="text-xs font-medium text-slate-500">To: pklove29@naver.com</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">YOUR EMAIL (답변받을 이메일)</label>
                                <input
                                    type="email"
                                    value={inquiryEmail}
                                    onChange={(e) => setInquiryEmail(e.target.value)}
                                    placeholder="your-email@example.com"
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Subject (Title)</label>
                                <input
                                    type="text"
                                    value={inquiryTitle}
                                    onChange={(e) => setInquiryTitle(e.target.value)}
                                    placeholder="문의 제목을 입력하세요."
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Message (Content)</label>
                                <textarea
                                    value={inquiryContent}
                                    onChange={(e) => setInquiryContent(e.target.value)}
                                    placeholder="상세한 문의 내용을 입력하세요..."
                                    className="w-full h-32 px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm leading-relaxed text-slate-700 resize-none focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                />
                            </div>

                            <button
                                onClick={handleSendInquiry}
                                disabled={isSendingInquiry}
                                className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 transition-all transform
                                    ${isSendingInquiry
                                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                                        : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/30 hover:-translate-y-0.5"}`}
                            >
                                {isSendingInquiry ? (
                                    <>
                                        <span className="material-symbols-outlined animate-spin">refresh</span>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined">send</span>
                                        Submit Inquiry
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* LEFT MAIN PANEL */}
                <div className="lg:col-span-8 bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl ring-1 ring-white/50 border border-white/60 overflow-hidden flex flex-col relative transition-all min-h-[800px]">
                    <div className="h-20 border-b border-white/50 flex items-center px-8 justify-between bg-white/40">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">R</div>
                            <div>
                                <h1 className="font-bold text-xl tracking-tight text-slate-800 flex items-center gap-2">
                                    ReplyGen
                                    <span className="text-[9px] font-black text-white bg-slate-900 px-1.5 py-0.5 rounded shadow-sm">BIZ</span>
                                </h1>
                            </div>
                        </div>
                        <div className="flex bg-slate-100/50 p-1 rounded-xl">
                            {menuItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => props.setActiveView(item.id)}
                                    className={`px-4 py-2 rounded-lg transition-all duration-200 font-bold flex items-center gap-2 text-xs uppercase tracking-wide ${props.activeView === item.id
                                        ? "bg-white text-blue-700 shadow-sm ring-1 ring-slate-100"
                                        : "text-slate-400 hover:text-slate-600"}`}
                                >
                                    <span className="material-symbols-outlined text-lg">{item.icon}</span>
                                    <span className="hidden md:inline">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8 relative">
                        {renderContent()}
                    </div>

                    <div className="h-14 border-t border-slate-100 bg-slate-50/50 flex items-center px-8 justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full"></span> System Active</span>
                            <span>v2.0 Luxury SaaS</span>
                        </div>
                        <div>
                            Powered by Infinite AI
                        </div>
                    </div>
                </div>

                {/* RIGHT RESULTS PANEL */}
                {props.activeView === 'generator' && (
                    <aside className="lg:col-span-4 bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl ring-1 ring-white/50 border border-white/60 overflow-hidden flex flex-col h-full min-h-[800px]">
                        <div className="p-6 border-b border-white/50 flex justify-between items-center bg-white/40 sticky top-0 z-10">
                            <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
                                <span className="material-symbols-outlined text-blue-600">forum</span>
                                PROPOSALS
                            </h3>
                            <button onClick={() => props.onGenerate("BOTH")} className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:shadow-md transition-all text-slate-400 hover:text-blue-600">
                                <span className="material-symbols-outlined text-sm">refresh</span>
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
                            {/* Empty State */}
                            {!props.outA && !props.outB && !props.isLoadingGlobal && (
                                <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-6 opacity-60 mt-20">
                                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100">
                                        <span className="material-symbols-outlined text-4xl text-slate-300">stylus_note</span>
                                    </div>
                                    <div className="text-center px-8">
                                        <p className="font-bold text-slate-600 mb-1">Results Pending</p>
                                        <p className="text-xs text-slate-400">Enter details and click generate to see AI proposals.</p>
                                    </div>
                                </div>
                            )}

                            {/* Option A Card */}
                            {(props.outA || props.isLoadingGlobal || props.isLoadingA) && (
                                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-lg shadow-slate-200/40 overflow-hidden flex flex-col transition-all active:scale-[0.99] group">
                                    <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded">Standard A</span>
                                        <div className="flex gap-1 opacity-100 transition-opacity">
                                            <button onClick={() => props.onGenerate("A")} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg transition-all" title="Regenerate">
                                                <span className="material-symbols-outlined text-[18px]">refresh</span>
                                            </button>
                                            <button onClick={() => handleCopy(props.outA)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg transition-all" title="Copy">
                                                <span className="material-symbols-outlined text-[18px]">content_copy</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-5 min-h-[120px] bg-white">
                                        {(props.isLoadingGlobal || props.isLoadingA) ? (
                                            <SkeletonLoader />
                                        ) : (
                                            <p className="text-[14px] text-slate-600 whitespace-pre-wrap leading-[1.6] font-medium">{props.outA}</p>
                                        )}
                                    </div>
                                    <div className="bg-slate-50 px-5 py-3 border-t border-slate-100">
                                        <button onClick={() => handleSaveReply(props.outA, `Standard/${props.intent}`)} className="w-full py-2 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm">
                                            SAVE REPLY
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Option B Card */}
                            {(props.outB || props.isLoadingGlobal || props.isLoadingB) && (
                                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-lg shadow-purple-500/5 overflow-hidden flex flex-col transition-all active:scale-[0.99] group">
                                    <div className="px-5 py-3 border-b border-slate-100 bg-purple-50/30 flex justify-between items-center">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-purple-600 bg-purple-50 px-2 py-1 rounded">Tone B ({props.tone})</span>
                                        <div className="flex gap-1 opacity-100 transition-opacity">
                                            <button onClick={() => props.onGenerate("B")} className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-white rounded-lg transition-all" title="Regenerate">
                                                <span className="material-symbols-outlined text-[18px]">refresh</span>
                                            </button>
                                            <button onClick={() => handleCopy(props.outB)} className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-white rounded-lg transition-all" title="Copy">
                                                <span className="material-symbols-outlined text-[18px]">content_copy</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-5 min-h-[120px] bg-white">
                                        {(props.isLoadingGlobal || props.isLoadingB) ? (
                                            <SkeletonLoader />
                                        ) : (
                                            <p className="text-[14px] text-slate-600 whitespace-pre-wrap leading-[1.6] font-medium">{props.outB}</p>
                                        )}
                                    </div>
                                    <div className="bg-slate-50 px-5 py-3 border-t border-slate-100">
                                        <button onClick={() => handleSaveReply(props.outB, `${props.tone}/${props.intent}`)} className="w-full py-2 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-lg hover:border-purple-500 hover:text-purple-600 transition-all shadow-sm">
                                            SAVE REPLY
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </aside>
                )}
            </div>
        </div>
    );
}

function SelectField({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="space-y-1.5">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                {label}
            </label>
            <div className="relative group">
                {children}
            </div>
        </div>
    );
}

function InputField({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
    return (
        <div className="space-y-1.5">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                {label}
            </label>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all placeholder-slate-300 outline-none"
            />
        </div>
    );
}
