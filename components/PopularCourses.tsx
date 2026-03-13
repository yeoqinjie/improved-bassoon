import Image from 'next/image'

export default function PopularCourses() {
  const courses = [
    {
      title: 'CPR + AED Basic Life Support',
      description: 'Essential cardiopulmonary resuscitation and automated external defibrillator training',
      duration: '1 Day',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=450&fit=crop',
      skillsFuture: true,
    },
    {
      title: 'Occupational First Aid',
      description: 'Workplace first aid for industries, MOM approved certification',
      duration: '2 Days',
      image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=800&h=450&fit=crop',
      skillsFuture: true,
    },
    {
      title: 'Standard First Aid + AED',
      description: 'Comprehensive first aid course with CPR and AED training',
      duration: '2 Days',
      image: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=450&fit=crop',
      skillsFuture: true,
    },
  ]

  return (
    <section id="courses" className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">Our Popular Courses</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            SkillsFuture approved programs with up to 70% funding support
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {courses.map((course, index) => (
            <div
              key={index}
              className="card overflow-hidden group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Course Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Badges */}
                <div className="absolute top-4 right-4 flex gap-2">
                  {course.skillsFuture && (
                    <span className="bg-success-green text-white text-xs px-3 py-1 rounded-full font-semibold">
                      SkillsFuture
                    </span>
                  )}
                  <span className="bg-trust-blue text-white text-xs px-3 py-1 rounded-full font-semibold">
                    {course.duration}
                  </span>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-medical-red/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="btn-secondary bg-white border-white text-medical-red">
                    Learn More
                  </button>
                </div>
              </div>

              {/* Course Info */}
              <div className="p-6">
                <h4 className="text-gray-900 mb-3">{course.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {course.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <a href="#" className="btn-primary inline-block">
            View All Courses
          </a>
        </div>
      </div>
    </section>
  )
}
