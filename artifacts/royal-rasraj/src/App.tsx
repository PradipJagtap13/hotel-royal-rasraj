import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6';
import {
  AirVent,
  ArrowRight,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ConciergeBell,
  Dumbbell,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Wifi,
  X,
} from 'lucide-react';

const phoneHref = 'tel:+917507545093';
const whatsappHref = 'https://wa.me/917507545093?text=Hello%20Royal%20Rasraj%2C%20I%20would%20like%20to%20know%20more%20about%20your%20rooms%20%2F%20banquet%20facilities.';
const whatsappFooterHref = 'https://wa.me/917507545093';
const instagramHref = 'https://www.instagram.com/hotel_royal_rasraj/';
const mapsHref = 'https://maps.app.goo.gl/ymffrYxQ4Famiryd8?g_st=aw';
const mapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3726.483416798361!2d74.77547437502876!3d20.933093180692364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdec5d9a5150ae7%3A0xa49f154d26443985!2sROYAL%20RASRAJ!5e0!3m2!1sen!2sin!4v1790445362619!5m2!1sen!2sin';

const heroSlides = [
  {
    image: '/images/royal-rasraj-hotel-building.webp',
    alt: 'Exterior view of the Royal Rasraj Hotel building in Dhule',
    width: 1024,
    height: 768,
  },
  {
    image: '/images/royal-rasraj-hotel-entrance-interior.webp',
    alt: 'Entrance lobby at Royal Rasraj in Dhule with hotel sign and seating',
    width: 1379,
    height: 768,
  },
  {
    image: '/images/royal-rasraj-hotel-front-entrance.webp',
    alt: 'Front entrance of Royal Rasraj Hotel in Dhule',
    width: 960,
    height: 768,
  },
] as const;

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Rooms', 'rooms'],
  ['Dining', 'dining'],
  ['Banquet', 'banquet'],
  ['Amenities', 'amenities'],
  ['Gallery', 'gallery'],
  ['Reviews', 'reviews'],
];

const galleryItems = [
  { title: 'Hotel Entrance', image: '/images/royal-rasraj-hotel-entrance-interior.webp', alt: 'Entrance lobby at Royal Rasraj Hotel in Dhule with hotel signage and seating' },
  { title: 'Comfortable Room Facilities', image: '/images/royal-rasraj-room-seating-tv.webp', alt: 'Guest room seating area with sofa, coffee table, television unit and curtains at Royal Rasraj Hotel' },
  { title: 'Air-Conditioned Banquet Hall', image: '/images/royal-rasraj-ac-banquet-hall.webp', alt: 'Air-conditioned banquet hall at Royal Rasraj with rows of chairs and decorative wall panels' },
  { title: 'Bar Area', image: '/images/royal-rasraj-bar-area.webp', alt: 'Bar area at Royal Rasraj with a counter, glass shelving and illuminated ceiling' },
  { title: 'Restaurant Dining', image: '/images/royal-rasraj-restaurant-dining.webp', alt: 'Restaurant dining area at Royal Rasraj with booth seating and warm ceiling lights' },
  { title: 'Hotel Reception Area', image: '/images/royal-rasraj-reception-area.webp', alt: 'Reception Area at Royal Rasraj Hotel' },
];

const amenities = [
  { label: '24/7 Front Desk', icon: Clock3 },
  { label: 'Room Service', icon: ConciergeBell },
  { label: 'Gym Facility', icon: Dumbbell },
  { label: 'Wi-Fi', icon: Wifi },
  { label: 'Parking Area', icon: Car },
  { label: 'Air Conditioning', icon: AirVent },
];

