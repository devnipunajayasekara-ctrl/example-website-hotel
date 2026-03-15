/* eslint-disable @next/next/no-img-element */

const treatments = [
    {
        icon: 'spa', title: 'Massages', defaultOpen: true,
        desc: 'From deep tissue to aromatherapy, our massages are designed to release tension and restore balance. Featuring organic oils and expert therapists.',
        items: [
            { name: 'Signature Bronze Massage', duration: '60 min / 90 min', price: '$180 / $240' },
            { name: 'Deep Tissue Recovery', duration: '60 min', price: '$195' },
        ],
    },
    {
        icon: 'soap', title: 'Body Treatments', defaultOpen: false,
        desc: 'Exfoliate and nourish your skin with our mineral-rich scrubs and wraps sourced from local ingredients.',
        items: [
            { name: 'Sea Salt Glow', duration: '45 min', price: '$140' },
            { name: 'Detox Clay Wrap', duration: '75 min', price: '$210' },
        ],
    },
    {
        icon: 'fitness_center', title: 'Fitness Center', defaultOpen: false,
        desc: 'State-of-the-art equipment and personal training sessions available upon request. Open 24/7 for guests.',
        items: [
            { name: 'Personal Training Session', duration: '60 min', price: '$120' },
            { name: 'Group Yoga Class', duration: 'Daily at 8am', price: 'Complimentary' },
        ],
    },
];

