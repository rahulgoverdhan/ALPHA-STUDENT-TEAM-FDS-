import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const initialForm = {
  name: "",
  role: "",
  email: "",
  details: "",
  image: null,
};

function AddMemberPage() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required";
    if (!formData.role.trim()) nextErrors.role = "Role is required";
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = "Enter a valid email";
    }
    if (!formData.image) nextErrors.image = "Profile image is required";

    return nextErrors;
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (event) => {
    setFormData((prev) => ({ ...prev, image: event.target.files?.[0] || null }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccessMessage("");

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const payload = new FormData();
    payload.append("name", formData.name.trim());
    payload.append("role", formData.role.trim());
    payload.append("email", formData.email.trim());
    payload.append("details", formData.details.trim());
    payload.append("image", formData.image);

    try {
      setSubmitting(true);
      await api.post("/members", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccessMessage("Member added successfully.");
      setErrors({});
      setFormData(initialForm);
      event.target.reset();
    } catch (error) {
      setErrors({
        submit: error.response?.data?.message || "Failed to add member. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page">
      <section className="panel">
        <h2>Add Team Member</h2>
        <p className="muted">Fill in the form below to add a new member.</p>

        <form onSubmit={handleSubmit} className="form">
          <label>
            Name
            <input type="text" name="name" onChange={handleInputChange} required />
            {errors.name && <span className="error">{errors.name}</span>}
          </label>

          <label>
            Role
            <input type="text" name="role" onChange={handleInputChange} required />
            {errors.role && <span className="error">{errors.role}</span>}
          </label>

          <label>
            Email
            <input type="email" name="email" onChange={handleInputChange} required />
            {errors.email && <span className="error">{errors.email}</span>}
          </label>

          <label>
            Additional Details
            <textarea name="details" rows="4" onChange={handleInputChange} />
          </label>

          <label>
            Profile Image
            <input type="file" name="image" accept="image/*" onChange={handleImageChange} required />
            {errors.image && <span className="error">{errors.image}</span>}
          </label>

          {errors.submit && <p className="error">{errors.submit}</p>}
          {successMessage && <p className="success">{successMessage}</p>}

          <div className="actions">
            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? "Saving..." : "Submit"}
            </button>
            <Link to="/" className="btn btn-secondary">
              Back Home
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}

export default AddMemberPage;
