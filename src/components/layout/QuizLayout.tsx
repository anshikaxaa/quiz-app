import React from 'react';

interface QuizLayoutProps {
  children: React.ReactNode;
}

export const QuizLayout: React.FC<QuizLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden">
      <div 
        className="w-full max-w-[1920px] h-full max-h-[1080px] relative flex items-center justify-center"
        style={{ aspectRatio: '1920/1080' }}
      >
        {children}
        
        {/* Decorative elements - Speech bubble */}
        <div className="absolute bottom-12 left-12 z-10" aria-hidden="true">
          <div className="glass-effect rounded-3xl px-8 py-5 border-2 border-blue-300/50 shadow-xl">
            <p className="text-gray-800 font-handwriting text-2xl font-bold">Best of Luck!</p>
          </div>
          {/* Cat paw */}
          <div className="mt-6 ml-6">
            <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              {/* Main paw pad */}
              <ellipse cx="35" cy="50" rx="18" ry="12" fill="white" stroke="#FFB6C1" strokeWidth="2.5"/>
              {/* Top pads */}
              <ellipse cx="22" cy="35" rx="8" ry="8" fill="#FFB6C1"/>
              <ellipse cx="35" cy="30" rx="8" ry="8" fill="#FFB6C1"/>
              <ellipse cx="48" cy="35" rx="8" ry="8" fill="#FFB6C1"/>
              {/* Claws */}
              <circle cx="20" cy="32" r="1.5" fill="#FFB6C1"/>
              <circle cx="33" cy="27" r="1.5" fill="#FFB6C1"/>
              <circle cx="46" cy="32" r="1.5" fill="#FFB6C1"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

