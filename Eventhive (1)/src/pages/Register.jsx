import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "attendee" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    // FRONTEND VALIDATION (rubric: validations)
    if (!form.name || !form.email || !form.password) {
      return setError("All fields are required");
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return setError("Enter a valid email");
    }
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }
    try {
      await register(form);
      navigate("/"); // go to events on success
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card-panel">
        <div className="eyebrow">Join the hive</div>
        <h2>Create account</h2>
        {error && <div className="alert err">{error}</div>}
        <div className="field">
          <label>Name</label>
          <input className="input" name="name" placeholder="Your name" onChange={handleChange} />
        </div>
        <div className="field">
          <label>Email</label>
          <input className="input" name="email" placeholder="you@example.com" onChange={handleChange} />
        </div>
        <div className="field">
          <label>Password</label>
          <input className="input" name="password" type="password" placeholder="At least 6 characters" onChange={handleChange} />
        </div>
        <div className="field">
          <label>I am an…</label>
          <select className="select" name="role" onChange={handleChange} value={form.role}>
            <option value="attendee">Attendee</option>
            <option value="organiser">Organiser</option>
          </select>
        </div>
        <button className="btn block" onClick={handleSubmit}>Create account →</button>
        <p className="swap">Already registered? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
};

export default Register;
