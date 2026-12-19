const $ = (s) => document.querySelector(s);
const icons = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  grid: [3, 14]
    .flatMap((x) =>
      [3, 14].map(
        (y) =>
          '<rect x="' + x + '" y="' + y + '" width="7" height="7" rx="1.5"/>',
      ),
    )
    .join(""),
  file: '<path d="M5 2h10l5 5v15H5zM14 2v6h6M9 12h7M9 16h5"/>',
  menu: '<path d="M2 5h20M2 12h20M2 19h20"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
  pin: '<path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.7"/>',
  in: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M5 9h3v11H5zM4.7 5.8a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0M10 9v11h3.2v-6q0-2.5 2-2.5t1.7 2.5v6H20v-7q0-4.4-3.7-4.4-2 0-3.2 1.7V9z"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .7A11.5 11.5 0 0 0 8.4 23c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.7.3 2.9.2 3.2.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.5c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .7"/>',
  leet: '<path stroke-width="2.8" d="M15 2 5 12q-2 2 0 4l5 5q2 2 5 0l3-3M9 8q4-4 9 1M11 14h10"/>',
};
const svg = (content, box = 24) =>
  '<svg viewBox="0 0 ' +
  box +
  " " +
  box +
  '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  content +
  "</svg>";
document
  .querySelectorAll("i")
  .forEach((i) => (i.innerHTML = svg(icons[i.dataset.icon])));
$("footer .social").innerHTML = $(".social").innerHTML;
const stack = {
  Java: '<path d="M16 1c4 6-13 7-3 14M21 6q-10 4-5 8l-1 2M9 16q-12 3 12 1M8 20q-4 3 11 1M10 24q-2 2 8 1M6 26q-12 5 19 2M23 17q10-1 0 6"/>',
  "Spring Boot":
    '<path fill="currentColor" stroke="none" d="M28 1C25 8 17-2 7 6a13 13 0 0 0-2 19q5-6 13-8 6-2 8-8C23 21 14 17 6 27 20 35 35 25 28 1"/><path stroke="#faf9f5" d="M6 23Q5 16 15 14T26 7Q25 24 6 23" fill="#faf9f5"/>',
  PostgreSQL:
    '<path d="M16 5C2-1 1 7 4 17s5 6 8 3c1-2-4-11 2-14q9-4 12 7c-6-3-1 6-3 7-3 1-1-6-4-2-3 6-8 1-5 3l-6 3q5 3 8-1v5q3 6 6-1l1-5q5 1 7-2h-5Q37-1 17 5M13 13h1M23 14h1"/>',
  AWS: '<text x="0" y="19" font-size="17" letter-spacing="-1" font-family="Arial" fill="currentColor" stroke="none">aws</text><path d="M2 22q12 8 26 0m-3-1 5-1-1 5"/>',
  Docker:
    '<path fill="currentColor" stroke="none" d="M1 16h22q3 0 2-6 3 1 3 4l4 1q-1 3-6 3Q16 36 3 24z"/>' +
    [0, 1, 2, 3, 4, 6, 7, 8, 12]
      .map(
        (n) =>
          '<rect fill="currentColor" stroke="none" x="' +
          (2 + 4.5 * (n % 5)) +
          '" y="' +
          (11 - 4.5 * Math.floor(n / 5)) +
          '" width="3.7" height="3.7"/>',
      )
      .join(""),
  React:
    '<circle cx="16" cy="16" r="2" fill="currentColor"/>' +
    [0, 60, 120]
      .map(
        (a) =>
          '<ellipse cx="16" cy="16" rx="15" ry="5.6" transform="rotate(' +
          a +
          ' 16 16)"/>',
      )
      .join(""),
};
$(".tools").innerHTML = Object.entries(stack)
  .map(([k, v]) => "<b>" + svg(v, 32) + k + "</b>")
  .join("");
const menu = $("#menu"),
  nav = $("nav");
