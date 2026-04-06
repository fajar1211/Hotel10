import { Waves, Palmtree, Music, Sparkles, UtensilsCrossed, Ship, Dumbbell, Baby, Wifi, Car, Clock, Projector, Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import HeroBanner from "@/components/HeroBanner";
import infinityPool from "@/assets/infinity-pool.jpg";
import beachSunset from "@/assets/beach-sunset.jpg";
import spa from "@/assets/spa.jpg";
import restaurant from "@/assets/restaurant.jpg";
import resortPool from "@/assets/resort-pool.jpg";

const facilities = [
  { icon: Waves, title: "Infinity Pool", desc: "Large swimming pool with breathtaking ocean view", image: infinityPool },
  { icon: Palmtree, title: "Private Beach", desc: "Exclusive access to Pantai Kahyangan", image: beachSunset },
  { icon: Sparkles, title: "Spa & Wellness", desc: "Premium spa services and treatments", image: spa },
  { icon: UtensilsCrossed, title: "Restaurant", desc: "Signature dining with ocean views", image: restaurant },
  { icon: Music, title: "Beach Club", desc: "Event space with spectacular views", image: resortPool },
  { icon: Ship, title: "Water Sports", desc: "Exciting beach activities for all", image: beachSunset },
  { icon: Dumbbell, title: "Fitness Center", desc: "Modern gym equipment", image: resortPool },
  { icon: Baby, title: "Kids Play Area", desc: "Safe and fun family facilities", image: infinityPool },
];

const amenitiesList = [
  "Free WiFi (all areas)", "Ample parking space", "Fast check-in/check-out", "Sports facilities",
  "Ballroom & conference rooms", "Business center", "Event organizer services", "Projector & AV equipment",
  "Airport shuttle (surcharge)",
];

export default function Facilities() {
  const s1 = useScrollAnimation();

  return (
    <main>
      <HeroBanner image={infinityPool} title="Facilities & Experiences" subtitle="World-class amenities for unforgettable stays" />

      <section className="section-padding bg-background">
        <div className="container-resort">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Resort Facilities</h2>
            <div className="gold-divider" />
          </div>
          <div ref={s1.ref} className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 ${s1.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {facilities.map(({ icon: Icon, title, desc, image }, i) => (
              <div key={i} className="card-luxury group overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/0 transition-all duration-500" />
                  <div className="absolute bottom-4 left-4 w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
                    <Icon size={20} />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg text-foreground mb-1">{title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-resort">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Complete Amenities</h2>
            <div className="gold-divider" />
          </div>
          <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {amenitiesList.map((item, i) => (
              <div key={i} className="flex items-center gap-3 font-body text-foreground/80">
                <Check size={18} className="text-primary shrink-0" /> {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
