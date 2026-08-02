export default function PageHero({
  title,
  subtitle,
  backgroundImage,
  highlight,
}) {
  return (
    <section className="relative flex items-center justify-center min-h-[40vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className="absolute inset-0 bg-gym-black/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-gym-black via-gym-black/40 to-gym-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,_rgba(220,38,38,0.08),transparent_70%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] text-white">
          {highlight ? (
            <>
              {title} <span className="text-gym-red">{highlight}</span>
            </>
          ) : (
            title
          )}
        </h1>
        {subtitle && (
          <p className="mt-6 text-lg sm:text-xl text-gym-white/60 leading-relaxed font-light max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
