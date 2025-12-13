import React, { useState, useEffect } from 'react';
// Removed unused lucide-react imports
import { Navbar, Hero, Features, HowItWorks, Pricing, CTA, Footer } from './components/landing';
import { Dashboard } from './components/Dashboard';
// Removed unused MobileMenu import
import { CustomerApp } from './components/CustomerApp';
import { ManagerDashboard } from './components/ManagerDashboard';
import { ManagerLogin } from './components/ManagerLogin';
import AboutPage from './components/pages/AboutPage';
import BlogsPage from './components/pages/BlogsPage';
import ContactUsPage from './components/pages/ContactUsPage';
import FeaturesPage from './components/pages/FeaturesPage';
import HowItWorksPage from './components/pages/HowItWorksPage';
import PricingPage from './components/pages/PricingPage';
import { MenuItem, Order, Customer, Notification } from './components/types';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Login } from './components/Login';
import { menuService } from './services/menuService';
import { orderService } from './services/orderService';
import { customerService } from './services/customerService';
import { restaurantService } from './services/restaurantService';


type ViewState = 'landing' | 'dashboard' | 'customer_menu' | 'login' | 'manager_dashboard' | 'manager_login' | 'features' | 'how-it-works' | 'pricing' | 'about' | 'blogs' | 'contact';

import { Routes, Route, useNavigate, useLocation, Outlet, Navigate } from 'react-router-dom';

const Layout: React.FC<{
  navProps: any;
}> = ({ navProps }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      <Navbar {...navProps} />
      <Outlet />
      <Footer />
    </div>
  );
};

const RequireManagerAuth = ({ children }: { children: React.ReactElement }) => {
  const isManagerAuth = sessionStorage.getItem('managerAuth');
  if (!isManagerAuth) {
    return <Navigate to="/manager-login" replace />;
  }
  return children;
};

