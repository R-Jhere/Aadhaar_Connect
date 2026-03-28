import React from 'react';

export default function Skeleton({ className = '', variant = 'rectangular' }) {
  const baseClass = 'animate-pulse bg-surface-container-highest';
  
  const variants = {
    rectangular: 'rounded-2xl',
    circular: 'rounded-full',
    text: 'rounded-md',
  };

  return (
    <div className={`${baseClass} ${variants[variant] || variants.rectangular} ${className}`} />
  );
}
