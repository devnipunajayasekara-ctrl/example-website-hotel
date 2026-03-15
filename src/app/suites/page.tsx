import Link from 'next/link';

const rooms = [
    {
        name: 'Presidential Suite',
        badge: 'Signature Collection',
        badgeIcon: 'star',
        badgeColor: 'var(--brand-primary)',
        description: 'Experience the pinnacle of luxury in our sprawling Presidential Suite. Featuring panoramic city views, a private terrace, and a separate living area adorned with bespoke furnishings. A sanctuary above the city.',
        image: '/presidential-suite.jpg',
        imageAlt: 'Luxury presidential suite bedroom with floor to ceiling windows and elegant furniture',
        cta: 'Book This Suite',
        amenities: [
            { icon: 'king_bed', label: 'King Bed' },
            { icon: 'square_foot', label: '1500 sq ft' },
            { icon: 'location_city', label: 'City View' },
            { icon: 'wifi', label: 'Free Wi-Fi' },
            { icon: 'bathtub', label: 'Soaking Tub' },
            { icon: 'concierge', label: '24h Concierge' },
        ],
        reverse: false,
        bgClass: 'bg-white',
    },
    {
        name: 'Deluxe Double Room',
        badge: 'Popular Choice',
        badgeIcon: '',
        badgeColor: '#78716c',
        description: 'Our Deluxe Double Rooms offer a perfect blend of comfort and style. Designed with a calming palette of ivory and greige, these rooms provide a serene retreat. Enjoy modern conveniences wrapped in timeless elegance.',
        image: '/deluxe-double.jpg',
        imageAlt: 'Modern deluxe double hotel room with two beds and soft lighting',
        cta: 'Book This Room',
        amenities: [
            { icon: 'bed', label: 'Two Queen Beds' },
            { icon: 'square_foot', label: '450 sq ft' },
            { icon: 'park', label: 'Garden View' },
            { icon: 'tv', label: 'Smart TV' },
            { icon: 'local_bar', label: 'Minibar' },
            { icon: 'coffee', label: 'Espresso Machine' },
        ],
        reverse: true,
        bgClass: 'bg-stone-50',
    },
    {
        name: 'Grand Family Suite',
        badge: 'Family Friendly',
        badgeIcon: '',
        badgeColor: '#78716c',
        description: 'Space for everyone to unwind. The Grand Family Suite connects two deluxe rooms with a central living area, offering privacy and togetherness. Includes kid-friendly amenities and game console on request.',
        image: '/family-suite.jpg',
        imageAlt: 'Spacious family suite living area with warm lighting and comfortable seating',
        cta: 'Book This Suite',
        amenities: [
            { icon: 'bedroom_parent', label: '2 Bedrooms' },
            { icon: 'square_foot', label: '900 sq ft' },
            { icon: 'sports_esports', label: 'Game Console' },
            { icon: 'kitchen', label: 'Kitchenette' },
            { icon: 'family_restroom', label: 'Sleeps 6' },
        ],
        reverse: false,
        bgClass: 'bg-white',
    },
];

const filters = ['Suites', 'Double Rooms', 'Family'];

export default function SuitesPage() {
    return (
        <>
            {/* Page Title & Filters */}
            <section className="pt-16 pb-12 px-4 sm:px-6 text-center" style={{ backgroundColor: 'var(--brand-bg)' }}>
                <div className="max-w-4xl mx-auto">
                    <p className="font-medium tracking-widest uppercase text-xs mb-3" style={{ color: 'var(--brand-primary)' }}>Stay With Us</p>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-8" style={{ color: 'var(--brand-charcoal)' }}>Accommodations</h1>
                    {/* Filter Bar */}
                    <div className="flex flex-wrap justify-center gap-8 border-b border-stone-200 pb-4 max-w-lg mx-auto">
                        {filters.map((filter, i) => (
                            <Link
                                key={filter}
                                href="#"
                                className={`pb-4 px-2 transition-colors ${i === 0
                                    ? 'font-semibold border-b-2 -mb-[17px] z-10'
                                    : 'text-stone-500 hover:text-stone-900'
                                    }`}
                                style={i === 0 ? { color: 'var(--brand-charcoal)', borderColor: 'var(--brand-primary)' } : undefined}
                            >
                                {filter}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Room List: Alternating Rows */}
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
                {rooms.map((room) => (
                    <article
                        key={room.name}
                        className={`group relative flex flex-col ${room.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} w-full ${room.bgClass} overflow-hidden rounded-xl shadow-sm border border-stone-100`}
                    >
                        {/* Image Section */}
                        <div className="w-full lg:w-1/2 min-h-[350px] lg:min-h-[500px] relative overflow-hidden">
                            <div className="absolute inset-0 bg-stone-200" style={{ zIndex: -1 }}></div>
                            <div
                                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url('${room.image}')` }}
                                role="img"
                                aria-label={room.imageAlt}
                            ></div>
                        </div>

                        {/* Content Section */}
                        <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                            <div className={`max-w-xl ${room.reverse ? 'mx-auto lg:mx-0' : ''}`}>
                                {/* Badge */}
                                <div className="flex items-center gap-2 mb-4" style={{ color: room.badgeColor }}>
                                    {room.badgeIcon && (
                                        <span className="material-symbols-outlined text-lg">{room.badgeIcon}</span>
                                    )}
                                    <span className="text-xs font-bold tracking-widest uppercase">{room.badge}</span>
                                </div>

                                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6" style={{ color: 'var(--brand-charcoal)' }}>
                                    {room.name}
                                </h2>
                                <p className="text-stone-600 text-lg leading-relaxed mb-8">
                                    {room.description}
                                </p>

                                {/* Amenities Grid */}
                                <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-10 text-sm text-stone-800">
                                    {room.amenities.map((amenity) => (
                                        <div key={amenity.label} className="flex items-center gap-3">
                                            <span className="material-symbols-outlined text-stone-400">{amenity.icon}</span>
                                            <span>{amenity.label}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA Buttons */}
                                <div className="flex flex-wrap gap-4">
                                    <Link
                                        href="/reservation"
                                        className="text-white text-base font-bold h-12 px-8 rounded-lg transition-colors duration-200 hover:opacity-90 flex items-center"
                                        style={{ backgroundColor: 'var(--brand-primary)' }}
                                    >
                                        {room.cta}
                                    </Link>
                                    <Link href="/reservation" className="text-stone-900 font-medium transition-colors flex items-center gap-2 h-12 px-4 hover:opacity-70">
                                        View Details <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
}
