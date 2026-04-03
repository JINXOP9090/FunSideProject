import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NeonCard from '../ui/NeonCard';
import { Terminal } from 'lucide-react';

const dummyLogs = [
  { id: 1, type: 'combat', message: 'Hacker01 dealt 450 CRIT DMG to Cyber Demon.', time: '10:41:22' },
  { id: 2, type: 'system', message: 'User_Alpha connected to server.', time: '10:40:15' },
  { id: 3, type: 'focus', message: 'User_Beta began 30m Deep Focus session. party_buff += 0.5x', time: '10:35:01' },
  { id: 4, type: 'warning', message: 'Boss generated Shield Array. DPS reduced by 50%.', time: '10:31:44' },
  { id: 5, type: 'combat', message: 'SniperCat used [POMODORO STRIKE]. 120 DMG.', time: '10:30:12' },
  { id: 6, type: 'system', message: 'Raid Instance initialized. ID: #88F4-B', time: '10:25:00' },
];

const ActivityFeed = () => {
  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="w-2 h-6 bg-neon-green rounded-sm shadow-neon-green opacity-70 animate-pulse" />
        <h2 className="text-lg font-bold font-mono text-white tracking-widest uppercase flex items-center gap-2">
          System.Logs
        </h2>
      </div>

      <NeonCard className="flex-1 flex flex-col p-0 overflow-hidden min-h-[500px] border-neon-green/20 glass bg-black/60">
        <div className="bg-black border-b border-neon-green/20 flex justify-between items-center px-4 py-3 text-xs font-mono text-neon-green/70">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4" />
            <span>sys_log_stream.exe</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-neon-green shadow-neon-green animate-pulse" />
            LIVE
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-mono text-sm">
          <AnimatePresence>
            {dummyLogs.map((log, i) => (
              <motion.div 
                key={log.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-4 items-start group"
              >
                <span className="text-gray-600 shrink-0 select-none">[{log.time}]</span>
                <span className={`
                  ${log.type === 'combat' ? 'text-gray-300' : ''}
                  ${log.type === 'system' ? 'text-neon-blue text-glow-blue' : ''}
                  ${log.type === 'focus' ? 'text-neon-green text-glow-green' : ''}
                  ${log.type === 'warning' ? 'text-neon-yellow text-glow-yellow' : ''}
                `}>
                  {log.message}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          
          <motion.div 
            className="flex gap-4 items-start opacity-50 mt-4"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <span className="text-neon-green shrink-0 select-none">>{' '}</span>
            <span className="text-neon-green">Awaiting next event...</span>
            <span className="w-2 h-4 bg-neon-green inline-block ml-1 animate-pulse" />
          </motion.div>
        </div>
      </NeonCard>
    </div>
  );
};

export default ActivityFeed;
