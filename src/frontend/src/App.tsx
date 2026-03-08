import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  ChefHat,
  Clock,
  Heart,
  IndianRupee,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useActor } from "./hooks/useActor";
import {
  useAddContactMessage,
  useMenuItems,
  useReviews,
} from "./hooks/useQueries";

// ─── Static fallbacks ───────────────────────────────────────────────────────

const FALLBACK_MENU = [
  {
    name: "Chole Bhature",
    description:
      "Classic Punjabi-style chole with 2 crispy puffed bhature, served with onions and pickle",
    category: "Main",
    priceINR: BigInt(80),
  },
  {
    name: "Extra Bhature",
    description: "Additional crispy puffed bhature to go with your chole",
    category: "Add-on",
    priceINR: BigInt(30),
  },
  {
    name: "Chole Rice",
    description: "Fragrant steamed rice topped with spicy, slow-cooked chole",
    category: "Main",
    priceINR: BigInt(70),
  },
  {
    name: "Lassi",
    description:
      "Thick, creamy homemade lassi — sweet or salted — served chilled",
    category: "Drinks",
    priceINR: BigInt(40),
  },
  {
    name: "Cold Drinks",
    description: "Assorted chilled cold drinks and soft beverages",
    category: "Drinks",
    priceINR: BigInt(30),
  },
];

const FALLBACK_REVIEWS = [
  {
    reviewerName: "Rahul Sharma",
    rating: BigInt(5),
    reviewText:
      "Best chole bhature in the city! The bhature are perfectly crispy and the chole is out of this world. My family visits every weekend.",
    date: BigInt(Date.now()),
  },
  {
    reviewerName: "Priya Singh",
    rating: BigInt(5),
    reviewText:
      "Very crispy bhature and tasty chole. I love how fresh everything is — you can taste the quality ingredients in every bite!",
    date: BigInt(Date.now()),
  },
  {
    reviewerName: "Amit Kumar",
    rating: BigInt(5),
    reviewText:
      "Authentic Punjabi taste and great service. Reminds me of home. The prices are super affordable for such amazing food!",
    date: BigInt(Date.now()),
  },
];

// ─── Nav links ───────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
  { label: "Order", href: "#order" },
];

