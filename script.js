const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
const auth = document.querySelector('.auth');

function checkScreen() {
  const width = window.innerWidth;

  if (width >= 1280) {
    nav.style.display = "flex";
    nav.style.flexDirection = "row";
    auth.style.display = "flex";
    burger.style.display = "none";
  } else if (width >= 768 && width < 1280) {
    nav.style.display = "none";
    auth.style.display = "none";
    burger.style.display = "block";
  } else {
    nav.style.display = "none";
    auth.style.display = "none";
    burger.style.display = "block";
  }
}

burger.addEventListener('click', () => {
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
    nav.style.flexDirection = "column";
    nav.style.position = "absolute";
    nav.style.top = "60px";
    nav.style.right = "20px";
    nav.style.background = "#111";
    nav.style.padding = "10px";
    nav.style.borderRadius = "8px";
  }
});

window.addEventListener('resize', checkScreen);

checkScreen();
