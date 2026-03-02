import { useState } from 'react';
import { useI18n } from './context/I18nContext';
import { useCart } from './context/CartContext';
import toast from 'react-hot-toast';

const PRODUCTS = [
  { id: 1, name: 'Fresh Milk 1L', category: 'Dairy', price: 250, discount: 10, image: '🥛', stock: 50 },
  { id: 2, name: 'Yogurt', category: 'Dairy', price: 180, discount: 5, image: '🥣', stock: 35 },
  { id: 3, name: 'Whole Wheat Bread', category: 'Bakery', price: 350, discount: 0, image: '🍞', stock: 20 },
  { id: 4, name: 'Croissants', category: 'Bakery', price: 280, discount: 15, image: '🥐', stock: 15 },
  { id: 5, name: 'Red Apples', category: 'Fruits', price: 400, discount: 15, image: '🍎', stock: 40 },
  { id: 6, name: 'Tomatoes', category: 'Vegetables', price: 350, discount: 0, image: '🍅', stock: 30 },
  { id: 7, name: 'Chicken Breast', category: 'Meat', price: 850, discount: 10, image: '🍗', stock: 25 },
  { id: 8, name: 'Orange Juice', category: 'Drinks', price: 280, discount: 5, image: '🧡', stock: 45 },
  { id: 9, name: 'Potato Chips', category: 'Snacks', price: 180, discount: 10, image: '🥔', stock: 50 },
  { id: 10, name: 'Frozen Pizza', category: 'Frozen', price: 650, discount: 20, image: '🍕', stock: 18 },
];

const CATEGORIES = ['Dairy', 'Bakery', 'Fruits', 'Vegetables', 'Meat', 'Drinks', 'Snacks', 'Frozen'];

