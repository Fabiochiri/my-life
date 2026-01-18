const menu = document.getElementById("sideMenu");
const menuBtn = document.getElementById("menuBtn");

menuBtn.onclick = () => {
  menu.style.left = menu.style.left === "0px" ? "-75%" : "0px";
};

function openSection(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  menu.style.left = "-75%";
}

/* EVENTI */
let events = JSON.parse(localStorage.getItem("events")) || [];

function addEvent() {
  const date = eventDate.value;
  const title = eventTitle.value;
  const note = eventNote.value;
  events.push({ date, title, note });
  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
}

function renderEvents() {
  eventList.innerHTML = "";
  events.forEach(e => {
    const li = document.createElement("li");
    li.textContent = `${e.date} - ${e.title}`;
    eventList.appendChild(li);
  });
}
renderEvents();

/* OBBIETTIVI */
let goals = JSON.parse(localStorage.getItem("goals")) || [];

function addGoal() {
  const title = prompt("Titolo obbiettivo");
  if (!title) return;
  goals.push({ title, done: false });
  localStorage.setItem("goals", JSON.stringify(goals));
  renderGoals();
}

function renderGoals() {
  goalList.innerHTML = "";
  goals.forEach((g, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span style="color:${g.done ? 'green':'yellow'}">●</span> ${g.title}`;
    li.onclick = () => {
      g.done = !g.done;
      localStorage.setItem("goals", JSON.stringify(goals));
      renderGoals();
    };
    li.oncontextmenu = e => {
      e.preventDefault();
      goals.splice(i,1);
      localStorage.setItem("goals", JSON.stringify(goals));
      renderGoals();
    };
    goalList.appendChild(li);
  });
}
renderGoals();

/* PWA */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
