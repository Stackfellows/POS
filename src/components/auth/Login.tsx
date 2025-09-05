import React, { useState } from 'react';
import { LogIn, User, Lock } from 'lucide-react';
import { usePOS } from '../../context/POSContext';
import { dummyUsers } from '../../data/dummyData';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { dispatch } = usePOS();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate login delay
    setTimeout(() => {
      const user = dummyUsers.find(u => u.email === email);
      if (user) {
        dispatch({ type: 'LOGIN', payload: user });
      } else {
        alert('Invalid credentials. Try: admin@pos.com, manager@pos.com, or cashier@pos.com');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-lg border-0" style={{ width: '400px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
              <LogIn size={40} />
            </div>
            <h2 className="card-title">POS System</h2>
            <p className="text-muted">Sign in to continue</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">
                <User size={16} className="me-2" />
                Email Address
              </label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                <Lock size={16} className="me-2" />
                Password
              </label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-4 p-3 bg-light rounded">
            <small className="text-muted">
              <strong>Demo Credentials:</strong><br />
              admin@pos.com (Admin)<br />
              manager@pos.com (Manager)<br />
              cashier@pos.com (Cashier)
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;