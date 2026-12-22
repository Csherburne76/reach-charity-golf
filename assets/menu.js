const toggle = document.querySelector('.menu-toggle');
const links = document.getElementById('navigation');
const mobile = window.matchMedia('(max-width: 900px)');

function displayMenu(open) {
  toggle.hidden = !mobile.matches;
  toggle.setAttribute('aria-expanded', String(open));
  links.hidden = mobile.matches && !open;
}

toggle.addEventListener('click', () => displayMenu(links.hidden));
links.addEventListener('click', () => displayMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !links.hidden) {
    displayMenu(false);
    toggle.focus();
  }
});
mobile.addEventListener('change', () => displayMenu(false));
displayMenu(false);
