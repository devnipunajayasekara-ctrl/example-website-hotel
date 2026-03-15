'use client';

import { useState } from 'react';
import AvailabilityPopup from '@/components/AvailabilityPopup';

const suites = [
    {
        name: 'The Grand Terrace Suite', badge: 'Best Seller',
        desc: 'Experience unparalleled luxury with our signature oceanfront suite, featuring a private wrap-around terrace and bespoke furnishings.',
        amenities: [
            { icon: 'king_bed', label: '1 King Bed' },
            { icon: 'square_foot', label: '850 Sq Ft' },
            { icon: 'waves', label: 'Ocean View' },
            { icon: 'balcony', label: 'Private Terrace' },
        ],
        price: '$1,250', originalPrice: '$1,500', discount: true, soldOut: false,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFXWp3TRlHO_Vqs7yc4qm12MgOL5s0Stxqz17-VFt-UlSVLZWiXu0JUC0SJYswf2JQ8t6n1u0lXmaL3oxJlsSq-JDg3HP_VIqINp8RB5IwDpyQr88kqp7x2FCqY2X_xYqrCPcfHQ4xqEiO35I17iHbHjKXpgGcYXJ0rmiydp9_lBQPrKdprmNe9JTLCFFEe5P9-MB-juTjejRsHoEpCdNGrLfSumDdOdWg84ytIKyGjPUYwzCqyqJLwUWC077a6BPiyfOx125abRs2',
    },
    {
        name: 'Royal Garden Villa', badge: null,
        desc: 'A secluded sanctuary amidst lush gardens. Perfect for families or groups seeking privacy and connection with nature.',
        amenities: [
            { icon: 'bed', label: '2 Queen Beds' },
            { icon: 'square_foot', label: '1,100 Sq Ft' },
            { icon: 'yard', label: 'Garden View' },
            { icon: 'pool', label: 'Plunge Pool' },
        ],
        price: '$950', originalPrice: null, discount: false, soldOut: false,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCs9uheVknaRc0u1f6Jj9jwa7zPmuhC6rK2L0UZQGQix5FrN0s2RuyWwAB_9GpW3bJprfOoCd0UbsJcIBFxIXPuVLuWH3DTdxwfZxAVnCGknvKmqaLOnYNoX-AIJEgdC4u8X_pVD6vVt6ZIRvnn3ZlBpAM90kwtjZZl9CM5X5ld-Px0mmRXj_Y2uEkrPRv12szenu9lbrltUjGHryI7xk9ArhUtjiad8t02d1V1ad2CK5SNcXuKjYnZWdYmwjbrZS3x88k0Bg_laaU1',
    },
    {
        name: 'Junior Ocean Studio', badge: null,
        desc: 'Compact luxury with breathtaking views. The ideal choice for couples looking for a romantic getaway.',
        amenities: [
            { icon: 'king_bed', label: '1 King Bed' },
            { icon: 'square_foot', label: '550 Sq Ft' },
            { icon: 'waves', label: 'Partial Ocean View' },
        ],
        price: '$650', originalPrice: null, discount: false, soldOut: true,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtSkzKqIEmHbnkgr_P6GK_OcC2LRFYKRw_x6Sq59RyDJlhAJ_Z5otC0xtZkFa_g9u7GlYEWFgAvwFD8YfS6Skc1Iv4g7MuRqzC50fymDA6UQjEAeokH5tdfW5IPsc1zcuPgDFecmjV5AH1IC7_TjSbDk5XCDmFzvfzX9EfhQc536MW9G_tR5wNEf86JGbwFJ2drmi6d7J17gpE00klmn1MQwBywTBRGjD7kIkxffBriRjmMHjyASshZQJoibqzQ2kGAXMqG5h9Ktr6',
    },
];

const viewFilters = ['Ocean View', 'Garden View', 'City Skyline'];
const bedFilters = ['King Bed', '2 Queen Beds'];

