import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Users, Calendar, MessageSquare, MapPin, CreditCard, Settings, BarChart3 } from 'lucide-react';

const Sidebar = ({ variant = 'collapsible' }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const navigation = [
    { name: 'Dashboard', icon: BarChart3, href: '#dashboard' },
    { name: 'Members', icon: Users, href: '#members' },
    { name: 'Events', icon: Calendar, href: '#events' },
    { name: 'Communication', icon: MessageSquare, href: '#communication' },
    { name: 'Bookings', icon: MapPin, href: '#bookings' },
    { name: 'Payments', icon: CreditCard, href: '#payments' },
    { name: 'Settings', icon: Settings, href: '#settings' },
  ];
  
  const isFixed = variant === 'fixed';
  const width = isCollapsed ? 'w-16' : 'w-64';
  
  return (
    <aside className={`bg-surface border-r border-gray-200 ${width} ${isFixed ? 'fixed left-0 top-16 bottom-0' : ''} transition-all duration-200 ease-out`}>
      <div className="flex flex-col h-full">
        {/* Toggle button */}
        {variant === 'collapsible' && (
          <div className="p-4 border-b border-gray-200">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-full flex items-center justify-center p-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
          </div>
        )}
        
        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="flex items-center space-x-3 px-3 py-2 rounded-md text-muted hover:text-foreground hover:bg-gray-100 transition-colors"
                    title={isCollapsed ? item.name : ''}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && <span>{item.name}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;