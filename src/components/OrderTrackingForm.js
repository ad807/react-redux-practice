import React from 'react';

const OrderTrackingForm = ({
  orderNumber,
  email,
  loading,
  error,
  orderStatus,
  onOrderNumberChange,
  onEmailChange,
  onTrackOrder
}) => {
  return (
    <div>
      <h1 className="section-title">Order Status</h1>
      <p className="section-description">
        To view the latest update on your Kyna order, enter your email address and order number below. 
        You will be provided with your expected delivery date and tracking number if it has been generated.
      </p>

      <form onSubmit={onTrackOrder}>
        <div className="form-group">
          <label htmlFor="orderNumber" className="form-label">Order Number</label>
          <input
            type="text"
            id="orderNumber"
            className="form-input"
            placeholder="Number..."
            value={orderNumber}
            onChange={(e) => onOrderNumberChange(e.target.value)}
            disabled={loading}
          />
          <div className="form-hint">
            <i className="fas fa-info-circle hint-icon"></i>
            <span>Order Number that we sent to you in your email address.</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">Billing Email</label>
          <input
            type="email"
            id="email"
            className="form-input"
            placeholder="Email address"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            disabled={loading}
          />
        </div>

        {error && (
          <div className="mb-3" style={{ color: '#dc3545', fontSize: '14px' }}>
            {error}
          </div>
        )}

        <button 
          type="submit" 
          className="track-button"
          disabled={loading}
        >
          {loading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Tracking...
            </>
          ) : (
            <>
              Track Order
              <i className="fas fa-arrow-right"></i>
            </>
          )}
        </button>
      </form>

      {orderStatus && (
        <div className="mt-4" style={{ 
          background: '#f8f9fa', 
          padding: '24px', 
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <h3 style={{ color: '#20b2aa', marginBottom: '16px' }}>Order Details</h3>
          <div style={{ display: 'grid', gap: '12px' }}>
            <div>
              <strong>Order Number:</strong> {orderStatus.orderNumber}
            </div>
            <div>
              <strong>Status:</strong> 
              <span style={{ 
                color: orderStatus.status === 'Shipped' ? '#28a745' : '#ffc107',
                marginLeft: '8px',
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor: orderStatus.status === 'Shipped' ? '#d4edda' : '#fff3cd',
                fontSize: '14px'
              }}>
                {orderStatus.status}
              </span>
            </div>
            <div>
              <strong>Tracking Number:</strong> {orderStatus.trackingNumber}
            </div>
            <div>
              <strong>Expected Delivery:</strong> {orderStatus.expectedDelivery}
            </div>
            <div>
              <strong>Current Location:</strong> {orderStatus.currentLocation}
            </div>
            <div>
              <strong>Last Update:</strong> {orderStatus.lastUpdate}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTrackingForm;
