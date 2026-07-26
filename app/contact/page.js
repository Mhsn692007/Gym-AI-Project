import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact - IronForge Gym",
  description:
    "Get in touch with IronForge Gym for membership inquiries, training info, and more.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-gym-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="px-4 py-2 bg-gym-red/10 border border-gym-red/30 rounded-full text-gym-red text-sm font-medium tracking-wide uppercase">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mt-6 mb-6">
              GET IN <span className="text-gym-red">TOUCH</span>
            </h1>
            <p className="text-lg text-gym-white/60 leading-relaxed">
              Have questions? We&apos;re here to help. Reach out to us and
              we&apos;ll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gym-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-white mb-8">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            <div className="space-y-8">
              <div className="p-6 bg-gym-gray rounded-2xl border border-gym-gray-light/50">
                <div className="w-12 h-12 bg-gym-red/10 rounded-xl flex items-center justify-center text-gym-red mb-4">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Location</h3>
                <p className="text-gym-white/50 text-sm">
                  123 Fitness Avenue
                  <br />
                  New York, NY 10001
                </p>
              </div>

              <div className="p-6 bg-gym-gray rounded-2xl border border-gym-gray-light/50">
                <div className="w-12 h-12 bg-gym-red/10 rounded-xl flex items-center justify-center text-gym-red mb-4">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Working Hours
                </h3>
                <div className="text-gym-white/50 text-sm space-y-1">
                  <p>Monday - Friday: 6 AM - 10 PM</p>
                  <p>Saturday: 8 AM - 8 PM</p>
                  <p>Sunday: 8 AM - 6 PM</p>
                </div>
              </div>

              <div className="p-6 bg-gym-gray rounded-2xl border border-gym-gray-light/50">
                <div className="w-12 h-12 bg-gym-red/10 rounded-xl flex items-center justify-center text-gym-red mb-4">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Contact Info
                </h3>
                <div className="text-gym-white/50 text-sm space-y-1">
                  <p>info@ironforgegym.com</p>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
