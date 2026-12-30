import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="card narrow">
      <h1>MERN Starter</h1>
      <p className="muted">A React, Express, MongoDB, and Node project with authentication already wired up.</p>
      <Link className="btn" to="/register">Get started</Link>
    </section>
  );
}
