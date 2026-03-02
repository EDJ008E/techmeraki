import { motion } from 'framer-motion';
import { Menu, X, Home, Calendar, Image, Phone, Book } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { title: 'Home', icon: <Home className="w-5 h-5" />, href: '#home' },
    { title: 'Events', icon: <Calendar className="w-5 h-5" />, href: '#events' },
    { title: 'Rules', icon: <Book className="w-5 h-5" />, href: '#rules' },
    { title: 'Gallery', icon: <Image className="w-5 h-5" />, href: '#gallery' },
    { title: 'Contact', icon: <Phone className="w-5 h-5" />, href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 bg-black/50 backdrop-blur-md border-b border-[#2A67C0]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-6"
          >
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}>
              <img 
                src="/images/logo.png" 
                alt="PSNA Logo" 
                className="h-20 w-auto"
              />
            </a>
            <div className="h-12 w-px bg-[#2A67C0]/20" />
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}>
              <img 
                src="/images/techmeraki.jpg" 
                alt="Tech Meraki Logo" 
                className="h-20 w-auto"
              />
            </a>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-gray-300 hover:text-[#2A67C0] flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  {item.icon}
                  <span>{item.title}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-[#2A67C0] hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -10 }}
        transition={{ duration: 0.3 }}
        className={`md:hidden ${isOpen ? "block" : "hidden"} overflow-hidden bg-black/50 backdrop-blur-md border-b border-[#2A67C0]/10`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {menuItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -20 }}
              transition={{ delay: index * 0.1 }}
              className="text-gray-300 hover:text-[#2A67C0] flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium"
            >
              {item.icon}
              <span>{item.title}</span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </nav>
  );
}
