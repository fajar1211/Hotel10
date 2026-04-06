interface Props {
  image: string;
  title: string;
  subtitle?: string;
}

export default function HeroBanner({ image, title, subtitle }: Props) {
  return (
    <section className="page-hero">
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center container-resort">
        <h1 className="text-hero font-heading text-4xl md:text-5xl lg:text-6xl font-semibold mb-4">{title}</h1>
        {subtitle && <p className="text-hero font-body text-lg md:text-xl opacity-90">{subtitle}</p>}
        <div className="gold-divider mt-6" />
      </div>
    </section>
  );
}
