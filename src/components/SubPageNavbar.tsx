import Link from 'next/link';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Suites', href: '/suites' },
    { label: 'Dining', href: '/dining' },
    { label: 'Wellness', href: '/wellness' },
    { label: 'Offers', href: '/offers' },
    { label: 'Contact', href: '/contact' },
];

export default function SubPageNavbar({ activeLink }: { activeLink?: string }) {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-stone-200 px-6 lg:px-10 py-4 backdrop-blur-md transition-colors duration-300" style={{ backgroundColor: 'rgba(255,255,255,0.95)' }}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-4" style={{ color: 'var(--brand-charcoal)' }}>
                <div className="size-8 flex items-center justify-center" style={{ color: 'var(--brand-primary)' }}>
                    <span className="material-symbols-outlined text-3xl">diamond</span>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-wider">THE EXPERIENCE</h2>
            </Link>

            {/* Middle Nav Links */}
            <nav className="hidden lg:flex items-center gap-8">
                {navLinks.map((link) => {
                    const isActive = activeLink === link.label;
                    return (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`text-sm font-medium transition-colors ${isActive
                                ? 'border-b-2'
                                : 'hover:opacity-70'
                                }`}
                            style={
                                isActive
                                    ? { color: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' }
                                    : { color: 'var(--brand-charcoal)' }
                            }
                        >
                            {link.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center">
                <Link
                    href="/reservation"
                    className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 text-white text-sm font-bold tracking-wide transition-all shadow-md hover:opacity-90"
                    style={{ backgroundColor: 'var(--brand-primary)' }}
                >
                    <span className="truncate">Book Your Stay</span>
                </Link>
            </div>
            {/* Mobile Menu Icon */}
            <button className="lg:hidden" style={{ color: 'var(--brand-charcoal)' }}>
                <span className="material-symbols-outlined">menu</span>
            </button>
        </header>
    );
}
