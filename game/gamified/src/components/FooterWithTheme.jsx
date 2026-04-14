import React from 'react';

const Footer = () => {
  const socialLinks = [
    { icon: '📧', label: 'Email', href: '#' },
    { icon: '🐦', label: 'Twitter', href: '#' },
    { icon: '📘', label: 'Facebook', href: '#' },
    { icon: '📷', label: 'Instagram', href: '#' },
    { icon: '💼', label: 'LinkedIn', href: '#' },
  ];

  const quickLinks = [
    { title: 'Privacy Policy', href: '#' },
    { title: 'Terms of Service', href: '#' },
    { title: 'Contact Us', href: '#' },
    { title: 'About Us', href: '#' },
    { title: 'Help Center', href: '#' },
  ];

  return (
    <footer className="w-full gradient-bg-primary text-white py-12 mt-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-2 gradient-bg-secondary"></div>
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/5 rounded-full animate-float"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-white/5 rounded-full animate-pulse"></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/3 rounded-full animate-float" style={{animationDelay: '1s'}}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2 animate-fadeInUp">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 gradient-bg-warning rounded-full flex items-center justify-center animate-pulse">
                <span className="text-white text-2xl">🎮</span>
              </div>
              <h3 className="text-2xl font-bold gradient-text">Vidyoom</h3>
            </div>
            <p className="text-gray-200 mb-4 leading-relaxed">
              Making learning fun and engaging through gamification.
              Join thousands of students on their educational journey.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 hover:scale-110 animate-float group"
                  style={{animationDelay: `${index * 0.2}s`}}
                  title={social.label}
                >
                  <span className="text-lg group-hover:animate-bounce">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 inline-block"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-fadeInUp" style={{animationDelay: '0.4s'}}>
            <h4 className="text-lg font-semibold mb-4 text-white">Get in Touch</h4>
            <div className="space-y-2 text-gray-300">
              <p className="flex items-center gap-2">
                <span className="text-yellow-400">📍</span>
                Bhopal, Madhya Pradesh, India
              </p>
              <p className="flex items-center gap-2">
                <span className="text-yellow-400">📞</span>
                +91 12345 67890
              </p>
              <p className="flex items-center gap-2">
                <span className="text-yellow-400">✉️</span>
                hello@vidyoom.com
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 mt-8 pt-6 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-300">
              &copy; 2025 Vidyoom. All rights reserved. Made with ❤️ for learners everywhere.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Powered by</span>
              <span className="gradient-text font-semibold">React & Tailwind</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
