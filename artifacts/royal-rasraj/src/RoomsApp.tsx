import { useEffect, useState } from 'react';
import { ArrowRight, ChevronRight, ExternalLink, Menu, Phone, X } from 'lucide-react';

const phoneHref = 'tel:+917507545093';
const whatsappHref = 'https://wa.me/917507545093';
const mapsHref = 'https://maps.app.goo.gl/ymffrYxQ4Famiryd8?g_st=aw';

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Rooms', 'rooms'],
  ['Dining', 'dining'],
  ['Banquet', 'banquet'],
  ['Amenities', 'amenities'],
  ['Gallery', 'gallery'],
  ['Contact', 'contact'],
] as const;

const rooms = [
  {
    name: 'Standard Room',
    description: 'A comfortable and practical stay for guests looking for a convenient room in Dhule.',
    image: '/images/standard-room-placeholder.jpg',
    alt: 'Placeholder image for a Standard Room at Royal Rasraj',
  },
  {
    name: 'Deluxe Room',
    description: 'A welcoming room offering a comfortable space for a relaxed and convenient stay.',
    image: '/images/deluxe-room-placeholder.jpg',
    alt: 'Placeholder image for a Deluxe Room at Royal Rasraj',
  },
  {
    name: 'Executive Room',
    description: 'A comfortable choice for guests looking for a more spacious and convenient stay.',
    image: '/images/executive-room-placeholder.jpg',
    alt: 'Placeholder image for an Executive Room at Royal Rasraj',
  },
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

        <button type="button" onClick={() => setMenuOpen((value) => !value)} className="rounded-lg p-2 text-secondary md:hidden" aria-expanded={menuOpen} aria-controls="rooms-mobile-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} data-testid="button-rooms-mobile-menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {menuOpen && (
        <div id="rooms-mobile-navigation" className="border-t border-border bg-background px-5 py-4 md:hidden">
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
            <img src="/images/royal-rasraj-hotel-logo.png" alt="Royal Rasraj Hotel official crest logo" width="120" height="75" className="h-16 w-24 object-contain" />
            <p className="mt-4 max-w-sm text-sm leading-7 text-primary-foreground/70">A comfortable local hotel and banquet hall in Deopur, Dhule, with accommodation, rooftop dining and spaces for gatherings.</p>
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
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-primary-foreground/55 sm:flex-row"><span>© {new Date().getFullYear()} Royal Rasraj. All rights reserved.</span><span>Comfortable stay · Deopur, Dhule</span></div>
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
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">Explore the room options at Royal Rasraj and contact the property directly with your questions.</p>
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
                <article key={room.name} className="overflow-hidden rounded-2xl border border-border bg-card soft-shadow">
                  <div className="image-card relative overflow-hidden bg-muted">
                    <img src={room.image} alt={room.alt} width="1200" height="900" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-secondary/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-primary-foreground">Placeholder image</span>
                  </div>
                  <div className="flex min-h-[248px] flex-col p-6 sm:p-7">
                    <h3 className="font-display text-3xl leading-tight text-foreground">{room.name}</h3>
                    <p className="mt-4 text-[.98rem] leading-7 text-muted-foreground">{room.description}</p>
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-bold text-primary transition-colors hover:text-secondary" data-testid={`link-enquire-${room.name.toLowerCase().replace(' ', '-')}`}>
                      Enquire <ArrowRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <RoomsFooter />
    </div>
  );
}

export default RoomsApp;