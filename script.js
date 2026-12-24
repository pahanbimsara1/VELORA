const finishes = {
  graphite: { name: "Graphite Titanium", shine: "#c9d2dc", tone: "#697683", shade: "#242c36", light: "#b6c3cf", mid: "#687581", dark: "#313944", studio: "#202b25" },
  silver: { name: "Ion Silver", shine: "#f0f4ff", tone: "#a2b0c2", shade: "#455365", light: "#edf2f8", mid: "#a1afbe", dark: "#596a7b", studio: "#26323b" },
  ember: { name: "Ember Titanium", shine: "#f0c5a8", tone: "#aa694d", shade: "#4a3029", light: "#e5c2a9", mid: "#a6755e", dark: "#573e34", studio: "#352820" }
};

const modes = {
  main: { title: "50 MP Main", text: "A large sensor captures rich detail in daylight and low light.", scale: 1 },
  ultra: { title: "48 MP Ultra Wide", text: "Fit sweeping landscapes and wide interiors into a single frame.", scale: .83 },
  tele: { title: "50 MP Telephoto", text: "Bring distant subjects closer with a 3× optical zoom.", scale: 1.18 }
};

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const lightRig = document.querySelector("#light-rig");
const studio = document.querySelector(".studio");
const rigs = [
  { name: "Acid", beam: "173, 255, 63", light: "101, 143, 54" },
  { name: "Ice", beam: "80, 175, 255", light: "60, 119, 181" },
  { name: "Amber", beam: "255, 158, 65", light: "176, 104, 47" }
];
let rigIndex = 0;

function applyTheme(theme) {
  const light = theme === "light";
  root.dataset.theme = light ? "light" : "dark";
  themeToggle.setAttribute("aria-pressed", String(light));
  themeToggle.querySelector(".theme-name").textContent = light ? "Dark" : "Light";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  themeMeta.setAttribute("content", light ? "#f4f5f1" : "#101216");
}

themeToggle.addEventListener("click", () => {
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(theme);
  try { localStorage.setItem("veloraTheme", theme); } catch {}
});

lightRig.addEventListener("click", () => {
  rigIndex = (rigIndex + 1) % rigs.length;
  const rig = rigs[rigIndex];
  root.style.setProperty("--beam", rig.beam);
  root.style.setProperty("--light-beam", rig.light);
  lightRig.textContent = "Light rig · " + rig.name;
});

studio.addEventListener("pointermove", event => {
  if (event.pointerType !== "mouse") return;
  const box = studio.getBoundingClientRect();
  root.style.setProperty("--spot-x", ((event.clientX - box.left) / box.width * 100) + "%");
  root.style.setProperty("--spot-y", ((event.clientY - box.top) / box.height * 100) + "%");
});

studio.addEventListener("pointerleave", () => {
  root.style.removeProperty("--spot-x");
  root.style.removeProperty("--spot-y");
});

applyTheme(root.dataset.theme);
const swatches = document.querySelectorAll("[data-finish]");
const finishSelect = document.querySelector("#finish");
const dialog = document.querySelector("#reserve");
const form = document.querySelector("#reserve-form");
const success = document.querySelector("#success");
const menu = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");
const space = document.querySelector("#device-space");
const device = document.querySelector("#device");
const flip = document.querySelector("#flip");
let currentFinish = "graphite";
let yaw = -151;
let pitch = -8;
let roll = -12;
let drag = null;

function setFinish(key) {
  if (!finishes[key]) return;
  currentFinish = key;
  const finish = finishes[key];
  const variables = {
    "--shine": finish.shine, "--tone": finish.tone, "--shade": finish.shade,
    "--metal-light": finish.light, "--metal-mid": finish.mid,
    "--metal-dark": finish.dark, "--studio-light": finish.studio
  };
  Object.entries(variables).forEach(([name, value]) => root.style.setProperty(name, value));
  document.querySelector("#finish-name").textContent = finish.name;
  finishSelect.value = key;
  swatches.forEach(button => {
    const selected = button.dataset.finish === key;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function renderDevice(animate) {
  device.style.transition = animate ? "transform 650ms cubic-bezier(.2,.75,.2,1)" : "none";
  device.style.transform = "rotateX(" + pitch + "deg) rotateY(" + yaw + "deg) rotateZ(" + roll + "deg)";
  const front = Math.cos(yaw * Math.PI / 180) > 0;
  flip.textContent = front ? "View back ↻" : "View display ↻";
}

space.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  drag = { x: event.clientX, y: event.clientY, yaw, pitch, id: event.pointerId };
  space.setPointerCapture(event.pointerId);
});

space.addEventListener("pointermove", event => {
  if (!drag || drag.id !== event.pointerId) return;
  yaw = drag.yaw + (event.clientX - drag.x) * .65;
  pitch = Math.max(-35, Math.min(35, drag.pitch - (event.clientY - drag.y) * .3));
  roll = -8;
  renderDevice(false);
});

function endDrag(event) {
  if (drag && drag.id === event.pointerId) drag = null;
}

space.addEventListener("pointerup", endDrag);
space.addEventListener("pointercancel", endDrag);
space.addEventListener("lostpointercapture", endDrag);
space.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  if (event.key === "ArrowLeft") yaw -= 20;
  if (event.key === "ArrowRight") yaw += 20;
  if (event.key === "ArrowUp") pitch = Math.min(35, pitch + 8);
  if (event.key === "ArrowDown") pitch = Math.max(-35, pitch - 8);
  roll = -8;
  renderDevice(true);
});

