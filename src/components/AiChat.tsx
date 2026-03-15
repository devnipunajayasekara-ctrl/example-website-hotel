'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
    role: 'assistant' | 'user';
    text: string;
    time: string;
}

const INITIAL_MESSAGE_TEXT = "Welcome to The Experience! 👋 I'm your virtual concierge. How can I help you today? Whether you're looking for room availability, dining reservations, or spa treatments — I'm here to assist.\n\nWhat dates are you looking at?";

/* ---------- Scripted reply logic ---------- */
function getSmartReply(userMsg: string): string {
    const lower = userMsg.toLowerCase();

    // Room / availability queries
    if (
        (lower.includes('deluxe') || lower.includes('room') || lower.includes('suite')) &&
        (lower.includes('next week') || lower.includes('week') || lower.includes('available'))
    ) {
        return `Great news! We have availability for the **Deluxe Double Room** next week. Here are the details:\n\n` +
            `📅 **Available dates:**\n` +
            `• Sun, Mar 2 → Fri, Mar 7 (5 nights)\n` +
            `• Mon, Mar 3 → Fri, Mar 7 (4 nights)\n\n` +
            `💰 **Rate:** $320 / night (Best Available Rate)\n` +
            `🛏️ Two Queen Beds · 450 sq ft · Garden View\n\n` +
            `The rate includes complimentary breakfast and Wi-Fi. Would you like me to hold one of these dates for you, or would you prefer to see our other room categories?`;
    }

    if (lower.includes('presidential') || lower.includes('penthouse')) {
        return `The **Presidential Suite** is our most exclusive offering!\n\n` +
            `📅 Available next week: Mon, Mar 3 → Thu, Mar 6\n` +
            `💰 **Rate:** $1,250 / night\n` +
            `🛏️ King Bed · 1,500 sq ft · Panoramic City View\n` +
            `✨ Includes: Private terrace, 24h concierge, soaking tub\n\n` +
            `Shall I make a reservation for you?`;
    }

    // Spa / wellness
    if (lower.includes('spa') || lower.includes('massage') || lower.includes('wellness') || lower.includes('treatment')) {
        return `Our Sanctuary Spa offers an incredible range of treatments! Here are our most popular options:\n\n` +
            `🧖 **Signature Bronze Massage** — 60 min / $180\n` +
            `🧖 **Deep Tissue Recovery** — 60 min / $195\n` +
            `🧖 **Sea Salt Glow** — 45 min / $140\n\n` +
            `Spa is open daily from 9 AM – 9 PM. Would you like me to book a treatment, or would you like the full menu?`;
    }

    // Dining
    if (lower.includes('restaurant') || lower.includes('dining') || lower.includes('dinner') || lower.includes('table') || lower.includes('food') || lower.includes('eat')) {
        return `We'd love to host you at one of our dining venues!\n\n` +
            `🍽️ **The Signature Restaurant** — Fine dining, open 6 PM – 11 PM\n` +
            `🍸 **The Rooftop Bar** — Cocktails & lounge, open 5 PM – 1 AM\n\n` +
            `Both are available for reservations next week. Would you like me to reserve a table for you? If so, what date, time, and party size would you prefer?`;
    }

    // Booking / reservation
    if (lower.includes('book') || lower.includes('reserve') || lower.includes('reservation')) {
        return `I'd be happy to help with your booking! To get you the best options, could you share:\n\n` +
            `1. **Check-in & check-out dates**\n` +
            `2. **Number of guests** (adults & children)\n` +
            `3. **Room preference** (Deluxe, Suite, Family, etc.)\n\n` +
            `Or you can head to our [reservation page](/reservation) to browse availability with our interactive calendar.`;
    }

    // Check-in / check-out
    if (lower.includes('check-in') || lower.includes('check in') || lower.includes('check-out') || lower.includes('check out')) {
        return `Our standard times are:\n\n` +
            `🕐 **Check-in:** 3:00 PM\n` +
            `🕐 **Check-out:** 11:00 AM\n\n` +
            `Early check-in and late check-out are available upon request (subject to availability). Would you like me to arrange either of these for your stay?`;
    }

    // Price / cost
    if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('how much')) {
        return `Here's an overview of our room rates (per night):\n\n` +
            `🏨 **Deluxe Double Room** — from $320\n` +
            `🏨 **Grand Family Suite** — from $600\n` +
            `🏨 **Presidential Suite** — from $1,250\n\n` +
            `All rates include complimentary breakfast and Wi-Fi. Direct bookings also receive a $100 spa credit. Would you like to check availability for a specific room?`;
    }

    // Yes / confirm
    if (lower.includes('yes') || lower.includes('hold') || lower.includes('please') || lower.includes('sure') || lower === 'ok') {
        return `Wonderful! I'll redirect you to our reservation page where you can finalize the booking with your preferred dates.\n\n` +
            `👉 [Click here to complete your reservation](/reservation)\n\n` +
            `Is there anything else I can help you with?`;
    }

    // Thank
    if (lower.includes('thank') || lower.includes('thanks')) {
        return `You're very welcome! 😊 We look forward to welcoming you to The Experience. If you need anything else at all, don't hesitate to ask.\n\nHave a wonderful day! ✨`;
    }

    // Default
    return `Thank you for your interest! I can help with:\n\n` +
        `• 🛏️ Room availability & booking\n` +
        `• 🍽️ Restaurant reservations\n` +
        `• 🧖 Spa & wellness treatments\n` +
        `• ℹ️ Hotel information & policies\n\n` +
        `What would you like to know more about?`;
}

