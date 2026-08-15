import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>Welcome, {user?.username} ({user?.role})</h2>
      <nav style={{ marginBottom: 20 }}>
  <Link to="/patients" style={{ marginRight: 15 }}>Patients</Link>
  <Link to="/doctors" style={{ marginRight: 15 }}>Doctors</Link>
  <Link to="/appointments">Appointments</Link>
</nav>
      <button onClick={logout}>Logout</button>
    </div>
  );
}