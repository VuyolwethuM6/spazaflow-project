import React from 'react';

interface BottomNavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
  onLogout: () => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  currentScreen,
  onScreenChange,
  onLogout
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'products', label: 'Products', icon: '📦' },
    { id: 'pos', label: 'Sell', icon: '🛒' }
  ];

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm">
      <div className="bg-white border-t border-slate-200 flex">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onScreenChange(item.id)}
            className={`flex-1 py-3 px-2 text-center transition-colors ${
              currentScreen === item.id
                ? 'text-emerald-600'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <div className="text-xl mb-1">{item.icon}</div>
            <div className="text-xs font-medium">{item.label}</div>
          </button>
        ))}
        
        <button
          onClick={onLogout}
          className="flex-1 py-3 px-2 text-center text-slate-500 hover:text-slate-700 transition-colors"
          title="Sign Out"
        >
          <div className="text-xl mb-1">🚪</div>
          <div className="text-xs font-medium">Logout</div>
        </button>
      </div>
    </div>
  );
};