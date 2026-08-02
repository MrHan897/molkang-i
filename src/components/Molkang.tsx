import { motion } from 'framer-motion';
import { playSound } from '../utils/audio';

interface MolkangProps {
  color: string;
  isRainbow: boolean;
  onSquish: () => void;
}

export default function Molkang({ color, isRainbow, onSquish }: MolkangProps) {
  
  const handleTap = () => {
    // Play one of the 3 random sounds
    const sounds: ('bbok' | 'jjondeuk' | 'taeng')[] = ['bbok', 'jjondeuk', 'taeng'];
    const randomSound = sounds[Math.floor(Math.random() * sounds.length)];
    playSound(randomSound);
    
    // Trigger mobile vibration if supported
    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
    
    onSquish();
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      key={color + isRainbow} // re-animate on change
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      onPointerDown={handleTap}
      whileTap={{
        scale: 0.85,
        scaleY: 0.7, // squish down
        scaleX: 1.2, // stretch wide
        transition: { type: "spring", stiffness: 400, damping: 10 }
      }}
      style={{
        width: 160,
        height: 140,
        borderRadius: '50% 50% 45% 45% / 60% 60% 40% 40%', // Cute blob shape
        background: isRainbow 
          ? 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 99%, #FECFEF 100%)' 
          : color,
        boxShadow: isRainbow 
          ? '0 10px 25px rgba(255, 154, 158, 0.6), inset 0 -10px 20px rgba(0,0,0,0.1), inset 0 10px 20px rgba(255,255,255,0.8)'
          : '0 10px 20px rgba(0,0,0,0.1), inset 0 -10px 20px rgba(0,0,0,0.1), inset 0 10px 20px rgba(255,255,255,0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        position: 'relative',
        filter: isRainbow ? 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8))' : 'none'
      }}
    >
      {/* Sparkles for Rainbow */}
      {isRainbow && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          style={{
            position: 'absolute',
            width: '120%',
            height: '120%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.8) 2%, transparent 2.5%)',
            backgroundSize: '20px 20px',
            opacity: 0.5,
            borderRadius: 'inherit'
          }}
        />
      )}
      
      {/* Face */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '-10px', zIndex: 1 }}>
        {/* Left Eye */}
        <div style={{ width: 12, height: 12, backgroundColor: '#4A4A4A', borderRadius: '50%' }} />
        {/* Right Eye */}
        <div style={{ width: 12, height: 12, backgroundColor: '#4A4A4A', borderRadius: '50%' }} />
      </div>
      {/* Mouth */}
      <div style={{ 
        position: 'absolute', 
        width: 12, height: 6, 
        borderBottom: '3px solid #4A4A4A', 
        borderRadius: '0 0 10px 10px', 
        top: '60%', zIndex: 1 
      }} />
    </motion.div>
  );
}
