import { useState } from "react";
import { MapPin, Plane, Car, Bus } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import HeroBanner from "@/components/HeroBanner";
import resortPool from "@/assets/resort-pool.jpg";
import beachSunset from "@/assets/beach-sunset.jpg";
import infinityPool from "@/assets/infinity-pool.jpg";
import spa from "@/assets/spa.jpg";
import restaurant from "@/assets/restaurant.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";

const categories = ["All", "Rooms", "Pool", "Beach", "Restaurant"];
const galleryImages = [
  { src: resortPool, cat: "Pool" },
  { src: beachSunset, cat: "Beach" },
  { src: infinityPool, cat: "Pool" },
  { src: spa, cat: "Restaurant" },
  { src: restaurant, cat: "Restaurant" },
  { src: roomDeluxe, cat: "Rooms" },
];

const transport = [
  { icon: Car, title: "From Pontianak", desc: "4-5 hours by car or taxi. DAMRI bus service also available." },
  { icon: Plane, title: "From Jakarta", desc: "Fly to Singkawang Airport, then 30 min by land transport." },
  { icon: Bus, title: "Shuttle Service", desc: "Resort shuttle available upon request (surcharge applies)." },
];

export default function Location() {
  const [filter, setFilter] = useState("All");
  const s1 = useScrollAnimation();
  const filtered = filter === "All" ? galleryImages : galleryImages.filter((g) => g.cat === filter);

  return (
    <main>
      <HeroBanner image={resortPool} title="Location & Gallery" subtitle="Discover our tropical paradise" />

      {/* Map */}
      <section className="section-padding bg-background">
        <div className="container-resort">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Find Us</h2>
            <div className="gold-divider mb-6" />
            <p className="font-body text-foreground/70 flex items-center justify-center gap-2">
              <MapPin size={18} className="text-primary" />
              Desa Wisata Karimunting, Jl. Pantai Samudra Indah, Singkawang, West Kalimantan
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8!2d108.9!3d0.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwNTQnMDAuMCJOIDEwOMKwNTQnMDAuMCJF!5e0!3m2!1sen!2sid!4v1"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Khayalan Resort Location"
            />
          </div>
        </div>
      </section>

      {/* Transportation */}
      <section className="section-padding bg-muted">
        <div className="container-resort">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Getting Here</h2>
            <div className="gold-divider" />
          </div>
          <div ref={s1.ref} className={`grid md:grid-cols-3 gap-8 transition-all duration-1000 ${s1.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {transport.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="card-luxury p-8 text-center">
                <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Icon size={26} />
                </div>
                <h3 className="font-heading text-xl text-foreground mb-2">{title}</h3>
                <p className="font-body text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-background">
        <div className="container-resort">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Photo Gallery</h2>
            <div className="gold-divider mb-8" />
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setFilter(cat)} className={`px-5 py-2 rounded-full font-body text-sm transition-all duration-300 ${filter === cat ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-primary/10"}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden h-64 group">
                <img src={img.src} alt={img.cat} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
