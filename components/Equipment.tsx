export default function Equipment() {
  const equipment = [
    {
      name: 'Laerdal Resusci QCPR',
      description: 'High-performance CPR manikins with real-time feedback',
      emoji: '🫁',
    },
    {
      name: 'AED Trainers',
      description: 'Multiple brands for realistic training experience',
      emoji: '⚡',
    },
    {
      name: 'Bandages & Supplies',
      description: 'Education roller and triangular bandaging for each participant',
      emoji: '🩹',
    },
    {
      name: 'Infant & Child Manikins',
      description: 'Specialized training for pediatric emergencies',
      emoji: '👶',
    },
  ]

  return (
    <section className="section-padding bg-soft-red">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">State-of-the-Art Training Equipment</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Industry-leading manikins with light indicators simulating blood circulation
            <br />
            <span className="font-semibold text-medical-red">
              1 Manikin : 1 Trainer : Max 4 Participants ratio
            </span>
          </p>
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {equipment.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center hover:shadow-xl transition-shadow"
            >
              <div className="text-5xl mb-4">{item.emoji}</div>
              <h5 className="text-gray-900 mb-2">{item.name}</h5>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Equipment Brands */}
        <div className="bg-white rounded-2xl p-8 text-center">
          <h4 className="text-gray-900 mb-4">Trusted Equipment Brands</h4>
          <p className="text-gray-600 mb-6">
            Laerdal • Ambu • Brayden Pro • Prestan
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span className="px-4 py-2 bg-gray-100 rounded-full">QCPR Technology</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full">BVM Ventilation</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full">Light Indicators</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full">Real-time Feedback</span>
          </div>
        </div>
      </div>
    </section>
  )
}