function toggleMenu(show) {
  nav.classList.toggle("open", show);
  menu.setAttribute("aria-expanded", show);
}
menu.onclick = () => toggleMenu(!nav.matches(".open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});
const links = [...nav.children];
function highlight() {
  const active =
    links.filter((a) => $(a.hash).getBoundingClientRect().top < 145).pop() ||
    links[0];
  links.forEach((a) => a.classList.toggle("current", a === active));
}
addEventListener("scroll", highlight, { passive: true });
highlight();
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($(".email").textContent);
    $("[role=status]").textContent = "Copied";
    setTimeout(() => ($("[role=status]").textContent = ""), 2500);
  } catch {
    getSelection().selectAllChildren($(".email"));
    $("[role=status]").textContent = "Email selected. Copy to clipboard.";
  }
};
$("#courses").innerHTML = courses
  .map(
    ([name, issuer]) =>
      "<li>" + name + (issuer ? " · " + issuer : "") + "</li>",
  )
  .join("");
const work = [
  [
    "Backend",
    "#282340",
    "Branch, compare and restore PostgreSQL data.",
    "A developer wants to test a change without touching the main database. DBVerse isolates work on a branch and records the rows that changed. A row-level revert can recover a deleted product.",
  ],
  [
    "Backend",
    "#123a46",
    "Follow an order from checkout to a Kafka consumer.",
    "Checkout writes the order to PostgreSQL. Spring Boot publishes an order event to Kafka so a separate consumer can handle follow-up work. Redis caches catalog data.",
  ],
  [
    "Full stack",
    "#7d273e",
    "Find blood donation camps and track participation.",
    "Organizations publish camps. Donors can find them and see their own donation history. Role-based access keeps camp management separate from donor activity.",
  ],
  [
    "AI",
    "#162e2c",
    "Connect a mobile retinal image app to a Python model.",
    "The React Native client sends a retinal image to FastAPI. The backend prepares it for DenseNet169 and returns a prediction. This is a research prototype.",
  ],
];
const drawings = [
  [0, 1, 2]
    .map(
      (i) =>
        '<g transform="translate(0 ' +
        (158 - i * 47) +
        ')"><path fill="#9076ed" d="M151 0v35a84 27 0 0 0 168 0V0"/><ellipse fill="#e4dbff" cx="235" rx="84" ry="27"/><path d="M176 29l14 4M202 35l6 1"/></g>',
    )
    .join("") +
    '<g fill="#ff8752"><path d="M313 185V74m0 70q54 0 54-44" fill="none" stroke="white" stroke-width="10"/><circle cx="313" cy="185" r="13"/><circle cx="313" cy="73" r="13"/><circle cx="367" cy="94" r="13"/></g>',
  '<path d="M165 131a38 38 0 0 1 31-62 56 56 0 0 1 105 12 39 39 0 1 1 22 70H181Z" fill="#a1edff"/><path d="M115 100h44l27 94h134l40-75H166" fill="#ff9759"/><path d="M198 142h131m-122 24h108M225 122l10 70m50-70-9 70M107 139h34m-17 25h24"/><g fill="#fff"><circle cx="209" cy="217" r="16"/><circle cx="302" cy="217" r="16"/></g>',
  '<path fill="#ff8192" d="M250 239Q106 133 156 71Q200 26 250 80Q300 26 344 71Q394 133 250 239Z"/><path stroke="white" stroke-width="10" d="M112 133H213l17-35 25 78 22-52 10 9h101"/>',
  '<path fill="#97e8bc" d="M99 137Q250-35 401 137Q250 309 99 137Z"/><circle cx="250" cy="137" r="71" fill="#27b494"/><circle cx="250" cy="137" r="39" fill="#132021"/><circle cx="272" cy="117" r="13" fill="white"/><path stroke="white" d="M104 87V48h49M347 48h49v39M104 187v39h49M347 226h49v-39"/>',
];
const tags = (p) =>
  '<div class="tags">' +
  p.tech.map((t) => "<span>" + t + "</span>").join("") +
  "</div>";
