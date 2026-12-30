import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <section className="card">
      <h1>Welcome, {user.name}</h1>
      <p className="muted">You are signed in as {user.email}. Build your first feature here.</p>
    </section>
  );
}
