// ====== EDIT ONLY THE TEXT INSIDE "QUOTES". Never delete quotes, commas or brackets. ======
// Do not type a double quote (") inside the text. Use a single quote (') if needed.
const API_URL = "https://future-fs-01-eoyy.onrender.com/api/contact"; // replace with your Render URL after deploying

const skills = {
  "Frontend": ["HTML5", "CSS3", "JavaScript", "React", "Responsive design"],
  "Backend": ["Node.js", "Express", "REST APIs"],
  "Database and Tools": ["MongoDB", "MySQL", "Git", "GitHub", "VS Code", "Postman","AI","UIUX Design"]
};

const projects = [
  { title: "Mini CRM", type: "Full stack", desc: "Lead management app with status updates, notes and admin login.", tech: "React, Node, Express, MongoDB", github: "https://github.com/Satyanarayana-Reddy07/FUTURE_FS_02.git", live: "https://future-fs-02-nkgj.onrender.com/" },
  { title: "Local Business Website", type: "Frontend", desc: "Responsive website for a local business with menu, gallery and enquiry form.", tech: "HTML, CSS, JavaScript", github: "https://github.com/Satyanarayana-Reddy07/FUTURE_FS_03.git", live: "https://satyanarayana-reddy07.github.io/FUTURE_FS_03/" },
  

];

const resume = {
  "Education": [
    { title: "BE in Computer Science and Engineering", sub: "Sathyabama University, Chennai | 2022 to 2026", text: "Coursework: Data Structures, DBMS, Web Technologies." }
  ],
  "Experience": [
    { title: "Full Stack Web Development Intern", sub: "Future Interns | 2026", text: "Building a portfolio site, a mini CRM and a local business website." }
  ],
  
};

const profile = `const developer = {
  name: "M V V SATYANARAYANA REDDY GOLUGURI",
  role: "Full Stack Developer",
  stack: ["HTML", "CSS", "JS", "Node", "MongoDB"],
  learning: "System design",
  openToWork: true
};`;
// ====== END OF EDIT SECTION. Do not change anything below this line. ======

const $ = (s) => document.querySelector(s);

const root = document.documentElement;
try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
$("#theme").addEventListener("click", () => {
  const dark = getComputedStyle(root).colorScheme === "dark";
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

let i = 0;
(function type() {
  $("#typed").textContent = profile.slice(0, i++);
  if (i <= profile.length) setTimeout(type, 28);
})();

$("#skillList").innerHTML = Object.entries(skills).map(([group, items]) =>
  `<div><h3>${group}</h3><div class="tags">${items.map(s => `<span>${s}</span>`).join("")}</div></div>`).join("");

const types = ["All", ...new Set(projects.map(p => p.type))];
function renderProjects(filter = "All") {
  $("#filters").innerHTML = types.map(t => `<button aria-pressed="${t === filter}" data-t="${t}">${t}</button>`).join("");
  $("#projectGrid").innerHTML = projects.filter(p => filter === "All" || p.type === filter).map(p => `
    <article class="card project">
      <h3>${p.title}</h3><p>${p.desc}</p><p><strong>${p.tech}</strong></p>
      <div class="links"><a href="${p.github}" target="_blank" rel="noopener">Code</a><a href="${p.live}" target="_blank" rel="noopener">Live demo</a></div>
    </article>`).join("");
}
$("#filters").addEventListener("click", (e) => { if (e.target.dataset.t) renderProjects(e.target.dataset.t); });
renderProjects();

function renderResume(tab = "Education") {
  $("#tabs").innerHTML = Object.keys(resume).map(t => `<button role="tab" aria-selected="${t === tab}" data-t="${t}">${t}</button>`).join("");
  $("#timeline").innerHTML = resume[tab].map(r => `<li><strong>${r.title}</strong><small>${r.sub}</small>${r.text}</li>`).join("");
}
$("#tabs").addEventListener("click", (e) => { if (e.target.dataset.t) renderResume(e.target.dataset.t); });
renderResume();

$("#contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target, status = $("#status"), btn = form.querySelector("button");
  const data = Object.fromEntries(new FormData(form));
  if (!data.name.trim() || !/^\S+@\S+\.\S+$/.test(data.email) || !data.message.trim()) {
    status.className = "err"; status.textContent = "Enter M V V SATYANARAYANA REDDY GOLUGURI, a valid email and a message."; return;
  }
  btn.disabled = true; status.className = ""; status.textContent = "Sending...";
  try {
    const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error();
    status.className = "ok"; status.textContent = "Message sent. I will reply soon."; form.reset();
  } catch (err) {
    status.className = "err"; status.textContent = "Message not sent. Try again or email me directly.";
  } finally { btn.disabled = false; }
});

$("#year").textContent = new Date().getFullYear();
