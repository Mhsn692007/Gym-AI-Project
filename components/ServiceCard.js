import Link from "next/link";

export default function ServiceCard({ title, href, icon }) {
  return (
    <div className="group relative p-8 bg-gym-gray rounded-2xl border border-gym-white/10 border-t-2 border-t-gym-red/80 shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gym-red/20">
      <div className="w-14 h-14 bg-gym-red/10 rounded-xl flex items-center justify-center text-gym-red mb-6 group-hover:bg-gym-red group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-6">{title}</h3>
      <Link
        href={href}
        className="inline-block py-2.5 px-4 border-2 border-gym-gray-light hover:border-gym-red text-white text-sm font-bold rounded-lg transition-all duration-300 hover:bg-gym-red/10"
      >
        View Details
      </Link>
    </div>
  );
}
