import React, { useState } from 'react';
import { Send, MessageSquare, Megaphone, Plus, Users } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import Card from './Card';
import Button from './Button';
import FormInput from './FormInput';

const CommunicationHub = () => {
  const { state, dispatch } = useAppContext();
  const [activeTab, setActiveTab] = useState('announcements');
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [messageContent, setMessageContent] = useState('');
  const [messageType, setMessageType] = useState('announcement');
  
  const announcements = state.messages.filter(msg => msg.type === 'announcement');
  const discussions = state.messages.filter(msg => msg.type === 'discussion');
  
  const handleSendMessage = (e) => {
    e.preventDefault();
    
    const newMessage = {
      messageId: Date.now(),
      clubId: state.currentClub?.clubId || 1,
      senderId: state.user?.userId || 1,
      content: messageContent,
      timestamp: new Date().toISOString(),
      type: messageType
    };
    
    dispatch({ type: 'ADD_MESSAGE', payload: newMessage });
    setMessageContent('');
    setShowNewMessage(false);
  };
  
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      return date.toLocaleDateString();
    }
  };
  
  const MessageCard = ({ message }) => (
    <Card className="mb-4">
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {message.type === 'announcement' ? 'A' : 'U'}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-foreground">
                  {message.type === 'announcement' ? 'Admin' : 'User'}
                </span>
                <span className="text-caption">{formatTime(message.timestamp)}</span>
              </div>
              <p className="text-body mt-1">{message.content}</p>
            </div>
          </div>
          {message.type === 'announcement' && (
            <Megaphone className="w-5 h-5 text-accent" />
          )}
        </div>
      </div>
    </Card>
  );
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-display">Communication Hub</h1>
          <p className="text-body text-muted mt-2">
            Connect with your club members through announcements and discussions.
          </p>
        </div>
        <Button
          onClick={() => setShowNewMessage(true)}
          className="mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Message
        </Button>
      </div>
      
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('announcements')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'announcements'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-foreground hover:border-gray-300'
            }`}
          >
            <Megaphone className="w-4 h-4 inline mr-2" />
            Announcements ({announcements.length})
          </button>
          <button
            onClick={() => setActiveTab('discussions')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'discussions'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-foreground hover:border-gray-300'
            }`}
          >
            <MessageSquare className="w-4 h-4 inline mr-2" />
            Discussions ({discussions.length})
          </button>
        </nav>
      </div>
      
      {/* New Message Form */}
      {showNewMessage && (
        <Card>
          <Card.Header>
            <h3 className="text-heading">Send New Message</h3>
          </Card.Header>
          <Card.Content>
            <form onSubmit={handleSendMessage} className="space-y-4">
              <FormInput
                variant="radio"
                label="Message Type"
                name="messageType"
                value={messageType}
                onChange={(e) => setMessageType(e.target.value)}
                options={[
                  { value: 'announcement', label: 'Club Announcement' },
                  { value: 'discussion', label: 'Discussion Topic' }
                ]}
              />
              
              <FormInput
                variant="textarea"
                label="Message Content"
                placeholder="Type your message here..."
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                required
              />
              
              <div className="flex space-x-4">
                <Button type="submit">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setShowNewMessage(false);
                    setMessageContent('');
                    setMessageType('announcement');
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card.Content>
        </Card>
      )}
      
      {/* Messages Display */}
      <div className="space-y-4">
        {activeTab === 'announcements' && (
          <div>
            {announcements.length > 0 ? (
              announcements.map((message) => (
                <MessageCard key={message.messageId} message={message} />
              ))
            ) : (
              <Card className="text-center py-8">
                <Megaphone className="w-12 h-12 text-muted mx-auto mb-4" />
                <h3 className="text-heading mb-2">No announcements yet</h3>
                <p className="text-body text-muted">
                  Start by creating your first club announcement.
                </p>
              </Card>
            )}
          </div>
        )}
        
        {activeTab === 'discussions' && (
          <div>
            {discussions.length > 0 ? (
              discussions.map((message) => (
                <MessageCard key={message.messageId} message={message} />
              ))
            ) : (
              <Card className="text-center py-8">
                <MessageSquare className="w-12 h-12 text-muted mx-auto mb-4" />
                <h3 className="text-heading mb-2">No discussions yet</h3>
                <p className="text-body text-muted">
                  Start a conversation with your club members.
                </p>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunicationHub;