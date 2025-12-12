import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'nav';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-lg transition-all duration-200 focus-visible-ring';
  
  const variantStyles = {
    primary: 'glass-button hover:glass-button-selected px-6 py-3 text-gray-800 font-medium',
    secondary: 'glass-effect hover:bg-white/80 px-6 py-3 text-gray-800 font-medium',
    nav: 'glass-button hover:glass-button-selected w-10 h-10 flex items-center justify-center text-gray-700',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

