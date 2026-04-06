import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Waves, Palmtree, Wifi, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useCountUp, useScrollAnimation } from "@/hooks/useScrollAnimation";
import resortPool from "@/assets/resort-pool.jpg";
import beachSunset from "@/assets/beach-sunset.jpg";
import infinityPool from "@/assets/infinity-pool.jpg";
import spa from "@/assets/spa.jpg";
import restaurant from "@/assets/restaurant.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";

function LetterReveal({ text, className }: { text: string; className?: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 300); return () => clearTimeout(t); }, []);
  return (
    <span className={className}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="inline-block transition-all duration-500"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transitionDelay: `${i * 60}ms`,
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

function CounterCard({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { ref, count } = useCountUp(end);
  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-4xl md:text-5xl font-bold text-primary">{count}{suffix}</div>
      <div className="font-body text-sm tracking-wider uppercase mt-2 text-muted-foreground">{label}</div>
    </div>
  );
}

const testimonials = [
  { name: "Sarah & James", from: "Australia", text: "An absolutely magical experience. The private beach and infinity pool are breathtaking. We'll definitely be back!", rating: 5 },
  { name: "Rina Wijaya", from: "Jakarta", text: "Pelayanan luar biasa! Kamar bersih dan nyaman, pemandangan pantai yang indah. Highly recommended!", rating: 5 },
  { name: "David Chen", from: "Singapore", text: "Perfect getaway from the city. The spa treatments were incredible and the staff were so welcoming.", rating: 5 },
];

const carouselImages = [resortPool, beachSunset, infinityPool, spa, restaurant, roomDeluxe];

export default function Home() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const stats = useScrollAnimation();

  useEffect(() => { const t = setTimeout(() => setHeroLoaded(true), 100); return () => clearTimeout(t); }, []);
  useEffect(() => { const t = setInterval(() => setTestimonialIdx((i) => (i + 1) % testimonials.length), 5000); return () => clearInterval(t); }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={resortPool} alt="Khayalan Resort" className="absolute inset-0 w-full h-full object-cover scale-110" style={{ transform: heroLoaded ? "scale(1)" : "scale(1.1)", transition: "transform 8s ease-out" }} />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center container-resort">
          <div className="mb-6">
            <LetterReveal text="KHAYALAN RESORT" className="text-hero font-heading text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.15em]" />
          </div>
          <p className="text-hero font-body text-lg md:text-xl tracking-[0.3em] uppercase opacity-0 animate-slide-up" style={{ animationDelay: "1.2s", animationFillMode: "forwards" }}>
            Where Dreams Meet Reality
          </p>
          <p className="text-hero font-body text-sm md:text-base mt-3 opacity-0 animate-slide-up" style={{ animationDelay: "1.6s", animationFillMode: "forwards" }}>
            Premium Tropical Beachfront Experience in Singkawang
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up" style={{ animationDelay: "2s", animationFillMode: "forwards" }}>
            <Link to="/contact" className="btn-turquoise">Book Your Stay</Link>
            <Link to="/rooms" className="btn-outline-hero">Explore Rooms</Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-charcoal-foreground/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-charcoal-foreground/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={stats.ref} className="section-padding bg-muted">
        <div className={`container-resort grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-1000 ${stats.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <CounterCard end={50} suffix="+" label="Luxury Rooms" />
          <CounterCard end={1} suffix="" label="Private Beach" />
          <CounterCard end={1} suffix="" label="Infinity Pool" />
          <CounterCard end={5} suffix="★" label="Star Service" />
        </div>
      </section>

      {/* Auto-scrolling Carousel */}
      <section className="py-16 overflow-hidden bg-background">
        <div className="container-resort mb-10 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground">Instagrammable Moments</h2>
          <div className="gold-divider mt-4" />
        </div>
        <div className="relative">
          <div className="flex gap-4" style={{ animation: "scroll-left 30s linear infinite", width: "fit-content" }}>
            {[...carouselImages, ...carouselImages].map((img, i) => (
              <div key={i} className="w-72 h-48 md:w-96 md:h-64 rounded-xl overflow-hidden shrink-0">
                <img src={img} alt="Resort photo" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Facilities */}
      <section className="section-padding bg-muted">
        <div className="container-resort text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">World-Class Facilities</h2>
          <div className="gold-divider mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Waves, label: "Infinity Pool" },
              { icon: Palmtree, label: "Private Beach" },
              { icon: Wifi, label: "Free WiFi" },
              { icon: Star, label: "5-Star Dining" },
            ].map(({ icon: Icon, label }, i) => (
              <div key={i} className="flex flex-col items-center gap-3 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 text-primary">
                  <Icon size={28} />
                </div>
                <span className="font-body text-sm tracking-wider text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-resort max-w-3xl text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Guest Experiences</h2>
          <div className="gold-divider mb-12" />
          <div className="relative min-h-[200px]">
            {testimonials.map((t, i) => (
              <div key={i} className={`absolute inset-0 transition-all duration-700 ${i === testimonialIdx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={18} className="text-gold fill-gold" />)}
                </div>
                <blockquote className="font-body text-lg md:text-xl italic text-foreground/80 leading-relaxed mb-6">"{t.text}"</blockquote>
                <p className="font-heading text-lg text-foreground">{t.name}</p>
                <p className="font-body text-sm text-muted-foreground">{t.from}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTestimonialIdx(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === testimonialIdx ? "bg-primary w-8" : "bg-border"}`} aria-label={`Testimonial ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <img src={beachSunset} alt="Beach sunset" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center container-resort">
          <h2 className="text-hero font-heading text-3xl md:text-5xl mb-4">Begin Your Journey</h2>
          <p className="text-hero font-body text-lg opacity-90 mb-8 max-w-xl mx-auto">Experience the ultimate tropical escape at Khayalan Resort. Your paradise awaits.</p>
          <Link to="/contact" className="btn-turquoise">Reserve Now</Link>
        </div>
      </section>
    </main>
  );
}
