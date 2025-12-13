import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, matchPath, Navigate } from 'react-router-dom';
import { Navbar, Hero, Features, HowItWorks, Pricing, CTA, Footer } from './components/landing';
import { Dashboard } from './components/Dashboard';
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

<<<<<<< HEAD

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
=======
const AppRoutes: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

>>>>>>> 6005e04b37789473f2e49e6d152af9235e660492
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // --- Global State (Firebase Firestore) ---
  const [orders, setOrders] = useState<Order[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [activeTable, setActiveTable] = useState<string>('12'); // Default to 12
  const [isLoading, setIsLoading] = useState(true);

  // Compatibility adapter for legacy components using setView
  const setView = (view: string) => {
    switch (view) {
      case 'landing': navigate('/'); break;
      case 'dashboard': navigate('/dashboard'); break;
      case 'customer_menu': navigate('/menu/demo'); break; // Fallback to demo or active restaurant
      case 'login': navigate('/login'); break;
      case 'manager_login': navigate('/manager/login'); break;
      case 'manager_dashboard': navigate('/manager/dashboard'); break;
      case 'features': navigate('/features'); break;
      case 'how-it-works': navigate('/how-it-works'); break;
      case 'pricing': navigate('/pricing'); break;
      case 'about': navigate('/about'); break;
      case 'blogs': navigate('/blogs'); break;
      case 'contact': navigate('/contact'); break;
      default: navigate('/' + view);
    }
  };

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
<<<<<<< HEAD
      const managerAuth = sessionStorage.getItem('managerAuth');
      const managerRestaurantId = sessionStorage.getItem('managerRestaurantId');

      if (!currentUser && !managerAuth && !window.location.search.includes('mode=customer')) return;
=======
      // 1. Determine Identity (Manager vs Owner)
      const managerAuth = sessionStorage.getItem('managerAuth');
      const managerRestaurantId = sessionStorage.getItem('managerRestaurantId');

      // 2. Parse URL Params
      const params = new URLSearchParams(window.location.search);
      // matchPath is useful but we can also rely on the fact that if we are in /menu/:id, we want that ID.
      const customerMatch = matchPath('/menu/:restaurantId', location.pathname);
      const urlRestaurantId = params.get('restaurantId') || customerMatch?.params?.restaurantId;
      const urlTable = params.get('table');
>>>>>>> 6005e04b37789473f2e49e6d152af9235e660492

      let targetRestaurantId: string | null = null;
      let targetTable = '12';

<<<<<<< HEAD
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
=======
      // 3. Logic to determine which restaurant to load
      // If explicit URL param exists, it takes precedence (Visitor Mode)
      if (urlRestaurantId) {
        targetRestaurantId = urlRestaurantId;
        if (urlTable) targetTable = urlTable;
      }
      // Otherwise, if logged in as Owner, use Owner's Restaurant (Dashboard Mode)
      else if (currentUser) {
        let restaurant = await restaurantService.getRestaurant();
        if (!restaurant) {
          restaurant = await restaurantService.createRestaurant("My Restaurant");
>>>>>>> 6005e04b37789473f2e49e6d152af9235e660492
        }
        targetRestaurantId = restaurant.id;
      }
      // Otherwise, if Manager, use Manager's Restaurant
      else if (managerAuth && managerRestaurantId) {
        targetRestaurantId = managerRestaurantId;
      }

      // If we still don't have an ID and we are not on landing page, maybe default to demo?
      // But for now, just handle what we have.

<<<<<<< HEAD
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
=======
      if (!targetRestaurantId) {
        setRestaurantId(null);
>>>>>>> 6005e04b37789473f2e49e6d152af9235e660492
        setIsLoading(false);
        return;
      }

      // 4. Update State & Fetch Data
      // Always update if we haven't set it, OR if it changed.
      if (restaurantId !== targetRestaurantId || activeTable !== targetTable) {
        setRestaurantId(targetRestaurantId);
        setActiveTable(targetTable);

        try {
          setIsLoading(true);
          // Fetch Data
          const [items, initialOrders, initialCustomers] = await Promise.all([
            menuService.fetchMenuItems(targetRestaurantId),
            orderService.fetchOrders(targetRestaurantId),
            customerService.fetchCustomers(targetRestaurantId)
          ]);

          setMenuItems(items);
          setOrders(initialOrders);
          setCustomers(initialCustomers);

          // Find active order for table
          const existingOrder = initialOrders.find(o => o.table === targetTable && o.status !== 'completed');
          if (existingOrder) setActiveOrder(existingOrder);

          // 5. Subscribe to Real-time Orders (CRITICAL for KOT)
          // Unsubscribe previous listener if any? (React useEffect cleanup handles this if we return)
          // Actually, we are in an async function inside useEffect. We need to be careful about cleanup.
          // For simplicity, we will assume this effect re-runs when restaurantId changes, so we can just set up subscription.
          // Ideally, we should store unsubscribe function.
        } catch (error) {
          console.error("Failed to initialize data:", error);
        } finally {
          setIsLoading(false);
        }
      }
    }

    initData();
  }, [currentUser, location.pathname, restaurantId]);

  // Separate Effect for Subscription to handle Cleanup properly
  useEffect(() => {
    if (!restaurantId) return;

    const unsubscribe = orderService.subscribeToOrders(restaurantId, (updatedOrders) => {
      setOrders(updatedOrders);
      // Update active order if it belongs to current table
      const active = updatedOrders.find(o => o.table === activeTable && o.status !== 'completed');
      setActiveOrder(active || null);

      // Notification check
      if (updatedOrders.length > orders.length) {
        playNotificationSound();
      }
    });

    return () => unsubscribe();
  }, [restaurantId, activeTable]); // Re-subscribe if ID changes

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

