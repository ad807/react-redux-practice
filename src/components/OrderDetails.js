import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setShowOrderDetails } from '../store/slices/orderSlice';

const OrderDetails = () => {
  const dispatch = useDispatch();
  const { orderDetails } = useSelector((state) => state.order);

  const handleBack = () => {
    dispatch(setShowOrderDetails(false));
  };

  // Mock order details data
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

  const orderData = orderDetails || mockOrderDetails;

  // Ensure we have the required arrays with fallbacks
  const progressSteps = orderData?.progress || mockOrderDetails.progress;
  const activities = orderData?.activities || mockOrderDetails.activities;

  return (
    <div className="order-details">
      <button className="back-button" onClick={handleBack}>
        BACK
      </button>

      <div className="order-summary">
        <div className="order-info">
          <div className="order-number">{orderData?.orderNumber || mockOrderDetails.orderNumber}</div>
          <div className="order-description">
            {orderData?.productCount || mockOrderDetails.productCount} • Order Placed in {orderData?.orderDate || mockOrderDetails.orderDate}
          </div>
        </div>
        <div className="order-total">{orderData?.totalAmount || mockOrderDetails.totalAmount}</div>
      </div>

      <div className="expected-arrival">
        Order expected arrival {orderData?.expectedArrival || mockOrderDetails.expectedArrival}
      </div>

      <div className="progress-container">
        <div className="progress-bar">
          {progressSteps.map((step, index) => (
            <div key={index} className="progress-step">
              <div className={`step-circle ${step.completed ? 'completed' : ''} ${step.current ? 'current' : ''}`}>
                <i className={step.icon}></i>
              </div>
              <div className="step-label">{step.stage}</div>
              {index < progressSteps.length - 1 && (
                <div className={`step-line ${step.completed ? 'completed' : ''}`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="activity-log">
        <h3 className="activity-title">Order Activity</h3>
        <div className="activity-list">
          {activities.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className="activity-icon" style={{ color: activity.iconColor }}>
                <i className={activity.icon}></i>
              </div>
              <div className="activity-content">
                <div className="activity-message">{activity.message}</div>
                <div className="activity-time">{activity.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
