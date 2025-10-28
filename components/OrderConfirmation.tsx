
import React from 'react';
import { View } from '../types';
import { Icon } from './Icon';

interface OrderConfirmationProps {
  setView: (view: View) => void;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ setView }) => {
  return (
    <div className="container mx-auto px-6 py-20 text-center flex flex-col items-center">
      <Icon name="check-circle" className="w-24 h-24 text-green-500 mb-6" />
      <h1 className="text-4xl font-extrabold text-brand-primary mb-4">Thank You For Your Order!</h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
        Your order has been placed successfully. You will receive an email confirmation shortly with your order details.
      </p>
      <button
        onClick={() => setView('home')}
        className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-black transition-colors duration-300 text-lg"
      >
        Continue Shopping
      </button>
    </div>
  );
};
