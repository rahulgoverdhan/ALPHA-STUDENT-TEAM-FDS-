import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function MemberDetailsPage() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMember = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/members/${id}`);
        setMember(response.data);
      } catch (_error) {
        setError("Could not fetch member details.");
      } finally {
        setLoading(false);
      }
    };

    fetchMember();
  }, [id]);

  const imageUrl = member
    ? `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/uploads/${member.image}`
    : "";

  return (
    <main className="page">
      <section className="panel">
        <h2>Member Details</h2>

        <div className="actions">
          <Link to="/members" className="btn btn-secondary">
            Back to Members
          </Link>
        </div>

        {loading && <p className="muted">Loading member details...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && member && (
          <article className="details-card">
            <img src={imageUrl} alt={`${member.name} profile`} className="details-image" />
            <h3>{member.name}</h3>
            <p>
              <strong>Role:</strong> {member.role}
            </p>
            <p>
              <strong>Email:</strong> {member.email}
            </p>
            <p>
              <strong>Additional Details:</strong> {member.details || "No additional details provided."}
            </p>
          </article>
        )}
      </section>
    </main>
  );
}

export default MemberDetailsPage;
