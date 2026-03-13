export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Us */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-medical-red rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">1st</span>
              </div>
              <div>
                <div className="font-bold text-white">1st Aid Healthcare</div>
                <div className="text-xs text-gray-400">Training Center</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Professional first aid and healthcare training center in Singapore. Accredited,
              trusted, and committed to excellence.
            </p>
          </div>

          {/* Courses */}
          <div>
            <h5 className="text-white font-semibold mb-4">Popular Courses</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  CPR + AED
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  Occupational First Aid
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  Standard First Aid
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  WSQ Courses
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  Healthcare Training
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  Registration
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-medical-red transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white font-semibold mb-4">Contact Us</h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-medical-red flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:88221128" className="hover:text-medical-red transition">
                  8822 1128
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-medical-red flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@1staidhealthcare.sg" className="hover:text-medical-red transition">
                  info@1staidhealthcare.sg
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-medical-red flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Singapore</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-medical-red transition">
                <span className="text-sm">FB</span>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-medical-red transition">
                <span className="text-sm">IG</span>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-medical-red transition">
                <span className="text-sm">LI</span>
              </a>
              <a href="https://wa.me/6588221128" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-medical-red transition">
                <span className="text-sm">WA</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>
            © 2026 1st Aid Healthcare P/L. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-medical-red transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-medical-red transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
