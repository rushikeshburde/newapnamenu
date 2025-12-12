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

const AppContent: React.FC = () => {
  const { currentUser } = useAuth();
  const [view, setView] = useState<ViewState>('landing');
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

  // Initialize Data
  useEffect(() => {
    async function initData() {
      // Check for Owner Login (Firebase) OR Manager Login (Session)
      const managerAuth = sessionStorage.getItem('managerAuth');
      const managerRestaurantId = sessionStorage.getItem('managerRestaurantId');

      if (!currentUser && !managerAuth) return;

      try {
        setIsLoading(true);
        let targetRestaurantId: string | null = null;

        // 1. Determine Restaurant ID

        // CHECK URL PARAMS FIRST
        const params = new URLSearchParams(window.location.search);
        const urlMode = params.get('mode');
        const urlRestaurantId = params.get('restaurantId');
        const urlTable = params.get('table');

        if (urlMode === 'customer' && urlRestaurantId) {
          targetRestaurantId = urlRestaurantId;
          setRestaurantId(urlRestaurantId);
          setView('customer_menu');
          if (urlTable) setActiveTable(urlTable);
        }
        else if (currentUser) {
          // Owner Flow
          let restaurant = await restaurantService.getRestaurant();
          if (!restaurant) {
            restaurant = await restaurantService.createRestaurant("My Restaurant");
          }
          targetRestaurantId = restaurant.id;
          setRestaurantId(targetRestaurantId); // Ensure state is set
        } else if (managerAuth && managerRestaurantId) {
          // Manager Flow
          targetRestaurantId = managerRestaurantId;
          setRestaurantId(targetRestaurantId); // Ensure state is set
        }

        if (!targetRestaurantId) return;

        // 2. Fetch Data
        const [items, initialOrders, initialCustomers] = await Promise.all([
          menuService.fetchMenuItems(targetRestaurantId),
          orderService.fetchOrders(targetRestaurantId),
          customerService.fetchCustomers(targetRestaurantId)
        ]);

        setMenuItems(items);
        setOrders(initialOrders);
        setCustomers(initialCustomers);

        // Find active order for demo table 'Table 12'
        const existingOrder = initialOrders.find(o => o.table === 'Table 12' && o.status !== 'completed');
        if (existingOrder) setActiveOrder(existingOrder);

        // 3. Subscribe to Real-time Orders
        orderService.subscribeToOrders(targetRestaurantId, (updatedOrders) => {
          setOrders(updatedOrders);
          const active = updatedOrders.find(o => o.table === 'Table 12' && o.status !== 'completed');
          setActiveOrder(active || null);
          // Simple notification check - if length increased (rough heuristic)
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
      // Create structured items for Firestore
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

      // Update local state immediately for feedback
      setActiveOrder({
        ...newOrder,
        items: items.map(i => `${i.count}x ${i.item.name}`), // Local display format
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
      // Local update for immediate UI response (subscription will also update)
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
      // Refresh from database to get latest data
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
      // Refresh from database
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

  // --- Render Routing ---
  if (view === 'login') {
    return (
      <Login
        onSuccess={() => setView('dashboard')}
        onBack={() => setView('landing')}
      />
    );
  }

  if (view === 'manager_login') {
    return (
      <ManagerLogin
        onSuccess={() => setView('manager_dashboard')}
        onBack={() => setView('landing')}
      />
    );
  }

  if (view === 'manager_dashboard') {
    // Check if manager is authenticated
    const isManagerAuth = sessionStorage.getItem('managerAuth');
    if (!isManagerAuth) {
      // Redirect to manager login if not authenticated
      setView('manager_login');
      return null;
    }

    return (
      <ManagerDashboard
        onBack={() => setView('landing')}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onDeleteOrder={handleDeleteOrder}
        onSimulateScan={() => setView('customer_menu')}
      />
    );
  }

  if (view === 'dashboard') {
    return (
      <Dashboard
        onBack={() => setView('landing')}
        orders={orders}
        menuItems={menuItems}
        customers={customers}
        notifications={notifications}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onDeleteOrder={handleDeleteOrder}
        onUpdateMenuItem={handleUpdateMenuItem}
        onDeleteMenuItem={handleDeleteMenuItem}
        onSimulateScan={() => setView('customer_menu')}
        onDismissNotification={handleDismissNotification}
        restaurantId={restaurantId}
      />
    );
  }

  if (view === 'customer_menu') {
    return (
      <CustomerApp
        tableNumber={activeTable}
        restaurantId={restaurantId || ''}
        menuItems={menuItems}
        onPlaceOrder={handlePlaceOrder}
        activeOrder={activeOrder}
        onBack={() => setView('landing')}
      />
    );
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      {/* Navigation */}
      <Navbar
        scrolled={scrolled}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        scrollToSection={scrollToSection}
        setView={setView}
        currentUser={currentUser}
      />

      {view === 'landing' && (
        <>
          <Hero setView={setView} currentUser={currentUser} />
          <Features />
          <HowItWorks />
          <Pricing scrollToSection={scrollToSection} />
          <CTA scrollToSection={scrollToSection} setView={setView} />
        </>
      )}

      {view === 'features' && <FeaturesPage />}
      {view === 'how-it-works' && <HowItWorksPage />}
      {view === 'pricing' && <PricingPage />}
      {view === 'about' && <AboutPage />}
      {view === 'blogs' && <BlogsPage />}
      {view === 'contact' && <ContactUsPage />}

      {/* Footer */}
      <Footer />
    </div>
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
