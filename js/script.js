// Тема: запоминаем выбор, по умолчанию берём системную
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
const systemLight = window.matchMedia("(prefers-color-scheme: light)").matches;
root.dataset.theme = saved || (systemLight ? "light" : "dark");

document.getElementById("themeBtn").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Уведомление
const toast = document.getElementById("toast");
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Копирование почты
document.getElementById("copyMail").addEventListener("click", async (e) => {
  const mail = e.currentTarget.dataset.mail;
  try {
    await navigator.clipboard.writeText(mail);
    showToast("Почта скопирована");
  } catch (err) {
    showToast(mail);
  }
});

// Фильтр проектов
const chips = document.querySelectorAll(".chip");
const projects = document.querySelectorAll(".project");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.toggle("active", c === chip));
    const filter = chip.dataset.filter;
    projects.forEach((p) => {
      p.hidden = filter !== "all" && p.dataset.stack !== filter;
    });
  });
});

// Меняющееся слово в роли
const words = ["Frontend", "React", "React Native (учусь)", "Python (учусь)"];
const roleEl = document.getElementById("roleWord");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  let i = 0;
  setInterval(() => {
    roleEl.classList.add("fade");
    setTimeout(() => {
      i = (i + 1) % words.length;
      roleEl.textContent = words[i];
      roleEl.classList.remove("fade");
    }, 300);
  }, 2800);
}