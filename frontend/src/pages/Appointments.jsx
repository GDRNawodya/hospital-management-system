import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patient_id: '', doctor_id: '', appointment_date: '', notes: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      const [apptRes, patientRes, doctorRes] = await Promise.all([
        api.get('/appointments'),
        api.get('/patients'),
        api.get('/doctors'),
      ]);
      setAppointments(apptRes.data);
      setPatients(patientRes.data);
      setDoctors(doctorRes.data);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/appointments', form);
      setForm({ patient_id: '', doctor_id: '', appointment_date: '', notes: '' });
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create appointment');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment?')) return;
    try {
      await api.delete(`/appointments/${id}`);
      fetchAll();
    } catch (err) {
      setError('Failed to delete appointment');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 800, margin: '30px auto' }}>
      <h2>Appointments</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 30, maxWidth: 400 }}>
        <h3>Book New Appointment</h3>

        <select
          name="patient_id" value={form.patient_id} onChange={handleChange} required
          style={{ width: '100%', marginBottom: 10 }}
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>{p.full_name}</option>
          ))}
        </select>

        <select
          name="doctor_id" value={form.doctor_id} onChange={handleChange} required
          style={{ width: '100%', marginBottom: 10 }}
        >
          <option value="">Select Doctor</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>{d.full_name} ({d.specialty})</option>
          ))}
        </select>

        <input
          name="appointment_date" type="datetime-local" value={form.appointment_date}
          onChange={handleChange} required
          style={{ width: '100%', marginBottom: 10 }}
        />

        <textarea
          name="notes" placeholder="Notes" value={form.notes}
          onChange={handleChange}
          style={{ width: '100%', marginBottom: 10, minHeight: 60 }}
        />

        {error && <p style={{ color: '#dc2626', marginBottom: 10 }}>{error}</p>}
        <button type="submit" style={{ width: '100%' }}>
          Book Appointment
        </button>
      </form>

      <h3>Appointment List</h3>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>ID</th><th>Patient</th><th>Doctor</th><th>Date</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.patient_name}</td>
                <td>{a.doctor_name}</td>
                <td>{new Date(a.appointment_date).toLocaleString()}</td>
                <td>{a.status}</td>
                <td>
                  <button
                    onClick={() => handleDelete(a.id)}
                    style={{ background: '#dc2626', padding: '6px 12px' }}
                  >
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