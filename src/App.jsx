import React, { useEffect, useState } from 'react';
import { AppProvider, useAppContext } from './contexts/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MemberManagement from './components/MemberManagement';
import EventManagement from './components/EventManagement';
import CommunicationHub from './components/CommunicationHub';
import FacilityBooking from './components/FacilityBooking';
import PaymentManagement from './components/PaymentManagement';

function AppContent() {
  const { dispatch } = useAppContext();
  const [activeSection, setActiveSection] = useState('dashboard');
  
  // Initialize sample data
  useEffect(() => {
    // Sample club data
    const sampleClub = {
      clubId: 1,
      name: 'Riverside Sports Club',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Sample members
    const sampleMembers = [
      {
        memberId: 1,
        clubId: 1,
        userId: 1,
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@email.com',
        phone: '(555) 123-4567',
        joinDate: '2024-01-15T00:00:00.000Z',
        membershipStatus: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        memberId: 2,
        clubId: 1,
        userId: 2,
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@email.com',
        phone: '(555) 234-5678',
        joinDate: '2024-02-20T00:00:00.000Z',
        membershipStatus: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        memberId: 3,
        clubId: 1,
        userId: 3,
        firstName: 'Mike',
        lastName: 'Wilson',
        email: 'mike.wilson@email.com',
        phone: '(555) 345-6789',
        joinDate: '2024-03-10T00:00:00.000Z',
        membershipStatus: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    
    // Sample events
    const sampleEvents = [
      {
        eventId: 1,
        clubId: 1,
        title: 'Weekly Basketball Practice',
        description: 'Regular practice session for all skill levels',
        startTime: '2024-12-20T18:00:00.000Z',
        endTime: '2024-12-20T20:00:00.000Z',
        location: 'Main Court',
        rsvpDeadline: '2024-12-19T00:00:00.000Z',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        eventId: 2,
        clubId: 1,
        title: 'Annual Club Tournament',
        description: 'Yearly championship tournament with prizes',
        startTime: '2024-12-25T09:00:00.000Z',
        endTime: '2024-12-25T17:00:00.000Z',
        location: 'All Courts',
        rsvpDeadline: '2024-12-23T00:00:00.000Z',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    
    // Sample payments
    const samplePayments = [
      {
        paymentId: 1,
        memberId: 1,
        amount: 29.99,
        status: 'completed',
        paymentDate: new Date().toISOString(),
        type: 'membership'
      },
      {
        paymentId: 2,
        memberId: 2,
        amount: 15.00,
        status: 'completed',
        paymentDate: new Date().toISOString(),
        type: 'event'
      }
    ];
    
    // Initialize state
    dispatch({ type: 'SET_CURRENT_CLUB', payload: sampleClub });
    dispatch({ type: 'SET_MEMBERS', payload: sampleMembers });
    dispatch({ type: 'SET_EVENTS', payload: sampleEvents });
    dispatch({ type: 'SET_PAYMENTS', payload: samplePayments });
    
    // Sample user
    dispatch({ type: 'SET_USER', payload: { userId: 1, name: 'Admin User' } });
  }, [dispatch]);
  
  // Handle navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        setActiveSection(hash);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Set initial section
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  
  const renderActiveSection = () => {
    switch (activeSection) {
      case 'members':
        return <MemberManagement />;
      case 'events':
        return <EventManagement />;
      case 'communication':
        return <CommunicationHub />;
      case 'bookings':
        return <FacilityBooking />;
      case 'payments':
        return <PaymentManagement />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <div className="min-h-screen bg-background">
      <Header variant="sticky" />
      
      <div className="flex">
        <div className="hidden lg:block">
          <Sidebar variant="collapsible" />
        </div>
        
        <main className="flex-1 lg:ml-4">
          <div className="container py-8">
            {renderActiveSection()}
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;