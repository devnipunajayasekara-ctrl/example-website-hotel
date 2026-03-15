/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const oct2023 = { offset: 3, days: 31, selected: 5 };
const nov2023 = { offset: 3, days: 30, selected: 7 };

function CalendarMonth({ label, month }: { label: string; month: typeof oct2023 }) {
    const blanks = Array(month.offset).fill(null);
    const days = Array.from({ length: month.days }, (_, i) => i + 1);
    return (
        <div className="flex-1 w-full">
            <div className="flex items-center justify-between mb-8">
                <button className="p-2 hover:bg-stone-100 rounded-full transition-colors" style={{ color: 'var(--brand-charcoal)' }}>
                    <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <span className="font-serif font-medium text-xl tracking-wide">{label}</span>
                <button className="p-2 hover:bg-stone-100 rounded-full transition-colors" style={{ color: 'var(--brand-charcoal)' }}>
                    <span className="material-symbols-outlined">chevron_right</span>
                </button>
            </div>
            <div className="grid grid-cols-7 text-center gap-y-3">
                {daysOfWeek.map((d, i) => (
                    <div key={i} className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">{d}</div>
                ))}
                {blanks.map((_, i) => <div key={`b${i}`}></div>)}
                {days.map((d) => (
                    <button
                        key={d}
                        className={`h-10 w-10 mx-auto flex items-center justify-center rounded-full text-sm transition-colors ${d === month.selected
                            ? 'text-white font-medium shadow-md'
                            : 'font-light hover:bg-stone-100'
                            }`}
                        style={d === month.selected ? { backgroundColor: 'var(--brand-primary)' } : undefined}
                    >
                        {d}
                    </button>
                ))}
            </div>
        </div>
    );
}

const benefits = [
    { icon: 'verified', title: 'Best Rate Guarantee', desc: 'Book directly with us to receive the best available rate for your suite, guaranteed. No hidden fees.' },
    { icon: 'upgrade', title: 'Priority Upgrades', desc: 'Enjoy room upgrades upon arrival when available, exclusively for our direct booking guests.' },
    { icon: 'spa', title: 'Complimentary Spa Credit', desc: 'Indulge in our Sanctuary Spa with a complimentary $100 credit per stay to rejuvenate your senses.' },
];

const facilitiesLeft = [
    { icon: 'wifi', label: 'High-Speed Wi-Fi' },
    { icon: 'room_service', label: '24h Room Service' },
    { icon: 'wine_bar', label: 'Curated Mini-Bar' },
    { icon: 'bed', label: 'Premium Linens' },
];
const facilitiesRight = [
    { icon: 'tv', label: 'Smart TV' },
    { icon: 'coffee_maker', label: 'Nespresso Machine' },
    { icon: 'soap', label: 'Luxury Toiletries' },
    { icon: 'lock', label: 'In-room Safe' },
];

const otherRooms = [
    { name: 'Junior Suite', desc: 'An intimate open-plan suite featuring a dedicated seating area and panoramic city views.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO8mDf4TUvf14XpRuLc6LmxnOz2f1mrRXxLtQU3joOErDxZwRmejsdNc98-2NytHJX6SOckrNJ1I358C-B-pCL9zkSRxKFJ2aYuigSP7rS3DzcW_S2QwrPxcVTbA_Hheh8GBvVYrtUDqsz_fOvGVxr-Eof9XaoG6pR3suLhdNmuuL_UGIsZooo6hkoBwmp7faBZqc5Dy3jrdoymN-dodsy6JxqvL7tFHMDVNUHRZ0CtHplmHsRjBCsmk7UqjpnQ0OPOqtbCo3rbxWL' },
    { name: 'Terrace Room', desc: 'Seamlessly blending indoor and outdoor living with a private furnished terrace.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApdUAI72bgdGowft5lSbYcebWeEPoi6hkUiYCrEYaYoNi7BWKPcsyk9vw9Tt5Gso8NrdqDIl7UxV6p2A0O1RMH4CfTETh5AFXJYs3RTcHHeKGUup4vPu1-gidqCQ6571GM-d7uOZ3J8aNbGGJRpgmQfQchxNxK859g6-2cNM9oPGkEWpnDyzHOyegw3wh5WOuP2tCPdFIT4T9phErX8AsCfOTMSP3auyP7y9OoqTBIkl6MBS687qQTjHC6wiuXK-MWieZSyxb11vsj' },
    { name: 'Executive Suite', desc: 'Spacious luxury designed for both relaxation and productivity, with separate living area.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW0rAmAlu2Xcm1uLA09EVlIZk5BkMs0xTo4MwI3uVh6tEIePCq3vaqW372w16T6lGDuIS6j5gNPjoPVf1MYU4Z3DHisVKy8xYkx_CMLHY7mAqv3slUs2EtVB_WTVdJUfoBjhx5CQbeebd7ZkET71dto1Gcw8gTMLVY_uz1e2-eA5MQSiUK-QRJ5K3kEOh7uX0whoeZTSMKZcIGLY7Rcz3wTmPxd3X3msSPIMCxwBZ0k3aa_CEWty1LZRSI29JUuYlW-L17GNOCNHvr' },
];

