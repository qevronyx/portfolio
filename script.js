// 1. Поточний рік у футері — не треба міняти щороку вручну
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Кнопка «Меню» на телефоні відкриває і закриває навігацію
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", isOpen);
});

// Після кліку по пункту меню — закриваємо його
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", false);
  });
});

// 3. Копіювання ніка в Telegram одним кліком
const copyBtn = document.getElementById("copy-contact");

copyBtn.addEventListener("click", async () => {
  const text = copyBtn.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Скопійовано!";
  } catch {
    copyBtn.textContent = text; // якщо браузер не дозволив — просто показуємо
  }
  setTimeout(() => (copyBtn.textContent = "Скопіювати нік"), 2000);
});

// 4. Підсвічуємо пункт меню тієї секції, яку зараз видно
const links = [...menu.querySelectorAll("a")];
const watcher = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
      );
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => watcher.observe(s));