const AppContent: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // --- Global State (Firebase Firestore) ---
  const [orders, setOrders] = useState<Order[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [activeTable, setActiveTable] = useState<string>('12'); // Default to 12 or from URL
  const [isLoading, setIsLoading] = useState(true);

  // Helper for sound notification
  const playNotificationSound = () => {
    try {
      const sound = new Audio("https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3");
      sound.volume = 0.5;
      sound.play().catch(e => console.error("Sound play failed", e));
    } catch (e) {
      console.error("Audio error", e);
    }
  };

  // setView Shim for backward compatibility
  const setView = (view: ViewState) => {
    switch (view) {
      case 'landing': navigate('/'); break;
      case 'login': navigate('/login'); break;
      case 'manager_login': navigate('/manager-login'); break;
      case 'dashboard': navigate('/dashboard'); break;
      case 'manager_dashboard': navigate('/manager-dashboard'); break;
      case 'customer_menu': navigate('/menu'); break;
      case 'features': navigate('/features'); break;
      case 'how-it-works': navigate('/how-it-works'); break;
      case 'pricing': navigate('/pricing'); break;
      case 'about': navigate('/about'); break;
      case 'blogs': navigate('/blogs'); break;
      case 'contact': navigate('/contact'); break;
      default: navigate('/'); break;
    }
  };

  const scrollToSection = (id: string) => {
    // If not on home page, navigate home first then scroll?
    // For simplicity, navigate to home hash
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      // Timeout to allow navigation
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  // Initialize Data
  useEffect(() => {
    async function initData() {
      const managerAuth = sessionStorage.getItem('managerAuth');
      const managerRestaurantId = sessionStorage.getItem('managerRestaurantId');

      if (!currentUser && !managerAuth && !window.location.search.includes('mode=customer')) return;

      try {
        setIsLoading(true);
        let targetRestaurantId: string | null = null;

        const params = new URLSearchParams(window.location.search);
        const urlMode = params.get('mode');
        const urlRestaurantId = params.get('restaurantId');
        const urlTable = params.get('table');

        if (urlMode === 'customer' && urlRestaurantId) {
          targetRestaurantId = urlRestaurantId;
          setRestaurantId(urlRestaurantId);
          // navigate('/menu'); // Don't auto-nav here, let router handle or User click
          if (urlTable) setActiveTable(urlTable);
        }
        else if (currentUser) {
          let restaurant = await restaurantService.getRestaurant();
          if (!restaurant) {
            restaurant = await restaurantService.createRestaurant("My Restaurant");
          }
          targetRestaurantId = restaurant.id;
          setRestaurantId(targetRestaurantId);
        } else if (managerAuth && managerRestaurantId) {
          targetRestaurantId = managerRestaurantId;
          setRestaurantId(targetRestaurantId);
        }

        if (!targetRestaurantId) return;

        const [items, initialOrders, initialCustomers] = await Promise.all([
          menuService.fetchMenuItems(targetRestaurantId),
          orderService.fetchOrders(targetRestaurantId),
          customerService.fetchCustomers(targetRestaurantId)
        ]);

        setMenuItems(items);
        setOrders(initialOrders);
        setCustomers(initialCustomers);

        const existingOrder = initialOrders.find(o => o.table === 'Table 12' && o.status !== 'completed');
        if (existingOrder) setActiveOrder(existingOrder);

        orderService.subscribeToOrders(targetRestaurantId, (updatedOrders) => {
          setOrders(updatedOrders);
          const active = updatedOrders.find(o => o.table === 'Table 12' && o.status !== 'completed');
          setActiveOrder(active || null);
          if (updatedOrders.length > orders.length) {
            playNotificationSound();
          }
        });

      } catch (error) {
        console.error("Failed to initialize data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    initData();
  }, [currentUser]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Backend Actions ---
  const handlePlaceOrder = async (items: { item: MenuItem; count: number }[], total: number) => {
    if (!restaurantId) {
      alert("Restaurant ID missing, cannot place order.");
      return;
    }

    try {
      const orderItems = items.map(i => ({
        name: i.item.name,
        count: i.count,
        price: i.item.price
      }));

      const newOrder = await orderService.createOrder(restaurantId, {
        table: activeTable,
        items: orderItems,
        total,
        status: 'pending'
      });

      setActiveOrder({
        ...newOrder,
        items: items.map(i => `${i.count}x ${i.item.name}`),
        status: 'pending'
      } as any);

    } catch (e) {
      console.error("Failed to place order", e);
      alert("Failed to place order. Please try again.");
    }
  };

  const handleUpdateOrderStatus = async (id: string, status: Order['status']) => {
    if (!restaurantId) return;
    try {
      await orderService.updateOrderStatus(id, status);
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    } catch (e) {
      console.error("Failed to update status", e);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!restaurantId) return;
    if (confirm('Are you sure you want to remove this order?')) {
      try {
        await orderService.deleteOrder(id);
        setOrders(prev => prev.filter(o => o.id !== id));
      } catch (e) {
        console.error("Failed to delete order", e);
      }
    }
  };

  const handleUpdateMenuItem = async (item: MenuItem) => {
    if (!restaurantId) return;
    try {
      if (item.id) {
        await menuService.updateMenuItem(item);
      } else {
        await menuService.addMenuItem(item, restaurantId);
      }
      const updatedItems = await menuService.fetchMenuItems(restaurantId);
      setMenuItems(updatedItems);
    } catch (e) {
      console.error("Failed to update menu item", e);
      alert("Failed to save menu item: " + (e as Error).message);
    }
  };

  const handleDeleteMenuItem = async (id: string) => {
    if (!restaurantId) return;
    try {
      await menuService.deleteMenuItem(id);
      const updatedItems = await menuService.fetchMenuItems(restaurantId);
      setMenuItems(updatedItems);
    } catch (e) {
      console.error("Failed to delete item", e);
      alert("Failed to delete item: " + (e as Error).message);
    }
  };

  const handleDismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const navProps = {
    scrolled,
    isMenuOpen,
    setIsMenuOpen,
    scrollToSection,
    setView, // shimmed
    currentUser
  };

  return (
    <Routes>
      {/* Standalone Routes */}
      <Route path="/login" element={<Login onSuccess={() => navigate('/dashboard')} onBack={() => navigate('/')} />} />
      <Route path="/manager-login" element={<ManagerLogin onSuccess={() => navigate('/manager-dashboard')} onBack={() => navigate('/')} />} />

      <Route path="/dashboard" element={
        <Dashboard
          onBack={() => navigate('/')}
          orders={orders}
          menuItems={menuItems}
          customers={customers}
          notifications={notifications}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onDeleteOrder={handleDeleteOrder}
          onUpdateMenuItem={handleUpdateMenuItem}
          onDeleteMenuItem={handleDeleteMenuItem}
          onSimulateScan={() => navigate('/menu')}
          onDismissNotification={handleDismissNotification}
          restaurantId={restaurantId}
        />
      } />

      <Route path="/manager-dashboard" element={
        <RequireManagerAuth>
          <ManagerDashboard
            onBack={() => navigate('/')}
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onDeleteOrder={handleDeleteOrder}
            onSimulateScan={() => navigate('/menu')}
          />
        </RequireManagerAuth>
      } />

      <Route path="/menu" element={
        <CustomerApp
          tableNumber={activeTable}
          restaurantId={restaurantId || ''}
          menuItems={menuItems}
          onPlaceOrder={handlePlaceOrder}
          activeOrder={activeOrder}
          onBack={() => navigate('/')}
        />
      } />

      {/* Layout Routes */}
      <Route element={<Layout navProps={navProps} />}>
        <Route path="/" element={
          <>
            <Hero setView={setView} currentUser={currentUser} />
            <Features />
            <HowItWorks />
            <Pricing scrollToSection={scrollToSection} />
            <CTA scrollToSection={scrollToSection} setView={setView} />
          </>
        } />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
