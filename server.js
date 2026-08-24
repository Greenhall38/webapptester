const express = require("express");
const path = require("path");
const db = require("./data");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---- Stats ----
app.get("/api/stats", (req, res) => {
  res.json({
    members: db.getMemberCount(),
    trainers: db.trainers.length,
    classesPerWeek: db.classes.length,
    locations: 3
  });
});

// ---- Classes / timetable ----
app.get("/api/classes", (req, res) => {
  const { day, category } = req.query;
  let result = db.classes;
  if (day) result = result.filter(c => c.day === day);
  if (category && category !== "All") result = result.filter(c => c.category === category);
  res.json(result);
});

// ---- Bookings ----
app.post("/api/bookings", (req, res) => {
  const { classId, name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required." });
  }
  const cls = db.classes.find(c => c.id === Number(classId));
  if (!cls) return res.status(404).json({ error: "Class not found." });
  if (cls.spots <= 0) return res.status(409).json({ error: "That class is fully booked." });

  cls.spots -= 1;
  const booking = {
    id: db.nextBookingId(),
    classId: cls.id,
    className: cls.name,
    day: cls.day,
    time: cls.time,
    name,
    email,
    createdAt: new Date().toISOString()
  };
  db.bookings.push(booking);
  res.status(201).json({ booking, spotsRemaining: cls.spots });
});

// ---- Trainers ----
app.get("/api/trainers", (req, res) => {
  res.json(db.trainers);
});

// ---- Membership plans + signup ----
app.get("/api/plans", (req, res) => {
  res.json(db.plans);
});

app.post("/api/memberships", (req, res) => {
  const { planId, name, email } = req.body;
  const plan = db.plans.find(p => p.id === planId);
  if (!plan) return res.status(404).json({ error: "Plan not found." });
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required." });
  }

  const membership = {
    id: db.nextMembershipId(),
    planId: plan.id,
    planName: plan.name,
    name,
    email,
    createdAt: new Date().toISOString()
  };
  db.memberships.push(membership);
  const members = db.incrementMemberCount();
  res.status(201).json({ membership, members });
});

// ---- Contact form ----
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email and message are required." });
  }
  const entry = { id: db.messages.length + 1, name, email, message, createdAt: new Date().toISOString() };
  db.messages.push(entry);
  res.status(201).json({ ok: true, entry });
});

app.listen(PORT, () => {
  console.log(`Pulse Fitness Club running at http://localhost:${PORT}`);
});