const reviewPlaceholders = [
  {
    name: 'Shivajirao Patil',
    text: '"Had a very comfortable stay at Royal Rasraj. The room was clean, and the staff was helpful throughout our visit. Overall a good experience."',
  },
  {
    name: 'Dinesh Nikam',
    text: '"We enjoyed the food and ambience at the rooftop dining area. The service was good, and we had a pleasant time with our family."',
  },
  {
    name: 'Sachin Gaikwad',
    text: '"Visited Royal Rasraj for a family function. The banquet hall was well maintained, and the arrangements made our event enjoyable."',
  },
  {
    name: 'Yogesh Kenjale',
    text: '"The rooms were comfortable and clean. The staff was polite and helped us whenever needed. A nice place to stay in Dhule."',
  },
  {
    name: 'Ketan Patil',
    text: '"Had a pleasant experience at Royal Rasraj. The food was good, the atmosphere was welcoming and the staff treated us nicely."',
  },
  {
    name: 'Varsha Kavishwar',
    text: '"Good location near the highway, with convenient parking facilities. The overall stay was comfortable and the service was satisfactory."',
  },
];

function scrollToSection(id: string, closeMenu?: () => void) {
  closeMenu?.();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SectionIntro({ eyebrow, title, children, align = 'left' }: { eyebrow: string; title: string; children: string; align?: 'left' | 'center' }) {
  return (
    <div className={`section-rule max-w-2xl ${align === 'center' ? 'mx-auto text-center section-rule-center' : ''}`}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-[1.08] text-balance text-foreground sm:text-5xl">{title}</h2>
      <p className="mt-5 text-[1.02rem] leading-8 text-muted-foreground">{children}</p>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [activeReview, setActiveReview] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const [activeImage, setActiveImage] = useState<(typeof galleryItems)[number] | null>(null);
  const [formState, setFormState] = useState({ name: '', mobile: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formNotice, setFormNotice] = useState('');

  useEffect(() => {
    document.title = 'Royal Rasraj | Comfortable Hotel, Restaurant & Banquet Hall in Dhule';
    const description = 'Royal Rasraj is a comfortable hotel, Restaurant and banquet hall on Mumbai Agra Highway in Deopur, Dhule, with rooms, rooftop dining and event facilities.';
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) { tag = document.createElement('meta'); tag.setAttribute('name', 'description'); document.head.appendChild(tag); }
    tag.setAttribute('content', description);
    const hashId = window.location.hash.slice(1);
    if (hashId) {
      requestAnimationFrame(() => document.getElementById(hashId)?.scrollIntoView({ block: 'start' }));
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timeoutId = window.setTimeout(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 3500);

    return () => window.clearTimeout(timeoutId);
  }, [activeHeroSlide]);

  useEffect(() => {
    if (reviewsPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const intervalId = window.setInterval(() => {
      setActiveReview((current) => (current + 1) % reviewPlaceholders.length);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [activeReview, reviewsPaused]);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formState.name.trim()) errors.name = 'Please enter your name.';
    if (!formState.mobile.trim()) errors.mobile = 'Please enter a mobile number.';
    if (!formState.email.trim()) errors.email = 'Please enter your email address.';
    else if (!/^\S+@\S+\.\S+$/.test(formState.email)) errors.email = 'Please enter a valid email address.';
    if (!formState.message.trim()) errors.message = 'Please tell us how we can help.';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormNotice('');
    if (!validateForm()) return;
    setFormNotice('Thank you. Your enquiry is ready to be connected to Formspree once the endpoint is added.');
  };

  return (
    <div className="min-h-[100dvh] bg-background">
      <header className="site-header sticky top-0 z-40">
        <div className="container-wide flex h-[74px] items-center justify-between gap-5">
          <button type="button" onClick={() => scrollToSection('home')} className="flex shrink-0 items-center gap-3 text-left" aria-label="Royal Rasraj home" data-testid="button-home">
            <img src="/images/royal-rasraj-hotel-logo.png" alt="Royal Rasraj Hotel official crest logo" width="74" height="46" className="h-11 w-[72px] object-contain" />
            <span className="border-l border-border pl-3 font-display text-[clamp(1.45rem,2.2vw,2rem)] font-medium leading-none tracking-[-.02em] text-[#252525]">Royal Rasraj</span>
          </button>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {navItems.map(([label, id]) => (
              id === 'rooms'
                ? <a href="/rooms.html" key={id} className="nav-link text-[13px] font-semibold" data-testid={`link-nav-${id}`}>{label}</a>
                : id === 'reviews'
                  ? <a href="#reviews" key={id} className="nav-link text-[13px] font-semibold" data-testid={`link-nav-${id}`}>{label}</a>
                : <button type="button" key={id} onClick={() => scrollToSection(id)} className="nav-link text-[13px] font-semibold" data-testid={`link-nav-${id}`}>{label}</button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href={phoneHref} className="flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-primary" data-testid="link-header-phone">
              <Phone size={15} /> <span>+91 75075 45093</span>
            </a>
            <button type="button" onClick={() => scrollToSection('contact')} className="rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-secondary" data-testid="button-header-contact">Contact</button>
          </div>

          <button type="button" onClick={() => setMenuOpen((value) => !value)} className="rounded-lg p-2 text-secondary lg:hidden" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} data-testid="button-mobile-menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div id="mobile-navigation" className="border-t border-border bg-background px-5 py-4 lg:hidden">
            <nav className="container-wide flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map(([label, id]) => (
                id === 'rooms'
                  ? <a href="/rooms.html" key={id} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-border/70 py-3 text-left text-sm font-semibold text-foreground" data-testid={`link-mobile-${id}`}>{label}<ChevronRight size={16} className="text-primary" /></a>
                  : id === 'reviews'
                    ? <a href="#reviews" key={id} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-border/70 py-3 text-left text-sm font-semibold text-foreground" data-testid={`link-mobile-${id}`}>{label}<ChevronRight size={16} className="text-primary" /></a>
                  : <button type="button" key={id} onClick={() => scrollToSection(id, () => setMenuOpen(false))} className="flex items-center justify-between border-b border-border/70 py-3 text-left text-sm font-semibold text-foreground" data-testid={`link-mobile-${id}`}>{label}<ChevronRight size={16} className="text-primary" /></button>
              ))}
              <a href={phoneHref} className="mt-3 flex items-center gap-2 py-2 text-sm font-bold text-primary" data-testid="link-mobile-phone"><Phone size={16} /> +91 75075 45093</a>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative isolate flex min-h-[610px] items-end overflow-hidden bg-secondary sm:min-h-[680px]">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              aria-hidden={activeHeroSlide !== index}
              className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-700 ease-in-out ${activeHeroSlide === index ? 'opacity-100' : 'opacity-0'}`}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          ))}
          <div className="hero-overlay absolute inset-0 -z-10" />
          <div className="absolute inset-0 -z-10 bg-secondary/10" />
          <div className="container-wide w-full pb-16 pt-28 sm:pb-24">
            <div className="max-w-[680px] text-primary-foreground">
              <p className="eyebrow reveal mb-5 !text-accent">Dhule · Maharashtra</p>
              <h1 className="font-display reveal reveal-delay-1 max-w-2xl text-5xl leading-[.98] tracking-[-.025em] sm:text-7xl">Welcome to,<br /> The Royal Rasraj.</h1>
              <p className="reveal reveal-delay-2 mt-6 max-w-xl text-lg leading-8 text-primary-foreground/85 sm:text-xl">Experience comfortable accommodation, inviting rooftop dining, and thoughtfully hosted celebrations at Royal Rasraj.</p>
              <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-5">
                <button type="button" onClick={() => scrollToSection('contact')} className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition hover:-translate-y-0.5 hover:bg-primary-foreground" data-testid="button-hero-contact">Plan your stay or day <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></button>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground transition hover:text-accent" data-testid="link-hero-whatsapp"><MessageCircle size={18} /> WhatsApp us</a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-7" role="group" aria-label="Hero slideshow controls">
            <button type="button" onClick={() => setActiveHeroSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length)} className="grid size-9 place-items-center rounded-full bg-secondary/75 text-primary-foreground shadow-sm backdrop-blur transition hover:bg-secondary" aria-label="Show previous hero image" data-testid="button-hero-previous">
              <ChevronLeft size={18} />
            </button>
            {heroSlides.map((slide, index) => (
              <button
                type="button"
                key={slide.image}
                onClick={() => setActiveHeroSlide(index)}
                className={`grid size-7 place-items-center rounded-full transition-colors ${activeHeroSlide === index ? 'bg-secondary/75' : 'bg-secondary/45 hover:bg-secondary/70'}`}
                aria-label={`Show hero image ${index + 1}: ${slide.alt}`}
                aria-current={activeHeroSlide === index ? 'true' : undefined}
                data-testid={`button-hero-slide-${index + 1}`}
              >
                <span className={`size-2 rounded-full ${activeHeroSlide === index ? 'bg-accent' : 'bg-primary-foreground/75'}`} />
              </button>
            ))}
            <button type="button" onClick={() => setActiveHeroSlide((current) => (current + 1) % heroSlides.length)} className="grid size-9 place-items-center rounded-full bg-secondary/75 text-primary-foreground shadow-sm backdrop-blur transition hover:bg-secondary" aria-label="Show next hero image" data-testid="button-hero-next">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="absolute bottom-7 right-6 hidden items-center gap-3 text-xs font-semibold text-primary-foreground/75 sm:flex"><span className="h-px w-12 bg-accent" /> Easy to find on Diversion Road</div>
        </section>

        <section id="about" className="scroll-mt-20 bg-background py-20 sm:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-24">
            <div className="section-rule max-w-2xl">
              <p className="eyebrow mb-3">A dependable base in Dhule</p>
              <h2 className="font-display text-4xl leading-[1.08] text-balance text-foreground sm:text-5xl">Comfort Meets Convenience</h2>
              <p className="mt-5 text-[1.02rem] leading-8 text-muted-foreground">Welcome to The Royal Rasraj, Dhule your premier choice for comfort, convenience, and exceptional hospitality. Perfectly situated near the Mumbai-Agra Highway (NH52), our hotel serves as the ideal rest stop for weary travellers, families, and business professionals visiting the region.</p>
              <p className="mt-5 text-[1.02rem] leading-8 text-muted-foreground">We take pride in offering premium accommodations featuring highly hygienic, air-conditioned rooms designed to make you feel right at home.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-secondary p-7 text-primary-foreground sm:col-span-2">
                <p className="font-display text-2xl leading-snug">Comfortable accommodation, a relaxed rooftop setting and a banquet hall all in one convenient address.</p>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-primary-foreground/75">The essentials are easy to understand: a comfortable stay, helpful service, parking, Wi-Fi and a location that keeps your plans moving.</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 soft-shadow">
                <MapPin size={21} className="mb-5 text-primary" />
                <h3 className="font-semibold">Mumbai Agra Highway</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Nagao Bari, Diversion Road, Deopur, Dhule.</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 soft-shadow">
                <Clock3 size={21} className="mb-5 text-primary" />
                <h3 className="font-semibold">Helpful by design</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">A straightforward local stay for families, guests and event customers.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="rooms" className="scroll-mt-20 bg-muted/45 py-20 sm:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
            <div className="image-card overflow-hidden rounded-2xl bg-muted soft-shadow">
              <img src="/images/royal-rasraj-room.jpg" alt="Spacious guest room interior at Royal Rasraj Hotel" width="1200" height="900" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>
            <div>
              <SectionIntro eyebrow="Stay" title="A Comfortable Stay Awaits.">Enjoy a restful experience with comfortable interiors, convenient amenities, and everything you need for a pleasant stay. Enquire directly for the accommodation details you need.</SectionIntro>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                 <a href="/rooms.html" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:bg-secondary" data-testid="button-rooms-enquire">Explore All Rooms <ArrowRight size={16} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="dining" className="scroll-mt-20 bg-background py-20 sm:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
            <div className="order-2 lg:order-1">
              <SectionIntro eyebrow="Rooftop dining" title="A Refreshing Dining Experience.">Discover a comfortable rooftop dining space at Royal Rasraj, ideal for enjoying good food and spending quality time with your loved ones.</SectionIntro>
              <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-secondary"><Check size={17} className="text-primary" /> A calm, easy-going place to dine</div>
              <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-secondary"><Check size={17} className="text-primary" /> A place, to gather with family & friends</div>
            </div>
            <div className="image-card order-1 overflow-hidden rounded-2xl bg-muted soft-shadow lg:order-2">
              <img src="/images/royal-rasraj-rooftop-dining.webp" alt="Rooftop dining area at Royal Rasraj Hotel in Dhule, with warm lighting and wooden flooring" width="1200" height="900" className="aspect-[4/3] w-full object-cover object-center" loading="lazy" />
            </div>
          </div>
        </section>

        <section id="banquet" className="scroll-mt-20 bg-[#e9e0d1] py-20 sm:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-20">
            <div className="image-card overflow-hidden rounded-2xl bg-muted soft-shadow">
              <img src="/images/royal-rasraj-banquet-hall.webp" alt="Banquet hall at Royal Rasraj Hotel in Dhule arranged with rows of chairs beneath decorative ceiling lights" width="1200" height="900" className="aspect-[4/3] w-full object-cover object-center" loading="lazy" />
            </div>
            <div>
              <SectionIntro eyebrow="Banquet hall & events" title="Space for the moments that matter.">Royal Rasraj provides a banquet hall for family functions, social gatherings, celebrations, meetings and events. Tell us what you are planning and we can help you understand the space.</SectionIntro>
              <button type="button" onClick={() => scrollToSection('contact')} className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary" data-testid="button-banquet-enquire">Enquire for your event <ArrowRight size={16} /></button>
            </div>
          </div>
        </section>

        <section id="amenities" className="scroll-mt-20 bg-secondary py-20 text-primary-foreground sm:py-28">
          <div className="container-wide">
            <div className="section-rule max-w-2xl">
              <p className="eyebrow mb-3 !text-accent">The essentials</p>
              <h2 className="font-display text-4xl leading-[1.08] text-balance text-primary-foreground sm:text-5xl">Everything you need to keep the day simple.</h2>
              <p className="mt-5 text-[1.02rem] leading-8 text-primary-foreground/75">Useful amenities, clearly stated for guests staying with us and people arriving for a gathering.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary-foreground/20 bg-primary-foreground/20 sm:grid-cols-3 lg:grid-cols-3">
              {amenities.map(({ label, icon: Icon }) => (
                <div key={label} className="bg-[#2f5148] px-4 py-7 text-center transition-colors hover:bg-[#365b51]">
                  <Icon size={24} strokeWidth={1.6} className="mx-auto mb-4 text-accent" />
                  <p className="text-sm font-semibold leading-5 text-primary-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-20 bg-background py-20 sm:py-28">
          <div className="container-wide">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <SectionIntro eyebrow="A glimpse of the property" title="See the spaces before you arrive.">A glimpse into our hospitality, comfortable stays, inviting dining spaces, and beautiful interiors that make every visit to Royal Rasraj special.</SectionIntro>
              <div className="flex items-center gap-2 pb-1 text-sm text-muted-foreground"><ImageIcon size={16} className="text-primary" /> Property gallery</div>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-[5fr_3.45fr_3.45fr]">
              {galleryItems.map((item, index) => (
                <button type="button" key={`${item.title}-${index}`} onClick={() => setActiveImage(item)} className="image-card group relative overflow-hidden rounded-xl bg-muted text-left" data-testid={`button-gallery-${index}`}>
                  <img src={item.image} alt={item.alt} width="900" height="675" className={`w-full object-cover ${index === 0 || index === 3 ? 'aspect-[1.35]' : 'aspect-square lg:absolute lg:inset-0 lg:h-full lg:w-full lg:aspect-auto'}`} loading="lazy" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-secondary/80 to-transparent px-5 pb-4 pt-12 text-sm font-semibold text-primary-foreground">{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-20 bg-[#f4ecdf] py-20 sm:py-28" aria-labelledby="reviews-title">
          <div className="container-wide">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow mb-3">Guest notes</p>
              <h2 id="reviews-title" className="font-display text-4xl leading-[1.08] text-balance text-foreground sm:text-5xl">What Our Guests Say</h2>
              <p className="mt-5 text-[1.02rem] leading-8 text-muted-foreground">Discover what makes every stay at Royal Rasraj a comfortable and welcoming experience.</p>
              <p className="mt-3 text-xs font-semibold tracking-wide text-muted-foreground"></p>
            </div>

            <div
              className="review-carousel-track mt-10"
              role="region"
              aria-roledescription="carousel"
              aria-label="Guest review placeholders"
              onMouseEnter={() => setReviewsPaused(true)}
              onMouseLeave={() => setReviewsPaused(false)}
              onTouchStart={(event) => {
                touchStartX.current = event.changedTouches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                const startX = touchStartX.current;
                touchStartX.current = null;
                if (startX === null) return;

                const deltaX = event.changedTouches[0]?.clientX;
                if (deltaX === undefined || Math.abs(deltaX - startX) < 50) return;
                setActiveReview((current) => (current + (deltaX < startX ? 1 : -1) + reviewPlaceholders.length) % reviewPlaceholders.length);
              }}
            >
              {reviewPlaceholders.map((review, index) => {
                const relativePosition = (index - activeReview + reviewPlaceholders.length) % reviewPlaceholders.length;
                const offset = relativePosition > reviewPlaceholders.length / 2 ? relativePosition - reviewPlaceholders.length : relativePosition;
                const isActive = index === activeReview;

                return (
                  <article
                    key={review.name}
                    className={`review-slide h-[270px] rounded-2xl border bg-card p-6 soft-shadow transition-[transform,opacity,box-shadow] duration-500 ease-out sm:h-[250px] sm:p-7 lg:h-[260px] ${isActive ? 'z-10 border-accent bg-background shadow-[0_18px_48px_rgba(72,52,36,.16)]' : 'border-border opacity-80'}`}
                    style={{ '--review-offset': offset } as CSSProperties}
                    data-review-offset={offset}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Review ${index + 1} of ${reviewPlaceholders.length}`}
                  >
                    <div className="flex h-full flex-col">
                      <Quote size={28} strokeWidth={1.7} className="mb-5 shrink-0 text-accent" aria-hidden="true" />
                      <p className="text-sm leading-7 text-muted-foreground">{review.text}</p>
                      <h3 className="mt-auto pt-5 font-display text-xl text-foreground">{review.name}</h3>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="relative mt-7 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setActiveReview((current) => (current - 1 + reviewPlaceholders.length) % reviewPlaceholders.length)}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition hover:bg-muted focus-visible:outline-offset-4"
                aria-label="Previous review"
                data-testid="button-review-previous"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2" role="group" aria-label="Choose a review">
                {reviewPlaceholders.map((review, index) => (
                  <button
                    key={review.name}
                    type="button"
                    onClick={() => setActiveReview(index)}
                    className={`size-2.5 rounded-full transition-colors ${index === activeReview ? 'bg-primary' : 'bg-border hover:bg-accent'}`}
                    aria-label={`Show review ${index + 1}: ${review.name}`}
                    aria-current={index === activeReview ? 'true' : undefined}
                    data-testid={`button-review-dot-${index}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActiveReview((current) => (current + 1) % reviewPlaceholders.length)}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition hover:bg-muted focus-visible:outline-offset-4"
                aria-label="Next review"
                data-testid="button-review-next"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </section>

        <section id="location" className="scroll-mt-20 bg-muted/45 py-20 sm:py-28">
          <div className="container-wide grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-stretch lg:gap-14">
            <div className="flex flex-col justify-between">
              <SectionIntro eyebrow="Find us" title="An address you can find easily.">Royal Rasraj is on Mumbai Agra Highway at Nagao Bari, Diversion Road, Deopur, Dhule, Maharashtra.</SectionIntro>
              <div className="mt-8">
                <address className="not-italic text-sm leading-7 text-muted-foreground">Royal Rasraj<br />Mumbai Agra Highway,<br />Nagao Bari, Diversion Road,<br />Deopur, Dhule,<br />Maharashtra 424005, India</address>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline" data-testid="link-google-maps"><MapPin size={17} /> View on Google Maps <ExternalLink size={14} /></a>
              </div>
            </div>
            <div className="min-h-[350px] overflow-hidden rounded-2xl border border-border bg-muted soft-shadow">
              <iframe src={mapEmbed} title="Map showing Royal Rasraj in Deopur, Dhule" width="600" height="450" loading="lazy" className="h-full min-h-[350px] w-full border-0" referrerPolicy="strict-origin-when-cross-origin" />
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-background py-20 sm:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
            <div>
              <SectionIntro eyebrow="Contact Royal Rasraj" title="Tell us what you need.">For a room enquiry, event question or general information, reach us directly. We will keep the conversation simple and practical.</SectionIntro>
              <div className="mt-8 space-y-4">
                <a href={phoneHref} className="flex w-fit items-center gap-3 text-sm font-semibold text-secondary transition hover:text-primary" data-testid="link-contact-phone"><span className="grid size-9 place-items-center rounded-full bg-muted text-primary"><Phone size={17} /></span> +91 75075 45093</a>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex w-fit items-center gap-3 text-sm font-semibold text-secondary transition hover:text-primary" data-testid="link-contact-whatsapp"><span className="grid size-9 place-items-center rounded-full bg-muted text-primary"><MessageCircle size={17} /></span> WhatsApp +91 75075 45093</a>
                <a href={instagramHref} target="_blank" rel="noopener noreferrer" className="flex w-fit items-center gap-3 text-sm font-semibold text-secondary transition hover:text-primary" data-testid="link-contact-instagram"><span className="grid size-9 place-items-center rounded-full bg-muted text-primary"><FaInstagram size={17} /></span> @hotel_royal_rasraj</a>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="flex w-fit items-center gap-3 text-sm font-semibold text-secondary transition hover:text-primary" data-testid="link-contact-map"><span className="grid size-9 place-items-center rounded-full bg-muted text-primary"><MapPin size={17} /></span> Google Business Profile</a>
              </div>
            </div>
            <form action="YOUR_FORMSPREE_ENDPOINT" method="POST" onSubmit={handleSubmit} noValidate className="rounded-2xl border border-border bg-card p-6 soft-shadow sm:p-8" data-testid="form-contact">
              <div className="mb-7 flex items-start justify-between gap-4">
                <div><h2 className="font-display text-3xl text-foreground">Send an enquiry</h2><p className="mt-2 text-sm leading-6 text-muted-foreground"></p></div>
                <span className="rounded-full bg-muted px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-muted-foreground">Inquiry</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                 <label className="text-sm font-semibold">Name <input name="name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="mt-2 min-h-12 w-full rounded-lg border border-input bg-background px-4 font-normal outline-none transition focus:border-primary" type="text" autoComplete="name" required aria-invalid={!!formErrors.name} data-testid="input-name" />{formErrors.name && <span className="mt-1 block text-xs font-normal text-destructive" role="alert">{formErrors.name}</span>}</label>
                 <label className="text-sm font-semibold">Mobile Number <input name="mobile" value={formState.mobile} onChange={(e) => setFormState({ ...formState, mobile: e.target.value })} className="mt-2 min-h-12 w-full rounded-lg border border-input bg-background px-4 font-normal outline-none transition focus:border-primary" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={!!formErrors.mobile} data-testid="input-mobile" />{formErrors.mobile && <span className="mt-1 block text-xs font-normal text-destructive" role="alert">{formErrors.mobile}</span>}</label>
                 <label className="text-sm font-semibold sm:col-span-2">Email <input name="email" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} className="mt-2 min-h-12 w-full rounded-lg border border-input bg-background px-4 font-normal outline-none transition focus:border-primary" type="email" autoComplete="email" required aria-invalid={!!formErrors.email} data-testid="input-email" />{formErrors.email && <span className="mt-1 block text-xs font-normal text-destructive" role="alert">{formErrors.email}</span>}</label>
                 <label className="text-sm font-semibold sm:col-span-2">Message <textarea name="message" value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} className="mt-2 min-h-32 w-full resize-y rounded-lg border border-input bg-background px-4 py-3 font-normal outline-none transition focus:border-primary" required aria-invalid={!!formErrors.message} data-testid="input-message" />{formErrors.message && <span className="mt-1 block text-xs font-normal text-destructive" role="alert">{formErrors.message}</span>}</label>
              </div>
              <button type="submit" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:bg-secondary" data-testid="button-submit-enquiry">Submit enquiry <ArrowRight size={16} /></button>
              {formNotice && <p className="mt-4 rounded-lg bg-muted px-4 py-3 text-sm leading-6 text-secondary" role="status" data-testid="status-form">{formNotice}</p>}
            </form>
          </div>
        </section>
      </main>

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
             <div><h2 className="text-sm font-bold uppercase tracking-[.12em] text-accent">Explore</h2><nav className="mt-4 grid gap-2.5" aria-label="Footer navigation">{navItems.map(([label, id]) => id === 'rooms' ? <a href="/rooms.html" key={id} className="w-fit text-sm text-primary-foreground/70 transition hover:text-accent" data-testid={`link-footer-${id}`}>{label}</a> : <button type="button" key={id} onClick={() => scrollToSection(id)} className="w-fit text-sm text-primary-foreground/70 transition hover:text-accent" data-testid={`link-footer-${id}`}>{label}</button>)}</nav></div>
            <div><h2 className="text-sm font-bold uppercase tracking-[.12em] text-accent">Contact</h2><address className="mt-4 not-italic text-sm leading-7 text-primary-foreground/70">Mumbai Agra Highway,<br />Nagao Bari, Diversion Road,<br />Deopur, Dhule,<br />Maharashtra 424005, India</address><a href={phoneHref} className="mt-3 block text-sm font-semibold text-primary-foreground hover:text-accent" data-testid="link-footer-phone">+91 75075 45093</a><a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-accent hover:underline" data-testid="link-footer-map">Google Maps <ExternalLink size={13} /></a></div>
          </div>
          <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Royal Rasraj. All rights reserved by Demo Creator.</span>
            <div className="flex items-center gap-3">
              <a href={instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Visit Royal Rasraj on Instagram" className="grid size-9 place-items-center rounded-full border border-primary-foreground/20 text-primary-foreground/75 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent" data-testid="link-footer-instagram"><FaInstagram size={17} /></a>
              <a href={whatsappFooterHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with Royal Rasraj on WhatsApp" className="grid size-9 place-items-center rounded-full border border-primary-foreground/20 text-primary-foreground/75 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent" data-testid="link-footer-whatsapp"><FaWhatsapp size={18} /></a>
            </div>
            <span>Comfortable stay · Deopur, Dhule</span>
          </div>
        </div>
      </footer>

      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-[#287d51] text-primary-foreground shadow-lg transition hover:-translate-y-1 hover:bg-secondary sm:bottom-7 sm:right-7" aria-label="Chat with Royal Rasraj on WhatsApp" data-testid="link-floating-whatsapp"><MessageCircle size={25} /></a>

      {activeImage && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-secondary/85 p-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={activeImage.title} onClick={() => setActiveImage(null)}>
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-background p-2 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => setActiveImage(null)} className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-secondary/80 text-primary-foreground transition hover:bg-primary" aria-label="Close gallery image" data-testid="button-close-gallery"><X size={20} /></button>
            <img src={activeImage.image} alt={activeImage.alt} width="1200" height="900" className="max-h-[78vh] w-full rounded-xl object-cover" />
            <p className="px-3 pb-2 pt-3 font-display text-xl">{activeImage.title}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;