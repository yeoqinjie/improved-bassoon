export default function CTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-medical-red via-medical-red to-deep-red text-white">
      <div className="container-custom text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-white mb-6">Ready to Get Certified?</h2>
          <p className="text-white/90 text-xl mb-10 leading-relaxed">
            Join thousands of trained professionals. Book your course today and gain
            life-saving skills that last a lifetime.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#courses"
              className="btn-primary bg-white text-medical-red hover:bg-gray-100 inline-block"
            >
              View Course Calendar
            </a>
            <a
              href="tel:88221128"
              className="btn-secondary border-white text-white hover:bg-white/10 inline-flex items-center justify-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Call 8822 1128
            </a>
          </div>

          {/* Operating Hours */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-2">🕐</div>
              <div className="font-semibold mb-1">24/7 Operation</div>
              <div className="text-white/80 text-sm">Courses available day and night</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-2">📍</div>
              <div className="font-semibold mb-1">Central Location</div>
              <div className="text-white/80 text-sm">Easily accessible by public transport</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-2">💬</div>
              <div className="font-semibold mb-1">WhatsApp Us</div>
              <div className="text-white/80 text-sm">Quick responses to inquiries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
