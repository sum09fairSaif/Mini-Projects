const referrals = [
  {
    patient: "Nomsa Dlamini",
    stage: "Awaiting imaging completion",
    facility: "Metro Imaging Center",
    due: "Overdue by 2 days",
    status: "overdue",
  },
  {
    patient: "Daniel Okoro",
    stage: "Result available, return visit needed",
    facility: "Oncology Clinic A",
    due: "Today, 16:00",
    status: "today",
  },
  {
    patient: "Amina Hassan",
    stage: "Biopsy scheduled",
    facility: "Regional Surgical Unit",
    due: "Tomorrow, 11:30",
    status: "upcoming",
  },
  {
    patient: "Lerato Mokoena",
    stage: "Pathology pending",
    facility: "Central Path Lab",
    due: "Overdue by 1 day",
    status: "overdue",
  },
  {
    patient: "Paul Njoroge",
    stage: "Completed and reviewed",
    facility: "Oncology Clinic C",
    due: "Closed",
    status: "completed",
  },
];

const queueBody = document.getElementById("queue-body");
const filterButtons = document.querySelectorAll(".seg");
const activeReferralsEl = document.getElementById("kpi-active");
const overdueReferralsEl = document.getElementById("kpi-overdue");
const themeToggle = document.getElementById("theme-toggle");

function statusChip(status) {
  if (status === "overdue") return '<span class="chip chip-danger">Overdue</span>';
  if (status === "today") return '<span class="chip chip-warning">Due today</span>';
  if (status === "completed") return '<span class="chip chip-success">Complete</span>';
  return '<span class="chip">In progress</span>';
}

function renderQueue(filter = "all") {
  const filtered = referrals.filter((item) => {
    if (filter === "all") return item.status !== "completed";
    if (filter === "today") return item.status === "today";
    if (filter === "overdue") return item.status === "overdue";
    return true;
  });

  queueBody.innerHTML = filtered
    .map(
      (item) => `
        <tr>
          <td>${item.patient}</td>
          <td>${item.stage}</td>
          <td>${item.facility}</td>
          <td>${item.due}</td>
          <td>${statusChip(item.status)}</td>
        </tr>
      `,
    )
    .join("");
}

function updateKpis() {
  const active = referrals.filter((item) => item.status !== "completed").length;
  const overdue = referrals.filter((item) => item.status === "overdue").length;
  activeReferralsEl.textContent = String(active);
  overdueReferralsEl.textContent = String(overdue);
}

function applyStoredTheme() {
  const storedTheme = localStorage.getItem("crp-theme");
  if (storedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark");
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderQueue(button.dataset.filter || "all");
  });
});

themeToggle.addEventListener("click", () => {
  const isDark = document.body.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.body.removeAttribute("data-theme");
    localStorage.setItem("crp-theme", "light");
  } else {
    document.body.setAttribute("data-theme", "dark");
    localStorage.setItem("crp-theme", "dark");
  }
});

applyStoredTheme();
updateKpis();
renderQueue();