projects.forEach((p, i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.setAttribute("aria-haspopup", "dialog");
  card.innerHTML =
    '<div class="art" style="--bg:' +
    work[i][1] +
    '"><svg viewBox="0 0 500 275" aria-hidden="true" stroke="#121219" stroke-linecap="round" stroke-linejoin="round" stroke-width="6" fill="none">' +
    drawings[i] +
    '</svg></div><div class="row"><strong>' +
    p.name +
    "</strong></div><p>" +
    work[i][2] +
    "</p>" +
    tags(p);
  card.onclick = () => showStudy(i);
  $(".cards").append(card);
});
document.querySelectorAll(".filters button").forEach(
  (btn) =>
    (btn.onclick = () => {
      for (const el of btn.parentNode.children)
        el.setAttribute("aria-pressed", el === btn);
      document
        .querySelectorAll(".card")
        .forEach(
          (card, i) =>
            (card.hidden =
              btn.textContent !== "All" && work[i][0] !== btn.textContent),
        );
    }),
);
const modal = $("dialog");
$("#close").onclick = () => modal.close();
$("#db").onclick = () => showStudy(0);
modal.onclick = (e) => {
  const r = modal.getBoundingClientRect();
  if (
    e.target === modal &&
    (e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom)
  )
    modal.close();
};
function showStudy(i) {
  const p = projects[i];
  $("#study").innerHTML =
    "<small>" +
    p.category +
    '</small><h2 id="title">' +
    p.name +
    "</h2>" +
    tags(p) +
    "<p>" +
    work[i][3] +
    '</p><div class="demo"><small>Interactive example</small><div aria-live="polite" id="stage"></div><button id="advance"></button></div><a class="btn black" href="' +
    p.url +
    '" target="_blank" rel="noopener">View on GitHub</a>';
  let step = 0;
  const stages = i
    ? p.stages
    : [
        {
          name: "Branch · pricing",
          description: "Product #42 · Keyboard · ₹1,200",
        },
        {
          name: "Deleted from pricing",
          description:
            "Product #42 is missing on this branch. The main branch still has the keyboard.",
        },
        {
          name: "Row restored",
          description:
            "Product #42 · Keyboard · ₹1,200 is back on both branches.",
        },
      ];
  function render() {
    const current = stages[step];
    $("#stage").innerHTML =
      "<p><b>" +
      current.name +
      "</b> · " +
      (step + 1) +
      " of " +
      stages.length +
      "</p>" +
      current.description;
    $("#advance").textContent =
      step === stages.length - 1
        ? "Replay example"
        : i
          ? "Next stage · " + stages[step + 1].name
          : step
            ? "Revert deletion"
            : "Delete product";
  }
  $("#advance").onclick = () => {
    step = (step + 1) % stages.length;
    render();
  };
  render();
  modal.showModal();
  modal.scrollTop = 0;
}
async function loadVisitorCount() {
  try {
    const response = await fetch(
      "https://shambhu7171.goatcounter.com/counter/TOTAL.json",
    );

    if (!response.ok) return;

    const data = await response.json();

    const total = Number(String(data.count).replace(/[^0-9]/g, ""));

    if (!Number.isFinite(total)) return;

    const container = document.getElementById("visitorCounter");
    const counter = document.getElementById("visitorCount");

    if (!container || !counter) return;

    container.hidden = false;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      counter.textContent = total.toLocaleString("en-IN");
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;

      observer.disconnect();

      const duration = 1500;
      const start = performance.now();

      function animate(now) {
        const progress = Math.min((now - start) / duration, 1);

        const eased = 1 - Math.pow(1 - progress, 3);

        counter.textContent = Math.floor(total * eased).toLocaleString("en-IN");

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      }

      requestAnimationFrame(animate);
    });

    observer.observe(container);
  } catch (error) {
    console.warn("Visitor counter unavailable");
  }
}

loadVisitorCount();
