import { useState, useRef } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { playSound } from '../utils/audio';
import { PATHS } from '../utils/svgPaths';
import Face, { type FaceState } from './Face';

export type TextureType = 'jelly' | 'cloud' | 'glitter' | 'sand';

export type GlobalMood = 'normal' | 'sulky' | 'angry' | 'frozen' | 'runaway';

interface MolkangSVGProps {
  color: string;
  texture: TextureType;
  decor?: string;
  scale?: number;
  customFace?: FaceState;
  globalMood?: GlobalMood;
  onAngry?: () => void;
  onIceBreak?: () => void;
  onSquish?: () => void;
}

export default function MolkangSVG({ color, texture, decor, scale = 1, customFace, globalMood = 'normal', onAngry, onIceBreak, onSquish }: MolkangSVGProps) {
  const [isSquished, setIsSquished] = useState(false);
  const [internalFaceState, setInternalFaceState] = useState<FaceState>('idle');
  
  // Combo and Jump physics
  const [combo, setCombo] = useState(0);
  const comboTimeoutRef = useRef<number | null>(null);
  
  const controls = useAnimation();

  const [iceTaps, setIceTaps] = useState(0);

  // Determine actual face
  let faceState: FaceState = customFace || internalFaceState;
  if (!customFace && internalFaceState === 'idle') {
    if (globalMood === 'sulky') faceState = 'sulky';
    if (globalMood === 'angry') faceState = 'angry';
    if (globalMood === 'frozen') faceState = 'frozen';
    if (globalMood === 'runaway') faceState = 'bloated';
  }

  const handlePointerDown = () => {
    if (globalMood === 'frozen') {
      const newTaps = iceTaps + 1;
      setIceTaps(newTaps);
      if (navigator.vibrate) navigator.vibrate(50);
      
      // Visual feedback for hitting ice
      controls.start({
        x: [0, -5, 5, -5, 5, 0],
        transition: { duration: 0.2 }
      });

      if (newTaps >= 10) {
        setIceTaps(0);
        if (onIceBreak) onIceBreak();
      }
      return; // Do not squish when frozen
    }

    if (globalMood === 'runaway') return; // Can't interact when runaway

    setIsSquished(true);
    setInternalFaceState('squished');
    playSound(texture); // Play texture-specific sound!
    if (navigator.vibrate) navigator.vibrate(15);
    
    // Combo Logic
    setCombo(prev => {
      const next = prev + 1;
      if (next >= 15 && globalMood !== 'angry' && onAngry) {
        onAngry();
      }
      return next;
    });

    if (comboTimeoutRef.current) clearTimeout(comboTimeoutRef.current);
    comboTimeoutRef.current = setTimeout(() => {
      setCombo(0);
    }, 1200) as unknown as number;
  };

  const handlePointerUp = () => {
    if (globalMood === 'frozen' || globalMood === 'runaway') return;

    setIsSquished(false);
    
    if (onSquish) onSquish();
    
    // Trigger jump physics on release
    if (combo > 2 && globalMood !== 'angry') {
      if (combo >= 5) {
        setInternalFaceState('super_happy');
        controls.start({
          y: [0, -(combo * 20), 0],
          rotate: [0, 360],
          transition: { duration: 0.6, ease: "easeInOut" }
        });
      } else {
        setInternalFaceState('happy');
        controls.start({
          y: [0, -(combo * 15), 0],
          transition: { duration: 0.5, ease: "easeInOut" }
        });
      }
    } else if (globalMood !== 'angry') {
      setInternalFaceState('happy');
    }
    
    // Return to idle face after a short delay
    setTimeout(() => {
      setInternalFaceState('idle');
    }, 1500);
  };

  const getTextureFilter = () => {
    switch (texture) {
      case 'jelly': return 'drop-shadow(0px 10px 10px rgba(0,0,0,0.1)) brightness(1.1)';
      case 'cloud': return 'drop-shadow(0px 5px 5px rgba(0,0,0,0.2)) saturate(0.8)';
      case 'glitter': return 'drop-shadow(0px 0px 15px rgba(255,255,255,0.8)) saturate(1.2)';
      case 'sand': return 'drop-shadow(0px 2px 2px rgba(0,0,0,0.3)) sepia(0.3)';
      default: return 'drop-shadow(0px 10px 10px rgba(0,0,0,0.1))';
    }
  };

  return (
    <motion.div 
      animate={controls}
      style={{ 
        scale: globalMood === 'runaway' ? scale * 1.5 : scale, 
        position: 'relative', width: 220, height: 220, 
        cursor: globalMood === 'frozen' || globalMood === 'runaway' ? 'not-allowed' : 'grab', 
        transformOrigin: 'center bottom' 
      }}
      drag={globalMood !== 'frozen' && globalMood !== 'runaway' && globalMood !== 'angry'}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={globalMood === 'angry' ? 0.2 : 0.6}
      whileDrag={{ scale: globalMood === 'angry' ? scale : scale * 1.1, cursor: 'grabbing' }}
    >
      <motion.svg 
        viewBox="0 0 100 100"
        style={{ width: '100%', height: '100%', filter: getTextureFilter() }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => { if(isSquished) handlePointerUp(); }}
        whileTap={{ scaleY: Math.max(0.95 - (combo * 0.05), 0.4), scaleX: Math.min(1 + (combo * 0.05), 1.6) }}
        animate={{ scaleY: 1, scaleX: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <defs>
          <pattern id="glitter-pattern" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="white" />
            <circle cx="8" cy="7" r="1.5" fill="yellow" />
            <circle cx="5" cy="5" r="0.5" fill="pink" />
          </pattern>
          <pattern id="sand-pattern" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="1" height="1" fill="#8B4513" />
            <rect x="2" y="2" width="1" height="1" fill="#A0522D" />
          </pattern>

          {/* 3D Gummy Volume Filter (Inner Shadow & Highlight) */}
          <filter id="gummy-3d" x="-20%" y="-20%" width="140%" height="140%">
            {/* Top inner highlight */}
            <feOffset dx="0" dy="5" />
            <feGaussianBlur stdDeviation="3" result="highlight-blur" />
            <feComposite operator="out" in="SourceGraphic" in2="highlight-blur" result="highlight-inverse" />
            <feFlood floodColor="white" floodOpacity="0.7" result="highlight-color" />
            <feComposite operator="in" in="highlight-color" in2="highlight-inverse" result="inner-highlight" />

            {/* Bottom inner shadow */}
            <feOffset dx="0" dy="-8" />
            <feGaussianBlur stdDeviation="4" result="shadow-blur" />
            <feComposite operator="out" in="SourceGraphic" in2="shadow-blur" result="shadow-inverse" />
            <feFlood floodColor="black" floodOpacity="0.25" result="shadow-color" />
            <feComposite operator="in" in="shadow-color" in2="shadow-inverse" result="inner-shadow" />

            {/* Combine everything */}
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="inner-shadow" />
              <feMergeNode in="inner-highlight" />
            </feMerge>
          </filter>
        </defs>

        {/* Shadow under the blob */}
        <ellipse cx="50" cy="95" rx="30" ry="5" fill="rgba(0,0,0,0.08)" />

        {/* The Blob Body with 3D Gummy Filter */}
        <motion.path
          d={isSquished ? PATHS.squished : PATHS.idle}
          fill={globalMood === 'angry' ? '#ff4d4d' : color}
          filter="url(#gummy-3d)"
          initial={false}
          animate={{ d: isSquished ? PATHS.squished : PATHS.idle }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          style={{ opacity: texture === 'jelly' ? 0.9 : 1 }}
        />

        {/* Glitter Overlay (Pattern) */}
        {texture === 'glitter' && (
          <motion.path
            d={isSquished ? PATHS.squished : PATHS.idle}
            fill="url(#glitter-pattern)"
            initial={false}
            animate={{ d: isSquished ? PATHS.squished : PATHS.idle }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{ mixBlendMode: 'overlay', opacity: 0.8 }}
          />
        )}
        
        {/* Sand Overlay */}
        {texture === 'sand' && (
          <motion.path
            d={isSquished ? PATHS.squished : PATHS.idle}
            fill="url(#sand-pattern)"
            initial={false}
            animate={{ d: isSquished ? PATHS.squished : PATHS.idle }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{ mixBlendMode: 'multiply', opacity: 0.2 }}
          />
        )}
      </motion.svg>

      {/* The Face Layer */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <motion.div
          animate={{ y: isSquished ? 15 : 0, scaleY: isSquished ? 0.8 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          style={{ width: '100%', height: '100%' }}
        >
          <Face state={faceState} />
        </motion.div>
      </div>
      
      {/* Decors (e.g., Cherry, Star) */}
      {decor === 'cherry' && (
        <motion.div 
          animate={{ y: isSquished ? 15 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          style={{ position: 'absolute', top: '-10px', right: '40px', fontSize: '35px', pointerEvents: 'none', filter: 'drop-shadow(0 4px 4px rgba(0,0,0,0.15))' }}
        >
          🍒
        </motion.div>
      )}
      {decor === 'star' && (
        <motion.div 
          animate={{ y: isSquished ? 15 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          style={{ position: 'absolute', top: '15px', left: '15px', fontSize: '30px', pointerEvents: 'none', filter: 'drop-shadow(0 4px 4px rgba(0,0,0,0.15))' }}
        >
          ⭐
        </motion.div>
      )}

      {/* Ice Block Overlay */}
      <AnimatePresence>
        {globalMood === 'frozen' && (
          <motion.div
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2, filter: 'brightness(2)' }}
            style={{
              position: 'absolute', top: '-10%', left: '-10%', width: '120%', height: '120%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(173,216,230,0.6) 100%)',
              borderRadius: '30px', border: '4px solid rgba(255,255,255,0.8)',
              backdropFilter: 'blur(2px)', pointerEvents: 'none', zIndex: 20,
              boxShadow: 'inset 0 0 20px rgba(255,255,255,0.8), 0 10px 20px rgba(0,0,0,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            {/* Cracks based on taps */}
            {iceTaps > 3 && (
              <svg width="100%" height="100%" style={{ position: 'absolute' }}>
                <path d="M 20 20 L 50 40 L 40 70" stroke="white" strokeWidth="2" fill="none" opacity={iceTaps / 10} />
                {iceTaps > 6 && <path d="M 80 80 L 60 50 L 70 20" stroke="white" strokeWidth="2" fill="none" opacity={iceTaps / 10} />}
              </svg>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
