import { useState } from 'react';
import MolkangSVG, { type TextureType } from './MolkangSVG';

const COLORS = [
  { name: '복숭아', value: '#FFB7B2' },
  { name: '민트', value: '#A0E8AF' },
  { name: '소다', value: '#A2D2FF' },
  { name: '레몬', value: '#FDFD96' },
  { name: '포도', value: '#CDB4DB' }
];

const TEXTURES: { name: string, value: TextureType }[] = [
  { name: '투명 젤리', value: 'jelly' },
  { name: '구름 슬라임', value: 'cloud' },
  { name: '반짝 글리터', value: 'glitter' },
  { name: '모래 슬라임', value: 'sand' }
];

const DECORS = [
  { name: '없음', value: 'none' },
  { name: '체리', value: 'cherry' },
  { name: '별 비즈', value: 'star' }
];

interface MixingRoomProps {
  onClose: () => void;
  onApply: (custom: { color: string, texture: TextureType, decor: string }) => void;
}

export default function MixingRoom({ onClose, onApply }: MixingRoomProps) {
  const [color, setColor] = useState(COLORS[0].value);
  const [texture, setTexture] = useState<TextureType>('jelly');
  const [decor, setDecor] = useState('none');

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.3)', zIndex: 100, display: 'flex', 
      alignItems: 'center', justifyContent: 'center', padding: '20px',
      backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        background: '#FFF9F9',
        borderRadius: '30px',
        border: '6px solid #FFC4D0',
        width: '100%',
        maxWidth: '400px',
        padding: '25px',
        boxShadow: '0 15px 30px rgba(0,0,0,0.15)',
        position: 'relative'
      }}>
        {/* Close Button */}
        <button onClick={onClose} style={{
          position: 'absolute', top: '-15px', right: '-15px',
          background: '#FF8DA1', color: 'white', border: '4px solid white',
          borderRadius: '50%', width: '45px', height: '45px',
          fontSize: '24px', fontWeight: 'bold', cursor: 'pointer',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
        }}>✕</button>

        {/* Speech Bubble Header */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{
            display: 'inline-block', background: '#fff', padding: '10px 20px',
            borderRadius: '20px', border: '3px solid #FFC4D0', color: '#FF8DA1',
            fontWeight: '900', fontSize: '20px',
            position: 'relative', boxShadow: '0 4px 8px rgba(0,0,0,0.05)'
          }}>
            Craft & Decorate!
            {/* Speech bubble tail */}
            <div style={{
              position: 'absolute', bottom: '-8px', left: '50%', transform: 'translateX(-50%) rotate(45deg)',
              width: '12px', height: '12px', background: '#fff',
              borderRight: '3px solid #FFC4D0', borderBottom: '3px solid #FFC4D0'
            }} />
          </div>
        </div>

        {/* Preview Area (Wood Table styling from storyboard) */}
        <div style={{
          background: 'linear-gradient(to bottom, #FFF 0%, #FFF 60%, #DEB887 60%, #D2B48C 100%)',
          borderRadius: '20px', height: '220px', display: 'flex', 
          justifyContent: 'center', alignItems: 'center',
          boxShadow: 'inset 0 0 15px rgba(0,0,0,0.05)',
          marginBottom: '20px',
          border: '3px solid #FFE4E1'
        }}>
          <MolkangSVG color={color} texture={texture} decor={decor} />
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Color Palette */}
          <div style={{ background: '#fff', padding: '15px', borderRadius: '15px', border: '3px solid #F0F0F0' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px', fontWeight: 'bold' }}>Color Palettes</h4>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              {COLORS.map(c => (
                <button 
                  key={c.value} 
                  onClick={() => setColor(c.value)}
                  style={{
                    width: 45, height: 45, borderRadius: '15px', backgroundColor: c.value,
                    border: color === c.value ? '4px solid #FF8DA1' : '3px solid rgba(0,0,0,0.05)',
                    boxShadow: color === c.value ? '0 4px 10px rgba(255,141,161,0.4)' : 'none',
                    cursor: 'pointer', transition: 'all 0.2s'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Textures */}
          <div style={{ background: '#fff', padding: '15px', borderRadius: '15px', border: '3px solid #F0F0F0' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px', fontWeight: 'bold' }}>Textures</h4>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {TEXTURES.map(t => (
                <button 
                  key={t.value} 
                  onClick={() => setTexture(t.value)}
                  style={{
                    padding: '8px 12px', borderRadius: '20px',
                    background: texture === t.value ? '#A2D2FF' : '#F8F8F8',
                    color: texture === t.value ? '#FFF' : '#888',
                    border: texture === t.value ? '3px solid #82C2FF' : '3px solid #EEE',
                    boxShadow: texture === t.value ? '0 4px 10px rgba(162,210,255,0.4)' : 'none',
                    cursor: 'pointer', fontWeight: 'bold', fontSize: '13px'
                  }}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          {/* Decor */}
          <div style={{ background: '#fff', padding: '15px', borderRadius: '15px', border: '3px solid #F0F0F0' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px', fontWeight: 'bold' }}>Cute Toppings</h4>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              {DECORS.map(d => (
                <button 
                  key={d.value} 
                  onClick={() => setDecor(d.value)}
                  style={{
                    padding: '10px 20px', borderRadius: '15px',
                    background: decor === d.value ? '#FFD700' : '#F8F8F8',
                    color: decor === d.value ? '#FFF' : '#888',
                    border: decor === d.value ? '3px solid #E6C200' : '3px solid #EEE',
                    boxShadow: decor === d.value ? '0 4px 10px rgba(255,215,0,0.4)' : 'none',
                    cursor: 'pointer', fontWeight: 'bold'
                  }}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button 
          onClick={() => onApply({ color, texture, decor })}
          style={{
            width: '100%', padding: '18px', borderRadius: '25px', background: '#A0E8AF',
            color: '#FFF', fontSize: '20px', fontWeight: '900', border: '4px solid #85D896',
            boxShadow: '0 6px 0 #85D896, 0 10px 20px rgba(160,232,175,0.4)', 
            cursor: 'pointer', marginTop: '20px',
            transition: 'transform 0.1s', textTransform: 'uppercase'
          }}
          onPointerDown={(e) => (e.currentTarget.style.transform = 'translateY(4px)')}
          onPointerUp={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          Save
        </button>
      </div>
    </div>
  );
}
