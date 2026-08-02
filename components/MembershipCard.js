import Link from "next/link";

export default function MembershipCard({
  name,
  price,
  period,
  features,
  highlighted = false,
  buttonText = "Get Started",
}) {
  return (
    <div
      className={`group relative p-8 rounded-2xl border border-t-2 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
        highlighted
          ? "bg-gym-gray border-gym-red/40 border-t-gym-red shadow-gym-red/10 hover:shadow-gym-red/25"
          : "bg-gym-gray border-gym-white/10 border-t-gym-red/80 shadow-black/30 hover:shadow-gym-red/20"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="px-4 py-1 bg-gym-red text-white text-xs font-bold rounded-full uppercase tracking-wider">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl font-black text-white">${price}</span>
          <span className="text-gym-white/50 text-sm">/{period}</span>
        </div>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <svg
              className="w-5 h-5 text-gym-red flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-sm text-gym-white/70">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className={`block w-full py-3 px-6 rounded-lg text-center font-bold transition-all duration-300 ${
          highlighted
            ? "bg-gym-red hover:bg-gym-red-dark text-white"
            : "border-2 border-gym-gray-light hover:border-gym-red text-white hover:bg-gym-red/10"
        }`}
      >
        {buttonText}
      </Link>
    </div>
  );
}
