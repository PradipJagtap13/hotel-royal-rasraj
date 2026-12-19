import { useEffect, useState } from 'react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6';
import { AirVent, ArrowRight, ArrowUpDown, Car, Check, ChevronRight, Clock3, ConciergeBell, Dumbbell, ExternalLink, Menu, Phone, Utensils, WashingMachine, Wifi, X } from 'lucide-react';

const phoneHref = 'tel:+917507545093';
const whatsappHref = 'https://wa.me/917507545093';
const instagramHref = 'https://www.instagram.com/hotel_royal_rasraj/';
const mapsHref = 'https://maps.app.goo.gl/ymffrYxQ4Famiryd8?g_st=aw';

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Rooms', 'rooms'],
  ['Dining', 'dining'],
  ['Banquet', 'banquet'],
  ['Amenities', 'amenities'],
  ['Gallery', 'gallery'],
  ['Reviews', 'reviews'],
] as const;

const rooms = [
  {
    name: 'Standard Room',
    description: 'A comfortable and practical stay featuring essential amenities and a welcoming atmosphere, ideal for a relaxing visit.',
    highlights: ['Comfortable Bedding', 'Attached Bathroom', 'Air Conditioning', 'Wi-Fi Access'],
    image: '/images/standard-room-royal-rasraj.webp',
    alt: 'Standard room at Royal Rasraj with a double bed and wood-finish bedside furnishings',
  },
  {
    name: 'Deluxe Room',
    description: 'Enjoy comfort with thoughtfully arranged interiors and a relaxing space designed for a pleasant and convenient stay.',
    highlights: ['Spacious Interiors', 'Comfortable Bedding', 'Attached Bathroom', 'Air Conditioning'],
    image: '/images/deluxe-room-royal-rasraj.webp',
    alt: 'Deluxe room at Royal Rasraj with a double bed and bedside tables',
  },
  {
    name: 'Executive Room',
    description: 'Experience a spacious and comfortable setting, offering a welcoming environment for business and leisure travellers.',
    highlights: ['Spacious Room Layout', 'Comfortable Bedding', 'Television', 'Air Conditioning'],
    image: '/images/executive-room-royal-rasraj.webp',
    alt: 'Executive room at Royal Rasraj with a double bed, air conditioning and curtained windows',
  },
] as const;

const amenities = [
  { label: 'Room Service', icon: ConciergeBell },
  { label: 'Wi-Fi Access', icon: Wifi },
  { label: 'Air Conditioning', icon: AirVent },
  { label: 'Gym Facility', icon: Dumbbell },
  { label: 'Laundry Service', icon: WashingMachine },
  { label: 'Parking', icon: Car },
  { label: '24/7 Front Desk', icon: Clock3 },
  { label: 'Dining Area', icon: Utensils },
  { label: 'Elevator / Lift', icon: ArrowUpDown },
] as const;

function siteHref(id: (typeof navItems)[number][1]) {
  return id === 'rooms' ? '/rooms.html' : `/#${id}`;
}

function RoomsHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="container-wide flex h-[74px] items-center justify-between gap-5">
        <a href="/" className="flex shrink-0 items-center gap-3 text-left" aria-label="Royal Rasraj home" data-testid="link-rooms-home">
          <img src="/images/royal-rasraj-hotel-logo.png" alt="Royal Rasraj Hotel official crest logo" width="74" height="46" className="h-11 w-[72px] object-contain" />
          <span className="border-l border-border pl-3 font-display text-[clamp(1.45rem,2.2vw,2rem)] font-medium leading-none tracking-[-.02em] text-[#252525]">Royal Rasraj</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a href={siteHref(id)} key={id} className="nav-link text-[13px] font-semibold" data-testid={`link-rooms-nav-${id}`}>{label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={phoneHref} className="flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-primary" data-testid="link-rooms-header-phone">
            <Phone size={15} /> <span>+91 75075 45093</span>
          </a>
          <a href="/#contact" className="rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-secondary" data-testid="link-rooms-header-contact">Contact</a>
        </div>

        <button type="button" onClick={() => setMenuOpen((value) => !value)} className="rounded-lg p-2 text-secondary lg:hidden" aria-expanded={menuOpen} aria-controls="rooms-mobile-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} data-testid="button-rooms-mobile-menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {menuOpen && (
        <div id="rooms-mobile-navigation" className="border-t border-border bg-background px-5 py-4 lg:hidden">
          <nav className="container-wide flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map(([label, id]) => (
              <a href={siteHref(id)} key={id} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-border/70 py-3 text-left text-sm font-semibold text-foreground" data-testid={`link-rooms-mobile-${id}`}>
                {label}<ChevronRight size={16} className="text-primary" />
              </a>
            ))}
            <a href={phoneHref} className="mt-3 flex items-center gap-2 py-2 text-sm font-bold text-primary" data-testid="link-rooms-mobile-phone"><Phone size={16} /> +91 75075 45093</a>
          </nav>
        </div>
      )}
    </header>
  );
}

