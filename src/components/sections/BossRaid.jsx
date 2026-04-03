import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Zap } from 'lucide-react';
import NeonCard from '../ui/NeonCard';
import { db } from '../../lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';

const BossRaid = () => {
  const [bossData, setBossData] = useState({
    name: 'CYBER DEMON LORIS',
    lore: 'A rogue AI entity born from unoptimized nested loops. It feeds on procrastination.',
    weakness: 'Mathematics',
    maxHp: 25000,
    currentHp: 25000,
    status: 'loading' // loading, active, defeated
  });

  useEffect(() => {
    // Real-time listener for the active boss stats
    const unsub = onSnapshot(doc(db, 'active_raid', 'current_boss'), (docSnap) => {
      if (docSnap.exists()) {
        setBossData(prev => ({ ...prev, ...docSnap.data(), status: 'active' }));
      }
    });
    
    return () => unsub(); // Cleanup on unmount
  }, []);

  const hpPercentage = Math.max(0, (bossData.currentHp / bossData.maxHp) * 100);

  return (
    <section className="flex flex-col gap-6 w-full">
      <div className="flex items-center gap-3">
        <div className="w-2 h-6 bg-neon-crimson rounded-sm shadow-neon-crimson animate-pulse" />
        <h2 className="text-2xl font-bold font-mono text-white tracking-widest uppercase flex items-center">
          Current Raid <span className="text-neon-crimson text-sm ml-4 border border-neon-crimson/50 px-2 py-1 rounded bg-neon-crimson/10 text-glow-crimson">[IN PROGRESS]</span>
        </h2>
      </div>

      <NeonCard glowColor="crimson" className="relative overflow-hidden bg-gradient-to-br from-black/80 to-red-950/20 border-neon-crimson/50">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-crimson to-transparent opacity-50 z-10" />
        
        {/* Boss Lore & Info */}
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
          <div className="max-w-2xl">
            <h3 className="text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-4">
              {bossData.name}
            </h3>
            <p className="text-gray-400 font-mono text-xs mb-6 uppercase tracking-wider border-l-2 border-neon-crimson pl-3 leading-relaxed">
              {bossData.lore}
            </p>
            <div className="flex items-center gap-6">
              <p className="text-neon-crimson font-mono flex items-center gap-2 text-sm text-glow-crimson">
                <ShieldAlert className="w-4 h-4 text-neon-crimson animate-pulse" /> Threat: OMEGA
              </p>
              <p className="text-neon-yellow font-mono flex items-center gap-2 text-sm border-b border-neon-yellow/30 pb-0.5 shadow-[0_4px_10px_-5px_theme(colors.neon.yellow)] text-glow-yellow">
                <Zap className="w-4 h-4" /> WEAKNESS: {bossData.weakness.toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Double-Layered Boss HP Bar */}
        <div className="relative z-10 mb-2 border border-white/5 p-4 rounded bg-black/40 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
          <div className="flex justify-between font-mono mb-3">
            <span className="text-neon-crimson font-bold text-glow-crimson tracking-wider">BOSS HP</span>
            <span className="text-white font-bold text-xl">{Math.ceil(bossData.currentHp).toLocaleString()} <span className="text-gray-500 text-sm">/ {bossData.maxHp.toLocaleString()}</span></span>
          </div>
          
          <div className="h-10 w-full bg-black/80 rounded border border-white/10 relative overflow-hidden backdrop-blur-sm">
            {/* 1. Trail Glow Bar (Slow physics for bleed damage effect) */}
            <motion.div 
              className="absolute top-0 left-0 h-full bg-orange-400 shadow-[0_0_20px_rgba(255,165,0,0.8)]"
              animate={{ width: `${hpPercentage}%` }}
              transition={{ type: "spring", stiffness: 30, damping: 20 }} // Slow trailing shrink
            />
            
            {/* 2. Instant Main HP Bar (Fast physics snapping to new health) */}
            <motion.div 
              className="absolute top-0 left-0 h-full bg-neon-crimson border-r-2 border-white shadow-[0_0_15px_rgba(255,0,60,0.8)]"
              animate={{ width: `${hpPercentage}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 15 }} // Fast rigid snap
            />
            
            {/* Overlay Grid lines for HUD aesthetic */}
            <div className="absolute inset-0 flex pointer-events-none" style={{ opacity: 0.15 }}>
              {[...Array(25)].map((_, i) => (
                <div key={i} className="flex-1 border-r border-white mix-blend-overlay" />
              ))}
            </div>
          </div>
        </div>
      </NeonCard>
    </section>
  );
};

export default BossRaid;
