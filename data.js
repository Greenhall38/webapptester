// In-memory seed data for the Pulse Fitness Club mockup.
// Nothing is persisted to disk — state resets whenever the server restarts.

let memberCount = 1842;
let bookingIdCounter = 1000;
let membershipIdCounter = 5000;

const classes = [
  { id: 1, day: "Mon", time: "06:00", name: "Sunrise HIIT", category: "HIIT", trainer: "Jade Coker", spots: 4, capacity: 16 },
  { id: 2, day: "Mon", time: "09:30", name: "Power Yoga", category: "Yoga", trainer: "Amir Reyes", spots: 8, capacity: 20 },
  { id: 3, day: "Mon", time: "17:30", name: "Strength Foundations", category: "Strength", trainer: "Leo Marsh", spots: 2, capacity: 12 },
  { id: 4, day: "Mon", time: "18:30", name: "Boxing Bootcamp", category: "Boxing", trainer: "Nina Osei", spots: 6, capacity: 18 },
  { id: 5, day: "Tue", time: "06:00", name: "Spin Sprint", category: "Spin", trainer: "Jade Coker", spots: 5, capacity: 24 },
  { id: 6, day: "Tue", time: "12:00", name: "Lunch Express HIIT", category: "HIIT", trainer: "Leo Marsh", spots: 3, capacity: 16 },
  { id: 7, day: "Tue", time: "18:00", name: "CrossFit WOD", category: "CrossFit", trainer: "Nina Osei", spots: 0, capacity: 14 },
  { id: 8, day: "Wed", time: "06:30", name: "Vinyasa Flow", category: "Yoga", trainer: "Amir Reyes", spots: 10, capacity: 20 },
  { id: 9, day: "Wed", time: "17:00", name: "Strength Foundations", category: "Strength", trainer: "Leo Marsh", spots: 7, capacity: 12 },
  { id: 10, day: "Wed", time: "19:00", name: "Boxing Bootcamp", category: "Boxing", trainer: "Nina Osei", spots: 9, capacity: 18 },
  { id: 11, day: "Thu", time: "06:00", name: "Sunrise HIIT", category: "HIIT", trainer: "Jade Coker", spots: 1, capacity: 16 },
  { id: 12, day: "Thu", time: "10:00", name: "Spin Sprint", category: "Spin", trainer: "Jade Coker", spots: 12, capacity: 24 },
  { id: 13, day: "Thu", time: "18:30", name: "CrossFit WOD", category: "CrossFit", trainer: "Nina Osei", spots: 4, capacity: 14 },
  { id: 14, day: "Fri", time: "06:00", name: "Power Yoga", category: "Yoga", trainer: "Amir Reyes", spots: 14, capacity: 20 },
  { id: 15, day: "Fri", time: "17:30", name: "Strength Foundations", category: "Strength", trainer: "Leo Marsh", spots: 5, capacity: 12 },
  { id: 16, day: "Sat", time: "08:00", name: "Boxing Bootcamp", category: "Boxing", trainer: "Nina Osei", spots: 11, capacity: 18 },
  { id: 17, day: "Sat", time: "09:15", name: "CrossFit WOD", category: "CrossFit", trainer: "Leo Marsh", spots: 6, capacity: 14 },
  { id: 18, day: "Sun", time: "09:00", name: "Vinyasa Flow", category: "Yoga", trainer: "Amir Reyes", spots: 16, capacity: 20 }
];

const trainers = [
  { id: 1, name: "Jade Coker", role: "Head Coach · HIIT & Spin", bio: "12 years coaching high-intensity and endurance programs.", initials: "JC" },
  { id: 2, name: "Amir Reyes", role: "Yoga & Mobility", bio: "Ex-physio turned yoga instructor, specialises in recovery.", initials: "AR" },
  { id: 3, name: "Leo Marsh", role: "Strength & Conditioning", bio: "Powerlifting champion, runs our Strength Foundations program.", initials: "LM" },
  { id: 4, name: "Nina Osei", role: "Boxing & CrossFit", bio: "Former amateur boxer, brings the energy to every session.", initials: "NO" }
];

const plans = [
  { id: "basic", name: "Basic", price: 19, period: "week", perks: ["Gym floor access", "Free fitness assessment", "App tracking"] },
  { id: "premium", name: "Premium", price: 29, period: "week", perks: ["Everything in Basic", "Unlimited group classes", "1 PT session / month"], featured: true },
  { id: "elite", name: "Elite", price: 45, period: "week", perks: ["Everything in Premium", "Weekly PT session", "Recovery zone & sauna access"] }
];

const bookings = [];
const memberships = [];
const messages = [];

module.exports = {
  classes,
  trainers,
  plans,
  bookings,
  memberships,
  messages,
  getMemberCount: () => memberCount,
  incrementMemberCount: () => ++memberCount,
  nextBookingId: () => ++bookingIdCounter,
  nextMembershipId: () => ++membershipIdCounter
};
