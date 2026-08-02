import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MolkangSVG, { type TextureType, type GlobalMood } from './components/MolkangSVG';
import Environment from './components/Environment';
import { BookOpen, Sparkles, Award, Star } from 'lucide-react';
import { type FaceState } from './components/Face';

const PASTEL_COLORS = ['#A0E8AF', '#FFB7B2', '#A2D2FF', '#FDFD96', '#CDB4DB'];
const RAINBOW_CHANCE = 0.005;
const MAX_INTIMACY = 5;

const INGREDIENTS = [
  { id: 'glue', name: '물풀', icon: '💧', color: '#A2D2FF', texture: 'jelly', btnBg: '#1a3a3a', textColor: '#ffffff' },
  { id: 'shaving_cream', name: '쉐이빙폼', icon: '☁️', color: '#FFB7B2', texture: 'cloud', btnBg: '#ff4d8b', textColor: '#ffffff' },
  { id: 'glitter', name: '글리터', icon: '✨', color: '#CDB4DB', texture: 'glitter', btnBg: '#b8a4ed', textColor: '#0a0a0a' },
  { id: 'sand', name: '모래', icon: '🏖️', color: '#DEB887', texture: 'sand', btnBg: '#e8b94a', textColor: '#0a0a0a' },
  { id: 'ice', name: '얼음', icon: '🧊', color: '#E0FFFF', texture: 'jelly', btnBg: '#ffb084', textColor: '#0a0a0a' }
];

const SECRETS = [
  { id: 'starry_night', name: '별이 빛나는 밤', color: '#CDB4DB', texture: 'glitter', decor: 'star' as const, hint: '포도 + 반짝 글리터 + 별 비즈' },
  { id: 'summer_beach', name: '여름 해변', color: '#A2D2FF', texture: 'sand', decor: 'none' as const, hint: '소다 + 모래 슬라임 + 없음' },
  { id: 'cherry_blossom', name: '벚꽃 구름', color: '#FFB7B2', texture: 'cloud', decor: 'cherry' as const, hint: '복숭아 + 구름 슬라임 + 체리' }
];

