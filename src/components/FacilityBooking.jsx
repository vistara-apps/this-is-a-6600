import React, { useState } from 'react';
import { Plus, Calendar, Clock, MapPin, Users } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import Card from './Card';
import Button from './Button';
import FormInput from './FormInput';
import DataTable from './DataTable';

const FacilityBooking = () => {
  const { state, dispatch } = useAppContext();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState('');
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    purpose: ''
  });
  
  // Sample facilities data
  const sampleFacilities = [
    { facilityId: 1, name: 'Main Court', description: 'Basketball court with seating for 100', capacity: 100 },
    { facilityId: 2, name: 'Tennis Court A', description: 'Professional tennis court', capacity: 4 },
    { facilityId: 3, name: 'Meeting Room', description: 'Conference room with projector', capacity: 20 },
    { facilityId: 4, name: 'Gym', description: 'Full equipped fitness center', capacity: 50 }
  ];
  
  // Initialize facilities if empty
  if (state.facilities.length === 0) {
    dispatch({ type: 'SET_FACILITIES', payload: sampleFacilities });
  }
  
  const bookingColumns = [
    { 
      key: 'facilityName', 
      label: 'Facility',
      render: (_, booking) => {
        const facility = state.facilities.find(f => f.facilityId === booking.facilityId);
        return facility ? facility.name : 'Unknown';
      }
    },
    { 
      key: 'startTime', 
      label: 'Start Time',
      render: (time) => new Date(time).toLocaleString()
    },
    { 
      key: 'endTime', 
      label: 'End Time',
      render: (time) => new Date(time).toLocaleString()
    },
    { key: 'purpose', label: 'Purpose' },
    { 
      key: 'memberName', 
      label: 'Booked By',
      render: (_, booking) => {
        const member = state.members.find(m => m.memberId === booking.memberId);
        return member ? `${member.firstName} ${member.lastName}` : 'Unknown';
      }
    },
    {
      key: 'status',
      label: 'Status',
      render: (_, booking) => {
        const now = new Date();
        const startTime = new Date(booking.startTime);
        const endTime = new Date(booking.endTime);
        
        let status = 'upcoming';
        if (now >= startTime && now <= endTime) status = 'active';
        if (now > endTime) status = 'completed';
        
        const statusColors = {
          upcoming: 'bg-blue-100 text-blue-800',
          active: 'bg-accent/20 text-accent',
          completed: 'bg-gray-100 text-gray-800'
        };
        
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${statusColors[status]}`}>
            {status}
          </span>
        );
      }
    }
  ];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const bookingData = {
      bookingId: Date.now(),
      facilityId: parseInt(selectedFacility),
      memberId: state.members[0]?.memberId || 1, // Use first member or default
      startTime: formData.startTime,
      endTime: formData.endTime,
      purpose: formData.purpose,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    dispatch({ type: 'ADD_BOOKING', payload: bookingData });
    
    setFormData({
      startTime: '',
      endTime: '',
      purpose: ''
    });
    setSelectedFacility('');
    setShowBooking(false);
  };
  
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const upcomingBookings = state.bookings.filter(booking => new Date(booking.startTime) > new Date());
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-display">Facility Booking</h1>
          <p className="text-body text-muted mt-2">
            Book facilities, courts, and equipment for your club activities.
          </p>
        </div>
        <Button
          onClick={() => setShowBooking(true)}
          className="mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Booking
        </Button>
      </div>
      
      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {state.facilities.map((facility) => (
          <Card key={facility.facilityId}>
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-3">
                <MapPin className="w-5 h-5 text-primary" />
                <h3 className="text-heading">{facility.name}</h3>
              </div>
              <p className="text-body text-muted mb-4">{facility.description}</p>
              <div className="flex items-center space-x-2 mb-4">
                <Users className="w-4 h-4 text-muted" />
                <span className="text-caption">Capacity: {facility.capacity}</span>
              </div>
              <Button
                variant="accent"
                size="sm"
                className="w-full"
                onClick={() => {
                  setSelectedFacility(facility.facilityId.toString());
                  setShowBooking(true);
                }}
              >
                Book Now
              </Button>
            </div>
          </Card>
        ))}
      </div>
      
      {/* Upcoming Bookings */}
      {upcomingBookings.length > 0 && (
        <Card>
          <Card.Header>
            <h3 className="text-heading">Upcoming Bookings</h3>
          </Card.Header>
          <Card.Content>
            <div className="space-y-3">
              {upcomingBookings.slice(0, 3).map((booking) => {
                const facility = state.facilities.find(f => f.facilityId === booking.facilityId);
                const member = state.members.find(m => m.memberId === booking.memberId);
                
                return (
                  <div key={booking.bookingId} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                    <div>
                      <p className="text-body font-medium">{facility?.name}</p>
                      <p className="text-caption">
                        {new Date(booking.startTime).toLocaleString()} - {booking.purpose}
                      </p>
                    </div>
                    <span className="text-caption">
                      by {member ? `${member.firstName} ${member.lastName}` : 'Unknown'}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card.Content>
        </Card>
      )}
      
      {/* Booking Form */}
      {showBooking && (
        <Card>
          <Card.Header>
            <h3 className="text-heading">New Facility Booking</h3>
          </Card.Header>
          <Card.Content>
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormInput
                variant="select"
                label="Select Facility"
                value={selectedFacility}
                onChange={(e) => setSelectedFacility(e.target.value)}
                options={state.facilities.map(facility => ({
                  value: facility.facilityId.toString(),
                  label: facility.name
                }))}
                required
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  variant="datetime-local"
                  label="Start Time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleInputChange}
                  required
                />
                <FormInput
                  variant="datetime-local"
                  label="End Time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <FormInput
                label="Purpose"
                placeholder="Describe the purpose of this booking"
                name="purpose"
                value={formData.purpose}
                onChange={handleInputChange}
                required
              />
              
              <div className="flex space-x-4">
                <Button type="submit">
                  Create Booking
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setShowBooking(false);
                    setSelectedFacility('');
                    setFormData({
                      startTime: '',
                      endTime: '',
                      purpose: ''
                    });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card.Content>
        </Card>
      )}
      
      {/* All Bookings Table */}
      <Card>
        <Card.Header>
          <h3 className="text-heading">All Bookings</h3>
        </Card.Header>
        <Card.Content>
          <DataTable
            data={state.bookings}
            columns={bookingColumns}
            variant="filterable"
          />
        </Card.Content>
      </Card>
    </div>
  );
};

export default FacilityBooking;