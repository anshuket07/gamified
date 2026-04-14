import React from 'react';

const SectionCards = () => {
  const sections = [
    {
      title: 'Primary (6-8)',
      gradient: 'gradient-bg-primary',
      icon: '🎒',
      text: 'Tailored learning paths for primary students.',
      emoji: '🌟'
    },
    {
      title: 'Secondary (9-10)',
      gradient: 'gradient-bg-secondary',
      icon: '🚀',
      text: 'Gamified challenges and content for secondary students.',
      emoji: '⚡'
    },
    {
      title: 'Higher Secondary (11-12)',
      gradient: 'gradient-bg-danger',
      icon: '🎯',
      text: 'Advanced topics and assessment tools for higher secondary.',
      emoji: '🏆'
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
      {sections.map((section, index) => (
        <div
          key={index}
          className={`group relative p-8 rounded-3xl text-center text-white ${section.gradient} card-hover overflow-hidden cursor-pointer`}
          style={{animationDelay: `${index * 0.2}s`}}
        >
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Animated background elements */}
          <div className="absolute top-4 right-4 text-4xl opacity-20 group-hover:opacity-40 transition-opacity duration-300">
            {section.emoji}
          </div>
          <div className="absolute bottom-4 left-4 text-2xl opacity-10 group-hover:opacity-25 transition-opacity duration-300 animate-pulse">
            ✨
          </div>

          {/* Icon container with enhanced styling */}
          <div className="relative z-10 mb-6">
            <div className="w-24 h-24 mx-auto bg-white/20 rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 animate-float">
              {section.icon}
            </div>
            <div className="w-16 h-1 bg-white/30 mx-auto rounded-full group-hover:w-20 transition-all duration-300"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3 group-hover:text-yellow-200 transition-colors duration-300">
              {section.title}
            </h3>
            <p className="text-sm opacity-90 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed">
              {section.text}
            </p>
          </div>

          {/* Hover glow effect */}
          <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

          {/* Ripple effect on hover */}
          <div className="absolute inset-0 rounded-3xl animate-ping bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-20"></div>
        </div>
      ))}
    </section>
  );
};

export default SectionCards;
