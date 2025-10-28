
import React, { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';
import { Icon } from './Icon';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <button onClick={onBack} className="flex items-center text-brand-secondary hover:text-brand-primary mb-6 transition-colors duration-300">
        <Icon name="arrow-left" className="w-5 h-5 mr-2" />
        Back to Products
      </button>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Gallery */}
          <div className="p-4">
            <div className="relative h-96 mb-4">
              <img src={selectedImage} alt={product.name} className="w-full h-full object-contain rounded-lg" />
            </div>
            <div className="flex space-x-2 justify-center">
              {product.images.map((img, index) => (
                <button key={index} onClick={() => setSelectedImage(img)} className={`w-20 h-20 border-2 rounded-lg overflow-hidden transition ${selectedImage === img ? 'border-brand-primary' : 'border-transparent'}`}>
                  <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="p-8 flex flex-col justify-center">
            <h1 className="text-4xl font-extrabold text-brand-primary mb-2">{product.name}</h1>
            <div className="flex justify-between items-baseline mb-4">
                <p className="text-gray-500 text-lg">{product.category}</p>
                <p className="text-sm text-gray-400">SKU: {product.sku}</p>
            </div>
            <p className="text-3xl font-bold text-brand-secondary mb-6">${product.price.toFixed(2)}</p>
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
            <p className="text-sm text-gray-500 mb-6">
              <strong>Country of Origin:</strong> {product.countryOfOrigin}
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                <select id="size" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-accent focus:border-brand-accent transition bg-white">
                  {product.sizes.map(size => <option key={size} value={size}>{size}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="color" className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                <select id="color" value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-accent focus:border-brand-accent transition bg-white">
                  {product.colors.map(color => <option key={color} value={color}>{color}</option>)}
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <label htmlFor="quantity" className="text-sm font-medium text-gray-700">Quantity</label>
              <div className="flex items-center border border-gray-300 rounded-md">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md transition"><Icon name="minus" className="w-4 h-4"/></button>
                <input type="number" id="quantity" value={quantity} readOnly className="w-12 text-center border-l border-r focus:outline-none" />
                <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md transition"><Icon name="plus" className="w-4 h-4"/></button>
              </div>
            </div>
            
            <button
              onClick={handleAddToCart}
              className={`w-full py-3 px-6 rounded-lg text-white font-semibold transition duration-300 ease-in-out transform hover:scale-105 ${isAdded ? 'bg-green-500' : 'bg-brand-primary hover:bg-black'}`}
            >
              {isAdded ? (
                <span className="flex items-center justify-center">
                  <Icon name="check-circle" className="w-6 h-6 mr-2" /> Added to Cart!
                </span>
               ) : (
                <span className="flex items-center justify-center">
                    <Icon name="cart" className="w-6 h-6 mr-2" /> Add to Cart
                </span>
               )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};