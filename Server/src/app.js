const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const venueRoutes = require("./routes/venueRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

app.use(cors());            // allow the React frontend to call this API
app.use(express.json());    // parse JSON bodies into req.body

app.get("/", (req, res) => res.send("EventHive API running"));
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/venues", venueRoutes);

// Error middleware LAST so it catches everything above.
app.use(notFound);
app.use(errorHandler);

module.exports = app; // exported (not started) so tests can use it

