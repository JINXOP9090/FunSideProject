import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Zap, ShieldAlert } from 'lucide-react';
import NeonCard from '../ui/NeonCard';

const CurrentRaid = () => {
  return (
    <section className="flex flex-col gap-6 w-full">
      <div className="flex items-center gap-3">
        <div className="w-2 h-6 bg-neon-crimson rounded-sm shadow-neon-crimson animate-pulse" />
        <h2 className="text-2xl font-bold font-mono text-white tracking-widest uppercase flex items-center">
          Current Raid <span className="text-neon-crimson text-sm ml-4 border border-neon-crimson/50 px-2 py-1 rounded bg-neon-crimson/10 text-glow-crimson">[IN PROGRESS]</span>
        </h2>
      </div>

      <NeonCard glowColor="crimson" className="relative overflow-hidden bg-gradient-to-br from-black/80 to-red-950/20 border-neon-crimson/50">
        {/* Subtle grid background inside the card */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{
          backgroundImage: 'linear-gradient(rgba(255, 0, 60, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 0, 60, 0.2) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>

        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-crimson to-transparent opacity-50 z-10" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h3 className="text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-2">
              CYBER DEMON LORIS
            </h3>
            <p className="text-neon-crimson font-mono flex items-center gap-2 text-sm text-glow-crimson">
              <ShieldAlert className="w-4 h-4" /> Threat Level: OMEGA
            </p>
          </div>
          
          <div className="flex flex-col items-start md:items-end p-4 border border-neon-yellow/30 bg-black/50 rounded lg:min-w-[180px]">
            <div className="flex items-center gap-2 text-neon-yellow font-mono text-glow-yellow mb-1">
              <Clock className="w-5 h-5 animate-pulse" />
              <span className="text-3xl font-bold">45:00</span>
            </div>
            <p className="text-xs text-gray-400 font-mono tracking-widest">TIME REMAINING</p>
          </div>
        </div>

        {/* Boss HP Bar */}
        <div className="relative z-10 mb-8 border border-white/5 p-4 rounded bg-black/40">
          <div className="flex justify-between font-mono mb-3">
            <span className="text-neon-crimson font-bold text-glow-crimson tracking-wider">BOSS HP</span>
            <span className="text-white font-bold">74% / 100%</span>
          </div>
          <div className="h-8 w-full bg-black/80 rounded border border-white/10 relative overflow-hidden backdrop-blur-sm">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-neon-crimson shadow-[0_0_15px_rgba(255,0,60,0.8)]"
              initial={{ width: "100%" }}
              animate={{ width: "74%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            {/* High Tech Health segments visual grid overlay */}
            <div className="absolute inset-0 flex" style={{ opacity: 0.3 }}>
              {[...Array(20)].map((_, i) => (
                <div key={i} className="flex-1 border-r border-black" />
              ))}
            </div>
            {/* Shimmer effect */}
            <motion.div 
              className="absolute top-0 left-0 h-full w-20 bg-white/20 skew-x-12"
              animate={{ x: ['-100%', '1000%'] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            />
          </div>
        </div>

        {/* Party Stats */}
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatBox title="PARTY DPS" value="12,450" icon={Zap} color="text-neon-yellow" glow="shadow-neon-yellow" bgGlow="bg-neon-yellow" />
          <StatBox title="MEMBERS" value="4 / 5" icon={Users} color="text-neon-blue" glow="shadow-neon-blue" bgGlow="bg-neon-blue" />
          <StatBox title="FOCUS MODIFIER" value="x1.5" icon={Zap} color="text-neon-green" glow="shadow-neon-green" bgGlow="bg-neon-green" />
          <button className="h-full min-h-[90px] rounded border border-neon-green/50 bg-neon-green/10 hover:bg-neon-green/20 text-neon-green font-mono font-bold tracking-widest transition-all shadow-[inset_0_0_20px_rgba(0,255,65,0.1)] hover:shadow-neon-green flex items-center justify-center group uppercase">
            <span className="group-hover:scale-110 transition-transform flex items-center gap-2">
              <Sword className="w-5 h-5" /> Join Raid
            </span>
          </button>
        </div>
      </NeonCard>
    </section>
  );
};

const StatBox = ({ title, value, icon: Icon, color, glow, bgGlow }) => (
  <div className="bg-black/50 border border-white/5 rounded p-4 relative overflow-hidden group hover:border-white/20 transition-colors">
    {/* Subtle animated background glow */}
    <div className={`absolute -top-10 -right-10 w-24 h-24 ${bgGlow} opacity-5 blur-2xl rounded-full group-hover:opacity-10 transition-opacity`} />
    <p className="text-gray-500 font-mono text-xs mb-3 tracking-wider flex items-center gap-1.5">
      <Icon className={`w-3 h-3 ${color}`} /> {title}
    </p>
    <p className={`text-2xl lg:text-3xl font-bold font-mono ${color}`}>{value}</p>
  </div>
);

export default CurrentRaid;
