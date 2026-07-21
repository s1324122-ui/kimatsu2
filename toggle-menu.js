window.addEventListener("load", () => {
const button = document.querySelector(".toggle-menu-button");
const menu = document.querySelector(".header-site-menu");
button.addEventListener("click", () => {
menu.classList.toggle("is-show");
});
});

//ここから






const transition = document.querySelector(".page-transition");

window.addEventListener("load", () => {
  transition.classList.remove("active");
});


document.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", e => {

    const href = link.getAttribute("href");

    if (!href || href.startsWith("#")) return;

    e.preventDefault();

    transition.classList.add("active");

    setTimeout(() => {
      location.href = href;
    }, 800);

  });

});

document.addEventListener("DOMContentLoaded", () => {

  const transition = document.querySelector(".page-transition");

  const links = document.querySelectorAll("a");

  links.forEach(link => {
    link.addEventListener("click", (e) => {

      const href = link.getAttribute("href");

      // ページ内リンクは除外
      if (href.startsWith("#")) {
        return;
      }

      // 外部リンク除外
      if (link.hostname !== location.hostname) {
        return;
      }

      e.preventDefault();

      transition.classList.add("active");

      setTimeout(() => {
        location.href = href;
      }, 500);

    });
  });

});


document.querySelectorAll('.site-menu a').forEach(link => {

  link.addEventListener('click', () => {

    const menuCheck = document.getElementById('menu-btn-check');

    if (menuCheck) {
      menuCheck.checked = false;
    }

  });

});