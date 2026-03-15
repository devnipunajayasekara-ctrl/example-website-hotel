export default function ContactPage() {
    return (
        <div className="flex flex-col items-center w-full">
            {/* Contact Section */}
            <section className="w-full max-w-[1280px] px-4 md:px-10 py-12 md:py-20 lg:py-28">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
                    {/* Left: Text Content */}
                    <div className="flex flex-col justify-center flex-1 space-y-8 order-2 lg:order-1">
                        <div className="space-y-4">
                            <span className="font-bold tracking-widest uppercase text-xs" style={{ color: 'var(--brand-primary)' }}>Contact Us</span>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1]" style={{ color: 'var(--brand-charcoal)' }}>
                                Get in Touch
                            </h1>
                            <p className="text-lg md:text-xl text-stone-600 max-w-lg font-light leading-relaxed">
                                Experience timeless elegance. Reach out for reservations, event inquiries, or personalized concierge services.
                            </p>
                        </div>
                        <div className="border-t border-stone-200 w-24 my-6"></div>
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <span className="material-symbols-outlined mt-1" style={{ color: 'var(--brand-primary)' }}>location_on</span>
                                <div>
                                    <h3 className="font-bold mb-1" style={{ color: 'var(--brand-charcoal)' }}>Address</h3>
                                    <p className="text-stone-600">123 Luxury Lane, <br />Beverly Hills, CA 90210</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="material-symbols-outlined mt-1" style={{ color: 'var(--brand-primary)' }}>call</span>
                                <div>
                                    <h3 className="font-bold mb-1" style={{ color: 'var(--brand-charcoal)' }}>Phone</h3>
                                    <p className="text-stone-600 hover:text-[var(--brand-primary)] cursor-pointer transition-colors">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="material-symbols-outlined mt-1" style={{ color: 'var(--brand-primary)' }}>mail</span>
                                <div>
                                    <h3 className="font-bold mb-1" style={{ color: 'var(--brand-charcoal)' }}>Email</h3>
                                    <p className="text-stone-600 hover:text-[var(--brand-primary)] cursor-pointer transition-colors">concierge@grandivory.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="pt-4">
                            <button className="flex items-center gap-2 font-bold transition-colors group hover:opacity-70" style={{ color: 'var(--brand-primary)' }}>
                                <span>View on Map</span>
                                <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                    {/* Right: Image */}
                    <div className="flex-1 order-1 lg:order-2 relative group overflow-hidden rounded-xl shadow-2xl">
                        <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                        <div
                            className="w-full h-[400px] lg:h-[600px] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAMYSLxeZQ5pqA7ibOLu_Y6ruFcyQSlxJNYZVfxKE1jf7qHudC6dIKicVyvatGA0KrEb6vMv92m0-sxmtkv14ZxkfeVlRmc5Ma9inxysbFrcB6bp6tQjat5s_YgE69ooE_lpD-BigTXozSZfL95sdRG37fKHp3CbM-jaeqgNisJbjG4Nx2jFzWbzBbtt7TyTe4tj8kCAwA_YoHHtn3neO7rZpQkC1PVre6K3O_baX7LjHQzx-JX9xK8YuaLpupfWx8Q8Mw7WfIMb81d')` }}
                            role="img"
                            aria-label="Luxury hotel facade with warm evening lighting"
                        ></div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="w-full h-[400px] bg-stone-200 relative">
                <div
                    className="w-full h-full bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700"
                    style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCSj4gDVZ9KTSOpTWWiS9CRD61KuTuX8-AMw29UQIiL6-3SVa2e0Sel5tplHcuIajcaGlupoUvZVenaIrYkdWtLDuVJ8fWgFNL4bf6BbTlbpkn8Oy-SHZxulTDntIcxFHQ2ipzZH7aHWcB5lXVJtJ41TGulgtJXo33YCiAl5OtToNQqTQRZjbWz5qS8sUsoDfMbPy_2Gjaa968ak-lgsVCKJmCNk7ebZCFWhtZck64xQ9dAroCh_UASWb_4yClprUqiowb7FEipmZrB')` }}
                    role="img"
                    aria-label="Map view of Beverly Hills"
                ></div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-white/90 p-6 rounded-xl shadow-lg backdrop-blur-sm text-center">
                        <span className="material-symbols-outlined text-4xl mb-2" style={{ color: 'var(--brand-primary)' }}>location_on</span>
                        <p className="font-serif font-bold text-xl" style={{ color: 'var(--brand-charcoal)' }}>Beverly Hills</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
