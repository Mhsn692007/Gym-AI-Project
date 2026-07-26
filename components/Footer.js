import Link from "next/link";

const footerLinks = {
  gym: [
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/trainers", label: "Our Trainers" },
    { href: "/reviews", label: "Reviews" },
    { href: "/contact", label: "Contact" },
  ],
  membership: [
    { href: "/membership", label: "Membership Plans" },
    { href: "/membership", label: "Pricing" },
    { href: "/membership", label: "Become a Member" },
  ],
  programs: [
    { href: "/services/personal-training", label: "Personal Training" },
    { href: "/services/nutrition-coaching", label: "Nutrition Coaching" },
    { href: "/services/boxing-mma", label: "Boxing & MMA" },
    { href: "/services/group-fitness", label: "Group Fitness" },
    { href: "/ai-planner", label: "AI Fitness Planner" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gym-dark border-t border-gym-gray-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <svg
                className="w-7 h-7"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="2" y="10" width="5" height="12" rx="1.5" fill="#B91C1C" />
                <rect x="7" y="13" width="4" height="6" rx="1" fill="#B91C1C" />
                <rect x="11" y="15" width="10" height="2" rx="0.5" fill="white" />
                <rect x="21" y="13" width="4" height="6" rx="1" fill="#B91C1C" />
                <rect x="25" y="10" width="5" height="12" rx="1.5" fill="#B91C1C" />
              </svg>
              <span className="text-2xl font-black tracking-tight">
                <span className="text-gym-red">IRON</span>
                <span className="text-white">FORGE</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-gym-white/50 leading-relaxed">
              Premium fitness center dedicated to helping you achieve your
              ultimate fitness goals.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {["facebook", "twitter", "instagram", "youtube"].map((social) => (
                <span
                  key={social}
                  className="w-10 h-10 rounded-lg bg-gym-gray flex items-center justify-center text-gym-white/50 hover:text-gym-red hover:bg-gym-gray-light transition-all cursor-default"
                  aria-label={social}
                >
                  <span className="text-xs uppercase font-bold">
                    {social[0]}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              IRONFORGE
            </h3>
            <ul className="space-y-3">
              {footerLinks.gym.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gym-white/50 hover:text-gym-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Membership
            </h3>
            <ul className="space-y-3">
              {footerLinks.membership.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gym-white/50 hover:text-gym-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              PROGRAMS
            </h3>
            <ul className="space-y-3">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gym-white/50 hover:text-gym-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gym-gray-light/50 text-center">
          <p className="text-sm text-gym-white/30">
            &copy; {new Date().getFullYear()} IronForge Gym. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