<<<<<<< HEAD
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
=======
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const PublicLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      <Navbar
        scrolled={scrolled}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        scrollToSection={scrollToSection}
        currentUser={currentUser}
        setView={setView}
      />
      {children}
      <Footer />
    </div>
  );

  return (
    <Routes>
      {/* Landing Pages */}
      <Route path="/" element={
        <PublicLayout>
          <Hero setView={setView} currentUser={currentUser} />
          <Features />
          <HowItWorks />
          <Pricing scrollToSection={scrollToSection} />
          <CTA scrollToSection={scrollToSection} setView={setView} />
        </PublicLayout>
      } />

      <Route path="/features" element={<PublicLayout><FeaturesPage /></PublicLayout>} />
      <Route path="/how-it-works" element={<PublicLayout><HowItWorksPage /></PublicLayout>} />
      <Route path="/pricing" element={<PublicLayout><PricingPage /></PublicLayout>} />
      <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
      <Route path="/blogs" element={<PublicLayout><BlogsPage /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><ContactUsPage /></PublicLayout>} />

      {/* Auth Routes */}
      <Route path="/login" element={
        <Login onSuccess={() => navigate('/dashboard')} onBack={() => navigate('/')} />
      } />
      <Route path="/manager/login" element={
        <ManagerLogin onSuccess={() => navigate('/manager/dashboard')} onBack={() => navigate('/')} />
      } />

      {/* Dashboard Routes */}
      <Route path="/dashboard" element={
        currentUser ? (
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
            onSimulateScan={() => navigate('/menu/demo')}
            onDismissNotification={handleDismissNotification}
            restaurantId={restaurantId}
          />
        ) : (
          <Navigate to="/login" />
        )
      } />

      <Route path="/manager/dashboard" element={
        // Simplified manager protection check
        sessionStorage.getItem('managerAuth') ? (
          <ManagerDashboard
            onBack={() => navigate('/')}
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onDeleteOrder={handleDeleteOrder}
            onSimulateScan={() => navigate('/menu/demo')}
          />
        ) : (
          <Navigate to="/manager/login" />
        )
      } />

      {/* Customer App */}
      <Route path="/menu/:restaurantId" element={
>>>>>>> 6005e04b37789473f2e49e6d152af9235e660492
        <CustomerApp
          tableNumber={activeTable}
          restaurantId={restaurantId || ''}
          menuItems={menuItems}
          onPlaceOrder={handlePlaceOrder}
          activeOrder={activeOrder}
          onBack={() => navigate('/')}
        />
      } />

<<<<<<< HEAD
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
=======
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
>>>>>>> 6005e04b37789473f2e49e6d152af9235e660492
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
};

export default App;
