
import React from 'react';
import { useCart } from '../hooks/useCart';
import { CartItem } from './CartItem';
import { Icon } from './Icon';
import { View } from '../types';

interface CartProps {
  setView: (view: View) => void;
}

export const Cart: React.FC<CartProps> = ({ setView }) => {
  const { cartItems, cartTotal, cartCount } = useCart();

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <button
          onClick={() => setView('home')}
          className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-black transition-colors duration-300"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-4xl font-bold mb-8 text-brand-primary">Your Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          {cartItems.map((item, index) => (
            <CartItem key={`${item.id}-${item.selectedColor}-${item.selectedSize}-${index}`} item={item} />
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-28">
            <h2 className="text-2xl font-bold border-b pb-4 mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Subtotal ({cartCount} items)</span>
              <span className="font-semibold">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-gray-600">Shipping</span>
              <span className="font-semibold">FREE</span>
            </div>
            <div className="flex justify-between font-bold text-xl border-t pt-4 mt-4">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => setView('checkout')}
              className="w-full mt-6 bg-brand-primary text-white font-bold py-3 rounded-lg hover:bg-black transition-colors duration-300"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
