import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const CreateEvent = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", date: "", location: "", capacity: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.title || !form.description || !form.date || !form.location || !form.capacity) {
      return setError("All fields are required");
    }
    try {
      // The axios interceptor adds the token; backend checks role = organiser.
      await api.post("/events", { ...form, capacity: Number(form.capacity) });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create event");
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card-panel">
        <div className="eyebrow">Organiser tools</div>
        <h2>Create an event</h2>
        {error && <div className="alert err">{error}</div>}
        <div className="field">
          <label>Title</label>
          <input className="input" name="title" placeholder="Summer Tech Summit" onChange={handleChange} />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea className="textarea" name="description" placeholder="What's it about?" onChange={handleChange} />
        </div>
        <div className="field">
          <label>Date</label>
          <input className="input" name="date" type="date" onChange={handleChange} />
        </div>
        <div className="field">
          <label>Location</label>
          <input className="input" name="location" placeholder="Auckland, NZ" onChange={handleChange} />
        </div>
        <div className="field">
          <label>Capacity</label>
          <input className="input" name="capacity" type="number" placeholder="50" onChange={handleChange} />
        </div>
        <button className="btn block" onClick={handleSubmit}>Publish event →</button>
      </div>
    </div>
  );
};

export default CreateEvent;
