export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1584515933487-779824d29309?w=1920&h=1080&fit=crop)',
          }}
        />
        {/* Red Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-medical-red/90 via-medical-red/85 to-deep-red/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-6 text-center md:text-left">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-white mb-6 drop-shadow-lg">
            Professional First Aid Training in Singapore
          </h1>
          <p className="text-white/95 text-lg md:text-xl mb-8 leading-relaxed">
            Accredited by MOM, SRFAC, and BizSAFE Level 4 • SkillsFuture Approved Courses
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-12">
            <a href="#courses" className="btn-primary bg-white text-medical-red hover:bg-gray-100">
              Browse Courses
            </a>
            <a href="tel:88221128" className="btn-secondary border-white text-white hover:bg-white/10">
              Call 8822 1128
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 justify-center md:justify-start items-center">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm font-medium">
              MOM Approved
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm font-medium">
              SRFAC Accredited
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm font-medium">
              BizSAFE Level 4
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm font-medium">
              SkillsFuture
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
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
  )
}
