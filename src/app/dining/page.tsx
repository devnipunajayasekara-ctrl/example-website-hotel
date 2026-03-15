/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

const restaurantMenu = [
    { name: 'Wild Mushroom Risotto', desc: 'Truffle oil, parmesan crisp, thyme', price: '$38' },
    { name: 'Pan-Seared Scallops', desc: 'Cauliflower purée, pancetta, green apple', price: '$42' },
    { name: 'Wagyu Beef Tartare', desc: 'Quail egg, capers, toasted brioche', price: '$36' },
];

const barMenu = [
    { name: 'Smoked Old Fashioned', desc: 'Bourbon, maple, angostura, hickory smoke', price: '$22' },
    { name: 'Lavender Gin Fizz', desc: 'Botanical gin, fresh lemon, lavender syrup', price: '$20' },
    { name: 'Artisan Cheese Board', desc: 'Local cheeses, honeycomb, crackers', price: '$32' },
];

const galleryImages = [
    { alt: 'Chef delicately plating a gourmet dish', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxEz4jJpUDBdJLN2rS1j09R5j1Zw-05LPbmp_Xa3yfMlJiyrSZa54v1a6MBWSyEGMXaWon1mZz4VI2pWVe8clYNHXjXJB4cVQfSvs6wu7Tk7AVjiPoiKCPjhzfNjZEa19M0cO6nIHIbwcNCf_LYx9e_wDVqc6hffprpfCmqZMPMzdVhDu-exrh15j5r3jEiYL5fgral7HMpCq--XAP36b0mhqymyjtLo3qRL8m_bmG3ptTHuKRGHwpIcQ5O91Dps5u7tU2QiPffkxa' },
    { alt: 'Luxurious dining room with velvet chairs', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXVUotKzl-3EDmJVCrhruKOuZh2X0cPsCyspG0WNQ_jo_q2IC4oCTtcJRf24nCZIQcwkfOf2EPSJGR_orJVMYLqXCHdawy7neU0nuh2AxbrQs_YWdOM3da2-nlxaKRmyTY2t3Ybap0YB02GZmE4HS2HYwYmpAKXor2Pj509RROEGkRDhCXGYzQy0FlwLxpd28gGDl7u79537di1-DGfZs0sLr7lyw4Tk7vSvh14rqTQhW2UfoUPI8bQhQMm697vA-P3CMMixrOiMoY' },
    { alt: 'Bartender pouring a cocktail', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEY6DfUQeceW4vv463x-PuQnAQvYICsXKv4Wj2GJfRBeT62vjwj4k5-xtU0sFQaajAT2zrnZ4Lf9dITgOGgqTUyHaQMzz7yBPOrmjtYbO37Y2qnNFfvvG_wLo6sdmf1io6YMuIjPnC6KcyYT2F8uTZFW1W_ieZ0ratCymXCmAAABjvyq3IciPyXDo8zlxnhDYKi5ChyaZxE4yyT1B8i4quncAVRQxVPaUncbmFWQ5Sae6l-i9kAaUosp6kBphzuusO8w3Hd1_WQGBG' },
    { alt: 'Gourmet steak dish with rosemary', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiLhr1Es9LEZLaMJXvTMrZu5FOcHD074xJGGYupvjcy6ISfJAGPCbVM3ODHBpG__hDF3T3FcZg0XbF2ybK2nsAcoXTRtHnKsZcMHnzBbkR1CLvPVVCibgYao_tQd_5ot0HMV5iOf35l1S6Zxolg6eQFjkRdPjfHUQFu665BaNTdxg3-z3yZr5K1wqRzOyPbxA2OGu2ImfVuMOVb2IGaPIV5LGrP4NvkU8YhCVbFVtaR7d94uaC8ae0vxH6IOpGi9vBfl05izc5KWEr' },
    { alt: 'Friends toasting with wine glasses', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYEEkLPL7ANCLgt2LtU7W65CoWL1jyNWcL-sWsHHV7_o2tPJlfLmWsgk006zKUhoairdlHronQKa5GkYj88QC-tjBmYk0U3Jf6qHO61-3wjI5isVIJvHG2IbnGtsZA_vQ3Pib2XvHCiHXCoasGiKJ0GZaxfntJ-sgNcX9AIBoaG6LHzcraNiuRvcqmm9TKPPP4gcPU2jJdEYcSPstTWdBIiQdfoCov8v0BEAG-pcegOnml_7TL_GDvPxDYVb24p9J6dSuGODI5x1Wb' },
    { alt: 'Fresh seafood on ice', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5DZc_97MOQ-uQ3NPBgCsneyoU88y3HFZ5iyM9w2ozqeEOdycN33wR2Y5ATTKvW4lzfs3Tyb8Voidv0213DDWxhItLUduoQGW3tZp1l15moSSLmhlOiCA5YdFLvyMApb_LBKekVkFUkO_wDSEgssEGeJJNCVLbBSy_qJ_5pl8nu8QfIu_uty58nl1DWY_UxfDzPHZPyFQjy83e5iS-1gYB_AKChRM6JbB4PrG55_48jFn_BHovS07DRSZbSUDFhy4j3MAjpuLdf8-x' },
];

function MenuCard({ title, items }: { title: string; items: typeof restaurantMenu }) {
    return (
        <div className="bg-white p-6 rounded-lg border border-stone-200 shadow-sm">
            <h3 className="font-serif italic text-xl mb-4 border-b border-stone-200 pb-2" style={{ color: 'var(--brand-primary)' }}>{title}</h3>
            <ul className="space-y-4">
                {items.map((item) => (
                    <li key={item.name} className="flex justify-between items-baseline gap-4 group cursor-default">
                        <div className="flex flex-col">
                            <span className="font-serif text-lg group-hover:text-[var(--brand-primary)] transition-colors" style={{ color: 'var(--brand-charcoal)' }}>{item.name}</span>
                            <span className="text-xs text-stone-400">{item.desc}</span>
                        </div>
                        <span className="font-serif text-lg" style={{ color: 'var(--brand-primary)' }}>{item.price}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function DiningPage() {
    return (
        <div className="flex flex-col items-center w-full">
            {/* Page Title */}
            <section className="w-full max-w-[1280px] px-6 py-12 md:py-20 text-center">
                <h1 className="text-4xl md:text-6xl font-serif italic mb-4" style={{ color: 'var(--brand-primary)' }}>Gastronomy</h1>
                <p className="max-w-2xl mx-auto text-stone-500 text-lg">
                    Embark on a culinary journey where seasonal ingredients meet artistic presentation in spaces designed for connection and celebration.
                </p>
            </section>

            {/* Section 1: The Signature Restaurant */}
            <section className="w-full max-w-[1280px] px-6 py-10">
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
                    {/* Image */}
                    <div className="w-full lg:w-1/2 relative group rounded-xl overflow-hidden shadow-xl aspect-[4/3]">
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-500"></div>
                        <div
                            className="w-full h-full bg-center bg-cover bg-no-repeat transform group-hover:scale-105 transition-transform duration-700"
                            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBnBQSpf_BgpN6s9VLoVaqUiN1vLX4CaCh5XdWdFUKr9fDPn1uBcMlY_Gm7Sv-VcrYaIHpurGTUM53sJ2Sy1bCxvJzRW4EzgXBPB8uUulPVi4BACeWqZqLOS-gYM7F9EWSBZWiUhM3g64z0dJwHbDOKVNtfdey2nLIFluw6_oqTbeT5Ny792qczhePtPO3M-jVHwZtulEbnl1kCo0qBlqeg8UwCb9vwbcS_SOBX3wRU1mfqlw4LWhvgLK6hRiUPL41BCTvZc-52z52y')` }}
                            role="img"
                            aria-label="Elegant fine dining restaurant interior"
                        ></div>
                    </div>
                    {/* Content */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-8 justify-center h-full pt-4">
                        <div className="flex flex-col gap-4 text-left">
                            <div className="flex items-center gap-2" style={{ color: 'var(--brand-primary)' }}>
                                <span className="material-symbols-outlined text-sm">restaurant</span>
                                <span className="text-xs font-bold uppercase tracking-widest">Fine Dining</span>
                            </div>
                            <h2 className="text-4xl font-black leading-tight tracking-tight" style={{ color: 'var(--brand-charcoal)' }}>
                                The Signature Restaurant
                            </h2>
                            <p className="text-stone-600 leading-relaxed font-light">
                                Experience culinary excellence with our farm-to-table approach, featuring seasonal ingredients and an extensive wine list in an elegant setting.
                            </p>
                        </div>
                        <MenuCard title="Menu Highlights" items={restaurantMenu} />
                        <div className="flex gap-4 pt-2">
                            <button className="flex-1 lg:flex-none rounded-lg h-12 px-8 text-white text-sm font-bold tracking-wide transition-all shadow-md hover:opacity-90" style={{ backgroundColor: 'var(--brand-primary)' }}>
                                View Full Menu
                            </button>
                            <Link href="/reservation" className="flex-1 lg:flex-none rounded-lg h-12 px-8 bg-white border border-stone-300 text-sm font-bold tracking-wide transition-all hover:bg-stone-50 flex items-center justify-center" style={{ color: 'var(--brand-charcoal)' }}>
                                Reserve a Table
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Divider */}
            <div className="w-full max-w-[200px] h-[1px] my-10" style={{ backgroundColor: 'rgba(166,138,104,0.3)' }}></div>

            {/* Section 2: The Rooftop Bar */}
            <section className="w-full max-w-[1280px] px-6 py-10 mb-10">
                <div className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-16 items-start">
                    {/* Image */}
                    <div className="w-full lg:w-1/2 relative group rounded-xl overflow-hidden shadow-xl aspect-[4/3]">
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-500"></div>
                        <div
                            className="w-full h-full bg-center bg-cover bg-no-repeat transform group-hover:scale-105 transition-transform duration-700"
                            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuACSrD7dHf6gYm_Cyy79J8gn8jNeUnbRonIM8csYixzDURlSCRnfjChp_Oh_lI7rRLXTtre-ghypUCvWCqz-yAkS_Ug5P11DrM9bjbgWXEfWI7aZJflT3N00eEKelniLAw9CkAR1E3B8WkIIW-Si6Vr0gcnnvvvkWFBE8QZhRTQkS4IFnMsuW77kxYp8JLDkDTVCp0EV9yTsy5z1Dl7pucmkxVDK0FqJDoZaXKGyUmLw25zE5F-fpsWjw3hPhuu8vzzpeofNBcVHDsf')` }}
                            role="img"
                            aria-label="Rooftop bar at sunset with city skyline"
                        ></div>
                    </div>
                    {/* Content */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-8 justify-center h-full pt-4">
                        <div className="flex flex-col gap-4 text-left">
                            <div className="flex items-center gap-2" style={{ color: 'var(--brand-primary)' }}>
                                <span className="material-symbols-outlined text-sm">local_bar</span>
                                <span className="text-xs font-bold uppercase tracking-widest">Cocktails &amp; Lounge</span>
                            </div>
                            <h2 className="text-4xl font-black leading-tight tracking-tight" style={{ color: 'var(--brand-charcoal)' }}>
                                The Rooftop Bar
                            </h2>
                            <p className="text-stone-600 leading-relaxed font-light">
                                Sip on handcrafted cocktails while enjoying panoramic city views. An intimate atmosphere with bronze accents and plush seating awaits you.
                            </p>
                        </div>
                        <MenuCard title="Signature Sips" items={barMenu} />
                        <div className="flex gap-4 pt-2">
                            <button className="flex-1 lg:flex-none rounded-lg h-12 px-8 text-white text-sm font-bold tracking-wide transition-all shadow-md hover:opacity-90" style={{ backgroundColor: 'var(--brand-primary)' }}>
                                View Drinks List
                            </button>
                            <Link href="/reservation" className="flex-1 lg:flex-none rounded-lg h-12 px-8 bg-white border border-stone-300 text-sm font-bold tracking-wide transition-all hover:bg-stone-50 flex items-center justify-center" style={{ color: 'var(--brand-charcoal)' }}>
                                Book a Table
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Atmosphere Gallery */}
            <section className="w-full bg-stone-100 py-20">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="flex flex-col items-center mb-12 text-center">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--brand-primary)' }}>Visual Experience</span>
                        <h2 className="text-4xl md:text-5xl font-black" style={{ color: 'var(--brand-charcoal)' }}>Atmosphere</h2>
                    </div>
                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                        {galleryImages.map((img, i) => (
                            <div key={i} className="break-inside-avoid relative group rounded-lg overflow-hidden cursor-zoom-in">
                                <img alt={img.alt} className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700" src={img.src} />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-white text-3xl drop-shadow-lg">visibility</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
