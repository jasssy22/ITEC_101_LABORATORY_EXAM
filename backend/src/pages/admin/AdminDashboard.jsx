import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);

  const fetchData = async () => {
    try {
      const [carsRes, msgsRes] = await Promise.all([
        fetch('/backend/api/cars.php'),
        fetch('/backend/api/messages.php')
      ]);

      if (msgsRes.status === 403 || carsRes.status === 403) {
        localStorage.removeItem('admin_auth');
        navigate('/sharijah/login');
        return;
      }

      const carsData = await carsRes.json();
      setCars(Array.isArray(carsData) ? carsData : []);
      
      const msgsData = await msgsRes.json();
      setMessages(Array.isArray(msgsData) ? msgsData : []);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Basic auth check
    if (!localStorage.getItem('admin_auth')) {
      navigate('/sharijah/login');
      return;
    }
    fetchData();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch('/backend/api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' })
      });
    } catch (e) {
      // ignore
    }
    localStorage.removeItem('admin_auth');
    navigate('/sharijah/login');
  };

  const toggleSoldStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 1 ? 0 : 1;
    try {
      const response = await fetch(`/backend/api/cars.php?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ soldStatus: newStatus })
      });
      if (response.ok) {
        setCars(cars.map(c => c.id === id ? { ...c, soldStatus: newStatus } : c));
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this car?')) return;
    try {
      const response = await fetch(`/backend/api/cars.php?id=${id}`, { method: 'DELETE' });
      if (response.ok) {
        setCars(cars.filter(c => c.id !== id));
      }
    } catch (err) {
      alert('Failed to delete car');
    }
  };

  const toggleMessageStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'unread' ? 'read' : 'unread';
    try {
      const response = await fetch(`/backend/api/messages.php?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        setMessages(messages.map(m => m.id === id ? { ...m, status: newStatus } : m));
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      const response = await fetch(`/backend/api/messages.php?id=${id}`, { method: 'DELETE' });
      if (response.ok) {
        setMessages(messages.filter(m => m.id !== id));
      }
    } catch (err) {
      alert('Failed to delete message');
    }
  };

  if (loading) return <div className="section container text-center">Loading...</div>;

  return (
    <div className="admin-dashboard section">
      <div className="container">
        <div className="dashboard-header section-header">
          <h1 className="section-title">Admin <span>Dashboard</span></h1>
          <div className="dashboard-actions">
            <Link to="/sharijah/cars/add" className="btn btn-primary">Add New Car</Link>
            <button onClick={handleLogout} className="btn btn-outline">Logout</button>
          </div>
        </div>

        <div className="glass-card dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cars.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4">No cars found. Add one!</td>
                </tr>
              ) : cars.map(car => (
                <tr key={car.id}>
                  <td>
                    <img src={car.image || '/placeholder-car.jpg'} alt={car.name} className="table-img" />
                  </td>
                  <td>{car.name}<br/><small className="text-muted">{car.brand} • {car.year}</small></td>
                  <td>
                    {car.salePrice ? (
                      <>
                        <span className="text-muted" style={{textDecoration: 'line-through'}}>₱{parseFloat(car.price).toLocaleString()}</span><br />
                        <span className="text-accent">₱{parseFloat(car.salePrice).toLocaleString()}</span>
                      </>
                    ) : (
                      `₱${parseFloat(car.price).toLocaleString()}`
                    )}
                  </td>
                  <td>
                    <button 
                      className={`status-badge ${car.soldStatus === 1 ? 'sold' : 'available'}`}
                      onClick={() => toggleSoldStatus(car.id, car.soldStatus)}
                    >
                      {car.soldStatus === 1 ? 'Sold' : 'Available'}
                    </button>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <Link to={`/sharijah/cars/edit/${car.id}`} className="btn-sm edit-btn">Edit</Link>
                      <button onClick={() => handleDelete(car.id)} className="btn-sm delete-btn">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="dashboard-header section-header" style={{ marginTop: '60px' }}>
          <h2 className="section-title">Inquiries & <span>Messages</span></h2>
        </div>

        <div className="glass-card dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Sender</th>
                <th>Contact</th>
                <th>Inquiry</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4">No messages yet.</td>
                </tr>
              ) : messages.map(msg => (
                <tr key={msg.id} style={{ opacity: msg.status === 'read' ? 0.7 : 1, fontWeight: msg.status === 'unread' ? '600' : 'normal' }}>
                  <td>{new Date(msg.created_at).toLocaleDateString()}</td>
                  <td>{msg.name}</td>
                  <td>
                    {msg.phone && <div>{msg.phone}</div>}
                    {msg.email !== 'no-email@inquiry.com' && <div className="text-muted"><small>{msg.email}</small></div>}
                  </td>
                  <td>
                    {msg.subject && <div style={{ color: 'var(--accent)', marginBottom: '8px', fontWeight: '600' }}>{msg.subject}</div>}
                    <div style={{ fontSize: '0.9rem', maxWidth: '400px' }}>
                      {msg.message.split('\n').map((line, i) => {
                        if (line.trim().startsWith('http')) {
                          return (
                            <a key={i} href={line.trim()} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginRight: '8px', marginTop: '8px' }}>
                              <img src={line.trim()} alt="Attachment" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border)' }} />
                            </a>
                          );
                        }
                        return <span key={i} style={{ display: 'block', minHeight: line.trim() === '' ? '12px' : 'auto' }}>{line}</span>;
                      })}
                    </div>
                  </td>
                  <td>
                    <button 
                      className={`status-badge ${msg.status === 'unread' ? 'available' : 'sold'}`}
                      onClick={() => toggleMessageStatus(msg.id, msg.status)}
                    >
                      {msg.status === 'unread' ? 'New' : 'Read'}
                    </button>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => handleDeleteMessage(msg.id)} className="btn-sm delete-btn">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
