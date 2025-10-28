
import React from 'react';
import { View } from '../types';
import { useCart } from '../hooks/useCart';

interface CheckoutFormProps {
  setView: (view: View) => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ setView }) => {
  const { cartTotal, cartItems, clearCart } = useCart();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would process payment here.
    clearCart();
    setView('confirmation');
  };

  return (
    <div className="container mx-auto px-6 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-brand-primary">Checkout</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-brand-secondary">Shipping Information</h2>
            <div className="space-y-4">
              <input type="email" placeholder="Email Address" required className="w-full p-3 border rounded-md" />
              <input type="text" placeholder="Full Name" required className="w-full p-3 border rounded-md" />
              <input type="text" placeholder="Address" required className="w-full p-3 border rounded-md" />
              <div className="flex space-x-4">
                <input type="text" placeholder="City" required className="w-1/2 p-3 border rounded-md" />
                <input type="text" placeholder="ZIP Code" required className="w-1/2 p-3 border rounded-md" />
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-brand-secondary">Payment Details</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Card Number" required className="w-full p-3 border rounded-md" />
              <div className="flex space-x-4">
                <input type="text" placeholder="MM / YY" required className="w-1/2 p-3 border rounded-md" />
                <input type="text" placeholder="CVC" required className="w-1/2 p-3 border rounded-md" />
              </div>
            </div>
          </div>
          <button type="submit" className="w-full bg-brand-primary text-white font-bold py-4 rounded-lg hover:bg-black transition-colors duration-300 text-lg">
            Pay ${cartTotal.toFixed(2)}
          </button>
        </form>

        {/* Order Summary Section */}
        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-semibold mb-4 border-b pb-4">Your Order</h2>
          <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
            {cartItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex justify-between items-center">
                <div className="flex items-center">
                  <img src={item.images[0]} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4" />
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <div className="flex justify-between font-bold text-xl pt-2">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
