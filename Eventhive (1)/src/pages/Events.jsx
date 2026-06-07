import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { cacheEvents, getCachedEvents } from "../db/offlineDB";

const Events = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [offline, setOffline] = useState(false);
  const [msg, setMsg] = useState("");

  const load = async () => {
    try {
      // Try the network first.
      const res = await api.get("/events");
      setEvents(res.data);
      await cacheEvents(res.data); // save for offline use
      setOffline(false);
    } catch (err) {
      // Network failed -> fall back to IndexedDB cache.
      const cached = await getCachedEvents();
      setEvents(cached);
      setOffline(true);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Attendee registers for an event; refresh the list so the count updates.
  const handleRegister = async (id) => {
    setMsg("");
    try {
      const res = await api.post(`/events/${id}/register`);
      setMsg(res.data.message || "Registered");
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Could not register");
    }
  };

  return (
    <div className="page">
      <div className="events-head">
        <div>
          <div className="eyebrow">What's on</div>
          <h2>Upcoming Events</h2>
        </div>
        {offline && <span className="offline-pill">● Offline — cached</span>}
      </div>

      {msg && <div className="alert ok">{msg}</div>}
      {events.length === 0 && <p className="empty">No events yet — check back soon.</p>}

      {events.map((e, i) => {
        const count = e.attendees?.length || 0;
        const full = count >= e.capacity;
        return (
          <article key={e._id} className="ticket" style={{ animationDelay: `${i * 0.07}s` }}>
            <div className="ticket-body">
              <h3>{e.title}</h3>
              <p className="ticket-desc">{e.description}</p>
              <div className="meta">
                <span>📅 {new Date(e.date).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</span>
                <span>📍 {e.location}</span>
              </div>
              {e.organiser?.name && <div className="ticket-organiser">Hosted by {e.organiser.name}</div>}
              {/* Only logged-in attendees can register */}
              {user?.role === "attendee" && (
                <button className="btn" style={{ marginTop: 12 }} onClick={() => handleRegister(e._id)} disabled={full}>
                  {full ? "Sold out" : "Register →"}
                </button>
              )}
            </div>
            <div className="stub">
              <div className="cap-num">{count}/{e.capacity}</div>
              <div className="cap-lbl">Seats</div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default Events;
