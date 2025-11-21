import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Card = ({ children, className }) => {
  return (
    <div className={twMerge(clsx(
      "bg-card/60 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl", 
      className
    ))}>
      {children}
    </div>
  );
};