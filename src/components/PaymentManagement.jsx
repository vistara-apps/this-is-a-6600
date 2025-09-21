import React, { useState } from 'react';
import { CreditCard, DollarSign, TrendingUp, Plus, Calendar } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import Card from './Card';
import Button from './Button';
import FormInput from './FormInput';
import DataTable from './DataTable';

const PaymentManagement = () => {
  const { state, dispatch } = useAppContext();
  const { createSession } = usePaymentContext();
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentData, setPaymentData] = useState({
    amount: '',
    type: 'membership',
    description: ''
  });
  const [processingPayment, setProcessingPayment] = useState(false);
  
  const paymentColumns = [
    { 
      key: 'memberName', 
      label: 'Member',
      render: (_, payment) => {
        const member = state.members.find(m => m.memberId === payment.memberId);
        return member ? `${member.firstName} ${member.lastName}` : 'Unknown';
      }
    },
    { 
      key: 'amount', 
      label: 'Amount',
      render: (amount) => `$${amount}`
    },
    { 
      key: 'type', 
      label: 'Type',
      render: (type) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          type === 'membership' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'
        }`}>
          {type}
        </span>
      )
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (status) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          status === 'completed' ? 'bg-accent/20 text-accent' : 
          status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {status}
        </span>
      )
    },
    { 
      key: 'paymentDate', 
      label: 'Date',
      render: (date) => new Date(date).toLocaleDateString()
    }
  ];
  
  const handlePayment = async (amount) => {
    setProcessingPayment(true);
    try {
      await createSession(`$${amount}`);
      
      // Simulate successful payment
      const newPayment = {
        paymentId: Date.now(),
        memberId: state.members[0]?.memberId || 1,
        amount: parseFloat(amount),
        status: 'completed',
        paymentDate: new Date().toISOString(),
        type: paymentData.type
      };
      
      dispatch({ type: 'ADD_PAYMENT', payload: newPayment });
      
      setShowPaymentForm(false);
      setPaymentData({
        amount: '',
        type: 'membership',
        description: ''
      });
      
      alert('Payment processed successfully!');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setProcessingPayment(false);
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    handlePayment(paymentData.amount);
  };
  
  const handleInputChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value
    });
  };
  
  // Calculate statistics
  const totalRevenue = state.payments.reduce((sum, payment) => 
    payment.status === 'completed' ? sum + payment.amount : sum, 0
  );
  
  const membershipPayments = state.payments.filter(p => p.type === 'membership' && p.status === 'completed');
  const eventPayments = state.payments.filter(p => p.type === 'event' && p.status === 'completed');
  
  const stats = [
    {
      name: 'Total Revenue',
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      change: '+15%',
      changeType: 'increase'
    },
    {
      name: 'Membership Fees',
      value: `$${membershipPayments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}`,
      icon: CreditCard,
      change: '+8%',
      changeType: 'increase'
    },
    {
      name: 'Event Fees',
      value: `$${eventPayments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}`,
      icon: Calendar,
      change: '+23%',
      changeType: 'increase'
    },
    {
      name: 'Pending Payments',
      value: state.payments.filter(p => p.status === 'pending').length,
      icon: TrendingUp,
      change: '-5%',
      changeType: 'decrease'
    }
  ];
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-display">Payment Management</h1>
          <p className="text-body text-muted mt-2">
            Process payments, track revenue, and manage club finances.
          </p>
        </div>
        <Button
          onClick={() => setShowPaymentForm(true)}
          className="mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          Process Payment
        </Button>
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
                <TrendingUp className={`w-4 h-4 mr-1 ${
                  stat.changeType === 'increase' ? 'text-accent' : 'text-red-500'
                }`} />
                <span className={`text-sm ${
                  stat.changeType === 'increase' ? 'text-accent' : 'text-red-500'
                }`}>
                  {stat.change}
                </span>
                <span className="text-caption ml-2">from last month</span>
              </div>
            </Card>
          );
        })}
      </div>
      
      {/* Quick Payment Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="p-6 text-center">
            <CreditCard className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-heading mb-2">Membership Fee</h3>
            <p className="text-body text-muted mb-4">Process monthly membership payment</p>
            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => handlePayment('29.99')}
              disabled={processingPayment}
            >
              {processingPayment ? 'Processing...' : 'Pay $29.99'}
            </Button>
          </div>
        </Card>
        
        <Card>
          <div className="p-6 text-center">
            <Calendar className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-heading mb-2">Event Registration</h3>
            <p className="text-body text-muted mb-4">Pay for upcoming club events</p>
            <Button 
              variant="accent" 
              className="w-full"
              onClick={() => handlePayment('15.00')}
              disabled={processingPayment}
            >
              {processingPayment ? 'Processing...' : 'Pay $15.00'}
            </Button>
          </div>
        </Card>
        
        <Card>
          <div className="p-6 text-center">
            <DollarSign className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-heading mb-2">Custom Amount</h3>
            <p className="text-body text-muted mb-4">Process payment for custom amount</p>
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => setShowPaymentForm(true)}
            >
              Custom Payment
            </Button>
          </div>
        </Card>
      </div>
      
      {/* Payment Form */}
      {showPaymentForm && (
        <Card>
          <Card.Header>
            <h3 className="text-heading">Process Payment</h3>
          </Card.Header>
          <Card.Content>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  variant="number"
                  label="Amount"
                  placeholder="0.00"
                  name="amount"
                  value={paymentData.amount}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                />
                <FormInput
                  variant="select"
                  label="Payment Type"
                  name="type"
                  value={paymentData.type}
                  onChange={handleInputChange}
                  options={[
                    { value: 'membership', label: 'Membership Fee' },
                    { value: 'event', label: 'Event Registration' },
                    { value: 'facility', label: 'Facility Booking' },
                    { value: 'other', label: 'Other' }
                  ]}
                />
              </div>
              
              <FormInput
                label="Description (Optional)"
                placeholder="Payment description"
                name="description"
                value={paymentData.description}
                onChange={handleInputChange}
              />
              
              <div className="flex space-x-4">
                <Button 
                  type="submit" 
                  disabled={processingPayment}
                  className="flex items-center"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  {processingPayment ? 'Processing...' : 'Process Payment'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setShowPaymentForm(false);
                    setPaymentData({
                      amount: '',
                      type: 'membership',
                      description: ''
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
      
      {/* Payments Table */}
      <Card>
        <Card.Header>
          <h3 className="text-heading">Payment History</h3>
        </Card.Header>
        <Card.Content>
          <DataTable
            data={state.payments}
            columns={paymentColumns}
            variant="filterable"
          />
        </Card.Content>
      </Card>
    </div>
  );
};

export default PaymentManagement;