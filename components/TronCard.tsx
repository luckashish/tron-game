import React from 'react';

interface TronCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  borderColor?: 'cyan' | 'pink' | 'green';
}

const TronCard: React.FC<TronCardProps> = ({ children, title, className = '', borderColor = 'cyan' }) => {
  const borderClasses = {
    cyan: 'border-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)]',
    pink: 'border-neon-pink shadow-[0_0_15px_rgba(188,19,254,0.3)]',
    green: 'border-neon-green shadow-[0_0_15px_rgba(10,255,10,0.3)]',
  };

  const textClasses = {
    cyan: 'text-neon-cyan',
    pink: 'text-neon-pink',
    green: 'text-neon-green',
  };

  return (
    <div className={`bg-neon-surface border ${borderClasses[borderColor]} backdrop-blur-sm rounded-lg p-6 ${className}`}>
      {title && (
        <h3 className={`text-xl font-bold mb-4 uppercase tracking-widest ${textClasses[borderColor]} border-b border-gray-700 pb-2`}>
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};

export default TronCard;