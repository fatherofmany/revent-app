import React, { useState, useEffect, useRef } from 'react';

const ReventWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    type: 'customer'
  });

  const heroRef = useRef(null);
  const statsRef = useRef(null);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'products', 'how-it-works', 'sustainability', 'testimonials'];
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Sample data
  const products = [
    {
      id: 1,
      name: "Essentials Gift Box",
      price: 3500,
      originalPrice: 4500,
      items: ["2 Upcycled Clothing Items", "Artisan Chocolates", "Eco-friendly Packaging", "Personalized Note"],
      image: "data:image/svg+xml,%3Csvg width='300' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23FCE4EC'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='16' fill='%23E91E63' text-anchor='middle' dy='.3em'%3EEssentials Box%3C/text%3E%3C/svg%3E",
      popular: false
    },
    {
      id: 2,
      name: "Premium Gift Box",
      price: 5000,
      originalPrice: 7000,
      items: ["3 Upcycled Clothing Items", "Premium Chocolates", "Lifestyle Accessory", "Luxury Packaging", "Gift Card"],
      image: "data:image/svg+xml,%3Csvg width='300' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23E1F5FE'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='16' fill='%232196F3' text-anchor='middle' dy='.3em'%3EPremium Box%3C/text%3E%3C/svg%3E",
      popular: true
    },
    {
      id: 3,
      name: "Luxury Gift Box",
      price: 8000,
      originalPrice: 10000,
      items: ["4 Upcycled Clothing Items", "Gourmet Treats", "2 Lifestyle Items", "Premium Packaging", "Personal Stylist Note", "Free Shipping"],
      image: "data:image/svg+xml,%3Csvg width='300' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23F3E5F5'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='16' fill='%239C27B0' text-anchor='middle' dy='.3em'%3ELuxury Box%3C/text%3E%3C/svg%3E",
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "Adunni Okafor",
      role: "Lagos Fashion Enthusiast",
      content: "Revent transformed my birthday gifting completely! The upcycled pieces were stunning and the recipient loved the sustainable story behind each item.",
      rating: 5
    },
    {
      name: "Kemi Adelaja",
      role: "Corporate Partner",
      content: "Instead of discarding our excess inventory, Revent helped us create beautiful gift boxes. It's profitable and environmentally responsible.",
      rating: 5
    },
    {
      name: "Tunde Bakare",
      role: "Gift Recipient",
      content: "I received a Revent box for my anniversary. Every piece felt unique and the quality exceeded expectations. This is the future of gifting!",
      rating: 5
    }
  ];

  const stats = [
    { number: "2,500+", label: "Items Upcycled", icon: "♻️" },
    { number: "1,200+", label: "Happy Customers", icon: "😊" },
    { number: "85%", label: "Waste Reduction", icon: "🌱" },
    { number: "50+", label: "Partner Brands", icon: "🤝" }
  ];

  // Functions
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert(`Thank you ${formData.name}! We'll contact you within 24 hours.`);
    setFormData({ name: '', email: '', phone: '', message: '', type: 'customer' });
    setShowContactModal(false);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    const total = getTotalPrice();
    const items = cartItems.map(item => `${item.name} (x${item.quantity})`).join(', ');
    
    // Simulate payment processing
    alert(`Checkout initiated for ₦${total.toLocaleString()}\n\nItems: ${items}\n\nRedirecting to payment gateway...`);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          line-height: 1.6;
          color: #1a1a1a;
          overflow-x: hidden;
        }

        .gradient-primary {
          background: linear-gradient(135deg, #E91E63 0%, #9C27B0 100%);
        }

        .gradient-secondary {
          background: linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%);
        }

        .gradient-text {
          background: linear-gradient(135deg, #E91E63 0%, #9C27B0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }

        .hero-animation {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-hover:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 25px 50px rgba(233, 30, 99, 0.2);
        }

        .btn-primary {
          background: linear-gradient(135deg, #E91E63 0%, #9C27B0 100%);
          color: white;
          padding: 14px 32px;
          border-radius: 50px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(233, 30, 99, 0.4);
        }

        .btn-secondary {
          background: white;
          color: #E91E63;
          padding: 14px 32px;
          border-radius: 50px;
          border: 2px solid #E91E63;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }

        .btn-secondary:hover {
          background: #E91E63;
          color: white;
          transform: translateY(-2px);
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .section-padding {
          padding: 100px 0;
        }

        @media (max-width: 768px) {
          .section-padding {
            padding: 60px 0;
          }
        }

       .revent-logo {
  width: 200px;
  height: 80px;
  background: url("data:image/svg+xml,%3Csvg width='200' height='80' viewBox='0 0 200 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='pinkGrad' x1='0%25' y1='0%25' x2='100%25' y2='50%25'%3E%3Cstop offset='0%25' stop-color='%23E91E63'/%3E%3Cstop offset='50%25' stop-color='%23FF1493'/%3E%3Cstop offset='100%25' stop-color='%23C2185B'/%3E%3C/linearGradient%3E%3CradialGradient id='heartGrad' cx='50%25' cy='50%25' r='50%25'%3E%3Cstop offset='0%25' stop-color='%23FF69B4'/%3E%3Cstop offset='100%25' stop-color='%23E91E63'/%3E%3C/radialGradient%3E%3C/defs%3E%3C!-- Heart shape base --%3E%3Cpath d='M25 35c-2-8 4-15 12-15s14 7 12 15c-1 4-12 20-12 20s-11-16-12-20z' fill='url(%23heartGrad)' opacity='0.8'/%3E%3C!-- Decorative swirl elements --%3E%3Cpath d='M15 25c3-3 8-2 10 1 2 3 0 7-3 8-2 1-5 0-6-2-1-2 0-4 2-5' fill='url(%23pinkGrad)' opacity='0.6'/%3E%3Cpath d='M45 20c-2-4-7-3-9 0-2 3-1 6 1 7 2 1 5 0 6-2 1-2 0-4-1-5' fill='url(%23pinkGrad)' opacity='0.6'/%3E%3C!-- Sparkle stars --%3E%3Cpolygon points='60,15 62,20 67,20 63,23 65,28 60,25 55,28 57,23 53,20 58,20' fill='%23FFB6C1'/%3E%3Cpolygon points='150,25 151,27 153,27 152,28 152,30 150,29 148,30 149,28 147,27 149,27' fill='%23FFB6C1'/%3E%3C!-- Main ReVent text --%3E%3Ctext x='75' y='35' font-family='Brush Script MT, cursive' font-size='24' font-weight='bold' fill='url(%23pinkGrad)'%3EReVent%3C/text%3E%3C!-- Subtitle --%3E%3Ctext x='75' y='50' font-family='Arial, sans-serif' font-size='10' fill='%23C2185B' font-style='italic'%3EFull of Surprises%3C/text%3E%3C!-- Decorative swoosh --%3E%3Cpath d='M75 55c20-5 40 0 50 8-15-3-35-2-50-8z' fill='url(%23pinkGrad)' opacity='0.5'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
  display: inline-block;
  cursor: pointer;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.revent-logo:hover {
  transform: scale(1.05);
  opacity: 0.9;
}
        .mobile-menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.5);
          z-index: 998;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .mobile-menu-overlay.active {
          opacity: 1;
          visibility: visible;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          right: 0;
          width: 300px;
          height: 100vh;
          background: white;
          z-index: 999;
          padding: 2rem;
          transform: translateX(100%);
          transition: transform 0.3s ease;
        }

        .mobile-menu.active {
          transform: translateX(0);
        }

        .cart-sidebar {
          position: fixed;
          top: 0;
          right: 0;
          width: 400px;
          height: 100vh;
          background: white;
          z-index: 1000;
          padding: 2rem;
          transform: translateX(100%);
          transition: transform 0.3s ease;
          box-shadow: -5px 0 20px rgba(0, 0, 0, 0.1);
          overflow-y: auto;
        }

        .cart-sidebar.active {
          transform: translateX(0);
        }

        @media (max-width: 640px) {
          .cart-sidebar {
            width: 100vw;
          }
        }

        .testimonial-slider {
          position: relative;
          overflow: hidden;
          height: 200px;
        }

        .testimonial-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          opacity: 0;
          transform: translateX(50px);
          transition: all 0.5s ease;
        }

        .testimonial-slide.active {
          opacity: 1;
          transform: translateX(0);
        }

        .parallax-bg {
          background-attachment: fixed;
          background-position: center;
          background-repeat: no-repeat;
          background-size: cover;
        }
      `}</style>

      {/* Mobile Menu Overlay */}
      <div 
        className={`mobile-menu-overlay ${isMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Header */}
      <header className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              className="revent-logo cursor-pointer"
              onClick={() => scrollToSection('home')}
            />

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Products', 'How It Works', 'Sustainability', 'Testimonials'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className={`font-medium transition-colors duration-300 ${
                    activeSection === item.toLowerCase().replace(' ', '-')
                      ? 'text-pink-600'
                      : 'text-gray-700 hover:text-pink-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Cart & CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-700 hover:text-pink-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h8a2 2 0 002-2v-8m-8 4h4" />
                </svg>
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setShowContactModal(true)}
                className="btn-primary"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden p-2 text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <div className="flex justify-between items-center mb-8">
          <div className="revent-logo" style={{transform: 'scale(0.8)'}} />
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-6">
          {['Home', 'About', 'Products', 'How It Works', 'Sustainability', 'Testimonials'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
              className="block text-lg font-medium text-gray-700 hover:text-pink-600 transition-colors w-full text-left"
            >
              {item}
            </button>
          ))}
          
          <div className="pt-6 border-t">
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center space-x-2 text-gray-700 hover:text-pink-600 mb-4"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h8a2 2 0 002-2v-8m-8 4h4" />
              </svg>
              <span>Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
            </button>
            
            <button 
              onClick={() => {
                setShowContactModal(true);
                setIsMenuOpen(false);
              }}
              className="btn-primary w-full"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${isCartOpen ? 'active' : ''}`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Shopping Cart</h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h8a2 2 0 002-2v-8m-8 4h4" />
            </svg>
            <p className="text-gray-500">Your cart is empty</p>
            <button
              onClick={() => {
                setIsCartOpen(false);
                scrollToSection('products');
              }}
              className="btn-primary mt-4"
            >
              Shop Now
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{item.name}</h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-pink-600 font-semibold">₦{item.price.toLocaleString()}</span>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center border rounded-full hover:bg-gray-200"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center border rounded-full hover:bg-gray-200"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-2xl font-bold gradient-text">₦{getTotalPrice().toLocaleString()}</span>
              </div>
              
              <button
                onClick={handleCheckout}
                className="btn-primary w-full"
              >
                Proceed to Checkout
              </button>
              
              <p className="text-sm text-gray-500 mt-2 text-center">
                Secure payment with 14-day return policy
              </p>
            </div>
          </>
        )}
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Get Started</h2>
              <button
                onClick={() => setShowContactModal(false)}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">I am a:</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="type"
                      value="customer"
                      checked={formData.type === 'customer'}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="mr-2"
                    />
                    Customer
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="type"
                      value="partner"
                      checked={formData.type === 'partner'}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="mr-2"
                    />
                    Potential Partner
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {formData.type === 'customer' ? 'Tell us about your gifting needs' : 'Tell us about your business'}
                </label>
                <textarea
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-600"
                  placeholder={formData.type === 'customer' ? 'Describe your gifting occasion, preferences, budget, etc.' : 'Tell us about your excess inventory, sustainability goals, etc.'}
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
              >
                {formData.type === 'customer' ? 'Send My Request' : 'Explore Partnership'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-90" />
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-white/10 rounded-full blur-xl hero-animation" />
          <div className="absolute top-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-2xl hero-animation" style={{animationDelay: '2s'}} />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-white/10 rounded-full blur-xl hero-animation" style={{animationDelay: '4s'}} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              Gifting, Reimagined
              <span className="block text-4xl sm:text-5xl lg:text-6xl font-light opacity-90 mt-4">
                Full of Surprises
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Transform excess inventory into beautiful, sustainable gift boxes. 
              We turn waste into wonder, creating unique gifting experiences that delight recipients and protect our planet.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => scrollToSection('products')}
                className="btn-secondary text-lg px-8 py-4"
              >
                Shop Gift Boxes
              </button>
              <button 
                onClick={() => setShowContactModal(true)}
                className="btn-primary text-lg px-8 py-4"
              >
                Partner With Us
              </button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold mb-1">{stat.number}</div>
                  <div className="text-sm opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-8">
                <span className="gradient-text">Redefining</span> the Art of Gifting
              </h2>
              
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  At Revent, we believe every gift should tell a story of creativity, sustainability, and thoughtfulness. 
                  We partner with businesses to transform their excess inventory into carefully curated gift boxes that surprise and delight.
                </p>
                
                <p>
                  Our mission goes beyond just gifting – we're building a circular economy where nothing goes to waste, 
                  and every item finds its perfect home through our innovative upcycling process.
                </p>
                
                <p>
                  From clothing to accessories, gourmet treats to lifestyle products, each Revent box is a treasure trove 
                  of high-quality items that have been given a second chance to bring joy.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                <div className="bg-white rounded-lg p-6 flex-1 min-w-[200px] shadow-sm">
                  <div className="text-pink-600 text-2xl mb-2">🌱</div>
                  <h3 className="font-semibold mb-2">Sustainable</h3>
                  <p className="text-sm text-gray-600">Reducing waste and environmental impact</p>
                </div>
                
                <div className="bg-white rounded-lg p-6 flex-1 min-w-[200px] shadow-sm">
                  <div className="text-pink-600 text-2xl mb-2">✨</div>
                  <h3 className="font-semibold mb-2">Unique</h3>
                  <p className="text-sm text-gray-600">Every box is different and special</p>
                </div>
                
                <div className="bg-white rounded-lg p-6 flex-1 min-w-[200px] shadow-sm">
                  <div className="text-pink-600 text-2xl mb-2">💝</div>
                  <h3 className="font-semibold mb-2">Thoughtful</h3>
                  <p className="text-sm text-gray-600">Carefully curated with love</p>
                </div>
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Partner Discovery</h3>
                      <p className="text-gray-600 text-sm">We identify businesses with quality excess inventory</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Curation Magic</h3>
                      <p className="text-gray-600 text-sm">Our team expertly curates items into themed gift boxes</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Beautiful Packaging</h3>
                      <p className="text-gray-600 text-sm">Each box is beautifully packaged with eco-friendly materials</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Joyful Delivery</h3>
                      <p className="text-gray-600 text-sm">Recipients receive their surprise box with delight</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Gift Collections</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each collection is thoughtfully curated to create memorable gifting experiences. 
              Prices shown reflect the incredible value compared to retail.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover relative">
                {product.popular && (
                  <div className="absolute top-4 left-4 bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium z-10">
                    Most Popular
                  </div>
                )}
                
                <div className="aspect-w-16 aspect-h-10 bg-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-2xl font-bold gradient-text">₦{product.price.toLocaleString()}</span>
                    <span className="text-lg text-gray-500 line-through">₦{product.originalPrice.toLocaleString()}</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  </div>

                  <div className="space-y-2 mb-6">
                    <p className="font-medium text-gray-700">What's included:</p>
                    <ul className="space-y-1">
                      {product.items.map((item, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="btn-primary w-full"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Can't find exactly what you're looking for? We create custom gift boxes too!
            </p>
            <button 
              onClick={() => setShowContactModal(true)}
              className="btn-secondary"
            >
              Request Custom Box
            </button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              How <span className="gradient-text">Revent</span> Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From excess inventory to extraordinary gifts - here's how we create magic
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">Source Quality Items</h3>
              <p className="text-gray-600">
                We partner with brands to rescue high-quality excess inventory that would otherwise go to waste.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">Curate with Care</h3>
              <p className="text-gray-600">
                Our team carefully selects and combines items to create themed collections that tell a cohesive story.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">Package Beautifully</h3>
              <p className="text-gray-600">
                Each box is thoughtfully packaged using eco-friendly materials, creating an unforgettable unboxing experience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                4
              </div>
              <h3 className="text-xl font-semibold mb-4">Deliver Joy</h3>
              <p className="text-gray-600">
                Recipients discover unique, high-quality items while knowing they're contributing to a sustainable future.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12 mt-16 shadow-xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">
                  For <span className="gradient-text">Business Partners</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-4 h-4 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold">Turn waste into revenue</h4>
                      <p className="text-gray-600 text-sm">Convert excess inventory into profitable gift boxes instead of disposal costs</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-4 h-4 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold">Boost brand reputation</h4>
                      <p className="text-gray-600 text-sm">Showcase your commitment to sustainability and social responsibility</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-4 h-4 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold">Reach new customers</h4>
                      <p className="text-gray-600 text-sm">Introduce your brand to gift recipients who may become loyal customers</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-6">
                  For <span className="gradient-text">Customers</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold">Incredible value</h4>
                      <p className="text-gray-600 text-sm">Get premium products at 50-70% below retail prices</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold">Unique discoveries</h4>
                      <p className="text-gray-600 text-sm">Receive carefully curated items you wouldn't find elsewhere</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold">Feel-good gifting</h4>
                      <p className="text-gray-600 text-sm">Make an environmental impact while giving meaningful gifts</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section id="sustainability" className="section-padding bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Impact</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every Revent box purchased contributes to a more sustainable future. Here's the impact we're making together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg card-hover">
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">
                  Building a <span className="gradient-text">Circular Economy</span>
                </h3>
                
                <div className="space-y-6 text-gray-600">
                  <p className="text-lg">
                    The fashion and retail industries produce billions of dollars worth of excess inventory annually. 
                    Traditional solutions often involve destruction or landfill disposal, contributing to environmental degradation.
                  </p>
                  
                  <p>
                    Revent intercepts this waste stream, transforming it into valuable gift experiences. By giving products a second life, 
                    we reduce the need for new production, conserve resources, and minimize environmental impact.
                  </p>
                  
                  <p>
                    Our approach creates value for all stakeholders: businesses recover costs from excess inventory, 
                    customers receive premium products at great prices, and the environment benefits from reduced waste.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">85%</div>
                    <div className="text-sm text-green-700">Waste Reduction</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">12 tons</div>
                    <div className="text-sm text-blue-700">CO₂ Saved</div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6">
                  <h4 className="font-bold text-lg mb-3">Environmental Benefits</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      Reduced textile waste in landfills
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      Lower carbon emissions from production
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      Conservation of water and energy
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      Decreased packaging waste
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-6">
                  <h4 className="font-bold text-lg mb-3">Social Impact</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      Supporting sustainable business practices
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      Creating awareness about circular economy
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      Promoting conscious consumption
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      Building community around sustainability
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              What People Say About <span className="gradient-text">Revent</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from customers and partners who've experienced the magic of sustainable gifting
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="testimonial-slider">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`testimonial-slide ${index === currentTestimonial ? 'active' : ''}`}
                >
                  <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    
                    <blockquote className="text-lg text-gray-700 mb-6 italic">
                      "{testimonial.content}"
                    </blockquote>
                    
                    <div>
                      <div className="font-semibold text-lg">{testimonial.name}</div>
                      <div className="text-gray-500">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonial Navigation */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-pink-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Ready to Transform Gifting?
            </h2>
            <p className="text-xl mb-12 opacity-90">
              Join the Revent community and be part of the sustainable gifting revolution. 
              Whether you're looking for the perfect gift or want to partner with us, we're here to help.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => scrollToSection('products')}
                className="btn-secondary text-lg px-8 py-4"
              >
                Shop Now
              </button>
              <button 
                onClick={() => setShowContactModal(true)}
                className="glass-effect text-white border-white hover:bg-white hover:text-pink-600 text-lg px-8 py-4 rounded-full font-semibold transition-all duration-300"
              >
                Become a Partner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="revent-logo mb-6" style={{filter: 'brightness(0) invert(1)'}} />
              <p className="text-gray-300 mb-6 text-lg">
                Transforming excess inventory into extraordinary gifts. 
                Building a sustainable future, one box at a time.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.347-.09.375-.293 1.199-.332 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('products')} className="text-gray-300 hover:text-white transition-colors">Gift Boxes</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="text-gray-300 hover:text-white transition-colors">How It Works</button></li>
                <li><button onClick={() => scrollToSection('sustainability')} className="text-gray-300 hover:text-white transition-colors">Sustainability</button></li>
                <li><button onClick={() => setShowContactModal(true)} className="text-gray-300 hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-300 mb-4 md:mb-0">
                © 2024 Revent. All rights reserved. Made with 💚 for a sustainable future.
              </p>
              <div className="flex items-center space-x-4">
                <span className="text-gray-400">🌍 Carbon Neutral Shipping</span>
                <span className="text-gray-400">♻️ 100% Recyclable Packaging</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ReventWebsite;