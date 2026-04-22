import React, { useState, useEffect } from 'react';
import { Package, User, LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import Button from '../components/ui/Button';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // Fetch profile
        const profileRes = await api.users.getProfile();
        if (profileRes.data) {
           setProfile(profileRes.data);
           
           const names = (profileRes.data.name || '').split(' ');
           setFormData({
             firstName: names[0] || '',
             lastName: names.slice(1).join(' ') || '',
             email: profileRes.data.email || '',
             phone: profileRes.data.phone || ''
           });
        }
        
      } catch (err) {
        console.error("Dashboard error:", err);
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setIsPageLoading(false);
      }
    };
    
    fetchUserData();
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await api.users.updateProfile({
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        phone: formData.phone
      });
      
      setProfile(prev => ({
        ...prev,
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        phone: formData.phone
      }));
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  if (isPageLoading) {
     return <div className="loading-state" style={{ padding: '100px', textAlign: 'center' }}>Loading profile...</div>;
  }

  return (
    <div className="dashboard-page container">
      <div className="dashboard-header">
        <div className="profile-info">
          <div className="profile-avatar">
            <User size={32} />
          </div>
          <div>
            <h1 className="profile-name">{profile?.name || 'User'}</h1>
            <p className="profile-email text-muted">{profile?.email || ''}</p>
          </div>
        </div>
        <Button variant="outline" onClick={handleLogout} className="logout-btn">
          <LogOut size={16} /> Logout
        </Button>
      </div>

      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <nav className="dashboard-nav">
            <button 
              className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <Package size={20} /> My Orders
            </button>
            <button 
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <Settings size={20} /> Account Settings
            </button>
          </nav>
        </aside>

        <main className="dashboard-content">
          {activeTab === 'orders' && (
            <div className="panel animate-fade-in">
              <h2 className="panel-title">Order History</h2>
              
              <div className="orders-list">
                 {/* Empty state for mock orders */}
                 <div style={{ padding: '20px', textAlign: 'center', background: '#f9fafb', borderRadius: '8px' }}>
                    <p className="text-muted">You have not placed any orders yet.</p>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="panel animate-fade-in">
              <h2 className="panel-title">Account Settings</h2>
              
              {error && <div style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: '#fee', color: '#c00', borderRadius: '4px', border: '1px solid #fcc' }}>{error}</div>}
              {success && <div style={{ padding: '1rem', marginBottom: '1rem', backgroundColor: '#efe', color: '#0a0', borderRadius: '4px', border: '1px solid #cfc' }}>{success}</div>}
              
              <form className="profile-form" onSubmit={handleSaveChanges}>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} readOnly style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }} title="Email cannot be changed" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} />
                </div>
                <Button variant="primary" type="submit" className="mt-4" disabled={isLoading}>
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </Button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
