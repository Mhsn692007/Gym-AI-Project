import Image from "next/image";

export default function TrainerCard({
  name,
  specialization,
  experience,
  bio,
  image_url,
}) {
  return (
    <div className="group relative bg-gym-gray rounded-2xl border border-gym-white/10 border-t-2 border-t-gym-red/80 shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gym-red/20">
      <div className="relative aspect-[4/3] bg-gradient-to-br from-gym-gray-light to-gym-dark flex items-center justify-center overflow-hidden rounded-t-2xl">
        {image_url ? (
          <Image
            src={image_url}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gym-red/20 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-gym-red/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
        <p className="text-gym-red text-sm font-medium mb-1">{specialization}</p>
        <p className="text-gym-white/40 text-xs mb-3">
          {experience} years experience
        </p>
        <p className="text-gym-white/50 text-sm leading-relaxed">{bio}</p>
      </div>
    </div>
  );
}
