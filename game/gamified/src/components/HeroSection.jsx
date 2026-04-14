import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl shadow-2xl transform -translate-y-16 animate-fadeInUp">
      {/* Animated gradient background */}
      <div className="w-full h-[32rem] sm:h-[40rem] gradient-bg-primary relative">
        {/* Floating animation elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-white/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/15 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 right-10 w-24 h-24 bg-white/10 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>

        {/* Particle effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-sm"></div>

        {/* Main content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-8 glass rounded-3xl shadow-2xl max-w-md mx-auto animate-fadeInUp border border-white/20">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-3">
                Engaging, Personalized, and Effective Learning for All
              </h2>
              <div className="w-24 h-1 gradient-bg-secondary mx-auto rounded-full"></div>
            </div>
            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
              Click "Start" to begin your learning journey!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="btn-primary flex items-center justify-center gap-3 px-8 py-4 text-lg animate-glow group">
                <span className="text-2xl group-hover:animate-bounce">🎓</span>
                Start Learning
              </button>
              <button className="btn-secondary flex items-center justify-center gap-3 px-8 py-4 text-lg group">
                <span className="text-2xl group-hover:animate-bounce">👨‍🏫</span>
                Teacher Login
              </button>
            </div>
          </div>
        </div>

        {/* Bottom wave decoration */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-16">
            <path d="M0 120L50 110C100 100 200 80 300 70C400 60 500 60 600 65C700 70 800 80 900 85C1000 90 1100 90 1150 90L1200 90V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" fill="rgba(255,255,255,0.1)"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