// ─── Star Rating ─────────────────────────────────────────────────────────────

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_INDICES.map((i) => (
        <Star
          key={`star-${i}`}
          className={`h-4 w-4 ${i < rating ? "fill-saffron text-saffron" : "fill-muted text-muted-foreground"}`}
        />
      ))}
    </div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dark-brown/95 backdrop-blur-sm shadow-warm-lg"
          : "bg-dark-brown"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="flex items-center gap-2 group"
        >
          <div className="w-9 h-9 rounded-full bg-saffron flex items-center justify-center">
            <ChefHat className="h-5 w-5 text-dark-brown" />
          </div>
          <span className="font-display font-bold text-lg leading-tight text-white">
            XYZ <span className="text-saffron">Chole Bhature</span>
          </span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-ocid={`nav.link.${i + 1}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-3 py-2 rounded-md text-sm font-medium text-white/80 hover:text-saffron hover:bg-white/5 transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-1.5 bg-saffron hover:bg-amber-400 text-dark-brown font-semibold text-sm px-4 py-2 rounded-full transition-all duration-200 hover:shadow-warm"
        >
          <MessageCircle className="h-4 w-4" />
          Order Now
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          data-ocid="nav.toggle"
          className="md:hidden text-white p-2 rounded-md hover:bg-white/10 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-dark-brown/98 border-t border-white/10 overflow-hidden"
          >
            <ul className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid={`nav.link.${i + 1}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="block px-4 py-3 rounded-lg text-white/80 hover:text-saffron hover:bg-white/5 transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-saffron text-dark-brown font-semibold py-3 rounded-xl"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      id="home"
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-chole-bhature.dim_1400x800.jpg')",
        }}
      />
      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/75" />
      <div className="absolute inset-0 pattern-stripes" />

      {/* Decorative saffron ribbon */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron via-brand-orange to-deep-red" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 bg-saffron/20 border border-saffron/40 text-saffron text-sm font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Authentic Punjabi Street Food
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-none tracking-tight mb-6"
        >
          Best <span className="text-saffron">Chole</span>{" "}
          <br className="hidden sm:block" />
          Bhature in{" "}
          <span className="relative inline-block">
            <span className="text-saffron">XYZ City</span>
            <span className="absolute -bottom-1 left-0 right-0 h-1 bg-deep-red rounded-full" />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-body"
        >
          Authentic Punjabi taste with crispy bhature and spicy chole made fresh
          every day. A true taste of India's most beloved street food.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="hero.whatsapp_button"
            className="flex items-center gap-2.5 bg-green-500 hover:bg-green-400 text-white font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 min-w-52 justify-center"
          >
            <MessageCircle className="h-5 w-5" />
            Order on WhatsApp
          </a>
          <a
            href="tel:+91XXXXXXXXXX"
            data-ocid="hero.call_button"
            className="flex items-center gap-2.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-lg px-8 py-4 rounded-2xl backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 min-w-52 justify-center"
          >
            <Phone className="h-5 w-5" />
            Call Now
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex flex-col items-center gap-2 text-white/40 text-xs"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-white/40 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function AboutSection() {
  const features = [
    {
      icon: <ChefHat className="h-7 w-7" />,
      title: "Authentic Taste",
      desc: "Traditional Punjabi recipes passed down through generations, made with the same love and spices.",
    },
    {
      icon: <Leaf className="h-7 w-7" />,
      title: "Fresh Ingredients",
      desc: "We source the freshest ingredients daily — from chickpeas to spices — for maximum flavor.",
    },
    {
      icon: <IndianRupee className="h-7 w-7" />,
      title: "Affordable Prices",
      desc: "Delicious street food should be for everyone. Our prices are honest and our portions are generous.",
    },
  ];

  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-saffron/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-deep-red/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-deep-red font-bold text-sm uppercase tracking-widest mb-3 block">
              Our Story
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-dark-brown leading-tight mb-6">
              About{" "}
              <span className="text-saffron relative">
                Us
                <span className="absolute -bottom-1 left-0 right-0 h-1.5 bg-saffron/30 rounded-full" />
              </span>
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed mb-6 font-body">
              XYZ Chole Bhature is a popular street food shop known for
              authentic Punjabi-style chole bhature. We prepare fresh bhature
              and flavorful chole daily using traditional spices and
              high-quality ingredients.
            </p>
            <p className="text-foreground/70 text-lg leading-relaxed font-body">
              Our goal is to serve delicious food at affordable prices and give
              customers the real taste of Indian street food — the kind that
              warms your heart and keeps you coming back for more.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["RK", "PS", "AM"].map((initials) => (
                  <div
                    key={initials}
                    className="w-9 h-9 rounded-full bg-saffron/20 border-2 border-white flex items-center justify-center text-xs font-bold text-dark-brown"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <strong className="text-dark-brown">
                  500+ happy customers
                </strong>{" "}
                visit us every week
              </p>
            </div>
          </motion.div>

          {/* Feature cards */}
          <div className="grid gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="flex gap-5 p-5 rounded-2xl bg-background border border-border hover:border-saffron/50 hover:shadow-warm transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-saffron/10 group-hover:bg-saffron/20 text-saffron flex items-center justify-center transition-colors duration-300">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-dark-brown mb-1">
                    {f.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Menu ────────────────────────────────────────────────────────────────────

function MenuSection() {
  const { data: menuItems, isLoading } = useMenuItems();
  const items = menuItems && menuItems.length > 0 ? menuItems : FALLBACK_MENU;

  const categoryColors: Record<string, string> = {
    Main: "bg-deep-red/10 text-deep-red border-deep-red/20",
    "Add-on": "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
    Drinks: "bg-saffron/10 text-amber-700 border-saffron/20",
  };

  return (
    <section
      id="menu"
      data-ocid="menu.section"
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0 pattern-dots opacity-60" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-deep-red font-bold text-sm uppercase tracking-widest mb-3 block">
            What We Serve
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-dark-brown">
            Our <span className="text-saffron">Menu</span>
          </h2>
          <div className="mt-4 flex justify-center gap-2">
            <span className="h-1.5 w-16 bg-saffron rounded-full" />
            <span className="h-1.5 w-4 bg-deep-red rounded-full" />
          </div>
        </motion.div>

        {/* Loading */}
        {isLoading && (
          <div
            data-ocid="menu.loading_state"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(["s1", "s2", "s3", "s4", "s5"] as const).map((id) => (
              <div
                key={id}
                className="p-5 rounded-2xl border border-border bg-white"
              >
                <Skeleton className="h-5 w-2/3 mb-3" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-4/5 mb-4" />
                <Skeleton className="h-8 w-20" />
              </div>
            ))}
          </div>
        )}

        {/* Items */}
        {!isLoading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, i) => (
              <motion.div
                key={item.name}
                data-ocid={`menu.item.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative p-6 rounded-2xl bg-white border border-border hover:border-saffron/60 hover:shadow-warm-lg transition-all duration-300"
              >
                {/* Category badge */}
                <span
                  className={`inline-flex text-xs font-semibold px-2.5 py-0.5 rounded-full border mb-3 ${
                    categoryColors[item.category] ||
                    "bg-muted text-muted-foreground border-border"
                  }`}
                >
                  {item.category}
                </span>

                <h3 className="font-display font-bold text-xl text-dark-brown mb-2 group-hover:text-deep-red transition-colors">
                  {item.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-2xl text-saffron">
                    ₹{Number(item.priceINR)}
                  </span>
                  <a
                    href="https://wa.me/91XXXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-deep-red hover:text-brand-orange transition-colors flex items-center gap-1"
                  >
                    Order <span aria-hidden>→</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Gallery ─────────────────────────────────────────────────────────────────

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/gallery-bhature-closeup.dim_600x500.jpg",
    alt: "Chole Bhature close-up",
  },
  {
    src: "/assets/generated/gallery-kitchen.dim_600x500.jpg",
    alt: "Our kitchen",
  },
  {
    src: "/assets/generated/gallery-customers.dim_600x500.jpg",
    alt: "Customers enjoying food",
  },
  {
    src: "/assets/generated/gallery-drinks.dim_600x500.jpg",
    alt: "Lassi and cold drinks",
  },
];

function GallerySection() {
  return (
    <section
      id="gallery"
      data-ocid="gallery.section"
      className="py-24 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-deep-red font-bold text-sm uppercase tracking-widest mb-3 block">
            A Visual Feast
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-dark-brown">
            Our <span className="text-saffron">Gallery</span>
          </h2>
          <div className="mt-4 flex justify-center gap-2">
            <span className="h-1.5 w-16 bg-saffron rounded-full" />
            <span className="h-1.5 w-4 bg-deep-red rounded-full" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={img.src}
              data-ocid={`gallery.item.${i + 1}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer shadow-warm"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-base">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Reviews ─────────────────────────────────────────────────────────────────

function ReviewsSection() {
  const { data: reviews, isLoading } = useReviews();
  const items = reviews && reviews.length > 0 ? reviews : FALLBACK_REVIEWS;

  return (
    <section
      id="reviews"
      data-ocid="reviews.section"
      className="py-24 bg-dark-brown relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron via-brand-orange to-deep-red" />
      <div className="absolute inset-0 opacity-5 pattern-dots" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-saffron font-bold text-sm uppercase tracking-widest mb-3 block">
            Testimonials
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white">
            What Our <span className="text-saffron">Customers</span> Say
          </h2>
          <div className="mt-4 flex justify-center gap-2">
            <span className="h-1.5 w-16 bg-saffron rounded-full" />
            <span className="h-1.5 w-4 bg-deep-red rounded-full" />
          </div>
        </motion.div>

        {isLoading && (
          <div
            data-ocid="reviews.loading_state"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(["r1", "r2", "r3"] as const).map((id) => (
              <div
                key={id}
                className="p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <Skeleton className="h-4 w-24 mb-3 bg-white/10" />
                <Skeleton className="h-4 w-full mb-2 bg-white/10" />
                <Skeleton className="h-4 w-3/4 mb-4 bg-white/10" />
                <Skeleton className="h-5 w-28 bg-white/10" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((review, i) => (
              <motion.div
                key={`${review.reviewerName}-${i}`}
                data-ocid={`reviews.item.${i + 1}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-saffron/40 hover:bg-white/8 transition-all duration-300"
              >
                {/* Quote mark */}
                <span className="absolute top-4 right-5 text-5xl text-saffron/20 font-display font-black leading-none select-none">
                  "
                </span>

                <StarRating rating={Number(review.rating)} />

                <p className="mt-4 mb-5 text-white/80 text-sm leading-relaxed italic font-body">
                  "{review.reviewText}"
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-saffron/20 flex items-center justify-center text-saffron font-bold text-sm">
                    {review.reviewerName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">
                      {review.reviewerName}
                    </p>
                    <p className="text-white/40 text-xs">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Location ─────────────────────────────────────────────────────────────────

function LocationSection() {
  return (
    <section
      id="location"
      data-ocid="location.section"
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0 pattern-dots opacity-60" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-deep-red font-bold text-sm uppercase tracking-widest mb-3 block">
            Come Visit Us
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-dark-brown">
            Find <span className="text-saffron">Us</span>
          </h2>
          <div className="mt-4 flex justify-center gap-2">
            <span className="h-1.5 w-16 bg-saffron rounded-full" />
            <span className="h-1.5 w-4 bg-deep-red rounded-full" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-border shadow-warm">
              <div className="w-12 h-12 bg-saffron/10 text-saffron rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display font-bold text-dark-brown mb-1">
                  Address
                </p>
                <p className="text-muted-foreground">XYZ Market, XYZ City</p>
                <p className="text-muted-foreground text-sm">Near Main Chowk</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-border shadow-warm">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display font-bold text-dark-brown mb-1">
                  Phone
                </p>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="text-muted-foreground hover:text-deep-red transition-colors"
                >
                  +91 XXXXX XXXXX
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-border shadow-warm">
              <div className="w-12 h-12 bg-saffron/10 text-saffron rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display font-bold text-dark-brown mb-1">
                  Opening Hours
                </p>
                <p className="text-muted-foreground">9:00 AM – 9:00 PM</p>
                <p className="text-muted-foreground text-sm">
                  Monday – Sunday (Open Daily)
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="location.whatsapp_button"
                className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg"
              >
                <MessageCircle className="h-5 w-5" />
                Order on WhatsApp
              </a>
              <a
                href="tel:+91XXXXXXXXXX"
                data-ocid="location.call_button"
                className="flex-1 flex items-center justify-center gap-2 bg-dark-brown hover:bg-dark-brown/80 text-white font-bold py-3.5 rounded-xl transition-all duration-200"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            data-ocid="location.map_marker"
            className="rounded-2xl overflow-hidden border border-border shadow-warm-lg aspect-[4/3] lg:aspect-auto lg:h-full min-h-80"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.2!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzAwLjAiTiA3N8KwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="XYZ Chole Bhature Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Order Section ────────────────────────────────────────────────────────────

function OrderSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const { mutate, isPending } = useAddContactMessage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    mutate(
      { name: name.trim(), phone: phone.trim(), message: message.trim() },
      {
        onSuccess: () => {
          setSuccess(true);
          setName("");
          setPhone("");
          setMessage("");
        },
      },
    );
  };

  return (
    <section
      id="order"
      data-ocid="order.section"
      className="py-24 bg-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/8 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-deep-red/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-deep-red font-bold text-sm uppercase tracking-widest mb-3 block">
            Get Your Meal
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-dark-brown mb-4">
            Order <span className="text-saffron">Now</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            Craving chole bhature? Order via WhatsApp or give us a call!
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <span className="h-1.5 w-16 bg-saffron rounded-full" />
            <span className="h-1.5 w-4 bg-deep-red rounded-full" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Quick order */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <div className="p-6 rounded-2xl bg-green-50 border border-green-100">
              <h3 className="font-display font-bold text-xl text-dark-brown mb-3 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-green-600" />
                WhatsApp Order
              </h3>
              <p className="text-muted-foreground text-sm mb-5">
                The fastest way to order — just message us on WhatsApp and your
                food will be ready soon!
              </p>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="order.whatsapp_button"
                className="flex items-center justify-center gap-2.5 w-full bg-green-500 hover:bg-green-400 text-white font-bold text-lg py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="h-5 w-5" />
                Order on WhatsApp
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-saffron/5 border border-saffron/20">
              <h3 className="font-display font-bold text-xl text-dark-brown mb-3 flex items-center gap-2">
                <Phone className="h-5 w-5 text-brand-orange" />
                Call to Order
              </h3>
              <p className="text-muted-foreground text-sm mb-5">
                Prefer to talk? Give us a call and we'll take your order
                personally.
              </p>
              <a
                href="tel:+91XXXXXXXXXX"
                data-ocid="order.call_button"
                className="flex items-center justify-center gap-2.5 w-full bg-dark-brown hover:bg-dark-brown/80 text-white font-bold text-lg py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                <Phone className="h-5 w-5" />
                Call Now: +91 XXXXX XXXXX
              </a>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-7 rounded-2xl bg-background border border-border shadow-warm"
          >
            <h3 className="font-display font-bold text-xl text-dark-brown mb-1">
              Send Us a Message
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              We'll get back to you as soon as possible.
            </p>

            <AnimatePresence>
              {success && (
                <motion.div
                  data-ocid="order.success_state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mb-5 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-green-800 text-sm">
                      Message sent!
                    </p>
                    <p className="text-green-600 text-xs">
                      We'll contact you soon.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="order-name"
                  className="text-sm font-semibold text-dark-brown"
                >
                  Your Name
                </label>
                <Input
                  id="order-name"
                  data-ocid="order.name_input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="rounded-xl border-border focus-visible:ring-saffron"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="order-phone"
                  className="text-sm font-semibold text-dark-brown"
                >
                  Phone Number
                </label>
                <Input
                  id="order-phone"
                  data-ocid="order.phone_input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  type="tel"
                  required
                  className="rounded-xl border-border focus-visible:ring-saffron"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="order-message"
                  className="text-sm font-semibold text-dark-brown"
                >
                  Message / Order Details
                </label>
                <Textarea
                  id="order-message"
                  data-ocid="order.message_textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What would you like to order?"
                  rows={4}
                  required
                  className="rounded-xl border-border resize-none focus-visible:ring-saffron"
                />
              </div>

              <Button
                type="submit"
                data-ocid="order.submit_button"
                disabled={isPending}
                className="w-full bg-saffron hover:bg-amber-400 text-dark-brown font-bold py-3 rounded-xl transition-all duration-200 text-base h-auto"
              >
                {isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-brown text-white">
      {/* Top ribbon */}
      <div className="h-1 bg-gradient-to-r from-saffron via-brand-orange to-deep-red" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-saffron flex items-center justify-center">
                <ChefHat className="h-5 w-5 text-dark-brown" />
              </div>
              <span className="font-display font-bold text-xl">
                XYZ <span className="text-saffron">Chole Bhature</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Authentic Punjabi street food made fresh daily with the finest
              spices and ingredients.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-base mb-4 text-saffron">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-saffron transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-display font-bold text-base mb-4 text-saffron">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-white/60 text-sm">
                <MapPin className="h-4 w-4 text-saffron flex-shrink-0" />
                XYZ Market, XYZ City
              </li>
              <li>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="flex items-center gap-2.5 text-white/60 hover:text-saffron transition-colors text-sm"
                >
                  <Phone className="h-4 w-4 text-saffron flex-shrink-0" />
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-white/60 text-sm">
                <Clock className="h-4 w-4 text-saffron flex-shrink-0" />
                9:00 AM – 9:00 PM Daily
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm text-center sm:text-left">
            © {year} XYZ Chole Bhature. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/30 hover:text-white/60 transition-colors text-xs flex items-center gap-1"
          >
            Built with <Heart className="h-3 w-3 inline text-red-400" /> using
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── App root ──────────────────────────────────────────────────────────────────

export default function App() {
  const { actor } = useActor();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (actor && !initializedRef.current) {
      initializedRef.current = true;
      actor.initializeDefaults().catch(console.error);
    }
  }, [actor]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <LocationSection />
        <OrderSection />
      </main>
      <Footer />
    </div>
  );
}
