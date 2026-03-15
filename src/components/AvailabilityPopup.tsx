/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';

// ---------- availability price stripe data ----------
const priceDays = [
    { day: 'Mon', date: '23 Feb', price: 'LKR120 k', available: true },
    { day: 'Tue', date: '24 Feb', price: null, available: false },
    { day: 'Wed', date: '25 Feb', price: null, available: false },
    { day: 'Thu', date: '26 Feb', price: 'LKR120 k', available: true },
    { day: 'Fri', date: '27 Feb', price: 'LKR120 k', available: true },
    { day: 'Sat', date: '28 Feb', price: 'LKR120 k', available: true },
    { day: 'Sun', date: '1 Mar', price: 'LKR120 k', available: true },
    { day: 'Mon', date: '2 Mar', price: 'LKR120 k', available: true },
    { day: 'Tue', date: '3 Mar', price: null, available: false },
    { day: 'Wed', date: '4 Mar', price: null, available: false },
    { day: 'Thu', date: '5 Mar', price: 'LKR120 k', available: true },
    { day: 'Fri', date: '6 Mar', price: 'LKR120 k', available: true },
    { day: 'Sat', date: '7 Mar', price: 'LKR120 k', available: true },
    { day: 'Sun', date: '8 Mar', price: 'LKR120 k', available: true },
    { day: 'Mon', date: '9 Mar', price: 'LKR120 k', available: true },
    { day: 'Tue', date: '10 Mar', price: 'LKR120 k', available: true },
    { day: 'Wed', date: '11 Mar', price: null, available: false },
];

const amenities = [
    { icon: 'wifi', label: 'Wi-Fi' },
    { icon: 'pool', label: 'Plunge pool' },
    { icon: 'bed', label: 'Pillow menu' },
    { icon: 'coffee', label: 'Tea and coffee kit' },
    { icon: 'spa', label: 'Bathroom amenity set' },
];

const images = {
    main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmnJVKpX4FcsY4NBvf_ZlDtu6MYJNdYvSNahIGPstNIfl2T25qJOuc4ioownErcm2o6CDge1bG9aKJ7SiQ3y4CbIfUmvUoB5GAKjTID9rcR2ofBYnSaZY2eSJknHhCKK9F9oCpUGE-gsoEXDL-oWWE32mcEKqW1vyglXm7dcuu8c8AVjULr1r2xuZOpNUtdXYrO4RGmo3XAds6WRqmACVfyXoqHwJRf9KpcxXlGIze-1NYik-BBbU_Zvfy2UgY7c3ZqokIKy3ga8Ib',
    small: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAJsMMSAgbm5lK-r9RxI57EBNbVb-ALivdZKly4H-XtECNA_ZZ2b0Y7mGXn96LkNS9gRukB5XWO_-7kfi4a6x5zXIOIXuO3SJl8T0BY8Dh_CPJ93gfNFE32_V5IzdQNLoBl_dMjdXSaHCIYSAOaymSBMhis7Hu4DNX23F9MtFBlNTi7n2AP-3gnAnl9tYkPap44hXiPENvS9o8b_EKBi5MmkqBLu7_wKNIQKdKf8ZdM2VE0YdsNuxsIQXcoEwFYSlMB-_Bov7bfDCsX',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDxBE_sXCjsy1rx-dpt4Yiwae2bLJlG8jcxpp9P44qZHokKZFU25Cd7GHENQQXOugh9ltiSNAC5A896sGjnim9gi8IKoS3QyKIfAp2va8XAjMNRP1Col0_5VrPHAbmTgnAiGRLcXbdiid8ch_P7QwjyClhT0VEi8-l-NlsRpqG_AG6Da07_FbFFJMEXRbsIpKjbRqvg190O438gLrzcjOftGVlI_Zbl2RiZVV_D3FmVJAURsVbGLHWSM-vp_ex_154KrpqnrRBW6SqM',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDLjyfVGsTL0cu5-TgowfhX32qrUS9hDc2cGQGavY2oXLwBjoQdEpStKyFP5Ydw_thmWcB3td05opyrW0n-5JX4rgAQk5Iacwd-3If7jLU15_xbz-m9maJLtJLGW1PFJd4lL3aXKN7XEZ0-fAJ967r8yy0O0gsqp-PxV-AE5Galg5-df5P8oD2Gj-zDkLaDtBew0PkT3e8oil8AoZYF1XNIZXHheG1g0Zw0_dcDqulcsbPDjLcHbPJT4WzT_YHanrNorqF0n9NfjgNT',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD6fLP5dauWd_qCvZsxGhYX-aO-01edj3WvJJG1QKxYoS4DnR9Qrf0av1oPHZvACVjldy-s5ckBeko4mAMURfE6alZ7jQi7eyYrrJCHgXOrmgf51hmWGenlk6gGdcNX0Hov4R-qGPvlQO3y3gBnEoq5H-mS1FWIxRbtX4loo776R6NzY0Gq9HT5ydNiAWCaIgaByYZgr8YRy_nCuWqC1f8x6xNpmAqteC0-_Z_3sC_DS-78Zol8ggKbA6Mp79rnrMlZnBD7nv83vjHX',
    ],
};

