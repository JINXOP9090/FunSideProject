import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, CheckCircle2, Crosshair } from 'lucide-react';
import NeonCard from '../ui/NeonCard';
import { db } from '../../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const SUBJECTS = ['Mathematics', 'Physics', 'Computer Science', 'Literature', 'History'];

const StudyUplink = ({ currentUserId = "mock_user_123" }) => {
  const [duration, setDuration] = useState(1); // Hours via Slider (Step 0.5)
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('idle'); // idle | uploading | success

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'uploading') return;
    setStatus('uploading');

    try {
      // 1. Firebase v9: Push to 'study_logs' collection.
      // A backend python function will listen to this insertion and update the active_raid safely.
      await addDoc(collection(db, 'study_logs'), {
        userId: currentUserId,           // Must match authenticated request.auth.uid per rules
        durationHours: parseFloat(duration), // Validated <= 16 server-side
        subject,
        notes,
        createdAt: serverTimestamp()
      });

      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setDuration(1);
        setNotes('');
        setSubject(SUBJECTS[0]);
      }, 3000);
    } catch (err) {
      console.error("Firebase write error:", err);
      setStatus('idle');
      alert("Failed to transmit damage to server. Check Firebase permissions / configuration.");
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="w-2 h-6 bg-neon-blue rounded-sm shadow-neon-blue opacity-70 animate-pulse" />
        <h2 className="text-lg font-bold font-mono text-white tracking-widest uppercase flex items-center gap-2 text-glow-blue">
          Damage Uplink
        </h2>
      </div>

      <NeonCard glowColor="blue" className="flex-1 flex flex-col border-neon-blue/30 glass bg-black/60 relative overflow-hidden min-h-[500px]">
        {/* UI Overlay Glow */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-neon-blue/10 blur-3xl rounded-full pointer-events-none" />
        
        <form onSubmit={handleSubmit} className="relative z-10 flex flex-col h-full gap-8">
          
          <div className="flex flex-col gap-3">
            <label className="text-xs font-mono text-neon-blue tracking-wider uppercase flex items-center gap-2">
              <Crosshair className="w-3 h-3" /> Focus Target (Subject)
            </label>
            <div className="relative">
              <select 
                value={subject} 
                onChange={(e) => setSubject(e.target.value)} 
                className="w-full bg-black/80 border border-white/10 text-white font-mono p-4 rounded focus:outline-none focus:border-neon-blue transition-colors appearance-none shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                {SUBJECTS.map(subj => (
                  <option key={subj} value={subj}>{subj}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-neon-blue">
                ▼
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between">
              <label className="text-xs font-mono text-neon-blue tracking-wider uppercase">Duration Log</label>
              <span className="text-xs font-mono text-white/50">MAX 16.0h</span>
            </div>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="0.5" 
                max="16" 
                step="0.5"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-black border border-white/20 accent-neon-blue focus:outline-none"
              />
              <motion.div 
                key={duration}
                initial={{ scale: 1.2, color: '#0ff' }}
                animate={{ scale: 1, color: '#00ff41' }}
                className="bg-black/80 border border-neon-blue/40 px-4 py-2 rounded font-mono text-neon-green font-bold min-w-[90px] text-center shadow-neon-blue"
              >
                {duration}h
              </motion.div>
            </div>
          </div>

          <div className="flex flex-col gap-3 flex-1">
            <label className="text-xs font-mono text-neon-blue tracking-wider uppercase">Session Telemetry (Notes)</label>
            <textarea 
              value={notes} 
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Completed Chapter 4 on Derivatives..." 
              className="w-full flex-1 bg-black/80 border border-white/10 text-gray-300 font-mono p-4 rounded focus:outline-none focus:border-neon-blue transition-colors resize-none placeholder-gray-700 min-h-[100px] shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]"
            />
          </div>

          {/* Glowing Transmit Button */}
          <div className="mt-auto">
            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-5 rounded font-mono font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-3
                ${status === 'success' 
                  ? 'bg-neon-green/20 text-neon-green border border-neon-green shadow-neon-green' 
                  : 'bg-neon-blue/10 text-neon-blue border border-neon-blue hover:bg-neon-blue/20 hover:shadow-neon-blue shadow-[inset_0_0_15px_rgba(0,255,255,0.1)]'
                }`}
            >
              <AnimatePresence mode="wait">
                {status === 'idle' && (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <UploadCloud className="w-5 h-5" /> Transmit Damage
                  </motion.div>
                )}
                {status === 'uploading' && (
                  <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-t-transparent border-neon-blue rounded-full animate-spin" />
                    Connecting...
                  </motion.div>
                )}
                {status === 'success' && (
                  <motion.div key="success" initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" /> Damage Dealt
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </form>
      </NeonCard>
    </div>
  );
};

export default StudyUplink;
