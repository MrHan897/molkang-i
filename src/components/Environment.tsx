import { motion } from 'framer-motion';

export default function Environment() {
  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: -1,
      overflow: 'hidden',
      background: 'linear-gradient(180deg, #FFF9D2 0%, #FFDFD3 100%)', // Warm pastel sunset/sunrise
    }}>
      {/* Sparkles / Stars in the sky */}
      <motion.div
        animate={{ opacity: [0.2, 0.8, 0.2] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '15%', left: '20%', color: '#fff', fontSize: '20px' }}
      >✨</motion.div>
      <motion.div
        animate={{ opacity: [0.2, 0.8, 0.2] }}
        transition={{ repeat: Infinity, duration: 4, delay: 1, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '30%', right: '25%', color: '#fff', fontSize: '14px' }}
      >✨</motion.div>

      {/* Cloud 1 */}
      <motion.svg
        viewBox="0 0 100 50"
        style={{ position: 'absolute', top: '10%', width: '150px', opacity: 0.8 }}
        animate={{ x: ['-100vw', '100vw'] }}
        transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
      >
        <path d="M 20 40 Q 20 20 40 20 Q 50 5 70 20 Q 90 20 90 40 Z" fill="#FFFFFF" />
      </motion.svg>

      {/* Cloud 2 */}
      <motion.svg
        viewBox="0 0 100 50"
        style={{ position: 'absolute', top: '25%', width: '100px', opacity: 0.6 }}
        animate={{ x: ['100vw', '-100vw'] }}
        transition={{ repeat: Infinity, duration: 55, ease: 'linear' }}
      >
        <path d="M 20 40 Q 20 20 40 20 Q 50 5 70 20 Q 90 20 90 40 Z" fill="#FFFFFF" />
      </motion.svg>

      {/* Background Hill / Bushes */}
      <svg
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
        style={{ position: 'absolute', bottom: '20%', width: '100%', height: '30%' }}
      >
        <path d="M 0 100 Q 20 20 50 50 T 100 100 Z" fill="#B5E48C" opacity="0.6" />
        <path d="M -20 100 Q 10 40 40 80 Z" fill="#99D98C" opacity="0.8" />
        <path d="M 60 100 Q 90 30 120 100 Z" fill="#99D98C" opacity="0.8" />
      </svg>

      {/* Foreground Grass Area (Where Molkang-i sits) */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: '40%',
        background: '#D9F0A3',
        borderRadius: '50% 50% 0 0 / 20% 20% 0 0',
        boxShadow: 'inset 0 10px 20px rgba(153, 217, 140, 0.3)'
      }}>
        {/* Grass details */}
        <div style={{ position: 'absolute', top: '15%', left: '30%', width: '40%', height: '50%', background: '#C2E88D', borderRadius: '50%', opacity: 0.5 }} />
      </div>
    </div>
  );
}
