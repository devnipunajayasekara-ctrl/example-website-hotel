import Link from 'next/link';

const featuredOffer = {
    badge: 'Signature Experience',
    title: 'The Royal Suite Experience',
    desc: 'Experience the pinnacle of luxury with our signature suite package. Includes private butler service, round-trip airport transfers in a luxury sedan, and an exclusive 7-course tasting menu experience at our rooftop restaurant.',
    perks: ['Butler Service', 'Airport Transfers', 'Private Dining'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9EM7Y2wdvjr30-pLFZXwo1iMpMulqmS4Dsee8kvxY_xHS-mXpKoqRyzLTSSU9E5_OZ1e6eecgFtJOfcHD3v-jQQ7XL5Q6UnRXVy54VuE5G9B2ySxvmPa05JXzdebYtMxT4SKBYUc1ejKP4Ud-S0xoP78dJ7gQeCBjMZP-ThK4ERHPu4YaqRi3wNAvK9kpeN0-Pq6PYzOo9w3eTIUSmJbqNzKx2FLjDmrgYmGLq9GWu85bqL2upjuB6r_QCx7elhA5_NWhJ13DW73h',
};

const offers = [
    { tag: 'Couples', title: 'Romantic Escape', desc: 'Rekindle the romance with a bottle of champagne upon arrival, a couple\'s massage, and late check-out.', price: 'From $450 / night', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAD8viHIU8vyt289l9WQoMQAgIAYemqwadS7fQt8mRz6PRSrxUPQBGlCD8Xnm9HgKP-6x6yiDhPU0j_dzVPxtEcQzMZbUo3NFIKvoVIQsx92IbqwFP_Ud5R9_Ygxx5gC3yTbRYLMHLwXWt1TJNQvCbxRcaiFr562nuSyIgfht8YOKveeOKv8VVvhEcf7BZRDN1RHZWu-pTqTqX-4eEpOMZwGn4hkGF13irQ0YiKuHRE_FzKAEo8az1EzKZvD1MAcsmMdnWV3gsWQrR' },
    { tag: 'Wellness', title: 'Wellness Weekend', desc: 'Rejuvenate your body and mind with unlimited access to the thermal spa, a 60-minute treatment, and healthy breakfast options.', price: 'From $380 / night', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARzmCQdabgcF3ScT6NRinLS3jpnfQ4wvgjWPYliPRYWy1NOPGZSH9rPHcCa9OF2n7mej1HJ4qPKNnpo0QXR7QUS1jejBIkcISYdzPljN4P24GaPyk_R6MCCrrPc2Iw3vqrs6-OL3PWAhaljsj9ZWHapynAGk0Fy7ZQ6Qvlt39uNTnAYWosijo7hv4DRbHWWs0Qv-U-ST4_WbpXErRyU_hzm8z9rfZS00uSbJxdPFV8B1P8ZfXg9IjeO4B7RvXoFp_gJKsuKokhGYPK' },
    { tag: 'Savings', title: 'Early Bird Special', desc: 'Plan ahead and save 20% on your luxury stay when you book at least 30 days in advance. Non-refundable.', price: 'Save 20%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFBQxVquf0KoLaeDB5mzfzMG1DIQj36CLco7EthVdwnbWwbAKJv9wuU5n8WO88RNXEquZT83ZbbBp-xDwrr2WITEQneNfQ-WdGUPCPpFEMQH4Y1NpK2XDXMINCwHTICM60nqYDpCRfYr6FX0i9br5OPQeT0rB9zZcX_v8J4_i32vdiO_m9jn71hrax-UiWWwtR-IkByN0jmfGhEeYkhDfKiw1-agJtrQDX-5FCQVrC1BEEPU4rOhDrDxVafV-xI8uKkZQLotwJ9QsI' },
    { tag: 'Dining', title: 'Gourmet Getaway', desc: "A culinary journey featuring a chef's table dinner, wine pairing class, and daily breakfast in bed.", price: 'From $520 / night', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9gEc-brOZG3sdtxsHJE5VuBLmP58sb2RWwfnIQgKl9_8hWVkrUxihOa2Yw6AMeUZrxb6sVLsEZyIJCshIYGK8WkA2bZBI62EOJ2iOoDPHL8FUzgum29OyzbmNdtFZyuf5ObJIulIblNmEdLbqqDbRSo_wi2VN0sOLuOpcWv6FpTbleDzq0dDmoBZH5191ZOi28HfkkXe7wKwc9de1AwNQXi9XlYHcegUGaOCCGrUcbOXBj_zJJc2Tz4tBK8sP8ylO3AQRC5G0oMaQ' },
    { tag: 'Business', title: 'Executive Stay', desc: 'Designed for the modern traveler with high-speed wifi, meeting room access, and express laundry service.', price: 'From $320 / night', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7Aw3rLA9tmw1VuB88lsADFQ5RwMY0agNBavFcR9-oqXebuxYGlwPuiaD1LR1foLZQZ6qqlQzaJOc_WeSsGfOqaPEBvq20JM4o-eroSl1DXPPR-CxMH7gSv-bB4nmrZwLBrrsOb95h8pyD5VLD-C_TEztGWicJG43eRqWRlRjXIxTx43hpgwVKfq7lYNXZisE6-5q3-C6hkqbT1xZk08Vd0cgT4HARYWoVaCDHiQxxZAox4oOVQZ59H6mwV4wwnNYqLvsqORc21fsf' },
    { tag: 'Family', title: 'Family Retreat', desc: 'Fun for everyone. Includes connecting rooms, kids club access, and complimentary family breakfast.', price: 'From $600 / night', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkeG0kDu3EKygZPEZrmK5hq6i5ZpFxIZbGBV4AVGWXBfbKwvLK6FvvwOGlPmfW0Na03w-jtoIv7C8h0QaTpsS2_wF7b95foWAwyIlpLPxMTRF0qR7zuhRbawb1uhHEJ5M4Z0E7AysJh9ZTBv7HhxSiCxSajHueI4b7IDnwJzdSNPom3WeQwQQjv-0ScRvE4bA659Xms7LzwT-ZGMGK-Pd7LBcJoicgNNvMnY-n6E2dUCm2fNizLRM27F3-8HT8wMFX5n67aXOX633m' },
];

const filters = ['All', 'Romance', 'Wellness', 'Dining'];

export default function OffersPage() {
    return (
        <div className="flex flex-col items-center w-full">
            {/* Hero */}
            <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/30 z-10"></div>
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDoeJcwl4BsKIQri5GLBPY6_Lf1WxC8IRh-cQYGPHcqPVV2yIsP3Umi-7dJPEtLO-vJWainIMY8Sv7i9A9QlFHCdvGHNFzIHOXRjsNkUvW8CvUdZDTqd1PPtYtEj8xkB82uFFZPjPtLY7XhcZSTQjgJ4U61zbnzdzN79-9WWIOleaMhw4eeIdptb8pmebbjml-e3OaoVNlTlPKfRZ7pf-BQ2qHbezEX9USZElY1TiuFZ0j74v5c8s77jAmDGzpf6-AuoI4w0KW7SeqM')` }} role="img" aria-label="Luxury hotel lobby"></div>
                </div>
                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-6">
                    <span className="text-white/90 text-sm md:text-base font-medium tracking-[0.2em] uppercase">Curated Experiences</span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-sm font-serif">
                        Exclusive Offers &amp; Packages
                    </h1>
                    <p className="text-white/90 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
                        Enhance your stay with our thoughtfully designed packages for relaxation, romance, and indulgence.
                    </p>
                </div>
            </section>

            {/* Featured Offer */}
            <section className="w-full max-w-[1280px] px-6 py-16 lg:py-24 mx-auto">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center bg-white rounded-2xl p-6 lg:p-10 shadow-sm border border-stone-100">
                    <div className="w-full lg:w-1/2 aspect-[4/3] rounded-xl overflow-hidden relative group">
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                        <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url('${featuredOffer.image}')` }} role="img" aria-label="Couple enjoying champagne"></div>
                    </div>
                    <div className="w-full lg:w-1/2 flex flex-col gap-6 justify-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-50 w-fit border border-stone-200">
                            <span className="material-symbols-outlined text-sm" style={{ color: 'var(--brand-primary)' }}>star</span>
                            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--brand-charcoal)' }}>{featuredOffer.badge}</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--brand-charcoal)' }}>{featuredOffer.title}</h2>
                        <p className="text-stone-500 text-lg leading-relaxed">{featuredOffer.desc}</p>
                        <div className="flex flex-wrap gap-4 pt-2">
                            {featuredOffer.perks.map((p) => (
                                <div key={p} className="flex items-center gap-2 text-sm" style={{ color: 'var(--brand-charcoal)' }}>
                                    <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>check_circle</span>
                                    <span>{p}</span>
                                </div>
                            ))}
                        </div>
                        <div className="pt-4">
                            <Link href="/reservation" className="inline-flex items-center gap-2 font-bold text-base transition-colors group hover:opacity-70" style={{ color: 'var(--brand-primary)' }}>
                                <span>Reserve This Package</span>
                                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Packages Grid */}
            <section className="w-full max-w-[1280px] px-6 pb-24 mx-auto">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: 'var(--brand-charcoal)' }}>Seasonal Collections</h3>
                        <p className="text-stone-500">Curated stays for every occasion.</p>
                    </div>
                    <div className="hidden sm:flex gap-2">
                        {filters.map((f, i) => (
                            <button key={f} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${i === 0 ? 'bg-stone-100' : 'hover:bg-stone-100 text-stone-500'}`} style={i === 0 ? { color: 'var(--brand-charcoal)' } : undefined}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {offers.map((offer) => (
                        <div key={offer.title} className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-stone-100">
                            <div className="relative aspect-[3/2] overflow-hidden">
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${offer.image}')` }}></div>
                                <div className="absolute top-4 left-4 z-20">
                                    <span className="bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider" style={{ color: 'var(--brand-charcoal)' }}>{offer.tag}</span>
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h4 className="text-xl font-bold mb-2" style={{ color: 'var(--brand-charcoal)' }}>{offer.title}</h4>
                                <p className="text-stone-500 text-sm leading-relaxed mb-6 flex-1">{offer.desc}</p>
                                <div className="flex items-center justify-between border-t border-stone-100 pt-4">
                                    <span className="text-sm font-medium text-stone-500">{offer.price}</span>
                                    <Link href="/reservation" className="text-sm font-bold border border-stone-200 px-4 py-2 rounded-lg hover:bg-stone-50 transition-colors" style={{ color: 'var(--brand-charcoal)' }}>
                                        View Offer
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section className="w-full bg-stone-100 py-16 px-6">
                <div className="max-w-xl mx-auto text-center flex flex-col gap-6">
                    <span className="material-symbols-outlined text-4xl" style={{ color: 'var(--brand-primary)' }}>mail</span>
                    <h3 className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--brand-charcoal)' }}>Unlock Exclusive Privileges</h3>
                    <p className="text-stone-500">Sign up for our newsletter to receive secret offers and updates on upcoming events.</p>
                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                        <input className="flex-1 h-12 px-4 rounded-lg border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/50" placeholder="Your email address" type="email" />
                        <button className="h-12 px-6 rounded-lg text-white font-bold transition-colors hover:opacity-90" style={{ backgroundColor: 'var(--brand-charcoal)' }}>Subscribe</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