function RoomsFooter() {
  return (
    <footer className="bg-secondary py-12 text-primary-foreground sm:py-16">
      <div className="container-wide">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
              <img src="/images/royal-rasraj-hotel-logo.png" alt="Royal Rasraj Hotel official crest logo" width="74" height="46" className="h-11 w-[72px] object-contain" />
              <span className="border-l border-primary-foreground/30 pl-3 font-display text-[clamp(1.45rem,2.2vw,2rem)] font-medium leading-none tracking-[-.02em] text-primary-foreground">Royal Rasraj</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-primary-foreground/70">A comfortable hotel stay, enjoying dining restaurant and banquet hall in Deopur, Dhule, with accommodation, rooftop dining and spaces for gatherings.</p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.12em] text-accent">Explore</h2>
            <nav className="mt-4 grid gap-2.5" aria-label="Footer navigation">
              {navItems.map(([label, id]) => <a href={siteHref(id)} key={id} className="w-fit text-sm text-primary-foreground/70 transition hover:text-accent" data-testid={`link-rooms-footer-${id}`}>{label}</a>)}
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.12em] text-accent">Contact</h2>
            <address className="mt-4 not-italic text-sm leading-7 text-primary-foreground/70">Mumbai Agra Highway,<br />Nagao Bari, Diversion Road,<br />Deopur, Dhule,<br />Maharashtra 424005, India</address>
            <a href={phoneHref} className="mt-3 block text-sm font-semibold text-primary-foreground hover:text-accent" data-testid="link-rooms-footer-phone">+91 75075 45093</a>
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-accent hover:underline" data-testid="link-rooms-footer-map">Google Maps <ExternalLink size={13} /></a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Royal Rasraj. All rights reserved.</span>
          <div className="flex items-center gap-3">
            <a href={instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Visit Royal Rasraj on Instagram" className="grid size-9 place-items-center rounded-full border border-primary-foreground/20 text-primary-foreground/75 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent" data-testid="link-rooms-footer-instagram"><FaInstagram size={17} /></a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with Royal Rasraj on WhatsApp" className="grid size-9 place-items-center rounded-full border border-primary-foreground/20 text-primary-foreground/75 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent" data-testid="link-rooms-footer-whatsapp"><FaWhatsapp size={18} /></a>
          </div>
          <span>Comfortable stay · Deopur, Dhule</span>
        </div>
      </div>
    </footer>
  );
}

function RoomsApp() {
  useEffect(() => {
    document.title = 'Rooms & Stay | Royal Rasraj, Deopur Dhule';
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background">
      <RoomsHeader />
      <main>
        <section className="bg-muted/45 py-20 sm:py-28" aria-labelledby="rooms-page-title">
          <div className="container-wide">
            <div className="max-w-3xl">
              <p className="eyebrow mb-3">Stay at Royal Rasraj</p>
              <h1 id="rooms-page-title" className="font-display text-5xl leading-[1.04] text-balance text-foreground sm:text-7xl">Rooms &amp; Stay</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">Explore the room options at Royal Rasraj. Experience warm hospitality and everyday comfort in rooms that make your time away from home feel just right.</p>
            </div>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-24" aria-labelledby="room-options-title">
          <div className="container-wide">
            <div className="section-rule max-w-2xl">
              <p className="eyebrow mb-3">Accommodation</p>
              <h2 id="room-options-title" className="font-display text-4xl leading-[1.08] text-balance text-foreground sm:text-5xl">Choose the room that fits your stay.</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {rooms.map((room) => (
                <article key={room.name} className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card soft-shadow">
                  <div className="image-card relative overflow-hidden bg-muted">
                    <img
                      src={room.image}
                      alt={room.alt}
                      width="1200"
                      height="900"
                      className="aspect-[4/3] w-full object-cover"
                      style={{ objectPosition: room.name === 'Executive Room' ? 'center 55%' : 'center' }}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex min-h-[360px] flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-3xl leading-tight text-foreground">{room.name}</h3>
                    <p className="mt-4 text-[.98rem] leading-7 text-muted-foreground">{room.description}</p>
                    <ul className="mt-5 grid gap-2" aria-label={`${room.name} highlights`}>
                      {room.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2.5 text-sm text-secondary">
                          <Check aria-hidden="true" size={16} className="shrink-0 text-accent" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8">
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary" data-testid={`link-enquire-${room.name.toLowerCase().replace(' ', '-')}`}>
                        Enquire <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4ecdf] py-12 sm:py-16" aria-labelledby="rooms-amenities-title">
          <div className="container-wide">
            <div className="max-w-2xl">
              <p className="eyebrow mb-3">Helpful essentials</p>
              <h2 id="rooms-amenities-title" className="font-display text-3xl leading-tight text-balance text-foreground sm:text-4xl">Amenities for a Comfortable Stay</h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">Explore the amenities available to guests at Royal Rasraj.</p>
            </div>
            <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
              {amenities.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-border/70 bg-background px-4 py-4 text-sm font-semibold text-foreground sm:gap-4 sm:px-5">
                  <Icon aria-hidden="true" size={21} strokeWidth={1.7} className="shrink-0 text-accent" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <RoomsFooter />
    </div>
  );
}

export default RoomsApp;