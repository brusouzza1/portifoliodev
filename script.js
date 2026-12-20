document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".navbar");
menu.addEventListener("click", () => { const open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }));
if (true) {
  document.querySelectorAll(".tilt").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(850px) rotateY(${x * 11}deg) rotateX(${-y * 11}deg)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}
fetch("https://api.adviceslip.com/advice").then(r => { if (!r.ok) throw new Error("API"); return r.json(); }).then(d => { if (d.slip?.advice) document.getElementById("frase-api").textContent = d.slip.advice; }).catch(() => { document.getElementById("frase-api").textContent = "Criando experiências digitais."; });