flip.addEventListener("click", () => {
  const front = Math.cos(yaw * Math.PI / 180) > 0;
  const target = front ? 180 : 0;
  yaw = target + 360 * Math.round((yaw - target) / 360);
  pitch = -8;
  roll = -12;
  renderDevice(true);
});

swatches.forEach(button => button.addEventListener("click", () => setFinish(button.dataset.finish)));
finishSelect.addEventListener("change", () => setFinish(finishSelect.value));

document.querySelectorAll("[data-mode]").forEach(button => {
  button.addEventListener("click", () => {
    const mode = modes[button.dataset.mode];
    document.querySelectorAll("[data-mode]").forEach(tab => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    document.querySelector("#mode-title").textContent = mode.title;
    document.querySelector("#mode-text").textContent = mode.text;
    document.querySelector(".lens-art").style.transform = "scale(" + mode.scale + ")";
  });
});

function closeMenu() {
  navigation.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open navigation");
}

menu.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 850) closeMenu();
});

document.querySelectorAll(".order:not([type='submit']):not(#done)").forEach(button => {
  button.addEventListener("click", () => {
    closeMenu();
    form.hidden = false;
    form.style.display = "grid";
    success.hidden = true;
    finishSelect.value = currentFinish;
    dialog.showModal();
  });
});

document.querySelector("#close").addEventListener("click", () => dialog.close());
document.querySelector("#done").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const reservation = {
    name: document.querySelector("#customer").value.trim(),
    email: document.querySelector("#email").value.trim(),
    finish: currentFinish,
    date: new Date().toISOString()
  };
  if (!reservation.name) {
    document.querySelector("#customer").focus();
    return;
  }
  try {
    localStorage.setItem("veloraReservation", JSON.stringify(reservation));
  } catch {
    document.querySelector("#receipt").textContent = "Your browser could not store the reservation. Please enable local storage and try again.";
    return;
  }
  document.querySelector("#receipt").textContent = reservation.name + ", your " + finishes[currentFinish].name + " concept reservation was saved on this device.";
  form.hidden = true;
  form.style.display = "none";
  success.hidden = false;
  form.reset();
  document.querySelector("#done").focus();
});

setFinish(currentFinish);

const loaderRoot = document.documentElement;
const replayLoader = document.querySelector("#replay-loader");
let loaderActive = false;
let loaderTimer;
let exitTimer;
let lockedElements = [];
let loaderReturnFocus = null;

function lockPage() {
  lockedElements = Array.from(document.body.children)
    .filter(element => element.id !== "boot-loader" && element.tagName !== "SCRIPT" && !element.inert)
    .map(element => {
      element.inert = true;
      return element;
    });
}

function finishLoader() {
  if (!loaderActive) return;
  clearTimeout(loaderTimer);
  loaderRoot.classList.add("is-leaving");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  exitTimer = setTimeout(() => {
    loaderRoot.classList.remove("is-loading", "is-replaying", "is-leaving");
    lockedElements.forEach(element => { element.inert = false; });
    lockedElements = [];
    loaderActive = false;
    if (loaderReturnFocus) loaderReturnFocus.focus({ preventScroll: true });
    loaderReturnFocus = null;
  }, reduced ? 0 : 450);
}

function startLoader(replay) {
  if (loaderActive) return;
  loaderActive = true;
  loaderReturnFocus = replay ? replayLoader : null;
  if (replay) {
    loaderRoot.classList.remove("is-leaving");
    loaderRoot.classList.add("is-replaying");
  }
  lockPage();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = replay ? performance.now() : (window.veloraBootStart || performance.now());
  const minimum = reduced ? 100 : 1850;
  const schedule = () => {
    clearTimeout(loaderTimer);
    loaderTimer = setTimeout(finishLoader, Math.max(0, minimum - (performance.now() - start)));
  };
  if (replay || document.readyState === "complete") {
    schedule();
  } else {
    loaderTimer = setTimeout(finishLoader, Math.max(0, 4800 - (performance.now() - start)));
    window.addEventListener("load", () => {
      if (loaderActive && loaderRoot.classList.contains("is-loading")) schedule();
    }, { once: true });
  }
  clearTimeout(window.veloraBootFailsafe);
}

if (loaderRoot.classList.contains("is-loading")) startLoader(false);

replayLoader.addEventListener("click", () => startLoader(true));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && loaderActive) {
    clearTimeout(exitTimer);
    finishLoader();
  }
});
