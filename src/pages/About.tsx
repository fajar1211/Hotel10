import { Heart, Users, Clock, Leaf } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import HeroBanner from "@/components/HeroBanner";
import resortPool from "@/assets/resort-pool.jpg";
import beachSunset from "@/assets/beach-sunset.jpg";

const features = [
  { icon: Heart, title: "Romantic Escape", text: "Candlelit dinners on the beach, couples spa treatments, and private sunset views create the perfect romantic atmosphere." },
  { icon: Users, title: "Family Paradise", text: "Kids play area, family suites, and activities for all ages. Create memories that last a lifetime." },
  { icon: Clock, title: "Extended Stay", text: "Long-term accommodation with special rates. Feel at home with full amenities and personalized service." },
  { icon: Leaf, title: "Tranquil Retreat", text: "Escape the noise of the city. Find peace in our serene beachfront setting surrounded by nature." },
];

export default function About() {
  const s1 = useScrollAnimation();
  const s2 = useScrollAnimation();

  return (
    <main>
      <HeroBanner image={resortPool} title="About Khayalan Resort" subtitle="Your gateway to tropical paradise" />

      {/* Story */}
      <section className="section-padding bg-background">
        <div className="container-resort">
          <div ref={s1.ref} className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${s1.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="rounded-2xl overflow-hidden">
              <img src={beachSunset} alt="Beach" className="w-full h-[400px] object-cover" loading="lazy" width={1920} height={1080} />
            </div>
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Your Perfect Getaway</h2>
              <div className="gold-divider !mx-0 mb-6" />
              <p className="font-body text-foreground/70 leading-relaxed mb-4">
                Nestled along the pristine shores of Singkawang, West Kalimantan, Khayalan Resort is a sanctuary where luxury meets nature. 
                Our beachfront property offers unparalleled views of Pantai Kahyangan, with world-class amenities designed for the most discerning travelers.
              </p>
              <p className="font-body text-foreground/70 leading-relaxed">
                Whether you seek a romantic escape, a family adventure, or a peaceful retreat, Khayalan Resort delivers an experience that transcends expectations. 
                Our dedicated staff ensures every moment is crafted to perfection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-muted">
        <div className="container-resort">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Tailored for Every Guest</h2>
            <div className="gold-divider" />
          </div>
          <div ref={s2.ref} className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 ${s2.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {features.map(({ icon: Icon, title, text }, i) => (
              <div key={i} className="card-luxury p-8 flex gap-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                  <Icon size={26} />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground mb-2">{title}</h3>
                  <p className="font-body text-sm text-foreground/70 leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-background">
        <div className="container-resort text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Recognition & Awards</h2>
          <div className="gold-divider mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {["Best Beachfront Resort 2025", "Traveler's Choice Award", "5-Star Excellence", "Green Tourism Certified"].map((award, i) => (
              <div key={i} className="animate-float p-6 rounded-xl border border-border bg-card" style={{ animationDelay: `${i * 0.5}s` }}>
                <div className="text-3xl mb-3">🏆</div>
                <p className="font-body text-sm text-foreground/80">{award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