function App() {
  const { t } = useI18n();
  const { items, addToCart, removeFromCart, updateQuantity, totalItems, totalCost } = useCart();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
  const [showCart, setShowCart] = useState(false);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const filteredProducts = selectedCategory
    ? PRODUCTS.filter(p => p.category === selectedCategory)
    : PRODUCTS;

  const finalPrice = (price, discount) => (price * (1 - discount / 100)).toFixed(2);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(t('toast.added'));
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        {/* Header */}
        <header className="backdrop-blur-md bg-white/40 dark:bg-slate-800/40 border-b border-white/30 dark:border-slate-600/30 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-500">
              🛍️ Smart Mini Market
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowCart(!showCart)}
                className="relative p-2 rounded-lg backdrop-blur-sm bg-white/30 dark:bg-slate-900/30 border border-white/30 dark:border-slate-600/30 hover:bg-white/50"
              >
                🛒
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg backdrop-blur-sm bg-white/30 dark:bg-slate-900/30 border border-white/30 dark:border-slate-600/30 hover:bg-white/50"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          {/* Hero Section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-500 mb-2">
              {t('home.title')}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              {t('home.subtitle')}
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">{t('categories.title')}</h2>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-lg backdrop-blur-sm border transition ${
                  selectedCategory === null
                    ? 'bg-green-500/80 text-white border-green-400/50'
                    : 'bg-white/30 dark:bg-slate-900/30 border-white/30 dark:border-slate-600/30 hover:bg-white/50'
                }`}
              >
                {t('categories.allcats')}
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg backdrop-blur-sm border transition ${
                    selectedCategory === cat
                      ? 'bg-green-500/80 text-white border-green-400/50'
                      : 'bg-white/30 dark:bg-slate-900/30 border-white/30 dark:border-slate-600/30 hover:bg-white/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="rounded-xl backdrop-blur-md bg-white/40 dark:bg-slate-800/40 p-4 shadow-lg ring-1 ring-white/20 dark:ring-slate-700/20 border border-white/30 dark:border-slate-600/30 hover:shadow-xl hover:ring-white/40 transition"
              >
                {/* Image */}
                <div className="text-6xl text-center mb-4">{product.image}</div>

                {/* Name */}
                <h3 className="font-bold text-slate-800 dark:text-white mb-2">{product.name}</h3>

                {/* Category */}
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{product.category}</p>

                {/* Price Section */}
                <div className="mb-4">
                  {product.discount > 0 ? (
                    <>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-slate-500 dark:text-slate-400 line-through">
                          {product.price.toFixed(2)} сом
                        </span>
                        <span className="px-2 py-1 bg-red-500/30 text-red-600 dark:text-red-400 text-xs rounded font-bold">
                          -{product.discount}%
                        </span>
                      </div>
                      <p className="text-xl font-bold text-green-600 dark:text-green-400">
                        {finalPrice(product.price, product.discount)} сом
                      </p>
                    </>
                  ) : (
                    <p className="text-xl font-bold text-slate-800 dark:text-white">
                      {product.price.toFixed(2)} сом
                    </p>
                  )}
                </div>

                {/* Stock */}
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                  {t('products.stock')}: {product.stock}
                </p>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full py-2 rounded-lg bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold transition transform hover:-translate-y-0.5"
                >
                  {t('card.add_to_cart')}
                </button>
              </div>
            ))}
          </div>
        </main>

        {/* Cart Sidebar */}
        <div className={`fixed top-0 right-0 h-full w-full md:w-96 backdrop-blur-md bg-white/95 dark:bg-slate-900/95 shadow-2xl transform transition-transform duration-300 z-50 ${showCart ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full">
            {/* Cart Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">🛒 {t('cart.title')}</h2>
              <button
                onClick={() => setShowCart(false)}
                className="text-2xl text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xl text-slate-500 dark:text-slate-400">{t('cart.empty')}</p>
                  <p className="text-6xl mt-4">🛍️</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(item => {
                    const itemFinalPrice = item.price * (1 - item.discount / 100);
                    return (
                      <div key={item.id} className="rounded-xl backdrop-blur-md bg-white/40 dark:bg-slate-800/40 p-4 shadow-lg border border-white/30 dark:border-slate-600/30">
                        <div className="flex gap-3">
                          <div className="text-4xl">{item.image}</div>
                          <div className="flex-1">
                            <h3 className="font-bold text-slate-800 dark:text-white">{item.name}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{item.category}</p>
                            <div className="mt-2">
                              {item.discount > 0 ? (
                                <>
                                  <span className="text-xs text-slate-500 line-through mr-2">
                                    {item.price.toFixed(2)} сом
                                  </span>
                                  <span className="text-sm font-bold text-green-600 dark:text-green-400">
                                    {itemFinalPrice.toFixed(2)} сом
                                  </span>
                                </>
                              ) : (
                                <span className="text-sm font-bold text-slate-800 dark:text-white">
                                  {item.price.toFixed(2)} сом
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 flex items-center justify-center font-bold"
                            >
                              −
                            </button>
                            <span className="w-12 text-center font-bold text-slate-800 dark:text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 flex items-center justify-center font-bold"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => {
                              removeFromCart(item.id);
                              toast.success(t('toast.removed'));
                            }}
                            className="px-3 py-1 rounded-lg bg-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-500/30 text-sm font-semibold"
                          >
                            {t('cart.remove')}
                          </button>
                        </div>
                        <div className="mt-2 text-right">
                          <span className="text-sm text-slate-600 dark:text-slate-300">
                            {t('cart.subtotal')}: <span className="font-bold">{(itemFinalPrice * item.quantity).toFixed(2)} сом</span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cart Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-lg">
                    <span className="text-slate-600 dark:text-slate-300">Товаров:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{totalItems}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-slate-800 dark:text-white">{t('cart.total')}</span>
                    <span className="text-green-600 dark:text-green-400">{totalCost.toFixed(2)} сом</span>
                  </div>
                </div>
                <button className="w-full py-3 rounded-lg bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-lg transition transform hover:-translate-y-0.5">
                  {t('cart.checkout')}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Cart Backdrop */}
        {showCart && (
          <div
            onClick={() => setShowCart(false)}
            className="fixed inset-0 bg-black/50 z-40"
          />
        )}

        {/* Footer */}
        <footer className="mt-16 border-t border-white/30 dark:border-slate-600/30 backdrop-blur-sm bg-white/20 dark:bg-slate-800/20">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center text-slate-600 dark:text-slate-400">
            <p>© 2026 Smart Mini Market. All rights reserved.</p>
            <p className="text-sm mt-2">💚 Built with React + Tailwind CSS</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

