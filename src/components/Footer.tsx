import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-charcoal-foreground">
      <div className="container-resort section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-heading text-2xl tracking-[0.1em] mb-4">KHAYALAN RESORT</h3>
            <p className="font-body text-sm leading-relaxed opacity-70 mb-6">
              A premium tropical beachfront resort in Singkawang, West Kalimantan. Where dreams meet reality.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-charcoal-foreground/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300" aria-label="Social media">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {["Home", "About", "Rooms", "Facilities", "Location", "Contact"].map((item) => (
                <Link key={item} to={`/${item === "Home" ? "" : item.toLowerCase()}`} className="font-body text-sm opacity-70 hover:opacity-100 hover:text-primary transition-all duration-300">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4">Contact Info</h4>
            <div className="flex flex-col gap-4">
              <a href="tel:+6281234567890" className="flex items-center gap-3 font-body text-sm opacity-70 hover:opacity-100 transition-all">
                <Phone size={16} className="text-primary" /> +62 812 3456 7890
              </a>
              <a href="mailto:info@khayalanresort.com" className="flex items-center gap-3 font-body text-sm opacity-70 hover:opacity-100 transition-all">
                <Mail size={16} className="text-primary" /> info@khayalanresort.com
              </a>
              <div className="flex items-start gap-3 font-body text-sm opacity-70">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span>Desa Wisata Karimunting, Jl. Pantai Samudra Indah, Singkawang, West Kalimantan</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4">Newsletter</h4>
            <p className="font-body text-sm opacity-70 mb-4">Subscribe for exclusive offers and updates.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email" className="bg-charcoal-foreground/10 border border-charcoal-foreground/20 rounded-lg px-4 py-3 font-body text-sm text-charcoal-foreground placeholder:text-charcoal-foreground/40 focus:outline-none focus:border-primary transition-colors" />
              <button type="submit" className="btn-turquoise text-xs py-3">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-charcoal-foreground/10">
        <div className="container-resort py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs opacity-50">© 2026 Khayalan Resort. All rights reserved.</p>
          <div className="flex items-center gap-4 opacity-50 font-body text-xs">
            <span>SSL Secured</span>
            <span>•</span>
            <span>★★★★★ 5-Star Resort</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
