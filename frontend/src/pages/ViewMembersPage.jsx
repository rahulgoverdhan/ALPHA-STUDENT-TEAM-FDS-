import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MemberCard from "../components/MemberCard";
import api from "../services/api";

function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const imageBaseUrl = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/uploads`;

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setLoading(true);
        const response = await api.get("/members");
        setMembers(response.data);
      } catch (_error) {
        setError("Could not fetch members. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  return (
    <main className="page">
      <section className="panel">
        <h2>Team Members</h2>
        <p className="muted">Browse all added student team members.</p>

        <div className="actions">
          <Link to="/" className="btn btn-secondary">
            Back Home
          </Link>
          <Link to="/add-member" className="btn">
            Add Member
          </Link>
        </div>

        {loading && <p className="muted">Loading members...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && members.length === 0 && (
          <p className="empty-state">No members found. Add your first team member.</p>
        )}

        <div className="member-grid">
          {members.map((member) => (
            <MemberCard key={member._id} member={member} imageBaseUrl={imageBaseUrl} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default ViewMembersPage;
