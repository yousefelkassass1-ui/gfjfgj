import React from 'react';

interface SprintOLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon' | 'dark' | 'light';
  className?: string;
  logoUrl?: string;
  altText?: string;
}

export const SprintOLogo: React.FC<SprintOLogoProps> = ({
  size = 'md',
  className = '',
  logoUrl,
  altText = 'SprintO CoWorking Space'
}) => {
  const heightClasses = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-12',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24'
  };

  const currentLogo = logoUrl || './sprinto-exact-logo.png';

  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={currentLogo}
        alt={altText}
        className={`${heightClasses[size]} w-auto object-contain drop-shadow-xs transition-transform duration-200 hover:scale-102`}
        onError={(e) => {
          // Fallback to official default logo if custom URL fails to load
          const target = e.target as HTMLImageElement;
          if (!target.src.includes('sprinto-exact-logo.png')) {
            target.src = './sprinto-exact-logo.png';
          }
        }}
      />
    </div>
  );
};




