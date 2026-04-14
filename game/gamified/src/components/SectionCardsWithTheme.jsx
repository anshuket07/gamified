import React, { useState } from 'react';

const SectionCards = ({ setActivePage }) => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const sections = [
    {
      title: 'Primary (6-8)',
      subtitle: 'Grades 6-8',
      gradient: 'gradient-bg-primary',
      icon: '🎒',
      emoji: '🌟',
      text: 'Tailored learning paths for primary students with interactive games and fun challenges.',
      features: ['Interactive Games', 'Progress Tracking', 'Parental Reports'],
      students: '2,500+',
      modules: '150+',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Secondary (9-10)',
      subtitle: 'Grades 9-10',
      gradient: 'gradient-bg-secondary',
      icon: '🚀',
      emoji: '⚡',
      text: 'Gamified challenges and content for secondary students with competitive elements.',
      features: ['Challenge Mode', 'Leaderboards', 'Skill Assessments'],
      students: '3,200+',
      modules: '200+',
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Higher Secondary (11-12)',
      subtitle: 'Grades 11-12',
      gradient: 'gradient-bg-danger',
      icon: '🎯',
      emoji: '🏆',
      text: 'Advanced topics and assessment tools for higher secondary with career guidance.',
      features: ['Advanced Topics', 'Mock Tests', 'Career Guidance'],
      students: '1,800+',
      modules: '180+',
      color: 'from-red-500 to-red-600'
    },
  ];

  return (
    <section className="mt-16">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold gradient-text mb-4">Choose Your Learning Level</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Select your grade level to access personalized content designed specifically for your academic journey
        </p>
        <div className="w-24 h-1 gradient-bg-primary mx-auto rounded-full mt-4"></div>
      </div>

      {/* Enhanced Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {sections.map((section, index) => (
          <div
            key={index}
            className={`group relative p-8 rounded-3xl text-white ${section.gradient} card-hover overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
            style={{animationDelay: `${index * 0.2}s`}}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Enhanced background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Animated background elements */}
            <div className="absolute top-4 right-4 text-4xl opacity-20 group-hover:opacity-40 transition-all duration-300 group-hover:scale-110">
              {section.emoji}
            </div>
            <div className="absolute bottom-4 left-4 text-2xl opacity-10 group-hover:opacity-25 transition-opacity duration-300 animate-pulse">
              ✨
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>

            {/* Enhanced Icon container */}
            <div className="relative z-10 mb-6">
              <div className="w-28 h-28 mx-auto bg-white/20 rounded-full flex items-center justify-center text-5xl mb-4 group-hover:scale-110 transition-all duration-300 animate-float shadow-lg group-hover:shadow-2xl">
                {section.icon}
              </div>
              <div className="w-20 h-1 bg-white/30 mx-auto rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>

            {/* Enhanced Content */}
            <div className="relative z-10 text-center">
              <h3 className="text-2xl font-bold mb-2 group-hover:text-yellow-200 transition-colors duration-300">
                {section.title}
              </h3>
              <p className="text-sm opacity-80 mb-4 group-hover:opacity-100 transition-opacity duration-300">
                {section.subtitle}
              </p>
              <p className="text-sm opacity-90 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed mb-6">
                {section.text}
              </p>

              {/* Features */}
              <div className="mb-6">
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {section.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium group-hover:bg-white/30 transition-colors duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-lg font-bold text-white">{section.students}</div>
                  <div className="text-xs opacity-80">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-white">{section.modules}</div>
                  <div className="text-xs opacity-80">Modules</div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${section.color} transition-all duration-500`}
                  style={{ width: hoveredCard === index ? '100%' : '60%' }}
                ></div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => setActivePage('startLearning')}
                className="w-full py-3 px-6 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-all duration-300 group-hover:bg-white/40 transform hover:scale-105"
              >
                Explore {section.title}
              </button>
            </div>

            {/* Enhanced hover effects */}
            <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-20"></div>
          </div>
        ))}
      </div>

      {/* Bottom CTA Section */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-3xl border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Not sure which level to choose?</h3>
          <p className="text-gray-600 mb-6">Take our quick assessment to find the perfect learning path for you!</p>
          <button
            onClick={() => setActivePage('startLearning')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Take Assessment Quiz
          </button>
        </div>
      </div>
    </section>
  );
};

export default SectionCards;
