import React, { useState, useEffect } from 'react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const slides = [
    {
      title: "Welcome to Vidyoom!",
      subtitle: "Where Learning Meets Fun",
      description: "Join thousands of students in an exciting gamified learning adventure. Earn points, unlock achievements, and master subjects through interactive challenges.",
      primaryBtn: { text: "Start Learning", icon: "🎓", action: "startLearning" },
      secondaryBtn: { text: "Teacher Login", icon: "👨‍🏫", action: "teacherLogin" },
      stats: [
        { number: "10K+", label: "Active Students" },
        { number: "500+", label: "Learning Modules" },
        { number: "95%", label: "Engagement Rate" }
      ]
    },
    {
      title: "Gamified Learning Experience",
      subtitle: "Level Up Your Knowledge",
      description: "Transform your learning journey with our innovative gamification system. Complete challenges, earn rewards, and track your progress in real-time.",
      primaryBtn: { text: "Explore Games", icon: "🎮", action: "startLearning" },
      secondaryBtn: { text: "View Leaderboard", icon: "🏆", action: "leaderboard" },
      stats: [
        { number: "50K+", label: "Points Awarded" },
        { number: "1K+", label: "Achievements" },
        { number: "24/7", label: "Available" }
      ]
    },
    {
      title: "Personalized Learning Paths",
      subtitle: "Tailored for Your Success",
      description: "Experience adaptive learning that adjusts to your pace and style. From primary to higher secondary, we have the perfect learning path for you.",
      primaryBtn: { text: "Choose Your Level", icon: "📚", action: "startLearning" },
      secondaryBtn: { text: "Learn More", icon: "ℹ️", action: "about" },
      stats: [
        { number: "3", label: "Education Levels" },
        { number: "100%", label: "Personalized" },
        { number: "∞", label: "Learning Paths" }
      ]
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlideData = slides[currentSlide];

  return (
    <section className="relative overflow-hidden rounded-3xl shadow-2xl transform -translate-y-16">
      {/* Enhanced gradient background with multiple layers */}
      <div className="w-full h-[32rem] sm:h-[40rem] gradient-bg-primary relative">
        {/* Enhanced floating animation elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-white/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/15 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 right-10 w-24 h-24 bg-white/10 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-10 w-8 h-8 bg-yellow-300/30 rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-pink-300/30 rounded-full animate-pulse" style={{animationDelay: '4s'}}></div>

        {/* Enhanced particle effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-sm"></div>

        {/* Main content */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className={`text-center p-8 glass rounded-3xl shadow-2xl max-w-4xl mx-auto border border-white/20 transition-all duration-1000 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            {/* Slide indicators */}
            <div className="flex justify-center gap-2 mb-6">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-white shadow-lg' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <div className="mb-8">
              <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4 animate-pulse">
                {currentSlideData.title}
              </h2>
              <h3 className="text-xl md:text-2xl text-blue-200 mb-4 font-semibold">
                {currentSlideData.subtitle}
              </h3>
              <div className="w-32 h-1 gradient-bg-secondary mx-auto rounded-full mb-6"></div>
            </div>

            <p className="text-gray-200 mb-8 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              {currentSlideData.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
              {currentSlideData.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-xs md:text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Enhanced buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="btn-primary flex items-center justify-center gap-3 px-8 py-4 text-lg animate-glow group transform hover:scale-105 transition-all duration-300 shadow-lg">
                <span className="text-2xl group-hover:animate-bounce">{currentSlideData.primaryBtn.icon}</span>
                {currentSlideData.primaryBtn.text}
              </button>
              <button className="btn-secondary flex items-center justify-center gap-3 px-8 py-4 text-lg group transform hover:scale-105 transition-all duration-300 shadow-lg">
                <span className="text-2xl group-hover:animate-bounce">{currentSlideData.secondaryBtn.icon}</span>
                {currentSlideData.secondaryBtn.text}
              </button>
            </div>

            {/* Progress bar */}
            <div className="mt-8 w-full bg-white/20 rounded-full h-1 max-w-xs mx-auto">
              <div
                className="h-1 bg-white rounded-full transition-all duration-300 ease-out"
                style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Enhanced bottom wave decoration */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-16">
            <path d="M0 120L50 110C100 100 200 80 300 70C400 60 500 60 600 65C700 70 800 80 900 85C1000 90 1100 90 1150 90L1200 90V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" fill="rgba(255,255,255,0.15)"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
