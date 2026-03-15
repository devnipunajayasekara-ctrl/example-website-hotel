import Link from 'next/link';

export default function Navbar() {
    return (
        <header className="fixed top-0 w-full z-50 transition-all duration-300 bg-gradient-to-b from-black/60 to-transparent pt-4 pb-8">
            <div className="layout-container max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-2 text-white">
                        <span className="material-symbols-outlined text-[28px]" style={{ color: 'var(--brand-primary)' }}>diamond</span>
                        <h2 className="text-xl font-bold tracking-widest uppercase" style={{ fontFamily: 'var(--brand-font-body)' }}>The Experience</h2>
                    </div>
                    {/* Nav Links (Desktop) */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="/suites" className="text-white/90 text-sm font-medium tracking-wide transition-colors hover:text-white">Suites</Link>
                        <Link href="/dining" className="text-white/90 text-sm font-medium tracking-wide transition-colors hover:text-white">Dining</Link>
                        <Link href="/wellness" className="text-white/90 text-sm font-medium tracking-wide transition-colors hover:text-white">Wellness</Link>
                        <Link href="/offers" className="text-white/90 text-sm font-medium tracking-wide transition-colors hover:text-white">Offers</Link>
                        <Link href="/contact" className="text-white/90 text-sm font-medium tracking-wide transition-colors hover:text-white">Contact</Link>
                    </nav>
                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <Link href="#" className="text-white/90 hover:text-white text-sm font-medium hidden sm:block">Log In</Link>
                        <Link href="/reservation" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all">
                            Reserve
                        </Link>
                        {/* Mobile Menu Icon */}
                        <button className="md:hidden text-white">
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
