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

(async () => {
  try {
    const res = await fetch("https://api.github.com/users/velix666/repos?sort=updated&per_page=8");
    if (!res.ok) return;
    const list = (await res.json()).filter((r) => !r.fork).slice(0, 5);
    if (!list.length) return;
    const ul = document.getElementById("repos");
    list.forEach((r) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.className = "repo";
      a.href = r.html_url;
      a.target = "_blank";
      a.rel = "noopener";
      const name = document.createElement("span");
      name.className = "repo-name";
      name.textContent = r.name;
      const meta = document.createElement("span");
      meta.className = "repo-meta";
      const date = new Date(r.pushed_at).toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
      meta.textContent = (r.language ? r.language + ", " : "") + "обновлён " + date;
      a.append(name, meta);
      li.append(a);
      ul.append(li);
    });
    document.getElementById("reposBlock").hidden = false;
  } catch (e) {}
})();