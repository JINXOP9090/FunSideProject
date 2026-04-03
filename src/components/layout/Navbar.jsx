import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Users, Sword, Settings } from 'lucide-react';
import { cn } from '../ui/NeonCard';

const navLinks = [
  { name: 'Dashboard', icon: Terminal, active: true },
  { name: 'Guild', icon: Users, active: false },
  { name: 'Raids', icon: Sword, active: false },
  { name: 'Settings', icon: Settings, active: false },
];

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-30 glass border-b border-neon-green/20">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 bg-neon-green/10 border border-neon-green rounded flex items-center justify-center animate-pulse">
            <Sword className="text-neon-green w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider text-white font-mono text-glow-green">
              GLITCH_DUNGEON
            </h1>
            <p className="text-xs text-neon-green/70 font-mono">SYS.VER.1.0 // ONLINE</p>
          </div>
        </div>

        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <motion.div key={link.name} className="relative group cursor-pointer" whileHover="hover">
              <div className="flex items-center gap-2 text-sm font-mono tracking-wide text-gray-300 group-hover:text-neon-green transition-colors">
                <link.icon className="w-4 h-4" />
                <span>{link.name}</span>
              </div>
              {link.active ? (
                <motion.div className="absolute -bottom-7 left-0 h-[2px] w-full bg-neon-green shadow-neon-green" layoutId="nav-glow" />
              ) : (
                <motion.div 
                  className="absolute -bottom-7 left-0 h-[2px] w-full bg-neon-green shadow-neon-green opacity-0 mix-blend-screen"
                  variants={{ hover: { opacity: 0.5 } }}
                />
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:block text-right mr-2 font-mono">
            <div className="text-sm text-neon-blue text-glow-blue">@Hacker01</div>
            <div className="text-xs text-gray-400">LVL 45 • MAGE</div>
          </div>
          <div className="w-10 h-10 rounded text-neon-blue border-2 border-neon-blue overflow-hidden shadow-neon-blue cursor-pointer bg-black/50">
            <div className="w-full h-full bg-neon-blue/20 flex items-center justify-center">
              <span className="text-neon-blue font-bold font-mono">H1</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
