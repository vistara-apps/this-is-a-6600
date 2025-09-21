import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Menu, X, Users, Calendar, MessageSquare, MapPin, CreditCard } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import Button from './Button';

const Header = ({ variant = 'default' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { state } = useAppContext();
  
  const isSticky = variant === 'sticky';
  
  const navigation = [
    { name: 'Dashboard', href: '#dashboard', icon: Users },
    { name: 'Members', href: '#members', icon: Users },
    { name: 'Events', href: '#events', icon: Calendar },
    { name: 'Communication', href: '#communication', icon: MessageSquare },
    { name: 'Bookings', href: '#bookings', icon: MapPin },
    { name: 'Payments', href: '#payments', icon: CreditCard },
  ];
  
  return (
    <header className={`bg-surface border-b border-gray-200 ${isSticky ? 'sticky top-0 z-50' : ''}`}>
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">ClubConnect</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-1 text-muted hover:text-foreground transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </a>
              );
            })}
          </nav>
          
          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <ConnectButton />
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-muted hover:text-foreground hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-2 px-4 py-2 text-muted hover:text-foreground hover:bg-gray-50 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;