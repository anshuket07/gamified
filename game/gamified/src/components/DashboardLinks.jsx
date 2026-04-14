import React from 'react';

const DashboardLinks = () => {
  const links = [
    {
      title: 'Teacher Dashboard',
      icon: '📊',
      gradient: 'gradient-bg-warning',
      emoji: '👨‍🏫',
      description: 'Manage classes and track progress'
    },
    {
      title: 'Gamified Rewards',
      icon: '🏆',
      gradient: 'gradient-bg-success',
      emoji: '🎮',
      description: 'Earn points and unlock achievements'
    },
    {
      title: 'Today\'s Mission',
      icon: '🎯',
      gradient: 'gradient-bg-secondary',
      emoji: '⚡',
      description: 'Complete daily challenges'
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
      {links.map((link, index) => (
        <div
          key={index}
          className={`group relative p-8 flex flex-col items-center justify-center rounded-3xl shadow-xl text-white font-bold overflow-hidden cursor-pointer magnetic animate-fadeInUp`}
          style={{animationDelay: `${index * 0.2}s`}}
        >
          {/* Background gradient */}
          <div className={`absolute inset-0 ${link.gradient}`}></div>

          {/* Animated background elements */}
          <div className="absolute top-4 right-4 text-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-300 animate-pulse">
            {link.emoji}
          </div>
          <div className="absolute bottom-4 left-4 text-xl opacity-10 group-hover:opacity-25 transition-opacity duration-300">
            ✨
          </div>

          {/* Ripple effect */}
          <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute inset-0 rounded-3xl animate-ping bg-white/5 opacity-0 group-active:opacity-100 transition-opacity duration-200"></div>

          {/* Content */}
          <div className="relative z-10 text-center">
            <div className="mb-4">
              <span className="text-5xl block mb-2 group-hover:scale-110 transition-transform duration-300 animate-float">
                {link.icon}
              </span>
              <div className="w-12 h-1 bg-white/30 mx-auto rounded-full group-hover:w-16 transition-all duration-300"></div>
            </div>
            <h3 className="text-xl mb-2 group-hover:text-yellow-200 transition-colors duration-300">
              {link.title}
            </h3>
            <p className="text-sm opacity-80 group-hover:opacity-100 transition-opacity duration-300">
              {link.description}
            </p>
          </div>

          {/* Glow effect */}
          <div className="absolute inset-0 rounded-3xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 animate-pulse"></div>
        </div>
      ))}
    </section>
  );
};

export default DashboardLinks;
