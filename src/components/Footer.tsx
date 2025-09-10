import React from 'react';
import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const footerLinks = {
    Product: [
      { name: 'Features', action: () => scrollToSection('features') },
      { name: 'Pricing', action: () => scrollToSection('pricing') },
      { name: 'API Documentation', action: () => alert('API docs would open here') },
      { name: 'Integrations', action: () => alert('Integrations page would open here') }
    ],
    Company: [
      { name: 'About Us', action: () => alert('About page would open here') },
      { name: 'Careers', action: () => alert('Careers page would open here') },
      { name: 'Blog', action: () => alert('Blog would open here') },
      { name: 'Press Kit', action: () => alert('Press kit would open here') }
    ],
    Resources: [
      { name: 'Documentation', action: () => alert('Documentation would open here') },
      { name: 'Tutorials', action: () => alert('Tutorials would open here') },
      { name: 'Community', action: () => alert('Community page would open here') },
      { name: 'Support Center', action: () => alert('Support center would open here') }
    ],
    Legal: [
      { name: 'Privacy Policy', action: () => alert('Privacy policy would open here') },
      { name: 'Terms of Service', action: () => alert('Terms of service would open here') },
      { name: 'Cookie Policy', action: () => alert('Cookie policy would open here') },
      { name: 'GDPR', action: () => alert('GDPR information would open here') }
    ]
  };

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:hello@neurai.ai', label: 'Email' }
  ];

  return (
    <footer className="relative bg-gray-900 border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/5 to-pink-900/5"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="relative">
                <Zap className="h-8 w-8 text-purple-400" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                NeuralAI
              </span>
            </div>
            
            <p className="text-gray-400 mb-6 leading-relaxed">
              Transforming businesses with next-generation AI technology. 
              Automate processes, gain insights, and accelerate growth with our 
              intelligent platform.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <button
                    key={index}
                    onClick={() => social.href.startsWith('mailto:') ? window.location.href = social.href : alert(`${social.label} link would open here`)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 hover:scale-110 group"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-purple-400" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={link.action}
                      className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform block"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="max-w-2xl">
            <h3 className="text-white font-semibold mb-2">Stay Updated</h3>
            <p className="text-gray-400 mb-4">
              Get the latest AI insights and product updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/25"
              />
              <button 
                onClick={() => alert('Newsletter subscription would be processed here')}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-medium text-white hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 NeuralAI. All rights reserved. Built with ❤️ for the future of AI.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <button 
                onClick={() => alert('Status page would open here')}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                System Status
              </button>
              <button 
                onClick={() => alert('Security page would open here')}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Security
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-400">All systems operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;