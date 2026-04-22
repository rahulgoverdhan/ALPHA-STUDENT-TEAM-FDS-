import { Link } from "react-router-dom";

function MemberCard({ member, imageBaseUrl }) {
  return (
    <article className="member-card">
      <img
        src={`${imageBaseUrl}/${member.image}`}
        alt={`${member.name} profile`}
        className="member-image"
      />
      <h3>{member.name}</h3>
      <p className="role">{member.role}</p>
      <Link to={`/members/${member._id}`} className="btn btn-secondary">
        View Details
      </Link>
    </article>
  );
}

export default MemberCard;