export default function App() {
  const [currentColor, setCurrentColor] = useState(PASTEL_COLORS[0]);
  const [currentTexture, setCurrentTexture] = useState<TextureType>('jelly');
  const [currentDecor, setCurrentDecor] = useState('none');
  
  const [isRainbow, setIsRainbow] = useState(false);
  const [secretJustFound, setSecretJustFound] = useState<string | null>(null);
  
  const [showCollection, setShowCollection] = useState(false);
  const [activeTab, setActiveTab] = useState<'my_slimes' | 'album'>('my_slimes');
  
  const [rainbowFoundCount, setRainbowFoundCount] = useState(0);
  const [discoveredSecrets, setDiscoveredSecrets] = useState<string[]>([]);
  
  // Intimacy / Growth System
  const [intimacy, setIntimacy] = useState(1);
  const [customFace, setCustomFace] = useState<FaceState | undefined>(undefined);
  const [showWelcome, setShowWelcome] = useState(false);
  const [flyingIngredient, setFlyingIngredient] = useState<{id: number, startX: number, startY: number, targetX: number, targetY: number, emoji: string} | null>(null);
  
  // Emotion & Event State
  const [globalMood, setGlobalMood] = useState<GlobalMood>('normal');
  const [, setConsecutiveIce] = useState(0);
  const [, setConsecutiveWater] = useState(0);
  
  const interactionTimerRef = useRef<number | null>(null);
  const molkangRef = useRef<HTMLDivElement>(null);

  const resetIdleTimer = () => {
    if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    interactionTimerRef.current = setTimeout(() => {
      setGlobalMood(prev => {
        if (prev === 'normal') return 'sulky';
        return prev;
      });
    }, 20000) as unknown as number;
  };

  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const savedRainbow = localStorage.getItem('molkangi-collection');
    if (savedRainbow) setRainbowFoundCount(parseInt(savedRainbow, 10));
    
    const savedSecrets = localStorage.getItem('molkangi-secrets');
    if (savedSecrets) setDiscoveredSecrets(JSON.parse(savedSecrets));

    const savedIntimacy = localStorage.getItem('molkangi-intimacy');
    if (savedIntimacy) setIntimacy(parseInt(savedIntimacy, 10));

    const lastVisit = localStorage.getItem('molkangi-lastVisit');
    const today = new Date().toDateString();
    
    if (lastVisit !== today) {
      // Welcome back reaction
      setShowWelcome(true);
      setCustomFace('heart');
      setTimeout(() => {
        setCustomFace(undefined);
        setShowWelcome(false);
      }, 3000);
      localStorage.setItem('molkangi-lastVisit', today);
    }
  }, []);

  const saveRainbow = (count: number) => {
    setRainbowFoundCount(count);
    localStorage.setItem('molkangi-collection', count.toString());
  };
  
  const saveSecret = (secretId: string) => {
    if (!discoveredSecrets.includes(secretId)) {
      const newSecrets = [...discoveredSecrets, secretId];
      setDiscoveredSecrets(newSecrets);
      localStorage.setItem('molkangi-secrets', JSON.stringify(newSecrets));
    }
  };

  const increaseIntimacy = () => {
    setIntimacy(prev => {
      const next = Math.min(prev + 1, MAX_INTIMACY);
      localStorage.setItem('molkangi-intimacy', next.toString());
      return next;
    });
  };

  const decreaseIntimacy = () => {
    setIntimacy(prev => {
      const next = Math.max(prev - 1, 1);
      localStorage.setItem('molkangi-intimacy', next.toString());
      return next;
    });
  };

  const generateNextMolkang = () => {
    const roll = Math.random();
    if (roll < RAINBOW_CHANCE) {
      setIsRainbow(true);
      setCurrentTexture('glitter');
      saveRainbow(rainbowFoundCount + 1);
    } else {
      setIsRainbow(false);
      setCurrentTexture('jelly');
      setCurrentDecor('none');
      const otherColors = PASTEL_COLORS.filter(c => c !== currentColor);
      setCurrentColor(otherColors[Math.floor(Math.random() * otherColors.length)]);
    }
  };

  const handleFeedIngredient = (e: React.MouseEvent<HTMLButtonElement>, ing: typeof INGREDIENTS[0]) => {
    resetIdleTimer();
    
    // Ignore if frozen
    if (globalMood === 'frozen') return;
    
    // If runaway, only accept sugar (glitter)
    if (globalMood === 'runaway') {
      if (ing.id !== 'glitter') return;
      setGlobalMood('normal');
      setConsecutiveWater(0);
      setCustomFace('super_happy');
      setTimeout(() => setCustomFace(undefined), 2000);
    }
    
    // If angry, only accept ice
    if (globalMood === 'angry') {
      if (ing.id === 'ice') {
        setGlobalMood('normal');
        setConsecutiveIce(0);
        setCustomFace('heart');
        setTimeout(() => setCustomFace(undefined), 2000);
      }
      return; // Do not process feeding visually if angry and given something else
    }

    if (globalMood === 'sulky') setGlobalMood('normal');

    const rect = e.currentTarget.getBoundingClientRect();
    
    // Calculate target position based on Molkang-i's actual position
    let targetX = window.innerWidth / 2 - 25;
    let targetY = window.innerHeight / 2 - 25;
    
    if (molkangRef.current) {
      const molkangRect = molkangRef.current.getBoundingClientRect();
      targetX = molkangRect.left + molkangRect.width / 2 - 25;
      targetY = molkangRect.top + molkangRect.height / 2 - 25; // Aim for the top/center of the slime
    }

    setFlyingIngredient({ 
      id: Date.now(), 
      startX: rect.left + rect.width / 2 - 25, 
      startY: rect.top, 
      targetX, 
      targetY, 
      emoji: ing.icon 
    });

    // Apply mixture after animation
    setTimeout(() => {
      setCurrentTexture(ing.texture as TextureType);
      setCurrentColor(ing.color);
      setIsRainbow(false);
      
      // Check if it's a secret recipe
      const foundSecret = SECRETS.find(s => s.color === ing.color && s.texture === ing.texture && s.decor === currentDecor);
      if (foundSecret) {
        setSecretJustFound(foundSecret.name);
        saveSecret(foundSecret.id);
      } else {
        setSecretJustFound(null);
      }
      
      // Face reaction
      setCustomFace(intimacy >= 3 ? 'heart' : 'super_happy');
      
      // Consecutive Overdose Logic
      if (ing.id === 'ice') {
        setConsecutiveIce(prev => {
          const next = prev + 1;
          if (next >= 3) setGlobalMood('frozen');
          return next;
        });
        setConsecutiveWater(0);
        decreaseIntimacy();
        setCustomFace('dizzy');
      } else if (ing.id === 'glue') {
        setConsecutiveWater(prev => {
          const next = prev + 1;
          if (next >= 3) setGlobalMood('runaway');
          return next;
        });
        setConsecutiveIce(0);
        if (Math.random() > 0.5) increaseIntimacy();
      } else {
        setConsecutiveIce(0);
        setConsecutiveWater(0);
        if (Math.random() > 0.5) increaseIntimacy();
      }

      setTimeout(() => setCustomFace(undefined), 1500);
    }, 600);
  };

  // Base scale calculation: starts at 1, maxes out at ~1.5
  const currentScale = 1 + ((intimacy - 1) * 0.125);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh', width: '100%', position: 'relative', overflow: 'hidden', touchAction: 'manipulation' }}>
      <Environment />

      {/* Header */}
      <header style={{ padding: '0 24px', height: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10, background: '#fffaf0' }}>
        <h1 style={{ 
          margin: 0, fontSize: '24px', color: '#0a0a0a', 
          fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: '-1px'
        }}>Molkang-i</h1>
        
        <button 
          onClick={() => setShowCollection(true)}
          style={{
            background: '#0a0a0a', border: 'none', borderRadius: '12px', padding: '12px 20px',
            display: 'flex', alignItems: 'center', gap: '8px', height: '44px',
            cursor: 'pointer', color: '#ffffff', fontWeight: '600', fontSize: '14px',
            transition: 'transform 0.1s'
          }}
          onPointerDown={(e) => (e.currentTarget.style.transform = 'scale(0.95)')}
          onPointerUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <BookOpen size={16} />
          Collection
        </button>
      </header>

      {/* Main Game Area */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 10, paddingBottom: '100px' }}>
        
        <AnimatePresence>
          {showWelcome && (
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              style={{ 
                position: 'absolute', top: '100px', background: '#FFF', padding: '10px 20px', 
                borderRadius: '20px', border: '3px solid #FF8DA1', color: '#FF8DA1', fontWeight: 'bold',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)', zIndex: 20
              }}
            >
              보고 싶었어! ❤️
            </motion.div>
          )}
        </AnimatePresence>

        {isRainbow && (
          <div style={{ 
            position: 'absolute', top: '80px', color: '#FF8DA1', fontWeight: 'bold', fontSize: '18px', 
            display: 'flex', alignItems: 'center', gap: '8px', background: '#FFF', 
            padding: '10px 20px', borderRadius: '20px', border: '3px solid #FFC4D0', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', zIndex: 20
          }}>
            <Sparkles size={20} /> 무지개 몰캉이 발견! <Sparkles size={20} />
          </div>
        )}
        
        {secretJustFound && (
          <div style={{ 
            position: 'absolute', top: '80px', color: '#A2D2FF', fontWeight: 'bold', fontSize: '18px', 
            display: 'flex', alignItems: 'center', gap: '8px', background: '#FFF', 
            padding: '10px 20px', borderRadius: '20px', border: '3px solid #A2D2FF', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', zIndex: 20
          }}>
            <Star size={20} fill="#FFD700" color="#FFD700"/> 시크릿 발견: {secretJustFound}! <Star size={20} fill="#FFD700" color="#FFD700"/>
          </div>
        )}

        {/* The Slime */}
        <motion.div 
          ref={molkangRef} 
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '300px', height: '300px' }}
          animate={{ x: globalMood === 'runaway' ? '120vw' : 0, rotate: globalMood === 'runaway' ? 720 : 0 }}
          transition={{ type: 'spring', stiffness: 40, damping: 15 }}
        >
          <MolkangSVG 
            color={isRainbow ? 'url(#rainbow-grad)' : currentColor} 
            texture={currentTexture}
            decor={currentDecor}
            scale={currentScale}
            customFace={customFace}
            globalMood={globalMood}
            onAngry={() => setGlobalMood('angry')}
            onIceBreak={() => {
              setGlobalMood('normal');
              setConsecutiveIce(0);
            }}
            onSquish={() => {
              resetIdleTimer();
              if (globalMood === 'sulky') setGlobalMood('normal');
              if (Math.random() > 0.8) increaseIntimacy();
              generateNextMolkang();
            }} 
          />
        </motion.div>

        {/* Flying Ingredient Animation */}
        <AnimatePresence>
          {flyingIngredient && (
            <motion.div
              key={flyingIngredient.id}
              initial={{ x: flyingIngredient.startX, y: flyingIngredient.startY, scale: 1, opacity: 1, rotate: 0 }}
              animate={{ 
                x: flyingIngredient.targetX, 
                y: [flyingIngredient.startY, flyingIngredient.startY - 150, flyingIngredient.targetY], // Parabolic arc
                scale: 0.5, 
                opacity: 0,
                rotate: 360 
              }}
              transition={{ 
                duration: 0.7, 
                x: { type: 'tween', ease: 'linear' }, // X moves at constant speed
                y: { type: 'tween', ease: 'easeInOut' }, // Y arcs up and down
                opacity: { delay: 0.5, duration: 0.2 } // Fade out at the very end
              }}
              onAnimationComplete={() => setFlyingIngredient(null)}
              style={{ position: 'absolute', left: 0, top: 0, fontSize: '50px', zIndex: 100, pointerEvents: 'none' }}
            >
              {flyingIngredient.emoji}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Ingredients Bar */}
      <footer style={{ 
        position: 'absolute', bottom: '24px', left: '0', right: '0',
        display: 'flex', justifyContent: 'center', gap: '10px', zIndex: 50,
        width: '100%', padding: '0 16px', boxSizing: 'border-box'
      }}>
        {INGREDIENTS.map(ing => (
          <button
            key={ing.id}
            onClick={(e) => handleFeedIngredient(e, ing)}
            style={{
              flex: 1, height: '76px', maxWidth: '72px', borderRadius: '20px', border: 'none',
              background: ing.btnBg, color: ing.textColor,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'transform 0.1s'
            }}
            onPointerDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.95)';
            }}
            onPointerUp={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <span style={{ fontSize: '24px', marginBottom: '4px' }}>{ing.icon}</span>
            <span style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '-0.3px', whiteSpace: 'nowrap' }}>{ing.name}</span>
          </button>
        ))}
      </footer>

      {/* Rainbow gradient def */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="rainbow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF9A9E" />
            <stop offset="50%" stopColor="#FECFEF" />
            <stop offset="100%" stopColor="#A2D2FF" />
          </linearGradient>
        </defs>
      </svg>

      {/* Collection Modal (Clay.com B2B Style) */}
      {showCollection && (
        <div style={{ 
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'rgba(255,250,240,0.8)', zIndex: 100, display: 'flex', 
          alignItems: 'center', justifyContent: 'center', padding: '24px',
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: '#f5f0e0',
            borderRadius: '24px',
            border: '1px solid #e5e5e5',
            width: '100%',
            maxWidth: '600px',
            height: '80%',
            maxHeight: '700px',
            display: 'flex', flexDirection: 'column',
            boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Close Button */}
            <button onClick={() => setShowCollection(false)} style={{
              position: 'absolute', top: '16px', right: '16px', zIndex: 10,
              background: '#0a0a0a', color: '#ffffff', border: 'none',
              borderRadius: '50%', width: '32px', height: '32px',
              fontSize: '16px', fontWeight: 'bold', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>✕</button>

            {/* Header Tabs */}
            <div style={{ display: 'flex', gap: '8px', padding: '32px 32px 0 32px' }}>
              <button 
                onClick={() => setActiveTab('my_slimes')}
                style={{ 
                  padding: '8px 16px', 
                  background: activeTab === 'my_slimes' ? '#ebe6d6' : 'transparent', 
                  borderRadius: '9999px', cursor: 'pointer', fontWeight: '600', 
                  color: activeTab === 'my_slimes' ? '#0a0a0a' : '#6a6a6a',
                  border: 'none', fontSize: '14px'
                }}>
                My Slimes
              </button>
              <button 
                onClick={() => setActiveTab('album')}
                style={{ 
                  padding: '8px 16px', 
                  background: activeTab === 'album' ? '#ebe6d6' : 'transparent', 
                  borderRadius: '9999px', cursor: 'pointer', fontWeight: '600', 
                  color: activeTab === 'album' ? '#0a0a0a' : '#6a6a6a',
                  border: 'none', fontSize: '14px'
                }}>
                Album
              </button>
            </div>

            <div style={{ padding: '32px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <h2 style={{ margin: '0 0 16px 0', color: '#0a0a0a', fontSize: '32px', letterSpacing: '-0.5px' }}>
                Collection
              </h2>
              
              {activeTab === 'my_slimes' ? (
                // Rainbow Section
                <div style={{ 
                  background: '#ffffff', borderRadius: '16px', padding: '32px', display: 'flex', 
                  flexDirection: 'column', alignItems: 'center', gap: '16px', 
                  border: '1px solid #e5e5e5'
                }}>
                  <div style={{ transform: 'scale(0.8)' }}>
                    <MolkangSVG color={rainbowFoundCount > 0 ? 'url(#rainbow-grad)' : '#E0E0E0'} texture={rainbowFoundCount > 0 ? 'glitter' : 'cloud'} />
                  </div>
                  <h3 style={{ margin: 0, color: '#0a0a0a', fontSize: '18px' }}>{rainbowFoundCount > 0 ? '무지개 몰캉이' : '미발견 몰캉이'}</h3>
                  <p style={{ margin: 0, color: '#6a6a6a', fontSize: '14px' }}>발견 횟수: {rainbowFoundCount}번</p>
                  {rainbowFoundCount > 0 && (
                    <div style={{ 
                      marginTop: '16px', padding: '8px 16px', background: '#e8b94a', borderRadius: '6px', 
                      color: '#0a0a0a', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', fontSize: '13px'
                    }}>
                      <Award size={16} /> 명예 수집가 배지
                    </div>
                  )}
                </div>
              ) : (
                // Album (Secrets) Section
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
                  {SECRETS.map(secret => {
                    const isFound = discoveredSecrets.includes(secret.id);
                    return (
                      <div key={secret.id} style={{ 
                        background: '#ffffff', borderRadius: '16px', padding: '24px 16px', 
                        display: 'flex', flexDirection: 'column', alignItems: 'center', 
                        border: '1px solid #e5e5e5', position: 'relative'
                      }}>
                        {/* 1/12 Tag (Mock logic) */}
                        <div style={{ 
                          position: 'absolute', top: '12px', left: '12px', background: '#faf5e8', 
                          padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', color: '#6a6a6a' 
                        }}>
                          {isFound ? '1/1' : '0/1'}
                        </div>
                        {isFound && (
                          <div style={{ position: 'absolute', top: '12px', right: '12px', color: '#ffb084' }}>
                            <Star size={16} fill="#ffb084" />
                          </div>
                        )}

                        <div style={{ transform: 'scale(0.55)', width: 100, height: 100, margin: '0' }}>
                          <MolkangSVG color={isFound ? secret.color : '#E0E0E0'} texture={isFound ? secret.texture as TextureType : 'cloud'} decor={isFound ? secret.decor : 'none'} />
                        </div>
                        
                        <h4 style={{ margin: '16px 0 8px 0', color: '#0a0a0a', fontSize: '16px', textAlign: 'center', fontWeight: '600' }}>
                          {isFound ? secret.name : '???'}
                        </h4>
                        
                        {!isFound && (
                          <p style={{ margin: 0, color: '#6a6a6a', fontSize: '13px', textAlign: 'center', lineHeight: '1.4' }}>
                            {secret.hint}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