const facilities = [
    { name: 'Infinity Pool', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB82b5VQqh4GEA4zel0eYcTrEell5AEVUwGs07WehArFZIdKNmWwb4wZ0NJSJ6goo4vLWvrqXi8z3PkD1C-LLcDJ3IaZywjd5YLrg6iZqe2LMylXB74mdT-LKQx-vhMPK9KINdKwy1gVqfiARGsmG9CJoEngrvFYV2SdFVccJYoItUStMokAvzvjbbDqUzuNU-ZQwf36LWXIhmJBXs09tL4XJNlgNs98579VWWmnpezi0bD9jat7X1IPBOjqaUudM53yC04ni6JtaII', subtitle: 'Heated outdoor pool with panoramic nature views.' },
    { name: 'Thermal Suite', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlQZsb0W7WbRAHLxjx6P-UR73G9opT-aB4F8mqQnR2JWeL3tswPvMCtTHQmaXUpEyh_Aa1OgJZVMArDlKwySPx5xp9dRmvd0c0U0twxlBYeBvXltOGUldhEgCwTyS_D74dcyO4TburKoctqcoopTGIJM7_3RzQfHVXc856NxKgZrrHNn0ZtVSj-bqFtZztObtxkSUsd9ysWstFaRJe83B0scRP3J-kuNfOvRwpM4KMTC7TKwdKaYP_-jryasFuWzoYQxTa4BXa4l8z' },
    { name: 'Yoga Studio', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtc-0-ImeEhcBnq5gcD5RPkD8ULl6UmC6vwlvpa1UOHYd-vYGNUy8vW7d_okXw30Hy3R8oei_ceWz4F0AURpEPb7R80s5niYY-htaV5vPwCBCSGri3qQVpMz2syQYSx8kTDRvuQR3rooPXzigZt3pSEomHD_zjNWlh0tnEGZ_gkag2PAw6OoZVPX2c24ClvcnRLs4KkJwylUimusoMNcUIVvl3MaGdZU2cwM-Lqj1p7vtgezFEpP53XpGKkasxkyToj-vVYenw7yaS' },
];

export default function WellnessPage() {
    return (
        <>
            {/* Hero */}
            <div className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
                <img alt="Spa massage room with candles and towels" className="absolute inset-0 h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcNuSrSqwjVvlkm5_OHkiEOgm3LLQtoQBvbiALibm60KeDB5R2MphqKZj9uEev77C1m7fhvz9UpKwqgZTLmlzS8yzxGbS42ti7BewHqJ5YXGRJP-6BrUcSS_547HcIXUdKs40koSoGmr7DbABQpme0oEPHgmfWfjzWlf6aa2F3CH0vlhwt02lqxn6gRVrxpo0YK6Ejq6YZiZUoBmHc_w4tRzapYUZGE5wfJ_SXMMF3ezav_wQS_c1D_6kkbN4ay-Begd3yrUjwRlEa" />
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-bg)] via-transparent to-transparent"></div>
                <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-4xl mx-auto">
                    <span className="mb-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-md">
                        Revitalize Your Spirit
                    </span>
                    <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl drop-shadow-md">
                        Sanctuary for the Soul
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-gray-100 sm:text-xl">
                        Escape the ordinary and immerse yourself in a world of serenity. Experience ultimate relaxation in our world-class spa and infinity pools.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row gap-4">
                        <button className="h-12 px-8 rounded-lg text-white font-semibold transition-transform hover:scale-105 shadow-lg" style={{ backgroundColor: 'var(--brand-primary)' }}>
                            View Treatments
                        </button>
                        <button className="h-12 px-8 rounded-lg bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold transition-colors hover:bg-white hover:text-stone-900">
                            Explore Facilities
                        </button>
                    </div>
                </div>
            </div>

            {/* Immersive Wellness + Facility Grid */}
            <div className="mx-auto w-full max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
                    <div className="flex flex-col justify-center gap-6">
                        <div className="flex items-center gap-2" style={{ color: 'var(--brand-primary)' }}>
                            <span className="material-symbols-outlined">self_improvement</span>
                            <span className="text-sm font-bold uppercase tracking-widest">Immersive Wellness</span>
                        </div>
                        <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl" style={{ color: 'var(--brand-charcoal)' }}>
                            Ancient techniques meets modern luxury.
                        </h2>
                        <p className="text-lg leading-relaxed text-stone-600">
                            Our holistic approach to wellness combines ancient healing traditions with state-of-the-art amenities. Rejuvenate your body and mind in our serene environment designed to reset your natural rhythm.
                        </p>
                        <div className="pt-4">
                            <a className="inline-flex items-center gap-2 font-bold hover:underline underline-offset-4" href="#" style={{ color: 'var(--brand-primary)' }}>
                                Learn about our philosophy
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </a>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {/* Infinity Pool - large */}
                        <div className="group relative overflow-hidden rounded-xl aspect-[4/5] sm:aspect-auto">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${facilities[0].image}')` }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6">
                                <h3 className="text-xl font-bold text-white">{facilities[0].name}</h3>
                                <p className="mt-2 text-sm text-gray-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100">{facilities[0].subtitle}</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-6">
                            {facilities.slice(1).map((f) => (
                                <div key={f.name} className="group relative flex-1 overflow-hidden rounded-xl min-h-[200px]">
                                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${f.image}')` }}></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                    <div className="absolute bottom-0 left-0 p-6">
                                        <h3 className="text-xl font-bold text-white">{f.name}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Quote Parallax */}
            <div className="relative w-full py-32 flex items-center justify-center">
                <img alt="Abstract water background" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiLKZLQUtjTZYmOa4ZFqfo24suidfm5DMILSG3uZtO9BbaUnnVCCGVsQRZVSdJ__BSiWrNGQ-cUI9zgHrioDlC7tzh9jf2jLJITPA9c2HH28LFpCsIqktgxg9X9O5jrIRY49vGzI4lbGt9fTvg2chM9va8F32Tw5PknczQwpYCUneBQA6h0v-reS6qvZ1bjEmeHbbXw60OWvdLRRZZHWV22qsE6kNNcrmPVfO4wgllYUb4W5mkdUBOWT450PUW_8tvmqd3nCXOOkcs" />
                <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-[2px]"></div>
                <div className="relative z-10 max-w-3xl px-6 text-center text-white">
                    <span className="material-symbols-outlined text-5xl mb-6 opacity-80">water_drop</span>
                    <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4">&ldquo;The body heals with play, the mind heals with laughter, and the spirit heals with joy.&rdquo;</h2>
                    <p className="text-lg opacity-80 italic">— Proverb</p>
                </div>
            </div>

            {/* Curated Treatments Accordion */}
            <div className="bg-white">
                <div className="mx-auto w-full max-w-[960px] px-6 py-20 lg:py-28">
                    <div className="mb-12 text-center">
                        <span className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--brand-primary)' }}>Service Menu</span>
                        <h2 className="mt-3 text-3xl font-bold sm:text-4xl" style={{ color: 'var(--brand-charcoal)' }}>Curated Treatments</h2>
                        <p className="mt-4 text-stone-500">Select a category to view our offerings.</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        {treatments.map((t) => (
                            <details key={t.title} className="group rounded-xl border border-stone-200 bg-stone-50 open:bg-white open:shadow-md transition-all duration-300" open={t.defaultOpen || undefined}>
                                <summary className="flex cursor-pointer list-none items-center justify-between p-6 [&::-webkit-details-marker]:hidden">
                                    <div className="flex items-center gap-4">
                                        <div className="flex size-10 items-center justify-center rounded-full transition-colors" style={{ backgroundColor: 'rgba(166,138,104,0.1)', color: 'var(--brand-primary)' }}>
                                            <span className="material-symbols-outlined">{t.icon}</span>
                                        </div>
                                        <span className="text-lg font-semibold" style={{ color: 'var(--brand-charcoal)' }}>{t.title}</span>
                                    </div>
                                    <span className="transition-transform duration-300 group-open:rotate-180 text-stone-400">
                                        <span className="material-symbols-outlined">expand_more</span>
                                    </span>
                                </summary>
                                <div className="px-6 pb-6 pt-0">
                                    <p className="mb-6 text-stone-600">{t.desc}</p>
                                    <div className="flex flex-col gap-4 border-t border-dashed border-stone-200 pt-4">
                                        {t.items.map((item) => (
                                            <div key={item.name} className="flex justify-between items-baseline">
                                                <div>
                                                    <h4 className="font-medium" style={{ color: 'var(--brand-charcoal)' }}>{item.name}</h4>
                                                    <p className="text-sm text-stone-500">{item.duration}</p>
                                                </div>
                                                <span className="font-semibold" style={{ color: 'var(--brand-primary)' }}>{item.price}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </details>
                        ))}
                    </div>
                    <div className="mt-12 flex justify-center">
                        <button className="flex items-center gap-2 font-bold transition-colors hover:opacity-70" style={{ color: 'var(--brand-primary)' }}>
                            <span>Download Full Menu (PDF)</span>
                            <span className="material-symbols-outlined text-sm">download</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
