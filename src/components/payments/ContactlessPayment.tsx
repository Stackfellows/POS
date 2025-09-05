import React, { useState, useEffect } from 'react';
import { QrCode, CheckCircle, Clock, Smartphone } from 'lucide-react';

interface ContactlessPaymentProps {
  amount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

const ContactlessPayment: React.FC<ContactlessPaymentProps> = ({ amount, onSuccess, onCancel }) => {
  const [paymentStatus, setPaymentStatus] = useState<'waiting' | 'processing' | 'success' | 'failed'>('waiting');
  const [countdown, setCountdown] = useState(120); // 2 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          setPaymentStatus('failed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate payment success after 10 seconds
    const successTimer = setTimeout(() => {
      setPaymentStatus('processing');
      setTimeout(() => {
        setPaymentStatus('success');
        setTimeout(onSuccess, 1500);
      }, 2000);
    }, 10000);

    return () => {
      clearInterval(timer);
      clearTimeout(successTimer);
    };
  }, [onSuccess]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="text-center">
      <div className="mb-4">
        {paymentStatus === 'waiting' && (
          <>
            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                 style={{ width: '150px', height: '150px' }}>
              <QrCode size={80} />
            </div>
            <h4>Scan to Pay</h4>
            <p className="text-muted">Amount: <span className="fw-bold">${amount.toFixed(2)}</span></p>
            <p className="text-warning">Expires in: {formatTime(countdown)}</p>
          </>
        )}

        {paymentStatus === 'processing' && (
          <>
            <div className="spinner-border text-primary mb-3" style={{ width: '4rem', height: '4rem' }}>
              <span className="visually-hidden">Processing...</span>
            </div>
            <h4>Processing Payment</h4>
            <p className="text-muted">Please wait while we confirm your payment...</p>
          </>
        )}

        {paymentStatus === 'success' && (
          <>
            <CheckCircle size={80} className="text-success mb-3" />
            <h4 className="text-success">Payment Successful!</h4>
            <p className="text-muted">Thank you for your purchase</p>
          </>
        )}

        {paymentStatus === 'failed' && (
          <>
            <Clock size={80} className="text-danger mb-3" />
            <h4 className="text-danger">Payment Expired</h4>
            <p className="text-muted">The QR code has expired. Please try again.</p>
          </>
        )}
      </div>

      <div className="row">
        <div className="col-6">
          <button className="btn btn-primary w-100 mb-2">
            <Smartphone size={16} className="me-2" />
            JazzCash
          </button>
        </div>
        <div className="col-6">
          <button className="btn btn-info w-100 mb-2">
            <Smartphone size={16} className="me-2" />
            EasyPaisa
          </button>
        </div>
      </div>

      <button className="btn btn-outline-secondary w-100 mt-3" onClick={onCancel}>
        Cancel Payment
      </button>
    </div>
  );
};

export default ContactlessPayment;