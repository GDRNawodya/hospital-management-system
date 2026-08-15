import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    full_name: '', nic: '', dob: '', gender: '', phone: '', address: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      const res = await api.get('/patients');
      setPatients(res.data);
    } catch (err) {
      setError('Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;
    try {
      await api.delete(`/patients/${id}`);
      fetchPatients();
    } catch (err) {
      setError('Failed to delete patient');
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/patients', form);
      setForm({ full_name: '', nic: '', dob: '', gender: '', phone: '', address: '' });
      fetchPatients();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add patient');
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>Patients</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 30, maxWidth: 400 }}>
        <h3>Add New Patient</h3>
        <input
          name="full_name" placeholder="Full Name" value={form.full_name}
          onChange={handleChange} required
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
        />
        <input
          name="nic" placeholder="NIC" value={form.nic}
          onChange={handleChange}
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
        />
        <input
          name="dob" type="date" value={form.dob}
          onChange={handleChange}
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
        />
        <select
          name="gender" value={form.gender} onChange={handleChange}
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input
          name="phone" placeholder="Phone" value={form.phone}
          onChange={handleChange}
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
        />
        <input
          name="address" placeholder="Address" value={form.address}
          onChange={handleChange}
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
        />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" style={{ width: '100%', padding: 10 }}>
          Add Patient
        </button>
      </form>

      <h3>Patient List</h3>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>NIC</th><th>Phone</th><th>Gender</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td><td>{p.full_name}</td><td>{p.nic}</td>
                <td>{p.phone}</td><td>{p.gender}</td>
                <td>
                  <button onClick={() => handleDelete(p.id)} style={{ color: 'red' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}