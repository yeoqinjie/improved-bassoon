export default function Accreditation() {
  const accreditations = [
    {
      name: 'Ministry of Manpower (MOM)',
      description: 'Compliance with ISO 29993:2017 standards',
    },
    {
      name: 'Singapore Resuscitation & First Aid Council',
      description: 'SRFAC registered and endorsed programs',
    },
    {
      name: 'Early Childhood Development Agency',
      description: 'ECDA approved training provider',
    },
    {
      name: 'BizSAFE Level 4 Certified',
      description: 'Singapore Workplace Safety and Health Council recognition',
    },
    {
      name: 'SkillsFuture Singapore (SSG)',
      description: 'Pre-approved training grants up to 70% subsidy',
    },
    {
      name: 'Employment & Employability Institute',
      description: 'e2i partnership and UTAP support',
    },
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative h-96 lg:h-full min-h-[400px] rounded-2xl overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: 'https://images.unsplash.com/photo-1577896851905-dc8fe2f1509a?w=800&h=800&fit=crop',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <div className="text-4xl font-bold mb-2">20+</div>
              <div className="text-lg">Years of Excellence</div>
            </div>
          </div>

          {/* Right: Accreditations List */}
          <div>
            <h2 className="text-gray-900 mb-6">Recognized & Accredited</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              1st Aid Healthcare is proud to be an Accredited Training Provider (ATP) and
              Approved Learning Service Provider (LSP) by multiple national bodies.
            </p>

            <div className="space-y-6">
              {accreditations.map((accreditation, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-medical-red/10 rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-medical-red"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h5 className="text-gray-900 font-semibold mb-1">
                      {accreditation.name}
                    </h5>
                    <p className="text-gray-600 text-sm">{accreditation.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-soft-red rounded-lg">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <h5 className="text-gray-900 font-semibold mb-2">
                    SkillsFuture Funding Available
                  </h5>
                  <p className="text-gray-700 text-sm">
                    Singaporeans and PRs aged 21+ can enjoy up to 70% government subsidies
                    and SkillsFuture Credit funding for eligible courses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
