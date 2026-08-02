import { motion } from 'framer-motion';

export type FaceState = 'idle' | 'squished' | 'happy' | 'dizzy' | 'heart' | 'super_happy' | 'sulky' | 'angry' | 'frozen' | 'bloated';

interface FaceProps {
  state: FaceState;
}

export default function Face({ state }: FaceProps) {
  const getEyes = () => {
    switch (state) {
      case 'super_happy':
      case 'happy':
        return (
          <>
            <motion.path d="M 30 50 Q 35 40 40 50" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />
            <motion.path d="M 60 50 Q 65 40 70 50" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'heart':
        return (
          <>
            <motion.path d="M 35 55 A 5 5 0 0 1 25 55 A 5 5 0 0 1 35 45 A 5 5 0 0 1 45 55 Q 35 65 35 55 Z" fill="#FF4D6D" stroke="#FF4D6D" strokeWidth="1" />
            <motion.path d="M 65 55 A 5 5 0 0 1 55 55 A 5 5 0 0 1 65 45 A 5 5 0 0 1 75 55 Q 65 65 65 55 Z" fill="#FF4D6D" stroke="#FF4D6D" strokeWidth="1" />
          </>
        );
      case 'dizzy':
        return (
          <>
            <motion.path d="M 30 45 L 40 55 M 30 55 L 40 45" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />
            <motion.path d="M 60 45 L 70 55 M 60 55 L 70 45" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'sulky':
        return (
          <>
            <motion.circle cx="35" cy="55" r="4" fill="#4A4A4A" />
            <motion.circle cx="65" cy="55" r="4" fill="#4A4A4A" />
            <motion.path d="M 30 48 Q 35 52 40 48" fill="none" stroke="#4A4A4A" strokeWidth="2" strokeLinecap="round" />
            <motion.path d="M 60 48 Q 65 52 70 48" fill="none" stroke="#4A4A4A" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'angry':
        return (
          <>
            <motion.circle cx="35" cy="55" r="5" fill="#4A4A4A" />
            <motion.circle cx="65" cy="55" r="5" fill="#4A4A4A" />
            <motion.path d="M 25 45 L 45 53" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />
            <motion.path d="M 75 45 L 55 53" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'frozen':
        return (
          <>
            <motion.path d="M 30 50 L 40 50 M 35 45 L 35 55 M 32 47 L 38 53 M 32 53 L 38 47" fill="none" stroke="#4A4A4A" strokeWidth="2" strokeLinecap="round" />
            <motion.path d="M 60 50 L 70 50 M 65 45 L 65 55 M 62 47 L 68 53 M 62 53 L 68 47" fill="none" stroke="#4A4A4A" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'bloated':
        return (
          <>
            <motion.path d="M 30 50 Q 35 40 40 50" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />
            <motion.path d="M 60 50 Q 65 40 70 50" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'squished':
        return (
          <>
            <motion.ellipse cx="30" cy="55" rx="7" ry="2" fill="#4A4A4A" />
            <motion.ellipse cx="70" cy="55" rx="7" ry="2" fill="#4A4A4A" />
          </>
        );
      case 'idle':
      default:
        return (
          <>
            <motion.circle cx="35" cy="50" r="5" fill="#4A4A4A" />
            <motion.circle cx="65" cy="50" r="5" fill="#4A4A4A" />
            {/* Highlights */}
            <motion.circle cx="33" cy="48" r="1.5" fill="#FFF" />
            <motion.circle cx="63" cy="48" r="1.5" fill="#FFF" />
          </>
        );
    }
  };

  const getMouth = () => {
    switch (state) {
      case 'super_happy':
        return <motion.path d="M 40 60 Q 50 75 60 60 Z" fill="#FF9A9E" stroke="#4A4A4A" strokeWidth="2" strokeLinecap="round" />;
      case 'heart':
      case 'happy':
        return <motion.path d="M 45 60 Q 50 70 55 60" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />;
      case 'dizzy':
        return <motion.circle cx="50" cy="65" r="4" fill="none" stroke="#4A4A4A" strokeWidth="3" />;
      case 'sulky':
        return <motion.path d="M 45 65 Q 50 60 55 65" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />;
      case 'angry':
        return <motion.path d="M 42 68 Q 50 60 58 68" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />;
      case 'frozen':
        return <motion.path d="M 40 65 L 60 65 M 45 60 L 45 70 M 50 60 L 50 70 M 55 60 L 55 70" fill="none" stroke="#4A4A4A" strokeWidth="2" strokeLinecap="round" />;
      case 'bloated':
        return <motion.circle cx="50" cy="65" r="8" fill="#FF9A9E" stroke="#4A4A4A" strokeWidth="2" />;
      case 'squished':
        return <motion.path d="M 45 65 Q 50 60 55 65" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />;
      case 'idle':
      default:
        return <motion.path d="M 45 60 Q 50 65 55 60" fill="none" stroke="#4A4A4A" strokeWidth="3" strokeLinecap="round" />;
    }
  };

  return (
    <svg viewBox="0 0 100 100" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
      {getEyes()}
      {getMouth()}
      {/* Blush */}
      {(state === 'idle' || state === 'happy' || state === 'super_happy' || state === 'bloated') && (
        <>
          <motion.circle cx="25" cy="55" r="4" fill="#FF9A9E" opacity="0.6" />
          <motion.circle cx="75" cy="55" r="4" fill="#FF9A9E" opacity="0.6" />
        </>
      )}
    </svg>
  );
}