function formatTime(): string {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

/* ---------- Component ---------- */
export default function AiChat() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>(() => [
        { role: 'assistant', text: INITIAL_MESSAGE_TEXT, time: formatTime() },
    ]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, typing]);

    const sendMessage = () => {
        const trimmed = input.trim();
        if (!trimmed) return;

        const userMsg: Message = { role: 'user', text: trimmed, time: formatTime() };
        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setTyping(true);

        // Simulate AI "thinking"
        setTimeout(() => {
            const reply: Message = { role: 'assistant', text: getSmartReply(trimmed), time: formatTime() };
            setMessages((prev) => [...prev, reply]);
            setTyping(false);
        }, 1200 + Math.random() * 800);
    };

    return (
        <>
            {/* Floating button */}
            <button
                onClick={() => setOpen(!open)}
                className="fixed bottom-6 right-6 z-[9998] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                style={{ backgroundColor: 'var(--brand-primary)' }}
                aria-label="Open AI Concierge Chat"
            >
                <span className="material-symbols-outlined text-white text-[28px] transition-transform duration-300" style={{ transform: open ? 'rotate(90deg)' : 'none' }}>
                    {open ? 'close' : 'chat'}
                </span>
                {/* Pulse ring */}
                {!open && (
                    <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: 'var(--brand-primary)' }} />
                )}
            </button>

            {/* Chat panel */}
            <div
                className={`fixed bottom-24 right-6 z-[9998] w-[380px] max-w-[calc(100vw-2rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-stone-200 transition-all duration-300 origin-bottom-right ${open ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-95 opacity-0 pointer-events-none'
                    }`}
                style={{ height: '560px', backgroundColor: 'var(--brand-bg)' }}
            >
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-4 text-white" style={{ background: 'linear-gradient(135deg, var(--brand-charcoal) 0%, #2c2419 100%)' }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--brand-primary)' }}>
                        <span className="material-symbols-outlined text-white text-xl">smart_toy</span>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-sm tracking-wide">AI Concierge</h3>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[11px] text-white/70">Online · Typically replies instantly</span>
                        </div>
                    </div>
                    <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors p-1">
                        <span className="material-symbols-outlined text-xl">remove</span>
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4" style={{ scrollbarWidth: 'thin' }}>
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                {msg.role === 'assistant' && (
                                    <div className="flex items-center gap-1.5 mb-0.5">
                                        <span className="material-symbols-outlined text-xs" style={{ color: 'var(--brand-primary)' }}>smart_toy</span>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Concierge</span>
                                    </div>
                                )}
                                <div
                                    className={`px-4 py-3 text-sm leading-relaxed whitespace-pre-line rounded-2xl ${msg.role === 'user'
                                        ? 'text-white rounded-br-sm'
                                        : 'text-stone-700 border border-stone-200 bg-white rounded-bl-sm'
                                        }`}
                                    style={msg.role === 'user' ? { backgroundColor: 'var(--brand-primary)' } : undefined}
                                    dangerouslySetInnerHTML={{
                                        __html: msg.text
                                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--brand-primary);text-decoration:underline">$1</a>')
                                    }}
                                />
                                <span className="text-[10px] text-stone-400 px-1">{msg.time}</span>
                            </div>
                        </div>
                    ))}
                    {typing && (
                        <div className="flex justify-start">
                            <div className="max-w-[85%]">
                                <div className="flex items-center gap-1.5 mb-1">
                                    <span className="material-symbols-outlined text-xs" style={{ color: 'var(--brand-primary)' }}>smart_toy</span>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Concierge</span>
                                </div>
                                <div className="px-4 py-3 bg-white border border-stone-200 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-stone-300 animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-2 h-2 rounded-full bg-stone-300 animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-2 h-2 rounded-full bg-stone-300 animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>

                {/* Quick actions */}
                {messages.length <= 1 && (
                    <div className="px-4 pb-2 flex flex-wrap gap-2">
                        {['Room Availability', 'Spa Treatments', 'Dining', 'Prices'].map((q) => (
                            <button
                                key={q}
                                className="text-xs font-medium px-3 py-1.5 rounded-full border border-stone-200 bg-white text-stone-600 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
                                onClick={() => {
                                    setInput(q);
                                    setTimeout(() => {
                                        const userMsg: Message = { role: 'user', text: q, time: formatTime() };
                                        setMessages((prev) => [...prev, userMsg]);
                                        setInput('');
                                        setTyping(true);
                                        setTimeout(() => {
                                            const reply: Message = { role: 'assistant', text: getSmartReply(q), time: formatTime() };
                                            setMessages((prev) => [...prev, reply]);
                                            setTyping(false);
                                        }, 1200 + Math.random() * 800);
                                    }, 50);
                                }}
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                )}

                {/* Input */}
                <div className="px-3 py-3 border-t border-stone-200 bg-white">
                    <div className="flex items-center gap-2 bg-stone-50 rounded-xl px-3 py-1 border border-stone-200 focus-within:border-[var(--brand-primary)] transition-colors">
                        <input
                            type="text"
                            className="flex-1 bg-transparent border-none outline-none text-sm py-2 placeholder-stone-400"
                            placeholder="Ask about rooms, dining, spa..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                            style={{ color: 'var(--brand-charcoal)' }}
                        />
                        <button
                            onClick={sendMessage}
                            disabled={!input.trim()}
                            className="w-8 h-8 rounded-full flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80"
                            style={{ backgroundColor: 'var(--brand-primary)' }}
                        >
                            <span className="material-symbols-outlined text-white text-[18px]">send</span>
                        </button>
                    </div>
                    <p className="text-[10px] text-stone-400 text-center mt-2">AI-powered concierge · Response times may vary</p>
                </div>
            </div>
        </>
    );
}
