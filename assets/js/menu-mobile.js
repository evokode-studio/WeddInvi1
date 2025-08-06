document.addEventListener("DOMContentLoaded", function () {
    const openMenuBtn = document.querySelector('.menu-mobile__open');
  const closeMenuBtn = document.querySelector('.menu-mobile__close');
  const menuMobile = document.querySelector('.menu-mobile');

  openMenuBtn.addEventListener('click', () => {
    menuMobile.classList.add('menu-mobile--show');
  });

  closeMenuBtn.addEventListener('click', () => {
    menuMobile.classList.remove('menu-mobile--show');
  });
});
