import React from 'react';
import HeroSection from './HeroSectionWithTheme.jsx';
import SectionCards from './SectionCardsWithTheme.jsx';
import DashboardLinks from './DashboardLinksWithTheme.jsx';

const HomePage = ({ setActivePage }) => {
  return (
    <div className="min-h-screen relative">
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 bg-pattern-dots opacity-30 -z-10"></div>

      {/* Floating Background Elements */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full animate-float -z-10"></div>
      <div className="fixed top-40 right-20 w-24 h-24 bg-gradient-to-r from-pink-200/30 to-yellow-200/30 rounded-full animate-pulse -z-10" style={{animationDelay: '1s'}}></div>
      <div className="fixed bottom-40 left-20 w-20 h-20 bg-gradient-to-r from-green-200/30 to-blue-200/30 rounded-full animate-float -z-10" style={{animationDelay: '2s'}}></div>
      <div className="fixed bottom-20 right-10 w-28 h-28 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full animate-pulse -z-10" style={{animationDelay: '3s'}}></div>

      {/* Additional Decorative Elements */}
      <div className="fixed top-1/3 left-1/4 w-16 h-16 bg-gradient-to-r from-cyan-200/20 to-blue-200/20 rounded-full animate-float -z-10" style={{animationDelay: '4s'}}></div>
      <div className="fixed bottom-1/3 right-1/4 w-12 h-12 bg-gradient-to-r from-emerald-200/20 to-green-200/20 rounded-full animate-pulse -z-10" style={{animationDelay: '5s'}}></div>

      {/* Hero Section */}
      <HeroSection />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 relative">
        {/* Section Backgrounds */}
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 mb-12 shadow-xl border border-white/50">
          <SectionCards setActivePage={setActivePage} />
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50">
          <DashboardLinks setActivePage={setActivePage} />
        </div>
      </div>

      {/* Enhanced Bottom CTA Section */}
      <div className="relative mt-16 overflow-hidden">
        {/* Background with pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50"></div>
        <div className="absolute inset-0 bg-pattern-diagonal opacity-20"></div>

        {/* Floating elements in CTA */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-blue-200/40 to-purple-200/40 rounded-full animate-float" style={{animationDelay: '6s'}}></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-gradient-to-r from-pink-200/40 to-yellow-200/40 rounded-full animate-pulse" style={{animationDelay: '7s'}}></div>

        <div className="relative py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50 max-w-4xl mx-auto">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6 animate-bounce">
                🚀
              </div>
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                Ready to Start Your Learning Adventure?
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of students who are already experiencing the future of education.
                Start your journey today and unlock your potential!
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={() => setActivePage('studentLogin')}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  <span>🎓</span>
                  Student Login
                </button>
                <button
                  onClick={() => setActivePage('startLearning')}
                  className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-blue-300 hover:text-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  <span>📖</span>
                  Explore Curriculum
                </button>
              </div>

              {/* Trust indicators */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-4">Trusted by educators worldwide</p>
                <div className="flex justify-center items-center gap-8 text-2xl">
                  <span className="text-blue-500">🏫</span>
                  <span className="text-green-500">🎓</span>
                  <span className="text-purple-500">📚</span>
                  <span className="text-yellow-500">🏆</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Preview Section */}
      <div className="py-16 bg-gradient-to-r from-indigo-50 to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern-mesh opacity-10"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold gradient-text mb-4">What You'll Achieve</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our gamified learning platform helps you achieve real results through engaging, interactive experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                🏆
              </div>
              <h4 className="font-bold text-lg mb-2">Earn Achievements</h4>
              <p className="text-gray-600 text-sm">Unlock badges and certificates as you progress</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                📈
              </div>
              <h4 className="font-bold text-lg mb-2">Track Progress</h4>
              <p className="text-gray-600 text-sm">Monitor your learning journey with detailed analytics</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                🎯
              </div>
              <h4 className="font-bold text-lg mb-2">Set Goals</h4>
              <p className="text-gray-600 text-sm">Define learning objectives and achieve them systematically</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-red-500 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                👥
              </div>
              <h4 className="font-bold text-lg mb-2">Join Community</h4>
              <p className="text-gray-600 text-sm">Connect with peers and learn together</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