export default function AvailabilityPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div className="relative w-full max-w-6xl mx-4 my-8 bg-[var(--brand-bg)] rounded-xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
                {/* Close button */}
                <button className="absolute top-4 right-4 z-30 p-2 bg-white/80 hover:bg-white rounded-full shadow-sm backdrop-blur-sm transition-all flex items-center justify-center" onClick={onClose}>
                    <span className="material-symbols-outlined text-2xl" style={{ color: 'var(--brand-charcoal)' }}>close</span>
                </button>

                {/* Image gallery header */}
                <div className="w-full h-[300px] md:h-[400px] grid grid-cols-1 md:grid-cols-12 gap-1">
                    <div className="md:col-span-8 h-full relative overflow-hidden group">
                        <img alt="Luxury suite bedroom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={images.main} />
                    </div>
                    <div className="md:col-span-4 hidden md:grid grid-rows-2 gap-1 h-full">
                        <div className="grid grid-cols-2 gap-1 h-full">
                            {images.small.slice(0, 2).map((src, i) => (
                                <div key={i} className="relative overflow-hidden group h-full">
                                    <img alt={`Suite detail ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={src} />
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-2 gap-1 h-full">
                            {images.small.slice(2, 4).map((src, i) => (
                                <div key={i} className="relative overflow-hidden group h-full">
                                    <img alt={`Suite detail ${i + 3}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={src} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="px-4 sm:px-6 lg:px-8 py-8">
                    {/* Info Banner */}
                    <div className="mb-8 p-5 bg-stone-100 border border-stone-200 rounded flex items-start gap-4">
                        <span className="material-symbols-outlined flex-shrink-0" style={{ color: 'var(--brand-primary)' }}>info</span>
                        <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--brand-charcoal)' }}>
                            The room is sold out for 6 February — 7 February. Please select other dates from the calendar below or send us a request.
                        </p>
                    </div>

                    {/* Details grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12 border-b border-stone-200 pb-12">
                        <div className="lg:col-span-5 space-y-6">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>group</span>
                                    <span className="font-bold text-lg font-serif tracking-wide" style={{ color: 'var(--brand-charcoal)' }}>Accommodates 3 guests</span>
                                </div>
                                <div className="flex items-center gap-6 text-stone-500 text-sm ml-1">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg" style={{ color: 'var(--brand-primary)' }}>aspect_ratio</span>
                                        <span>100 m²</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg" style={{ color: 'var(--brand-primary)' }}>door_front</span>
                                        <span>1 room</span>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {amenities.map((a) => (
                                    <div key={a.label} className="flex items-center gap-3 p-3 bg-stone-100 rounded">
                                        <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>{a.icon}</span>
                                        <span className="text-sm font-medium text-stone-600">{a.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-7 space-y-4">
                            <p className="leading-relaxed font-light text-lg font-serif" style={{ color: 'var(--brand-charcoal)' }}>
                                Our Shanthi suites (Courtyard/Garden view suite) boast an exquisitely furnished interior that opens into a private garden, with a view of your own plunge pool.
                            </p>
                            <p className="text-stone-500 leading-relaxed font-light">
                                Our Shanthi suites consist of a king-size bed and a seating lounge. The bathroom has an open shower and offers a set of selected amenities; specially designed and made in small batches from our local villagers using all-natural ingredients.
                            </p>
                        </div>
                    </div>

                    {/* Smoking policy */}
                    <div className="mb-10">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-2">
                            <span className="text-stone-500 font-medium uppercase tracking-wider text-xs">Smoking policy</span>
                            <div className="inline-flex rounded-full border overflow-hidden divide-x" style={{ borderColor: 'var(--brand-primary)' }}>
                                <button className="px-5 py-2 hover:bg-stone-50 transition-colors flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--brand-primary)' }}>
                                    <span className="material-symbols-outlined text-sm">smoke_free</span> non-smoking
                                </button>
                                <button className="px-5 py-2 text-white flex items-center gap-2 text-sm font-medium" style={{ backgroundColor: 'var(--brand-primary)' }}>
                                    <span className="material-symbols-outlined text-sm">smoking_rooms</span> smoking
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Price Calendar */}
                    <div className="mb-12">
                        <h3 className="text-lg font-serif mb-6" style={{ color: 'var(--brand-charcoal)' }}>Price for 1 guest</h3>
                        <div className="w-full overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
                            <div className="flex border-t border-l border-b border-stone-200 min-w-max">
                                {priceDays.map((d, i) => (
                                    <div key={i} className={`w-24 h-28 border-r border-stone-200 flex flex-col justify-between p-3 ${d.available ? 'bg-white hover:bg-stone-50 cursor-pointer group' : 'bg-stone-100 relative'}`}>
                                        <div className={`text-center ${!d.available ? 'opacity-50' : ''}`}>
                                            <div className="text-xs uppercase text-stone-500 font-bold tracking-wider mb-1">{d.day}</div>
                                            <div className="text-xs text-stone-500">{d.date}</div>
                                        </div>
                                        {d.available ? (
                                            <div className="text-xs text-center font-medium group-hover:text-[var(--brand-primary)] transition-colors font-serif" style={{ color: 'var(--brand-charcoal)' }}>{d.price}</div>
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                                <span className="material-symbols-outlined text-4xl text-stone-400 font-thin opacity-30">close</span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Nav buttons */}
                    <div className="flex items-center justify-between border-t border-stone-200 pt-8">
                        <button className="flex items-center gap-2 uppercase font-medium tracking-wide text-sm group transition-colors hover:opacity-70" style={{ color: 'var(--brand-primary)' }}>
                            <span className="material-symbols-outlined text-lg transform group-hover:-translate-x-1 transition-transform">chevron_left</span>
                            BACK
                        </button>
                        <button className="flex items-center gap-2 uppercase font-medium tracking-wide text-sm group transition-colors hover:opacity-70" style={{ color: 'var(--brand-primary)' }}>
                            NEXT
                            <span className="material-symbols-outlined text-lg transform group-hover:translate-x-1 transition-transform">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
