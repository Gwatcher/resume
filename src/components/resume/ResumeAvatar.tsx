import React from 'react';
import './ResumeAvatar.css';

const PALETTE = ['#1d39c4', '#0f766e', '#b03a2e', '#6d4fc2', '#2f6f4f', '#8a5a2b', '#31599d'];

function hashSeed(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i += 1) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface ResumeAvatarProps {
  seed: string;
  url?: string;
  size?: number;
  className?: string;
}

export default function ResumeAvatar({ seed, url, size = 76, className }: ResumeAvatarProps) {
  const cls = className ? `ra-avatar ${className}` : 'ra-avatar';

  if (url) {
    return <img className={cls} src={url} alt="头像" style={{ width: size, height: size }} />;
  }

  const random = mulberry32(hashSeed(seed || 'resume'));
  const color = PALETTE[Math.floor(random() * PALETTE.length)];
  const cells: React.ReactElement[] = [];
  for (let x = 0; x < 3; x += 1) {
    for (let y = 0; y < 5; y += 1) {
      if (random() > 0.45) {
        cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />);
        if (x < 2) {
          cells.push(<rect key={`${4 - x}-${y}`} x={4 - x} y={y} width={1} height={1} fill={color} />);
        }
      }
    }
  }

  return (
    <span className={cls} style={{ width: size, height: size }} role="img" aria-label="随机头像">
      <svg width="100%" height="100%" viewBox="0 0 5 5" shapeRendering="crispEdges">
        <rect width="5" height="5" fill="#eef0f4" />
        {cells}
      </svg>
    </span>
  );
}
