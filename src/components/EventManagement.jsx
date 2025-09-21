import React, { useState } from 'react';
import { Plus, Edit, Trash2, Calendar, Clock, MapPin, Users } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import Card from './Card';
import Button from './Button';
import FormInput from './FormInput';
import DataTable from './DataTable';

const EventManagement = () => {
  const { state, dispatch } = useAppContext();
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    rsvpDeadline: ''
  });
  
  const eventColumns = [
    { key: 'title', label: 'Event Title' },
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
    { key: 'location', label: 'Location' },
    { 
      key: 'rsvpDeadline', 
      label: 'RSVP Deadline',
      render: (time) => new Date(time).toLocaleDateString()
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, event) => (
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEditEvent(event)}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDeleteEvent(event.eventId)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )
    }
  ];
  
  const upcomingEvents = state.events.filter(event => new Date(event.startTime) > new Date());
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const eventData = {
      ...formData,
      eventId: editingEvent ? editingEvent.eventId : Date.now(),
      clubId: state.currentClub?.clubId || 1,
      createdAt: editingEvent ? editingEvent.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    if (editingEvent) {
      const updatedEvents = state.events.map(event =>
        event.eventId === editingEvent.eventId ? eventData : event
      );
      dispatch({ type: 'SET_EVENTS', payload: updatedEvents });
    } else {
      dispatch({ type: 'ADD_EVENT', payload: eventData });
    }
    
    setFormData({
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      location: '',
      rsvpDeadline: ''
    });
    setShowAddEvent(false);
    setEditingEvent(null);
  };
  
  const handleEditEvent = (event) => {
    setFormData({
      title: event.title,
      description: event.description,
      startTime: event.startTime,
      endTime: event.endTime,
      location: event.location,
      rsvpDeadline: event.rsvpDeadline
    });
    setEditingEvent(event);
    setShowAddEvent(true);
  };
  
  const handleDeleteEvent = (eventId) => {
    if (confirm('Are you sure you want to delete this event?')) {
      const updatedEvents = state.events.filter(event => event.eventId !== eventId);
      dispatch({ type: 'SET_EVENTS', payload: updatedEvents });
    }
  };
  
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-display">Event Management</h1>
          <p className="text-body text-muted mt-2">
            Create, manage, and promote club events and activities.
          </p>
        </div>
        <Button
          onClick={() => setShowAddEvent(true)}
          className="mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Event
        </Button>
      </div>
      
      {/* Upcoming Events Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {upcomingEvents.slice(0, 3).map((event) => (
          <Card key={event.eventId} variant="withImage">
            <div className="p-6">
              <h3 className="text-heading mb-2">{event.title}</h3>
              <p className="text-body text-muted mb-4 line-clamp-2">{event.description}</p>
              
              <div className="space-y-2 text-caption">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(event.startTime).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{new Date(event.startTime).toLocaleTimeString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
              </div>
              
              <Button variant="accent" size="sm" className="mt-4 w-full">
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>
      
      {/* Add/Edit Event Form */}
      {showAddEvent && (
        <Card>
          <Card.Header>
            <h3 className="text-heading">
              {editingEvent ? 'Edit Event' : 'Create New Event'}
            </h3>
          </Card.Header>
          <Card.Content>
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormInput
                label="Event Title"
                placeholder="Enter event title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
              
              <FormInput
                variant="textarea"
                label="Description"
                placeholder="Enter event description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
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
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  label="Location"
                  placeholder="Enter event location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                />
                <FormInput
                  variant="date"
                  label="RSVP Deadline"
                  name="rsvpDeadline"
                  value={formData.rsvpDeadline}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="flex space-x-4">
                <Button type="submit">
                  {editingEvent ? 'Update Event' : 'Create Event'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setShowAddEvent(false);
                    setEditingEvent(null);
                    setFormData({
                      title: '',
                      description: '',
                      startTime: '',
                      endTime: '',
                      location: '',
                      rsvpDeadline: ''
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
      
      {/* Events Table */}
      <Card>
        <Card.Header>
          <h3 className="text-heading">All Events</h3>
        </Card.Header>
        <Card.Content>
          <DataTable
            data={state.events}
            columns={eventColumns}
            variant="filterable"
          />
        </Card.Content>
      </Card>
    </div>
  );
};

export default EventManagement;