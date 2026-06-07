import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.email || !form.password) return setError("All fields are required");
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card-panel">
        <div className="eyebrow">Welcome back</div>
        <h2>Sign in</h2>
        {error && <div className="alert err">{error}</div>}
        <div className="field">
          <label>Email</label>
          <input className="input" name="email" placeholder="you@example.com" onChange={handleChange} />
        </div>
        <div className="field">
          <label>Password</label>
          <input className="input" name="password" type="password" placeholder="••••••••" onChange={handleChange} />
        </div>
        <button className="btn block" onClick={handleSubmit}>Sign in →</button>
        <p className="swap">New here? <Link to="/register">Create an account</Link></p>
      </div>
    </div>
  );
};

export default Login;
