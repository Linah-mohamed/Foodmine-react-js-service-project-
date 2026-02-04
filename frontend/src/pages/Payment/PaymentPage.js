import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import classes from './paymentPage.module.css';
import { getNewOrderForCurrentUser, pay } from '../../services/orderService';
import Title from '../../components/Title/Title';
import OrderItemsList from '../../components/OrderItemsList/OrderItemsList';
import Map from '../../components/Map/Map';
import Button from '../../components/Button/Button';
import { toast } from 'react-toastify';

export default function PaymentPage() {
  const [order, setOrder] = useState();
  const [loading, setLoading] = useState(true);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      setError('Please log in to view your order');
      setLoading(false);
      return;
    }

    getNewOrderForCurrentUser()
      .then(data => {
        setOrder(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching order:', err);
        setError(err.response?.data?.message || 'Failed to load order');
        setLoading(false);
      });
  }, []);

  const handlePayment = async () => {
    if (!order) {
      toast.error('No order found');
      return;
    }

    setProcessingPayment(true);

    try {
      // Generate a mock payment ID (in real app, this would come from payment gateway)
      const paymentId = `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Call the payment API
      const result = await pay(paymentId);
      
      toast.success('Payment successful! Your order has been confirmed.');
      
      // Redirect to orders page or order tracking
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(error.response?.data?.message || 'Payment failed. Please try again.');
      setProcessingPayment(false);
    }
  };

  if (loading) {
    return <div>Loading order...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!order) {
    return <div>No active order found</div>;
  }

  return (
    <>
      <div className={classes.container}>
        <div className={classes.content}>
          <Title title="Order Form" fontSize="1.6rem" />
          <div className={classes.summary}>
            <div>
              <h3>Name:</h3>
              <span>{order.name}</span>
            </div>
            <div>
              <h3>Address:</h3>
              <span>{order.address}</span>
            </div>
          </div>
          <OrderItemsList order={order} />
          
          <div className={classes.paymentSection}>
            <Title title={`Total: ${order.totalPrice?.toFixed(2) || '0.00'} EGP`} fontSize="1.4rem" />
            <Button
              type="button"
              text={processingPayment ? 'Processing Payment...' : 'Pay Now'}
              onClick={handlePayment}
              disabled={processingPayment}
              width="100%"
              height="3rem"
            />
          </div>
        </div>

        <div className={classes.map}>
          <Title title="Your Location" fontSize="1.6rem" />
          <Map readonly={true} location={order.addressLatLng} />
        </div>

      </div>
    </>
  );
}
