export default function WhyChooseUs() {
  const features = [
    {
      icon: '🕐',
      title: '24/7 Training',
      description: 'Flexible scheduling with courses available 7 days a week, day and night sessions',
    },
    {
      icon: '🌐',
      title: 'Multilingual',
      description: 'Courses in English, Chinese, Malay, Tamil, and Bahasa Indonesia',
    },
    {
      icon: '🔬',
      title: 'Modern Equipment',
      description: 'Advanced QCPR manikins with real-time feedback and latest AED trainers',
    },
    {
      icon: '✅',
      title: 'Valid 2 Years',
      description: 'Recognized certification valid for 2 years, issued same day upon passing',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">Why Choose 1st Aid Healthcare</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Your trusted partner in professional first aid and healthcare training
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card p-8 text-center animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h4 className="text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-6">
            <div className="text-medical-red font-bold text-3xl mb-2">1:1:4</div>
            <div className="text-gray-600">Manikin : Trainer : Student Ratio</div>
          </div>
          <div className="p-6">
            <div className="text-medical-red font-bold text-3xl mb-2">100+</div>
            <div className="text-gray-600">Hours Voluntary Community Service</div>
          </div>
          <div className="p-6">
            <div className="text-medical-red font-bold text-3xl mb-2">ACTA</div>
            <div className="text-gray-600">Certified Instructors</div>
          </div>
        </div>
      </div>
    </section>
  )
}
