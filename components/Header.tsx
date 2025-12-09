import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-4 flex justify-center items-center z-10 relative opacity-50">
      <h1 className="text-xs tracking-[0.4em] font-medium text-white uppercase">
        VibeWeather
      </h1>
    </header>
  );
};