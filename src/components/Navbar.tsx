import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Rooms", path: "/rooms" },
  { label: "Facilities", path: "/facilities" },
  { label: "Location", path: "/location" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="container-resort flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2">
          <span className={`font-heading text-xl md:text-2xl tracking-[0.15em] font-semibold transition-colors duration-300 ${scrolled ? "text-foreground" : "text-hero"}`}>
            KHAYALAN RESORT
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-body text-sm tracking-wider uppercase transition-colors duration-300 hover:text-primary ${
                scrolled ? "text-foreground" : "text-hero"
              } ${location.pathname === item.path ? "text-primary font-semibold" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-turquoise text-xs py-3 px-6">
            Book Now
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 transition-colors ${scrolled ? "text-foreground" : "text-hero"}`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-background/98 backdrop-blur-lg border-t border-border animate-fade-up">
          <div className="container-resort py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-body text-base tracking-wider py-2 transition-colors hover:text-primary ${
                  location.pathname === item.path ? "text-primary font-semibold" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-turquoise text-center mt-2">
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
