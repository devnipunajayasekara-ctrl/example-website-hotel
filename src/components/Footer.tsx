import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="py-16 px-6 md:px-12 mt-auto" style={{ backgroundColor: 'var(--brand-dark)' }}>
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 text-white mb-6">
                        <span className="material-symbols-outlined text-[24px]" style={{ color: 'var(--brand-primary)' }}>diamond</span>
                        <h2 className="text-lg font-bold tracking-widest uppercase" style={{ fontFamily: 'var(--brand-font-body)' }}>The Experience</h2>
                    </div>
                    <p className="text-sm text-stone-400 leading-relaxed mb-6">
                        1234 Heritage Avenue,<br />
                        New York, NY 10001
                    </p>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-colors cursor-pointer text-white hover:opacity-80" style={{ ['--tw-bg-opacity' as string]: 1 }}>
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-colors cursor-pointer text-white hover:opacity-80">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.85-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                        </div>
                    </div>
                </div>
                <div className="col-span-1">
                    <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Explore</h4>
                    <ul className="flex flex-col gap-3 text-sm text-stone-400">
                        <li><Link href="#" className="hover:opacity-80 transition-colors" style={{ color: 'inherit' }}>Suites &amp; Rooms</Link></li>
                        <li><Link href="#" className="hover:opacity-80 transition-colors" style={{ color: 'inherit' }}>Dining</Link></li>
                        <li><Link href="#" className="hover:opacity-80 transition-colors" style={{ color: 'inherit' }}>Spa &amp; Wellness</Link></li>
                        <li><Link href="#" className="hover:opacity-80 transition-colors" style={{ color: 'inherit' }}>Events</Link></li>
                    </ul>
                </div>
                <div className="col-span-1">
                    <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Services</h4>
                    <ul className="flex flex-col gap-3 text-sm text-stone-400">
                        <li><Link href="#" className="hover:opacity-80 transition-colors" style={{ color: 'inherit' }}>Concierge</Link></li>
                        <li><Link href="#" className="hover:opacity-80 transition-colors" style={{ color: 'inherit' }}>Transportation</Link></li>
                        <li><Link href="#" className="hover:opacity-80 transition-colors" style={{ color: 'inherit' }}>Private Dining</Link></li>
                        <li><Link href="#" className="hover:opacity-80 transition-colors" style={{ color: 'inherit' }}>Gift Cards</Link></li>
                    </ul>
                </div>
                <div className="col-span-1 md:col-span-1">
                    <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Newsletter</h4>
                    <p className="text-xs text-stone-500 mb-4">Subscribe for exclusive offers and updates.</p>
                    <div className="flex flex-col gap-2">
                        <input className="bg-white/5 border border-white/10 rounded px-4 py-2 text-sm text-white focus:outline-none transition-colors w-full" style={{ borderColor: 'rgba(255,255,255,0.1)' }} placeholder="Email Address" type="email" />
                        <button className="text-white px-4 py-2 rounded text-sm font-bold uppercase tracking-wider transition-colors w-full hover:opacity-90" style={{ backgroundColor: 'var(--brand-primary)' }}>Subscribe</button>
                    </div>
                </div>
            </div>
            <div className="max-w-[1440px] mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 gap-4">
                <p>© 2024 The Experience Hotel. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
