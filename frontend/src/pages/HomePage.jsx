import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main className="centered-page">
      <section className="panel">
        <h1>Alpha Student Team</h1>
        <p>Welcome to the Student Team Members Management Application.</p>
        <div className="actions">
          <Link to="/add-member" className="btn">
            Add Member
          </Link>
          <Link to="/members" className="btn btn-secondary">
            View Members
          </Link>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
