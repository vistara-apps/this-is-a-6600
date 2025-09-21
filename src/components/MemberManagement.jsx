import React, { useState } from 'react';
import { Plus, Edit, Trash2, Mail, Phone } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import Card from './Card';
import Button from './Button';
import FormInput from './FormInput';
import DataTable from './DataTable';

const MemberManagement = () => {
  const { state, dispatch } = useAppContext();
  const [showAddMember, setShowAddMember] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    membershipStatus: 'active'
  });
  
  const memberColumns = [
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { 
      key: 'membershipStatus', 
      label: 'Status',
      render: (status) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          status === 'active' ? 'bg-accent/20 text-accent' : 'bg-gray-200 text-gray-600'
        }`}>
          {status}
        </span>
      )
    },
    { 
      key: 'joinDate', 
      label: 'Join Date',
      render: (date) => new Date(date).toLocaleDateString()
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, member) => (
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEditMember(member)}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDeleteMember(member.memberId)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )
    }
  ];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const memberData = {
      ...formData,
      memberId: editingMember ? editingMember.memberId : Date.now(),
      joinDate: editingMember ? editingMember.joinDate : new Date().toISOString(),
      clubId: state.currentClub?.clubId || 1,
      userId: Date.now() + Math.random()
    };
    
    if (editingMember) {
      // Update existing member
      const updatedMembers = state.members.map(member =>
        member.memberId === editingMember.memberId ? memberData : member
      );
      dispatch({ type: 'SET_MEMBERS', payload: updatedMembers });
    } else {
      // Add new member
      dispatch({ type: 'ADD_MEMBER', payload: memberData });
    }
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      membershipStatus: 'active'
    });
    setShowAddMember(false);
    setEditingMember(null);
  };
  
  const handleEditMember = (member) => {
    setFormData({
      firstName: member.firstName,
      lastName: member.lastName,
      email: member.email,
      phone: member.phone,
      membershipStatus: member.membershipStatus
    });
    setEditingMember(member);
    setShowAddMember(true);
  };
  
  const handleDeleteMember = (memberId) => {
    if (confirm('Are you sure you want to delete this member?')) {
      const updatedMembers = state.members.filter(member => member.memberId !== memberId);
      dispatch({ type: 'SET_MEMBERS', payload: updatedMembers });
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
          <h1 className="text-display">Member Management</h1>
          <p className="text-body text-muted mt-2">
            Manage your club members, track renewals, and maintain contact information.
          </p>
        </div>
        <Button
          onClick={() => setShowAddMember(true)}
          className="mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Member
        </Button>
      </div>
      
      {/* Add/Edit Member Form */}
      {showAddMember && (
        <Card>
          <Card.Header>
            <h3 className="text-heading">
              {editingMember ? 'Edit Member' : 'Add New Member'}
            </h3>
          </Card.Header>
          <Card.Content>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  label="First Name"
                  placeholder="Enter first name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
                <FormInput
                  label="Last Name"
                  placeholder="Enter last name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
                <FormInput
                  variant="email"
                  label="Email"
                  placeholder="Enter email address"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <FormInput
                  variant="tel"
                  label="Phone"
                  placeholder="Enter phone number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
                <FormInput
                  variant="select"
                  label="Membership Status"
                  name="membershipStatus"
                  value={formData.membershipStatus}
                  onChange={handleInputChange}
                  options={[
                    { value: 'active', label: 'Active' },
                    { value: 'inactive', label: 'Inactive' },
                    { value: 'pending', label: 'Pending' }
                  ]}
                />
              </div>
              
              <div className="flex space-x-4">
                <Button type="submit">
                  {editingMember ? 'Update Member' : 'Add Member'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setShowAddMember(false);
                    setEditingMember(null);
                    setFormData({
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      membershipStatus: 'active'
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
      
      {/* Members Table */}
      <Card>
        <Card.Header>
          <h3 className="text-heading">Club Members</h3>
        </Card.Header>
        <Card.Content>
          <DataTable
            data={state.members}
            columns={memberColumns}
            variant="filterable"
          />
        </Card.Content>
      </Card>
    </div>
  );
};

export default MemberManagement;