import SuitesCarousel from '@/components/SuitesCarousel';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Navbar />
      {/* Hero Section */}
      <section className="relative h-screen w-full min-h-[600px] flex flex-col justify-center items-center">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 w-full h-full object-cover"
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 z-10 bg-black/30 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

        {/* Hero Content */}
        <div className="relative z-20 layout-container px-6 flex flex-col items-center text-center max-w-4xl mx-auto mt-[-40px]">
          <h2 className="text-white/90 text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-4 animate-fade-in-up">Welcome to The Experience</h2>
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight md:leading-[1.1] tracking-tight mb-6 drop-shadow-lg">
            TIMELESS ELEGANCE IN THE<br /> HEART OF THE CITY
          </h1>
          <p className="text-white/80 text-lg max-w-xl font-light">
            Where history meets modern luxury. Discover a sanctuary designed for the discerning traveler.
          </p>
        </div>

        {/* Slim Booking Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-30 translate-y-[50%] px-4">
          <div className="max-w-5xl mx-auto bg-brand-bg shadow-xl rounded-lg p-2 md:p-4 flex flex-col md:flex-row items-center gap-2 md:gap-4 border border-brand-bg-soft/30">
            <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 divide-x divide-brand-bg-soft">
              <div className="px-4 py-2 hover:bg-brand-bg-soft rounded transition-colors cursor-pointer group">
                <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold mb-1">Check In</label>
                <div className="flex items-center gap-2 text-brand-charcoal text-sm font-medium">
                  <span className="material-symbols-outlined text-brand-primary text-[18px]">calendar_today</span>
                  <span>Add Date</span>
                </div>
              </div>
              <div className="px-4 py-2 hover:bg-brand-bg-soft rounded transition-colors cursor-pointer group pl-6">
                <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold mb-1">Check Out</label>
                <div className="flex items-center gap-2 text-brand-charcoal text-sm font-medium">
                  <span className="material-symbols-outlined text-brand-primary text-[18px]">calendar_today</span>
                  <span>Add Date</span>
                </div>
              </div>
              <div className="col-span-2 md:col-span-1 px-4 py-2 hover:bg-brand-bg-soft rounded transition-colors cursor-pointer group pl-6">
                <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold mb-1">Guests</label>
                <div className="flex items-center gap-2 text-brand-charcoal text-sm font-medium">
                  <span className="material-symbols-outlined text-brand-primary text-[18px]">group</span>
                  <span>2 Adults</span>
                </div>
              </div>
            </div>
            <Link href="/reservation" className="w-full md:w-auto bg-brand-primary hover:opacity-90 text-white px-8 py-4 rounded font-bold text-xs uppercase tracking-widest transition-colors whitespace-nowrap text-center">
              Check Availability
            </Link>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 layout-container max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1 flex flex-col gap-6">
            <div className="flex items-center gap-3 text-brand-primary">
              <span className="h-[1px] w-8 bg-brand-primary"></span>
              <span className="text-xs font-bold uppercase tracking-widest">Our Heritage</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal leading-tight">
              Rooted in history, <br />curated for today.
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed font-light">
              Every corner of our hotel tells a story of elegance and sophistication. Originally built in 1920, The Experience has been meticulously restored to preserve its architectural grandeur while infusing contemporary comforts.
            </p>
            <p className="text-stone-600 text-base leading-relaxed font-light">
              From the hand-laid mosaic tiles in the lobby to the bespoke art pieces in every suite, we invite you to immerse yourself in a world where attention to detail is paramount.
            </p>
            <div className="pt-4">
              <a className="inline-flex items-center gap-2 text-brand-primary font-bold uppercase tracking-wider text-xs border-b border-brand-primary/30 pb-1 hover:border-brand-primary transition-all" href="#">
                Read Our Story
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
            {/* Feature Icons (Subtle) */}
            <div className="grid grid-cols-2 gap-6 mt-6 border-t border-brand-bg-soft pt-8">
              <div className="flex flex-col gap-2">
                <span className="material-symbols-outlined text-brand-charcoal text-3xl font-light">history_edu</span>
                <h4 className="font-bold text-sm">Historic Landmark</h4>
              </div>
              <div className="flex flex-col gap-2">
                <span className="material-symbols-outlined text-brand-charcoal text-3xl font-light">palette</span>
                <h4 className="font-bold text-sm">Curated Design</h4>
              </div>
            </div>
          </div>
          {/* Visual Content */}
          <div className="order-1 md:order-2 relative h-full min-h-[500px]">
            <div className="absolute inset-0 bg-brand-bg-soft rounded-lg transform rotate-3 translate-x-4 translate-y-4 -z-10"></div>
            <div className="h-full w-full rounded-lg overflow-hidden relative shadow-2xl" style={{ aspectRatio: '3/4' }}>
              <img alt="Interior view of a luxurious hotel hallway with warm lighting and art deco details" className="object-cover w-full h-full hover:scale-105 transition-transform duration-700" data-alt="Interior view of a luxurious hotel hallway" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaAfrD5wQfoMkm5cefrYqWDrRGMMlgLRvcdTo3LIq6Ncj9UZWYmse8lYmPACKfyN5B_SiUhOWUWayIA080-YOIASXm4EpQW5e9MIUY1S5GMJTcIshBfXzMPFqD-3CSvMyxM0bhCkfOf9PHuqjnnB_3nHSUdWDb_vKxq8THIRSXZ2LhbUZPEZ9UZYMXuAR_3lEpgo-0FhhwKOV2dBy56PaIGED9KNkwtpVJNWESoz4KLE-72_T40UwF2BmKR5clsqcFr_I4QEYrDQOp" />
            </div>
          </div>
        </div>
      </section>

      {/* Room Carousel Section */}
      <SuitesCarousel />

      {/* Lifestyle Grid (Asymmetrical) */}
      <section className="py-24 px-4 md:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal mb-4">The Experience Lifestyle</h2>
          <p className="text-stone-500 text-lg">Curated moments of indulgence and relaxation.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 md:h-[750px] w-full">
          {/* Large Item (Wellness) */}
          <div className="relative group overflow-hidden rounded-lg w-full md:w-2/3 h-[450px] md:h-full">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              data-alt="Serene spa environment with massage tables and soft lighting"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuARzmCQdabgcF3ScT6NRinLS3jpnfQ4wvgjWPYliPRYWy1NOPGZSH9rPHcCa9OF2n7mej1HJ4qPKNnpo0QXR7QUS1jejBIkcISYdzPljN4P24GaPyk_R6MCCrrPc2Iw3vqrs6-OL3PWAhaljsj9ZWHapynAGk0Fy7ZQ6Qvlt39uNTnAYWosijo7hv4DRbHWWs0Qv-U-ST4_WbpXErRyU_hzm8z9rfZS00uSbJxdPFV8B1P8ZfXg9IjeO4B7RvXoFp_gJKsuKokhGYPK')" }}
            >
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h3 className="text-2xl md:text-3xl font-serif mb-2">Holistic Wellness</h3>
              <p className="text-white/80 mb-4 max-w-md hidden md:block">Rejuvenate your senses in our world-class spa offering signature treatments and hydrotherapy.</p>
              <Link className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-brand-primary transition-colors" href="/wellness">
                Explore Spa <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="flex flex-col w-full md:w-1/3 gap-4 h-full">
            {/* Small Item 1 (Gastronomy) */}
            <div className="relative group overflow-hidden rounded-lg flex-1 h-[350px] md:h-auto">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                data-alt="Gourmet plating of fine dining dish with artistic presentation"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCNbdttfLoDqbXutGViN6PrSY8m20oLQfx-fiBppUCUoHJ951Qv4sCKi3gk0TeHLi2yfR_O_g5s-27b1tV9Jmf_0ZU9rk3iV0_1pN3cNKUXdhobhAPxLZcgFNj0-k0gcNxi1krtO54Rr2tPPRdDhMPuswdYgpvGOQ8WlpUUbFmF3hFu2xdGp9Qw5RDhmX8ylW1qFzygzM16O7IWqQGz7H3wNgytKAmH0NhZ2chiQ-qs_CYjyeb8Vat7sps81AO7Z9TGrVSNxusHsmvj')" }}
              >
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-xl font-serif mb-1">Gastronomy</h3>
                <Link className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" href="/dining">
                  View Menu <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Small Item 2 (Rooftop) */}
            <div className="relative group overflow-hidden rounded-lg flex-1 h-[350px] md:h-auto">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                data-alt="Rooftop lounge at sunset with cocktails and city views"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBApmWHxouIYpOZuFpqTFdxsDlvW6LNHwOQqyJnYAHCM35j4V1Z9RqBbBcHEb3weA8JJT-XZi8CHQ_FXlh2l6Yb19jrK7bkLG7zIgRb7q8lhyBkxKsm9JB8pn5YpdGjDndVjVpUPGMDLTz1hnc0b2WyX8SplPQhP7MZdkiHCXj0tmxG0uuFzYiPVbhcAlePU1ZIze8qY4CdrDoNtzuL0AfvSJEeIlkpUKlhBEHt5U8eOu3AakKN-4w3q248hZH71QtW82C7FWE-uWwt')" }}
              >
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-xl font-serif mb-1">Rooftop Lounge</h3>
                <Link className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" href="/dining">
                  Reserve Table <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
