import React from 'react';

const Header = ({ setActivePage }) => {
  return (
    <header className="fixed top-0 left-0 w-full glass shadow-2xl z-50 backdrop-blur-strong border-b border-white/20 transition-colors duration-300">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-3 mb-4 md:mb-0 animate-slideInLeft">
          <div className="w-12 h-12 gradient-bg-primary rounded-full flex items-center justify-center animate-pulse shadow-lg">
            <span className="text-white text-2xl animate-float">🎮</span>
          </div>
          <h1 className="text-3xl font-extrabold gradient-text tracking-tight">Vidyoom</h1>
        </div>

        <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 animate-slideInRight">
          {/* Navigation */}
          <nav className="flex flex-wrap justify-center md:justify-end items-center gap-2">
            <button
              onClick={() => setActivePage('home')}
              className="nav-link flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
            >
              <span className="text-lg">🏠</span>
              <span className="hidden sm:inline">Home</span>
            </button>
            <button
              onClick={() => setActivePage('startLearning')}
              className="nav-link flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
            >
              <span className="text-lg">🎓</span>
              <span className="hidden sm:inline">Play & Learn</span>
            </button>
            <button
              onClick={() => setActivePage('teacherLogin')}
              className="nav-link flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
            >
              <span className="text-lg">👨‍🏫</span>
              <span className="hidden sm:inline">Teachers' Corner</span>
            </button>
            <button
              onClick={() => setActivePage('leaderboard')}
              className="nav-link flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
            >
              <span className="text-lg">🏆</span>
              <span className="hidden sm:inline">Leaderboard</span>
            </button>
            <button
              onClick={() => setActivePage('profile')}
              className="nav-link flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
            >
              <span className="text-lg">👤</span>
              <span className="hidden sm:inline">My Profile</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
