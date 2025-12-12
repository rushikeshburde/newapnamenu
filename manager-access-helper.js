// Manager Dashboard Access Helper
// Add this to your browser console to access the Manager Dashboard

// Method 1: Using React DevTools
// 1. Open React DevTools
// 2. Find the AppContent component
// 3. Right-click and "Store as global variable" (e.g., $r)
// 4. Run: $r.props.children.props.setView('manager_dashboard')

// Method 2: Add a temporary button in your code
// In App.tsx, add this button temporarily in the landing page:
/*
<button
  onClick={() => setView('manager_dashboard')}
  className="fixed bottom-4 right-4 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg z-50"
>
  Manager Portal (Dev)
</button>
*/

// Method 3: URL Parameter (requires implementation)
// You can add URL-based routing by checking window.location.search on mount
// Example implementation in App.tsx:

/*
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('view') === 'manager') {
    setView('manager_dashboard');
  }
}, []);
*/

// Then access via: http://localhost:5173/?view=manager
