import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Doctors() {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    full_name: '', specialty: '', phone: '', email: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      const res = await api.get('/doctors');
      setDoctors(res.data);
    } catch (err) {
      setError('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this doctor?')) return;
    try {
      await api.delete(`/doctors/${id}`);
      fetchDoctors();
    } catch (err) {
      setError('Failed to delete doctor');
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/doctors', form);
      setForm({ full_name: '', specialty: '', phone: '', email: '' });
      fetchDoctors();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add doctor');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 700, margin: '30px auto' }}>
      <h2>Doctors</h2>

      {user?.role === 'admin' ? (
        <form onSubmit={handleSubmit} style={{ marginBottom: 30, maxWidth: 400 }}>
          <h3>Add New Doctor</h3>
          <input
            name="full_name" placeholder="Full Name" value={form.full_name}
            onChange={handleChange} required
            style={{ width: '100%', marginBottom: 10 }}
          />
          <input
            name="specialty" placeholder="Specialty" value={form.specialty}
            onChange={handleChange}
            style={{ width: '100%', marginBottom: 10 }}
          />
          <input
            name="phone" placeholder="Phone" value={form.phone}
            onChange={handleChange}
            style={{ width: '100%', marginBottom: 10 }}
          />
          <input
            name="email" type="email" placeholder="Email" value={form.email}
            onChange={handleChange}
            style={{ width: '100%', marginBottom: 10 }}
          />
          {error && <p style={{ color: '#dc2626', marginBottom: 10 }}>{error}</p>}
          <button type="submit" style={{ width: '100%' }}>
            Add Doctor
          </button>
        </form>
      ) : (
        <p style={{ color: 'var(--text)', marginBottom: 20 }}>Only admins can add doctors.</p>
      )}

      <h3>Doctor List</h3>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Specialty</th><th>Phone</th><th>Email</th>
              {user?.role === 'admin' && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td><td>{d.full_name}</td><td>{d.specialty}</td>
                <td>{d.phone}</td><td>{d.email}</td>
                {user?.role === 'admin' && (
                  <td>
                    <button
                      onClick={() => handleDelete(d.id)}
                      style={{ background: '#dc2626', padding: '6px 12px' }}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}