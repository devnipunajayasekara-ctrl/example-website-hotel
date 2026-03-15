'use client';

import { useRef } from 'react';

const suites = [
    {
        name: 'The Royal Suite',
        price: '$850',
        details: '1200 sq ft • City View • Butler Service',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzT93yUTb_3TVGkluBM_9vdtK7M1VRUkoTaj4j_IgnLg2Utf-Pjttn3Wb2TJx1h0lz14nOPZKLC61NARcE24_B68f0aaqfarI0haVTLYP6xyszkaRcteCHIAYYOQvpW34r76IRdp-bJtVh-G_cml0WBUhbVBUqB_Z_G67EH1z1eV3-umfoof98zLdlXxpmxGVX_XfRnL7mXRLku86GNtc83KpMm_ReIWB1xug_CMR4uTpBYJpOXHdTAcNfCxAfMGu2Pgs-joKX15wH',
    },
    {
        name: 'Executive Suite',
        price: '$600',
        details: '850 sq ft • Skyline View • Lounge Access',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfLsGpZvtkpekiSg3XwY5llS8UtTbcSGcrlc1wA0ZsYHtRDsQxIeyqJkEJe-71lfIvXtPLP1DYFqmCh_aHrYsVrimJjblnsRtyIS4X44w1vft-jRvsQWSAm-AGuIBeKbFGodwsle7UF3O66kYgaTVUupHHu438T8kw1Zq5n5U8WP5Ub579wP6Cavi8Of44E4sFKJ0e7R7NKRkzWceNHIlzrYINka_feMmStEMAQXeeBpYfWChDMGRMMbtZSUz71JsCKg7UJQoSmkLS',
    },
    {
        name: 'Garden Terrace',
        price: '$450',
        details: '500 sq ft • Private Balcony • Soaking Tub',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxyJVa3kNdqyl_Uv0cCndOS0S949HBPHz_afAXg9Iy3MNMhGd9l--FtJITp-9Ct8L9bPoun8VJ56VEgomU9cVYcPXvFb1Gif67lBa99n_4dcGi012PPXoE7smZNJGWck0JnUirGyfpyZTcV7m7qbzzyYgNoNG5Ug0j4GRG79E3xgHhsG8apSRVH3wsBraWjixPfDZfDCVlJtnbBzhJD0IQdEIoD7w1zNZ4RupecMByL2rjOE6j13rN_K8t-XX99maFUyMXlaAiDfkh',
    },
    {
        name: 'Deluxe Twin',
        price: '$350',
        details: '400 sq ft • Courtyard View • Work Area',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlIG_ooANqt7ygt6JJKQHmdJwd_pXOfsBEDL9H6yvoxUes-DO0OzPUeJW9i1TL5QuQK755yvPhtS15A1DKONHDvp37M-kdXOq1ZGNvgleFqfL0LqzrF9gx1KDZ9Cq_HLKVp6EnCwfdHQPW6sqff78AO83xs23psmTU0ECLP64uL8NL9V-pzqX2H1FnMo5E1cW_XtSwvK3DHJrq84FB8ZJ2lgi5C-6Fiui0qqhRAb0zBBBJKnPbe9SUtEt4pg1g-VzV6gmrKmQCVRUf',
    },
];

export default function SuitesCarousel() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (!scrollRef.current) return;
        const cardWidth = scrollRef.current.querySelector('div')?.offsetWidth ?? 450;
        const gap = 24; // gap-6 = 24px
        const scrollAmount = cardWidth + gap;
        scrollRef.current.scrollBy({
            left: direction === 'right' ? scrollAmount : -scrollAmount,
            behavior: 'smooth',
        });
    };

    return (
        <section className="py-20 border-y" style={{ backgroundColor: 'var(--brand-bg)', borderColor: 'var(--brand-bg-soft)' }}>
            <div className="px-6 md:px-12 mb-10 flex items-end justify-between max-w-[1440px] mx-auto">
                <div>
                    <span className="text-xs font-bold uppercase tracking-widest mb-2 block" style={{ color: 'var(--brand-primary)' }}>Accommodations</span>
                    <h2 className="text-3xl md:text-4xl font-serif" style={{ color: 'var(--brand-charcoal)' }}>The Suites Collection</h2>
                </div>
                <div className="hidden md:flex gap-2">
                    <button
                        onClick={() => scroll('left')}
                        className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:text-white"
                        style={{ borderColor: 'rgba(44,44,44,0.2)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--brand-primary)'; e.currentTarget.style.borderColor = 'var(--brand-primary)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = ''; e.currentTarget.style.borderColor = 'rgba(44,44,44,0.2)'; }}
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:text-white"
                        style={{ borderColor: 'rgba(44,44,44,0.2)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--brand-primary)'; e.currentTarget.style.borderColor = 'var(--brand-primary)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = ''; e.currentTarget.style.borderColor = 'rgba(44,44,44,0.2)'; }}
                    >
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                </div>
            </div>
            {/* Scroll Container */}
            <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-6 px-6 md:px-12 pb-8 hide-scrollbar snap-x snap-mandatory"
            >
                {suites.map((suite, i) => (
                    <div key={i} className={`snap-start min-w-[85vw] md:min-w-[450px] flex-shrink-0 group cursor-pointer ${i === suites.length - 1 ? 'pr-12' : ''}`}>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-4">
                            <img
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                src={suite.image}
                                alt={suite.name}
                            />
                            <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded">
                                From {suite.price}
                            </div>
                        </div>
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-serif mb-1 transition-colors" style={{ color: 'var(--brand-charcoal)' }}>{suite.name}</h3>
                                <p className="text-sm text-stone-500">{suite.details}</p>
                            </div>
                            <span className="material-symbols-outlined text-stone-300 group-hover:opacity-80 transition-colors">arrow_outward</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
