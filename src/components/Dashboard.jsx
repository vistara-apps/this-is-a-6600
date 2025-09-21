import React from 'react';
import { Users, Calendar, MessageSquare, CreditCard, TrendingUp, TrendingDown } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import Card from './Card';

const Dashboard = () => {
  const { state } = useAppContext();
  
  const stats = [
    {
      name: 'Total Members',
      value: state.members.length,
      icon: Users,
      change: '+12%',
      changeType: 'increase'
    },
    {
      name: 'Upcoming Events',
      value: state.events.filter(event => new Date(event.startTime) > new Date()).length,
      icon: Calendar,
      change: '+8%',
      changeType: 'increase'
    },
    {
      name: 'Active Bookings',
      value: state.bookings.filter(booking => new Date(booking.startTime) > new Date()).length,
      icon: MessageSquare,
      change: '-3%',
      changeType: 'decrease'
    },
    {
      name: 'Monthly Revenue',
      value: '$2,450',
      icon: CreditCard,
      change: '+15%',
      changeType: 'increase'
    },
  ];
  
  const recentActivity = [
    { id: 1, action: 'New member joined', user: 'John Smith', time: '2 hours ago' },
    { id: 2, action: 'Event created', user: 'Admin', time: '4 hours ago' },
    { id: 3, action: 'Facility booked', user: 'Sarah Johnson', time: '6 hours ago' },
    { id: 4, action: 'Payment received', user: 'Mike Wilson', time: '1 day ago' },
  ];
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-display">Dashboard</h1>
        <p className="text-body text-muted mt-2">
          Welcome back! Here's what's happening with your club.
        </p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.name} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-caption">{stat.name}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="flex items-center mt-4">
                {stat.changeType === 'increase' ? (
                  <TrendingUp className="w-4 h-4 text-accent mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                )}
                <span className={`text-sm ${stat.changeType === 'increase' ? 'text-accent' : 'text-red-500'}`}>
                  {stat.change}
                </span>
                <span className="text-caption ml-2">from last month</span>
              </div>
            </Card>
          );
        })}
      </div>
      
      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <Card.Header>
            <h3 className="text-heading">Recent Activity</h3>
          </Card.Header>
          <Card.Content>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-body">{activity.action}</p>
                    <p className="text-caption">by {activity.user}</p>
                  </div>
                  <span className="text-caption">{activity.time}</span>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>
        
        <Card>
          <Card.Header>
            <h3 className="text-heading">Quick Actions</h3>
          </Card.Header>
          <Card.Content>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-md hover:bg-gray-50 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-primary" />
                  <span>Add New Member</span>
                </div>
              </button>
              <button className="w-full text-left p-3 rounded-md hover:bg-gray-50 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Create Event</span>
                </div>
              </button>
              <button className="w-full text-left p-3 rounded-md hover:bg-gray-50 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <span>Send Announcement</span>
                </div>
              </button>
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;