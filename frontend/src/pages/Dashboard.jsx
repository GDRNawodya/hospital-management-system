import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>Welcome, {user?.username} ({user?.role})</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}