export default function ReservationPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative h-[70vh] w-full bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2670&auto=format&fit=crop')` }}>
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto space-y-6">
                    <p className="text-sm md:text-base font-medium tracking-[0.2em] uppercase opacity-90">Welcome to Serenity</p>
                    <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-tight">PLAN YOUR <br /> ESCAPE</h2>
                    <div className="w-24 h-px bg-white/60 mx-auto mt-8"></div>
                </div>
            </section>

            {/* Intro text */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h3 className="font-serif text-3xl md:text-4xl" style={{ color: 'var(--brand-charcoal)' }}>Finding Your Sanctuary</h3>
                    <p className="text-stone-500 text-lg leading-relaxed font-light">
                        In a world that never stops, pause is a luxury. We invite you to step into a space where time slows down, where every detail is curated for comfort, and where the light falls just right.
                    </p>
                </div>
            </section>

            {/* Calendar + Guest Form */}
            <div className="flex flex-col items-center pb-20 px-4 sm:px-8 -mt-10 relative z-20">
                <div className="w-full max-w-[1100px] flex flex-col gap-10">
                    <div className="w-full max-w-3xl mx-auto mb-4">
                        <div className="flex justify-between items-end mb-4">
                            <div>
                                <p className="text-2xl font-medium font-serif" style={{ color: 'var(--brand-charcoal)' }}>Dates &amp; Guests</p>
                                <p className="text-sm text-stone-500 mt-1 font-light">Select your stay dates to view availability.</p>
                            </div>
                            <p className="text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--brand-primary)' }}>Step 1 of 3</p>
                        </div>
                        <div className="h-[2px] w-full bg-stone-200 rounded-full overflow-hidden">
                            <div className="h-full w-1/3 rounded-full" style={{ backgroundColor: 'var(--brand-primary)' }}></div>
                        </div>
                    </div>

                    <div className="bg-white border border-stone-200 shadow-xl shadow-black/5 overflow-hidden p-8 md:p-12">
                        <div className="flex flex-col xl:flex-row gap-12 justify-center items-start">
                            <CalendarMonth label="October 2023" month={oct2023} />
                            <div className="hidden xl:block w-px h-80 bg-gradient-to-b from-transparent via-stone-200 to-transparent self-center"></div>
                            <CalendarMonth label="November 2023" month={nov2023} />
                        </div>
                        <div className="w-full h-px bg-stone-200 my-10"></div>
                        <div className="flex flex-col md:flex-row gap-8 items-end">
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                                <label className="flex flex-col gap-3 group">
                                    <span className="font-medium text-sm uppercase tracking-wider" style={{ color: 'var(--brand-charcoal)' }}>Adults</span>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-[var(--brand-primary)] transition-colors">person</span>
                                        <input className="w-full pl-12 pr-4 py-4 border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-[var(--brand-primary)] focus:border-[var(--brand-primary)] transition-all outline-none font-medium text-lg" min={1} type="number" defaultValue={2} style={{ color: 'var(--brand-charcoal)' }} />
                                    </div>
                                </label>
                                <label className="flex flex-col gap-3 group">
                                    <span className="font-medium text-sm uppercase tracking-wider" style={{ color: 'var(--brand-charcoal)' }}>Children</span>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-[var(--brand-primary)] transition-colors">child_care</span>
                                        <input className="w-full pl-12 pr-4 py-4 border border-stone-200 bg-stone-50 focus:ring-1 focus:ring-[var(--brand-primary)] focus:border-[var(--brand-primary)] transition-all outline-none font-medium text-lg" min={0} type="number" defaultValue={0} style={{ color: 'var(--brand-charcoal)' }} />
                                    </div>
                                </label>
                            </div>
                            <Link href="/booking" className="w-full md:w-auto px-10 py-5 text-white font-bold tracking-widest uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3 hover:opacity-90" style={{ backgroundColor: 'var(--brand-primary)' }}>
                                <span>See Available Suites</span>
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </Link>
                        </div>
                    </div>

                    {/* Gallery */}
                    <div className="w-full mt-8 mb-20 flex flex-col gap-4">
                        <div className="w-full aspect-[21/9] relative overflow-hidden group">
                            <img alt="Hotel Interior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_i49aoQR5d0evBPkSFo3a9_oya5o_-m3_699qhcGTOQFUdgIpxIHeE3TBWzLzf2EAjY-OozKlgFACvdviWmjP9dLLwF7uwNLwyLCnro-Mpj81kFD1QRLp8l0AslBoL2Ufx5k_2oPNcow3MA1Tkf4sBWY-kxaPtBFW_AuVfKImdKBmyRh-ucj0sdPD0lIMlx0ivR5SoQL0tw_PlOjrHYfqjfOzUhlMRGD4_bOSdXm_EIVkH_837tqQBo5h00wBD-iGbv-b21-MJ5PR" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="aspect-[16/9] relative overflow-hidden group">
                                <img alt="Luxury Bathroom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdulHIZ1TGf2iI2hNExWDnqd527xBF2M9AU3iVbEFMTZyc5M-EXGJc699T1h8WEHjGX2VxFjw_RA8GPEi9pwjV1M1jmy1dnRVjQvLa8TtW3jTqgYK5ys4_3ngYmgx-vkp_ukl-EK1Dad28JfReZm5Q8s9XJe4moV2eIcClHvh6GFMQhzSQe9Z4NNWcaW_yDZoO-ZC-jnatOW0dhugc1y80O9KBm7mo45Q_P9jiyj9P4mxyEgWcmWVS7oMv5nXx1ZBNXfaeMulnMUz0" />
                            </div>
                            <div className="aspect-[16/9] relative overflow-hidden group">
                                <img alt="Suite Reading Nook" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxKarZ4ya9Yn-pafSQYCmSOjcV5ExF_QPY01QgiY3DLQeeBxgQ5wPI89x-J8oDRg3OybN9XxkskriLnXneCFlJUMadbCzVRbjRAkdmWRboLDrpr14apMoTIAls3lXsRFpK4SjlNawUASof3tixsKRBmIwd5gefIi2rTLj5FKCXTowbu7KHpXSqdpJmxiz0U1VUyixtAY3R8nB9bIRe5Tg6po0d2UpAXUpLV9TjspKYzNDY8Bl0Qysc1nWS3-eG2BwelS9PlGqMqCsO" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Signature Benefits */}
            <section className="w-full bg-white border-t border-stone-200 py-16 px-4">
                <div className="max-w-[1280px] mx-auto">
                    <h3 className="font-serif text-3xl text-center mb-12" style={{ color: 'var(--brand-charcoal)' }}>Signature Benefits</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
                        {benefits.map((b) => (
                            <div key={b.title} className="flex flex-col items-center text-center space-y-4 p-6 border border-transparent hover:border-stone-200 transition-all rounded-lg">
                                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mb-2">
                                    <span className="material-symbols-outlined text-3xl" style={{ color: 'var(--brand-primary)' }}>{b.icon}</span>
                                </div>
                                <h4 className="font-serif text-xl font-bold" style={{ color: 'var(--brand-charcoal)' }}>{b.title}</h4>
                                <p className="text-sm text-stone-500 font-light leading-relaxed max-w-xs">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Refined Facilities */}
            <section className="w-full py-24 px-6 border-t border-stone-200">
                <div className="max-w-[1000px] mx-auto">
                    <h3 className="font-serif text-3xl md:text-4xl text-center mb-16" style={{ color: 'var(--brand-charcoal)' }}>Refined Facilities</h3>
                    <div className="grid grid-cols-2 gap-y-12 gap-x-20 max-w-3xl mx-auto">
                        <div className="space-y-6">
                            {facilitiesLeft.map((f) => (
                                <div key={f.label} className="flex items-center gap-4">
                                    <span className="material-symbols-outlined text-xl" style={{ color: 'rgba(166,138,104,0.8)' }}>{f.icon}</span>
                                    <span className="text-sm tracking-wide uppercase font-medium" style={{ color: 'var(--brand-charcoal)' }}>{f.label}</span>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-6">
                            {facilitiesRight.map((f) => (
                                <div key={f.label} className="flex items-center gap-4">
                                    <span className="material-symbols-outlined text-xl" style={{ color: 'rgba(166,138,104,0.8)' }}>{f.icon}</span>
                                    <span className="text-sm tracking-wide uppercase font-medium" style={{ color: 'var(--brand-charcoal)' }}>{f.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Other Sanctuaries */}
            <section className="w-full bg-stone-100 py-24 px-4">
                <div className="max-w-[1440px] mx-auto">
                    <div className="flex justify-between items-end mb-12 px-2 md:px-6">
                        <h3 className="font-serif text-3xl md:text-4xl" style={{ color: 'var(--brand-charcoal)' }}>Other Sanctuaries</h3>
                        <a className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest font-bold transition-colors hover:opacity-70" href="/suites" style={{ color: 'var(--brand-primary)' }}>
                            View All Rooms
                            <span className="material-symbols-outlined text-lg">arrow_forward</span>
                        </a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-2 md:px-6">
                        {otherRooms.map((room) => (
                            <div key={room.name} className="group cursor-pointer">
                                <div className="relative overflow-hidden aspect-[4/3] mb-6">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500 z-10"></div>
                                    <img alt={room.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" src={room.image} />
                                </div>
                                <div className="space-y-3">
                                    <h4 className="font-serif text-2xl group-hover:text-[var(--brand-primary)] transition-colors" style={{ color: 'var(--brand-charcoal)' }}>{room.name}</h4>
                                    <p className="text-stone-500 text-sm leading-relaxed line-clamp-2">{room.desc}</p>
                                    <div className="pt-2">
                                        <span className="text-xs font-bold uppercase tracking-widest border-b pb-1 group-hover:border-[var(--brand-primary)] transition-colors" style={{ color: 'var(--brand-primary)', borderColor: 'rgba(166,138,104,0.3)' }}>Discover</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
