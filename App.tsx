
import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductList } from './components/ProductList';
import { ProductDetail } from './components/ProductDetail';
import { Cart } from './components/Cart';
import { CheckoutForm } from './components/CheckoutForm';
import { OrderConfirmation } from './components/OrderConfirmation';
import { View, Product } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
  };

  const handleBackToHome = () => {
    setSelectedProduct(null);
    setView('home');
  };

  const renderContent = () => {
    switch (view) {
      case 'product':
        return selectedProduct && <ProductDetail product={selectedProduct} onBack={handleBackToHome} />;
      case 'cart':
        return <Cart setView={setView} />;
      case 'checkout':
        return <CheckoutForm setView={setView} />;
      case 'confirmation':
        return <OrderConfirmation setView={setView} />;
      case 'home':
      default:
        return <ProductList onSelectProduct={handleSelectProduct} />;
    }
  };

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen font-sans">
        <Header setView={setView} />
        <main className="flex-grow">
          {renderContent()}
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;
