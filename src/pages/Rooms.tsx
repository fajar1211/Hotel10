import { Link } from "react-router-dom";
import { Bed, Coffee, Tv, Wind, Droplets, Bath, Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import HeroBanner from "@/components/HeroBanner";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import resortPool from "@/assets/resort-pool.jpg";

const amenities = [
  { icon: Bed, label: "Premium Bedding" },
  { icon: Coffee, label: "Coffee/Tea Maker" },
  { icon: Tv, label: "Flat Screen TV" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Droplets, label: "Hot Shower" },
  { icon: Bath, label: "Premium Toiletries" },
];

const rooms = [
  {
    title: "Deluxe King With Balcony",
    size: "36 m²",
    bed: "King-size bed",
    price: "IDR 1,200,000",
    image: roomDeluxe,
    features: ["King-size bed", "Private balcony", "Coffee/tea maker", "Flat screen TV", "Minibar", "Bottled water", "Hot shower", "Hair dryer", "Premium toiletries"],
  },
  {
    title: "Deluxe Twin With Balcony",
    size: "36 m²",
    bed: "Twin beds",
    price: "IDR 1,100,000",
    image: resortPool,
    features: ["Twin beds", "Private balcony", "Coffee/tea maker", "Flat screen TV", "Minibar", "Bottled water", "Hot shower", "Hair dryer", "Premium toiletries"],
  },
];

export default function Rooms() {
  const s1 = useScrollAnimation();

  return (
    <main>
      <HeroBanner image={roomDeluxe} title="Accommodation" subtitle="Luxury rooms designed for comfort" />

      <section className="section-padding bg-background">
        <div className="container-resort">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Our Rooms & Suites</h2>
            <div className="gold-divider mb-6" />
            <p className="font-body text-foreground/70 max-w-2xl mx-auto">Each room is thoughtfully designed with modern amenities and traditional Indonesian hospitality, offering stunning views and ultimate comfort.</p>
          </div>

          <div ref={s1.ref} className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 ${s1.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {rooms.map((room, i) => (
              <div key={i} className="card-luxury group">
                <div className="relative overflow-hidden h-64 md:h-80">
                  <img src={room.image} alt={room.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full font-body text-xs font-semibold">{room.size}</div>
                </div>
                <div className="p-8">
                  <h3 className="font-heading text-2xl text-foreground mb-2">{room.title}</h3>
                  <p className="font-body text-sm text-muted-foreground mb-4">{room.bed}</p>
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {room.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2 font-body text-sm text-foreground/70">
                        <Check size={14} className="text-primary shrink-0" /> {f}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <span className="font-heading text-2xl text-primary">{room.price}</span>
                      <span className="font-body text-sm text-muted-foreground"> / night</span>
                    </div>
                    <Link to="/contact" className="btn-turquoise text-xs py-3 px-6">Book Now</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section-padding bg-muted">
        <div className="container-resort text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Room Amenities</h2>
          <div className="gold-divider mb-12" />
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {amenities.map(({ icon: Icon, label }, i) => (
              <div key={i} className="flex flex-col items-center gap-3 group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 text-primary">
                  <Icon size={24} />
                </div>
                <span className="font-body text-xs tracking-wider text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
