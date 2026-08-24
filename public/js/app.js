const state = {
  day: "Mon",
  category: "All"
};

// ---------- Toast ----------
function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.toggle("err", isError);
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 3200);
}

// ---------- Stats ----------
async function loadStats() {
  const res = await fetch("/api/stats");
  const stats = await res.json();
  document.getElementById("statMembers").textContent = stats.members.toLocaleString();
  document.getElementById("statClasses").textContent = stats.classesPerWeek;
  document.getElementById("statTrainers").textContent = stats.trainers;
  document.getElementById("statLocations").textContent = stats.locations;
}

// ---------- Timetable ----------
async function loadClasses() {
  const list = document.getElementById("classList");
  list.innerHTML = '<p class="loading">Loading classes…</p>';
  const params = new URLSearchParams({ day: state.day, category: state.category });
  const res = await fetch(`/api/classes?${params}`);
  const items = await res.json();

  if (!items.length) {
    list.innerHTML = '<p class="empty">No classes match that filter.</p>';
    return;
  }

  list.innerHTML = items.map(c => {
    const spotsClass = c.spots === 0 ? "full" : c.spots <= 3 ? "low" : "";
    const spotsLabel = c.spots === 0 ? "Fully booked" : `${c.spots} spots left`;
    return `
      <div class="class-row">
        <div class="class-time">${c.time}</div>
        <div class="class-info">
          <h4>${c.name} <span class="class-cat">${c.category}</span></h4>
          <span>with ${c.trainer}</span>
        </div>
        <div class="class-spots ${spotsClass}">${spotsLabel}</div>
        <button class="btn btn-accent" ${c.spots === 0 ? "disabled" : ""} data-book-class="${c.id}" data-class-name="${c.name}">
          ${c.spots === 0 ? "Full" : "Book"}
        </button>
      </div>`;
  }).join("");

  list.querySelectorAll("[data-book-class]").forEach(btn => {
    btn.addEventListener("click", () => {
      openModal("join-modal", {
        title: `Book: ${btn.dataset.className}`,
        subtitle: "Reserve your spot — we'll email a confirmation.",
        classId: btn.dataset.bookClass
      });
    });
  });
}

document.getElementById("dayFilters").addEventListener("click", e => {
  const btn = e.target.closest("[data-day]");
  if (!btn) return;
  state.day = btn.dataset.day;
  document.querySelectorAll("#dayFilters .chip").forEach(c => c.classList.remove("is-active"));
  btn.classList.add("is-active");
  loadClasses();
});

document.getElementById("categoryFilters").addEventListener("click", e => {
  const btn = e.target.closest("[data-cat]");
  if (!btn) return;
  state.category = btn.dataset.cat;
  document.querySelectorAll("#categoryFilters .chip").forEach(c => c.classList.remove("is-active"));
  btn.classList.add("is-active");
  loadClasses();
});

// ---------- Trainers ----------
async function loadTrainers() {
  const grid = document.getElementById("trainerGrid");
  const res = await fetch("/api/trainers");
  const trainers = await res.json();
  grid.innerHTML = trainers.map(t => `
    <div class="trainer-card">
      <div class="trainer-avatar">${t.initials}</div>
      <h3>${t.name}</h3>
      <p class="trainer-role">${t.role}</p>
      <p>${t.bio}</p>
    </div>
  `).join("");
}

// ---------- Plans ----------
async function loadPlans() {
  const grid = document.getElementById("planGrid");
  const res = await fetch("/api/plans");
  const plans = await res.json();
  grid.innerHTML = plans.map(p => `
    <div class="plan-card ${p.featured ? "featured" : ""}">
      ${p.featured ? '<span class="plan-badge">Most Popular</span>' : ""}
      <h3>${p.name}</h3>
      <div class="plan-price">
        <span class="amount">$${p.price}</span>
        <span class="period">/ ${p.period}</span>
      </div>
      <ul class="plan-perks">
        ${p.perks.map(perk => `<li>${perk}</li>`).join("")}
      </ul>
      <button class="btn btn-accent btn-block" data-join-plan="${p.id}" data-plan-name="${p.name}">Join Now</button>
    </div>
  `).join("");

  grid.querySelectorAll("[data-join-plan]").forEach(btn => {
    btn.addEventListener("click", () => {
      openModal("join-modal", {
        title: `Join: ${btn.dataset.planName}`,
        subtitle: "Sign up now — no lock-in contract.",
        planId: btn.dataset.joinPlan
      });
    });
  });
}

// ---------- Modal ----------
function openModal(id, { title, subtitle, classId, planId }) {
  const modal = document.getElementById(id);
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalSubtitle").textContent = subtitle;
  document.getElementById("modalClassId").value = classId || "";
  document.getElementById("modalPlanId").value = planId || "";
  document.getElementById("modalStatus").textContent = "";
  document.getElementById("modalStatus").className = "form-status";
  document.getElementById("modalForm").reset();
  document.getElementById("modalClassId").value = classId || "";
  document.getElementById("modalPlanId").value = planId || "";
  modal.classList.add("show");
}

function closeModal() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("show"));
}

document.querySelectorAll("[data-open-modal]").forEach(btn => {
  btn.addEventListener("click", () => openModal(btn.dataset.openModal, {
    title: "Book a Free Trial",
    subtitle: "Fill in your details and our team will lock in your spot."
  }));
});
document.querySelectorAll("[data-close-modal]").forEach(btn => btn.addEventListener("click", closeModal));
document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
});

document.getElementById("modalForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const submitBtn = document.getElementById("modalSubmit");
  const status = document.getElementById("modalStatus");
  const classId = form.classId.value;
  const planId = form.planId.value;
  const name = form.name.value;
  const email = form.email.value;

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting…";

  try {
    let res, body;
    if (planId) {
      res = await fetch("/api/memberships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId, name, email })
      });
      body = await res.json();
      if (!res.ok) throw new Error(body.error);
      status.textContent = `Welcome, ${name}! Membership #${body.membership.id} confirmed.`;
      status.classList.add("ok");
      showToast(`🎉 Membership confirmed — welcome ${name}!`);
      loadStats();
    } else {
      res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId, name, email })
      });
      body = await res.json();
      if (!res.ok) throw new Error(body.error);
      status.textContent = `Booked! Confirmation #${body.booking.id} sent to ${email}.`;
      status.classList.add("ok");
      showToast(`✅ Class booked — see you there, ${name}!`);
      loadClasses();
    }
    setTimeout(closeModal, 1400);
  } catch (err) {
    status.textContent = err.message || "Something went wrong.";
    status.classList.add("err");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Confirm";
  }
});

// ---------- Contact form ----------
document.getElementById("contactForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById("contactStatus");
  const button = form.querySelector("button");
  const payload = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };

  button.disabled = true;
  button.textContent = "Sending…";

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error);
    status.textContent = "Message sent — we'll be in touch soon!";
    status.className = "form-status ok";
    showToast("📨 Message sent to Pulse Fitness Club");
    form.reset();
  } catch (err) {
    status.textContent = err.message || "Something went wrong.";
    status.className = "form-status err";
  } finally {
    button.disabled = false;
    button.textContent = "Send Message";
  }
});

// ---------- Mobile nav ----------
document.getElementById("navBurger").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("show-mobile");
});

// ---------- Init ----------
loadStats();
loadClasses();
loadTrainers();
loadPlans();
