import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')" }}
      />
      <div className="absolute inset-0 bg-gym-black/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-gym-black via-gym-black/40 to-gym-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,_rgba(220,38,38,0.08),transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="inline-block">
            <span className="px-5 py-2.5 bg-gym-red/10 border border-gym-red/30 rounded-full text-gym-red text-sm font-semibold tracking-widest uppercase">
              Premium Fitness Experience
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9]">
            <span className="block text-white/90">FORGE YOUR</span>
            <span className="block text-gym-red">STRONGEST SELF</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gym-white/60 leading-relaxed font-light">
            Premium training, expert coaches, and AI-powered fitness plans
            designed to help you achieve your goals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/membership"
              className="px-8 py-4 bg-gym-red hover:bg-gym-red-dark text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gym-red/25 w-full sm:w-auto text-center text-base"
            >
              Start Your Journey
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 border-2 border-gym-white/20 hover:border-gym-red text-white font-bold rounded-lg transition-all duration-300 hover:bg-gym-red/10 w-full sm:w-auto text-center text-base"
            >
              Explore Services
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto pt-12">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-gym-red">
                500+
              </div>
              <div className="text-sm text-gym-white/50 mt-1">
                Active Members
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-gym-red">
                8+
              </div>
              <div className="text-sm text-gym-white/50 mt-1">
                Expert Trainers
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-gym-red">
                10+
              </div>
              <div className="text-sm text-gym-white/50 mt-1">
                Years Experience
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-gym-white/30"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
