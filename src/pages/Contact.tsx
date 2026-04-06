import { useState } from "react";
import { Phone, Mail, MapPin, ChevronDown } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import beachSunset from "@/assets/beach-sunset.jpg";

const faqs = [
  { q: "What time is check-in and check-out?", a: "Check-in starts at 2:00 PM and check-out is at 12:00 PM. Early check-in and late check-out are available upon request." },
  { q: "Is there airport shuttle service?", a: "Yes, we offer airport shuttle service from Singkawang Airport. A surcharge applies. Please contact us in advance to arrange." },
  { q: "Are pets allowed?", a: "Unfortunately, pets are not permitted at the resort to ensure comfort for all guests." },
  { q: "Is the beach private?", a: "Yes, our guests enjoy exclusive access to Pantai Kahyangan beachfront." },
  { q: "Do you offer event or wedding services?", a: "Yes! We have a ballroom, beach club, and event organizer services. Contact us for custom packages." },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", checkin: "", checkout: "", room: "", guests: "1", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your inquiry! We will get back to you within 24 hours.");
  };

  return (
    <main>
      <HeroBanner image={beachSunset} title="Contact & Booking" subtitle="We'd love to hear from you" />

      <section className="section-padding bg-background">
        <div className="container-resort">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="font-heading text-3xl text-foreground mb-2">Make a Reservation</h2>
              <div className="gold-divider !mx-0 mb-8" />
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { name: "name", label: "Full Name", type: "text" },
                  { name: "email", label: "Email Address", type: "email" },
                  { name: "phone", label: "Phone Number", type: "tel" },
                ].map((field) => (
                  <div key={field.name} className="relative">
                    <input
                      type={field.type}
                      required
                      value={formData[field.name as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      placeholder={field.label}
                      className="w-full border border-border rounded-xl px-4 py-4 font-body text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-xs text-muted-foreground mb-1 block">Check-in</label>
                    <input type="date" required value={formData.checkin} onChange={(e) => setFormData({ ...formData, checkin: e.target.value })} className="w-full border border-border rounded-xl px-4 py-3 font-body text-sm bg-background text-foreground focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground mb-1 block">Check-out</label>
                    <input type="date" required value={formData.checkout} onChange={(e) => setFormData({ ...formData, checkout: e.target.value })} className="w-full border border-border rounded-xl px-4 py-3 font-body text-sm bg-background text-foreground focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <select value={formData.room} onChange={(e) => setFormData({ ...formData, room: e.target.value })} className="w-full border border-border rounded-xl px-4 py-4 font-body text-sm bg-background text-foreground focus:outline-none focus:border-primary transition-colors" required>
                    <option value="">Select Room Type</option>
                    <option value="deluxe-king">Deluxe King With Balcony</option>
                    <option value="deluxe-twin">Deluxe Twin With Balcony</option>
                  </select>
                  <select value={formData.guests} onChange={(e) => setFormData({ ...formData, guests: e.target.value })} className="w-full border border-border rounded-xl px-4 py-4 font-body text-sm bg-background text-foreground focus:outline-none focus:border-primary transition-colors">
                    {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
                  </select>
                </div>
                <textarea
                  placeholder="Special Requests"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-border rounded-xl px-4 py-4 font-body text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />
                <button type="submit" className="btn-turquoise w-full">Submit Reservation</button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-3xl text-foreground mb-2">Get in Touch</h2>
              <div className="gold-divider !mx-0 mb-8" />
              <div className="space-y-6 mb-12">
                <a href="tel:+6281234567890" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Phone size={22} />
                  </div>
                  <div>
                    <p className="font-body text-xs text-muted-foreground">Phone</p>
                    <p className="font-body text-foreground">+62 812 3456 7890</p>
                  </div>
                </a>
                <a href="mailto:info@khayalanresort.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="font-body text-xs text-muted-foreground">Email</p>
                    <p className="font-body text-foreground">info@khayalanresort.com</p>
                  </div>
                </a>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="font-body text-xs text-muted-foreground">Address</p>
                    <p className="font-body text-foreground">Desa Wisata Karimunting, Singkawang</p>
                  </div>
                </a>
              </div>

              {/* FAQ */}
              <h3 className="font-heading text-2xl text-foreground mb-4">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-border rounded-xl overflow-hidden">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left font-body text-sm text-foreground hover:bg-muted/50 transition-colors">
                      {faq.q}
                      <ChevronDown size={18} className={`shrink-0 text-muted-foreground transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-40 pb-4" : "max-h-0"}`}>
                      <p className="px-4 font-body text-sm text-muted-foreground">{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
