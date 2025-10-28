// Select hamburger icon and nav links
const menu = document.querySelector('#mobile-menu'); // your hamburger div
const nav = document.querySelector('.navbar ul');    // your nav list

// Toggle active states
menu.addEventListener('click', () => {
  nav.classList.toggle('active');    // show/hide nav
  menu.classList.toggle('active');   // animate hamburger
});