export default function BookingPage() {
    const [popupOpen, setPopupOpen] = useState(false);

    return (
        <>
            {/* Search bar */}
            <div className="sticky top-[73px] z-30 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-sm">
                <div className="max-w-[1400px] mx-auto px-6 py-3">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex flex-1 items-center gap-2 text-sm text-stone-500">
                            <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>calendar_month</span>
                            <span>Modifying search for:</span>
                        </div>
                        <form className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                    <span className="material-symbols-outlined text-stone-400 text-[20px]">date_range</span>
                                </div>
                                <input className="pl-10 pr-4 py-2 w-48 bg-stone-50 border-none rounded-lg text-sm font-medium focus:ring-1 focus:ring-[var(--brand-primary)] cursor-pointer hover:bg-stone-100 transition-colors" readOnly type="text" defaultValue="Oct 24 - Oct 28" style={{ color: 'var(--brand-charcoal)' }} />
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                    <span className="material-symbols-outlined text-stone-400 text-[20px]">group</span>
                                </div>
                                <input className="pl-10 pr-4 py-2 w-48 bg-stone-50 border-none rounded-lg text-sm font-medium focus:ring-1 focus:ring-[var(--brand-primary)] cursor-pointer hover:bg-stone-100 transition-colors" readOnly type="text" defaultValue="2 Guests, 1 Room" style={{ color: 'var(--brand-charcoal)' }} />
                            </div>
                            <button className="text-white hover:opacity-90 px-6 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm" type="button" style={{ backgroundColor: 'var(--brand-charcoal)' }}>
                                Update
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6 py-8 flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-72 flex-shrink-0 space-y-8">
                    <div className="lg:sticky lg:top-36 space-y-8">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold font-serif" style={{ color: 'var(--brand-charcoal)' }}>Filter Results</h3>
                            <button className="text-xs text-stone-500 hover:text-[var(--brand-primary)] uppercase tracking-wide font-bold">Reset All</button>
                        </div>
                        {/* Price Range */}
                        <div className="space-y-4 border-b border-stone-200 pb-6">
                            <h4 className="text-sm font-bold uppercase tracking-wide text-stone-500">Price Range</h4>
                            <div className="px-1">
                                <input className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[var(--brand-primary)]" max={5000} min={300} type="range" />
                                <div className="flex justify-between text-sm mt-2 font-medium" style={{ color: 'var(--brand-charcoal)' }}>
                                    <span>$300</span><span>$5,000+</span>
                                </div>
                            </div>
                        </div>
                        {/* View */}
                        <div className="space-y-4 border-b border-stone-200 pb-6">
                            <h4 className="text-sm font-bold uppercase tracking-wide text-stone-500">View</h4>
                            <div className="space-y-3">
                                {viewFilters.map((v, i) => (
                                    <label key={v} className="flex items-center gap-3 cursor-pointer group">
                                        <input className="w-4 h-4 border-stone-300 rounded focus:ring-[var(--brand-primary)] focus:ring-offset-0" type="checkbox" defaultChecked={i === 1} style={{ accentColor: 'var(--brand-primary)' }} />
                                        <span className="text-sm text-stone-600 group-hover:text-stone-900 transition-colors">{v}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        {/* Bed Type */}
                        <div className="space-y-4 border-b border-stone-200 pb-6">
                            <h4 className="text-sm font-bold uppercase tracking-wide text-stone-500">Bed Type</h4>
                            <div className="space-y-3">
                                {bedFilters.map((b, i) => (
                                    <label key={b} className="flex items-center gap-3 cursor-pointer group">
                                        <input className="w-4 h-4 border-stone-300 rounded focus:ring-[var(--brand-primary)] focus:ring-offset-0" type="checkbox" defaultChecked={i === 0} style={{ accentColor: 'var(--brand-primary)' }} />
                                        <span className="text-sm text-stone-600 group-hover:text-stone-900 transition-colors">{b}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Suite listings */}
                <section className="flex-1 space-y-6">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-stone-500 text-sm font-medium">Showing {suites.length} available suites</p>
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium" style={{ color: 'var(--brand-charcoal)' }}>Sort by:</span>
                            <select className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer pr-8 py-0" style={{ color: 'var(--brand-primary)' }}>
                                <option>Recommended</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {suites.map((suite) => (
                        <article key={suite.name} className={`group bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-all duration-300 ${suite.soldOut ? 'opacity-90' : ''}`}>
                            <div className="flex flex-col md:flex-row h-full">
                                <div className="w-full md:w-2/5 relative overflow-hidden h-64 md:h-auto">
                                    {suite.badge && (
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold tracking-wide uppercase z-10" style={{ color: 'var(--brand-charcoal)' }}>{suite.badge}</div>
                                    )}
                                    <div className="h-full w-full bg-stone-200 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url('${suite.image}')` }}></div>
                                </div>
                                <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-2xl md:text-3xl font-serif font-medium group-hover:text-[var(--brand-primary)] transition-colors" style={{ color: 'var(--brand-charcoal)' }}>{suite.name}</h3>
                                            <button className="text-stone-400 hover:text-red-500 transition-colors">
                                                <span className="material-symbols-outlined">favorite</span>
                                            </button>
                                        </div>
                                        <p className="text-stone-500 text-sm mb-6 line-clamp-2">{suite.desc}</p>
                                        <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6">
                                            {suite.amenities.map((a) => (
                                                <div key={a.label} className="flex items-center gap-2 text-stone-600 text-sm">
                                                    <span className="material-symbols-outlined text-[18px]" style={{ color: 'var(--brand-primary)' }}>{a.icon}</span>
                                                    <span>{a.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex items-end justify-between border-t border-stone-200 pt-6 mt-2">
                                        <div>
                                            <p className="text-xs text-stone-400 uppercase tracking-wide font-medium mb-1">Starting from</p>
                                            <div className="flex items-baseline gap-2">
                                                {suite.originalPrice && <span className="text-lg font-serif text-stone-400 line-through">{suite.originalPrice}</span>}
                                                <span className={`text-2xl font-serif font-bold ${suite.discount ? 'text-red-700' : ''}`} style={!suite.discount ? { color: 'var(--brand-charcoal)' } : undefined}>{suite.price}</span>
                                                <span className="text-stone-500 text-sm">/ night</span>
                                            </div>
                                        </div>
                                        {suite.soldOut ? (
                                            <div className="flex flex-col items-end gap-2">
                                                <button className="bg-transparent border text-sm font-bold uppercase tracking-wider px-8 py-3 rounded-lg transition-all" style={{ borderColor: 'var(--brand-primary)', color: 'var(--brand-primary)' }}>Sold Out</button>
                                                <button className="text-xs font-semibold underline underline-offset-4 transition-colors hover:opacity-70" style={{ color: 'var(--brand-primary)' }} onClick={() => setPopupOpen(true)}>
                                                    See future availability
                                                </button>
                                            </div>
                                        ) : (
                                            <button className="text-white px-8 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5" style={{ backgroundColor: 'var(--brand-primary)' }}>
                                                Select Suite
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}

                    <div className="flex justify-center pt-8">
                        <button className="border border-stone-300 px-8 py-3 rounded-lg text-sm font-medium transition-all hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]" style={{ color: 'var(--brand-charcoal)' }}>
                            Load More Suites
                        </button>
                    </div>
                </section>
            </div>

            <AvailabilityPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
        </>
    );
}
