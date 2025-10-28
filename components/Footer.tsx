
import React from 'react';
import { Icon } from './Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-primary text-white mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h3 className="text-xl font-bold">SoleStride</h3>
            <p className="text-gray-400">© {new Date().getFullYear()} All Rights Reserved.</p>
          </div>
          <div className="flex flex-col items-center">
             <p className="mb-2 font-semibold">Connect with us</p>
             <div className="flex space-x-6">
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300">
                  <Icon name="instagram" className="w-8 h-8" />
                </a>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300">
                  <Icon name="whatsapp" className="w-8 h-8" />
                </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
