import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setOrderNumber, setEmail, setLoading, setError, setOrderStatus, setShowOrderDetails, setOrderDetails } from '../store/slices/orderSlice';
import Sidebar from './Sidebar';
import OrderTrackingForm from './OrderTrackingForm';
import OrderDetails from './OrderDetails';

const MainContent = () => {
  const dispatch = useDispatch();
  const { orderNumber, email, loading, error, orderStatus, showOrderDetails } = useSelector((state) => state.order);

  const handleTrackOrder = async (e) => {
    e.preventDefault();
    
    if (!orderNumber || !email) {
      dispatch(setError('Please fill in all fields'));
      return;
    }

    dispatch(setLoading(true));
    dispatch(setError(null));

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock order status response
      const mockOrderStatus = {
        orderNumber,
        email,
        status: 'Shipped',
        trackingNumber: 'KYNA123456789',
        expectedDelivery: '2024-01-15',
        currentLocation: 'Mumbai, India',
        lastUpdate: '2024-01-10 14:30'
      };
      
      dispatch(setOrderStatus(mockOrderStatus));
      
      // Set order details and navigate to details view
      const mockOrderDetails = {
        orderNumber: '#96459761',
        orderDate: '17 Jan, 2021 at 7:32 PM',
        productCount: '4 Products',
        totalAmount: '₹1199.00',
        expectedArrival: '22 Jan, 2025',
        currentStatus: 'On The Road',
        progress: [
          { stage: 'Order Placed', completed: true, icon: 'fas fa-file-alt' },
          { stage: 'Packaging', completed: true, icon: 'fas fa-box' },
          { stage: 'On The Road', completed: false, current: true, icon: 'fas fa-truck' },
          { stage: 'Delivered', completed: false, icon: 'fas fa-handshake' }
        ],
        activities: [
          {
            status: 'Delivered',
            message: 'Your order has been delivered. Thank you for shopping at Kyna!',
            time: '22 Jan, 2025 at 7:32 PM',
            icon: 'fas fa-check-circle',
            iconColor: '#28a745'
          },
          {
            status: 'Picked Up',
            message: 'Our delivery man (Karan) Has picked-up your order for delivery.',
            time: '22 Jan, 2025 at 2:00 PM',
            icon: 'fas fa-user',
            iconColor: '#20b2aa'
          },
          {
            status: 'Last Mile Hub',
            message: 'Your order has reached at last mile hub.',
            time: '22 Jan, 2025 at 8:00 AM',
            icon: 'fas fa-map-marker-alt',
            iconColor: '#20b2aa'
          },
          {
            status: 'On the Way',
            message: 'Your order on the way to (last mile) hub.',
            time: '21, 2025 at 5:32 AM',
            icon: 'fas fa-map',
            iconColor: '#20b2aa'
          },
          {
            status: 'Verified',
            message: 'Your order is successfully verified.',
            time: '20 Jan, 2025 at 7:32 PM',
            icon: 'fas fa-check-circle',
            iconColor: '#28a745'
          },
          {
            status: 'Confirmed',
            message: 'Your order has been confirmed.',
            time: '19 Jan, 2025 at 2:61 PM',
            icon: 'fas fa-file-alt',
            iconColor: '#20b2aa'
          }
        ]
      };
      
      dispatch(setOrderDetails(mockOrderDetails));
      dispatch(setShowOrderDetails(true));
    } catch (err) {
      dispatch(setError('Failed to track order. Please try again.'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <main className="main-content">
      <div className="container">
        {/* Breadcrumbs */}
        <div className="breadcrumbs">
          Home &gt; User Account
        </div>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          <Sidebar />
          <div className="main-section">
            {showOrderDetails ? (
              <OrderDetails />
            ) : (
              <OrderTrackingForm 
                orderNumber={orderNumber}
                email={email}
                loading={loading}
                error={error}
                orderStatus={orderStatus}
                onOrderNumberChange={(value) => dispatch(setOrderNumber(value))}
                onEmailChange={(value) => dispatch(setEmail(value))}
                onTrackOrder={handleTrackOrder}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
