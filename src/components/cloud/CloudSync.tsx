import React, { useState, useEffect } from 'react';
import { Cloud, CheckCircle, AlertCircle, RefreshCw, Wifi, WifiOff } from 'lucide-react';

const CloudSync: React.FC = () => {
  const [syncStatus, setSyncStatus] = useState<'connected' | 'syncing' | 'offline' | 'error'>('connected');
  const [lastSync, setLastSync] = useState(new Date());
  const [autoSync, setAutoSync] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (autoSync && syncStatus === 'connected') {
        setSyncStatus('syncing');
        setTimeout(() => {
          setSyncStatus('connected');
          setLastSync(new Date());
        }, 2000);
      }
    }, 30000); // Sync every 30 seconds

    return () => clearInterval(interval);
  }, [autoSync, syncStatus]);

  const handleManualSync = () => {
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('connected');
      setLastSync(new Date());
    }, 3000);
  };

  const getStatusIcon = () => {
    switch (syncStatus) {
      case 'connected': return <CheckCircle size={20} className="text-success" />;
      case 'syncing': return <RefreshCw size={20} className="text-primary animate-spin" />;
      case 'offline': return <WifiOff size={20} className="text-warning" />;
      case 'error': return <AlertCircle size={20} className="text-danger" />;
    }
  };

  const syncData = [
    { category: 'Sales Data', records: 156, lastSync: '2 minutes ago', status: 'synced' },
    { category: 'Inventory', records: 1200, lastSync: '5 minutes ago', status: 'synced' },
    { category: 'Customer Data', records: 89, lastSync: '1 minute ago', status: 'synced' },
    { category: 'Reports', records: 24, lastSync: '10 minutes ago', status: 'pending' },
  ];

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <Cloud size={24} className="me-2 text-info" />
          Cloud Sync
        </h2>
        <div className="d-flex align-items-center">
          {getStatusIcon()}
          <span className="ms-2 text-capitalize">{syncStatus}</span>
        </div>
      </div>

      {/* Sync Status Overview */}
      <div className="row mb-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Sync Status</h5>
            </div>
            <div className="card-body">
              <div className="d-flex align-items-center mb-3">
                <div className={`rounded-circle d-flex align-items-center justify-content-center me-3 ${syncStatus === 'connected' ? 'bg-success' : 'bg-warning'} bg-opacity-20`}
                     style={{ width: '60px', height: '60px' }}>
                  {syncStatus === 'connected' ? <Wifi size={30} className="text-success" /> : <WifiOff size={30} className="text-warning" />}
                </div>
                <div>
                  <h5 className="mb-1">
                    {syncStatus === 'connected' ? 'Connected to Cloud' : 'Connection Issues'}
                  </h5>
                  <p className="text-muted mb-0">
                    Last sync: {lastSync.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="autoSync"
                      checked={autoSync}
                      onChange={(e) => setAutoSync(e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="autoSync">
                      Auto Sync
                    </label>
                  </div>
                </div>
                <div className="col-6">
                  <button
                    className="btn btn-primary btn-sm w-100"
                    onClick={handleManualSync}
                    disabled={syncStatus === 'syncing'}
                  >
                    {syncStatus === 'syncing' ? (
                      <>
                        <RefreshCw size={14} className="me-1 animate-spin" />
                        Syncing...
                      </>
                    ) : (
                      <>
                        <RefreshCw size={14} className="me-1" />
                        Manual Sync
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Cloud Storage Usage</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Storage Used</span>
                  <span>2.3 GB / 10 GB</span>
                </div>
                <div className="progress" style={{ height: '12px' }}>
                  <div className="progress-bar bg-info" style={{ width: '23%' }}></div>
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Bandwidth Used</span>
                  <span>1.2 GB / 5 GB</span>
                </div>
                <div className="progress" style={{ height: '12px' }}>
                  <div className="progress-bar bg-success" style={{ width: '24%' }}></div>
                </div>
              </div>

              <button className="btn btn-outline-primary btn-sm w-100">
                Upgrade Storage
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sync Details */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent">
          <h5 className="card-title mb-0">Data Synchronization</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Data Category</th>
                  <th>Records</th>
                  <th>Last Sync</th>
                  <th>Status</th>
                  <th>Size</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {syncData.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <h6 className="mb-0">{item.category}</h6>
                    </td>
                    <td className="fw-bold">{item.records.toLocaleString()}</td>
                    <td className="text-muted">{item.lastSync}</td>
                    <td>
                      {item.status === 'synced' ? (
                        <span className="badge bg-success">
                          <CheckCircle size={12} className="me-1" />
                          Synced
                        </span>
                      ) : (
                        <span className="badge bg-warning">
                          <RefreshCw size={12} className="me-1" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td>
                      {item.category === 'Sales Data' ? '450 KB' :
                       item.category === 'Inventory' ? '2.1 MB' :
                       item.category === 'Customer Data' ? '180 KB' : '95 KB'}
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary">
                        Force Sync
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Cloud Features */}
      <div className="row mt-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                   style={{ width: '60px', height: '60px' }}>
                <Cloud size={30} className="text-primary" />
              </div>
              <h6>Real-time Backup</h6>
              <p className="text-muted small">All data automatically backed up to secure cloud storage</p>
              <button className="btn btn-outline-primary btn-sm">Configure</button>
            </div>
          </div>
        </div>
        
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                   style={{ width: '60px', height: '60px' }}>
                <CheckCircle size={30} className="text-success" />
              </div>
              <h6>Data Recovery</h6>
              <p className="text-muted small">Restore data from any point in time with one-click recovery</p>
              <button className="btn btn-outline-success btn-sm">View Backups</button>
            </div>
          </div>
        </div>
        
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                   style={{ width: '60px', height: '60px' }}>
                <RefreshCw size={30} className="text-info" />
              </div>
              <h6>Multi-Device Sync</h6>
              <p className="text-muted small">Access your data from any device with instant synchronization</p>
              <button className="btn btn-outline-info btn-sm">Manage Devices</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloudSync;