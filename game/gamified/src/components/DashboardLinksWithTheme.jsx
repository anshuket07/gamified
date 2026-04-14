import React, { useState } from 'react';

const DashboardLinks = ({ setActivePage }) => {
  const [hoveredLink, setHoveredLink] = useState(null);

  const links = [
    {
      title: 'Teacher Dashboard',
      subtitle: 'Class Management',
      icon: '📊',
      gradient: 'gradient-bg-warning',
      emoji: '👨‍🏫',
      description: 'Manage classes, track student progress, and create engaging lessons',
      features: ['Class Analytics', 'Student Reports', 'Lesson Planner'],
      stats: { teachers: '500+', students: '10K+' },
      color: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Gamified Rewards',
      subtitle: 'Achievement Center',
      icon: '🏆',
      gradient: 'gradient-bg-success',
      emoji: '🎮',
      description: 'Earn points, unlock achievements, and compete with friends',
      features: ['Point System', 'Badges', 'Leaderboards'],
      stats: { points: '50K+', achievements: '1K+' },
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Today\'s Mission',
      subtitle: 'Daily Challenges',
      icon: '🎯',
      gradient: 'gradient-bg-secondary',
      emoji: '⚡',
      description: 'Complete daily challenges and earn bonus rewards',
      features: ['Daily Quests', 'Bonus Points', 'Streak Rewards'],
      stats: { missions: '25', rewards: '500+' },
      color: 'from-purple-500 to-purple-600'
    },
  ];

  return (
    <section className="mt-16">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold gradient-text mb-4">Explore Learning Features</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Discover powerful tools and features designed to enhance your learning experience
        </p>
        <div className="w-24 h-1 gradient-bg-secondary mx-auto rounded-full mt-4"></div>
      </div>

      {/* Enhanced Links Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {links.map((link, index) => (
          <div
            key={index}
            className={`group relative p-8 rounded-3xl shadow-xl text-white font-bold overflow-hidden cursor-pointer magnetic animate-fadeInUp transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
            style={{animationDelay: `${index * 0.2}s`}}
            onMouseEnter={() => setHoveredLink(index)}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {/* Enhanced Background gradient */}
            <div className={`absolute inset-0 ${link.gradient}`}></div>

            {/* Enhanced Animated background elements */}
            <div className="absolute top-4 right-4 text-3xl opacity-20 group-hover:opacity-40 transition-all duration-300 animate-pulse group-hover:scale-110">
              {link.emoji}
            </div>
            <div className="absolute bottom-4 left-4 text-xl opacity-10 group-hover:opacity-25 transition-opacity duration-300">
              ✨
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>

            {/* Enhanced Ripple effects */}
            <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 rounded-3xl animate-ping bg-white/5 opacity-0 group-active:opacity-100 transition-opacity duration-200"></div>

            {/* Enhanced Content */}
            <div className="relative z-10 text-center">
              <div className="mb-6">
                <span className="text-6xl block mb-3 group-hover:scale-110 transition-all duration-300 animate-float group-hover:animate-bounce">
                  {link.icon}
                </span>
                <div className="w-16 h-1 bg-white/30 mx-auto rounded-full group-hover:w-20 transition-all duration-300"></div>
              </div>

              <h3 className="text-2xl mb-2 group-hover:text-yellow-200 transition-colors duration-300">
                {link.title}
              </h3>
              <p className="text-sm opacity-80 mb-4 group-hover:opacity-100 transition-opacity duration-300">
                {link.subtitle}
              </p>
              <p className="text-sm opacity-90 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed mb-6">
                {link.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {link.features.map((feature, idx) => (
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
                {Object.entries(link.stats).map(([key, value], idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-lg font-bold text-white">{value}</div>
                    <div className="text-xs opacity-80 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${link.color} transition-all duration-500`}
                  style={{ width: hoveredLink === index ? '100%' : '70%' }}
                ></div>
              </div>

              {/* Enhanced CTA Button */}
              <button
                onClick={() => {
                  if (link.title === 'Teacher Dashboard') setActivePage('teacherLogin');
                  else if (link.title === 'Gamified Rewards') setActivePage('leaderboard');
                  else if (link.title === 'Today\'s Mission') setActivePage('startLearning');
                }}
                className="w-full py-3 px-6 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-all duration-300 group-hover:bg-white/40 transform hover:scale-105 group-hover:shadow-lg"
              >
                Enter {link.title}
              </button>
            </div>

            {/* Enhanced Glow effects */}
            <div className="absolute inset-0 rounded-3xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 animate-pulse"></div>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-20"></div>
          </div>
        ))}
      </div>

      {/* Bottom Features Section */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl border border-blue-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl">
              🚀
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Quick Start Guide</h3>
              <p className="text-gray-600">Get started in under 2 minutes</p>
            </div>
          </div>
          <p className="text-gray-600 mb-4">
            New to Vidyoom? Our interactive tutorial will help you navigate all features and start your learning journey.
          </p>
          <button
            onClick={() => setActivePage('startLearning')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Start Tutorial
          </button>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-3xl border border-green-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-2xl">
              💡
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Need Help?</h3>
              <p className="text-gray-600">24/7 support available</p>
            </div>
          </div>
          <p className="text-gray-600 mb-4">
            Our support team is here to help you succeed. Get instant help with any questions or technical issues.
          </p>
          <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default DashboardLinks;
