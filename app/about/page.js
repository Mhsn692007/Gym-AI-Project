export const metadata = {
  title: "About Us - IronForge Gym",
  description:
    "Learn about IronForge Gym's mission, values, and commitment to your fitness journey.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Excellence",
      description:
        "We strive for excellence in everything from our equipment to our training programs.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      ),
    },
    {
      title: "Community",
      description:
        "Building a supportive community where everyone feels welcome and motivated.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      ),
    },
    {
      title: "Innovation",
      description:
        "Leveraging cutting-edge technology like AI to optimize your fitness experience.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      title: "Results",
      description:
        "Dedicated to helping you achieve measurable, lasting results on your fitness journey.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
  ];

  return (
    <>
      <section className="pt-32 pb-20 bg-gym-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="px-4 py-2 bg-gym-red/10 border border-gym-red/30 rounded-full text-gym-red text-sm font-medium tracking-wide uppercase">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mt-6 mb-6">
              BUILT ON <span className="text-gym-red">PASSION</span>
            </h1>
            <p className="text-lg text-gym-white/60 leading-relaxed">
              IronForge Gym was founded with a single mission: to create a
              world-class fitness environment where anyone can transform their
              body and mind. With over a decade of experience, we continue to
              push boundaries and set new standards in the fitness industry.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gym-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
                OUR <span className="text-gym-red">STORY</span>
              </h2>
              <div className="space-y-4 text-gym-white/60 leading-relaxed">
                <p>
                  What started as a small training facility has grown into one
                  of the most respected fitness centers in the region. Our
                  founders, both former competitive athletes, understood the
                  need for a gym that combines top-tier equipment with expert
                  guidance.
                </p>
                <p>
                  Today, IronForge Gym serves hundreds of members with
                  state-of-the-art equipment, a wide range of group classes,
                  personal training services, and now AI-powered fitness
                  planning that sets us apart from the competition.
                </p>
                <p>
                  We believe fitness is not just about physical transformation
                  — it&apos;s about building discipline, confidence, and a
                  healthier lifestyle that lasts a lifetime.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-gym-gray rounded-2xl border border-gym-gray-light/50 text-center">
                <div className="text-4xl font-black text-gym-red">500+</div>
                <div className="text-sm text-gym-white/50 mt-2">
                  Active Members
                </div>
              </div>
              <div className="p-6 bg-gym-gray rounded-2xl border border-gym-gray-light/50 text-center">
                <div className="text-4xl font-black text-gym-red">8+</div>
                <div className="text-sm text-gym-white/50 mt-2">
                  Expert Trainers
                </div>
              </div>
              <div className="p-6 bg-gym-gray rounded-2xl border border-gym-gray-light/50 text-center">
                <div className="text-4xl font-black text-gym-red">10+</div>
                <div className="text-sm text-gym-white/50 mt-2">
                  Years of Excellence
                </div>
              </div>
              <div className="p-6 bg-gym-gray rounded-2xl border border-gym-gray-light/50 text-center">
                <div className="text-4xl font-black text-gym-red">20+</div>
                <div className="text-sm text-gym-white/50 mt-2">
                  Weekly Classes
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gym-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              OUR <span className="text-gym-red">VALUES</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-8 bg-gym-gray rounded-2xl border border-gym-gray-light/50 text-center"
              >
                <div className="w-14 h-14 bg-gym-red/10 rounded-xl flex items-center justify-center text-gym-red mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gym-white/50 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
