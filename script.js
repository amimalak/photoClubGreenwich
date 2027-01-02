window.addEventListener("scroll", function () {
    const logo = document.querySelector(".logo");

    const progress = Math.min(window.scrollY / 1500, 1);

    logo.style.filter = `brightness(0) invert(${1 - progress * 0.15})`;
});