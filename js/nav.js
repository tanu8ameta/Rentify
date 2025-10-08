let nav_state = 0;
const handleNavbar = () => {
  let nav_pop = document.querySelector('#nav_pop');
  nav_state = !nav_state;
  nav_pop.style.display = nav_state ? 'block' : 'none';
};

function handleHamburger() {
  const sideBar = document.querySelector('#sidebar');
  sideBar.style.display = (sideBar.style.display === 'flex') ? 'none' : 'flex';
}
