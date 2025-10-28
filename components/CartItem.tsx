
import React from 'react';
import { CartItem as CartItemType } from '../types';
import { useCart } from '../hooks/useCart';
import { Icon } from './Icon';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center py-4 border-b border-gray-200">
      <img src={item.images[0]} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
      <div className="flex-grow ml-4">
        <h3 className="font-bold text-brand-primary">{item.name}</h3>
        <p className="text-sm text-gray-500">Color: {item.selectedColor}</p>
        <p className="text-sm text-gray-500">Size: {item.selectedSize}</p>
        <p className="text-md font-semibold text-brand-secondary">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center space-x-4">
         <div className="flex items-center border border-gray-300 rounded-md">
            <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md transition"><Icon name="minus" className="w-4 h-4"/></button>
            <span className="w-10 text-center">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md transition"><Icon name="plus" className="w-4 h-4"/></button>
          </div>
        <p className="font-bold w-20 text-right">${(item.price * item.quantity).toFixed(2)}</p>
        <button onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)} className="text-gray-400 hover:text-red-500 transition">
          <Icon name="trash" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
