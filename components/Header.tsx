
import React from 'react';
import { useCart } from '../hooks/useCart';
import { Icon } from './Icon';
import { View } from '../types';

interface HeaderProps {
  setView: (view: View) => void;
}

export const Header: React.FC<HeaderProps> = ({ setView }) => {
  const { cartCount } = useCart();

  return (
    <header className="bg-brand-primary shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div 
          className="text-2xl font-bold text-white cursor-pointer"
          onClick={() => setView('home')}
        >
          Sole<span className="text-brand-accent">Stride</span>
        </div>
        <nav className="flex items-center space-x-8">
          <button onClick={() => setView('home')} className="text-gray-300 hover:text-white transition-colors duration-300">Home</button>
          <div className="relative">
            <button onClick={() => setView('cart')} className="text-gray-300 hover:text-white transition-colors duration-300">
              <Icon name="cart" className="w-7 h-7" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-brand-accent text-brand-primary text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
