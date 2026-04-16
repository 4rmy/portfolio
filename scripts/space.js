const svg = document.getElementById("space-svg");

const STAR_COUNT = 140;
const stars = [];

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

/* -------------------------
   Create a single star
-------------------------- */
function createStar(x, y, size) {
  const star = document.createElementNS("http://www.w3.org/2000/svg", "circle");

  star.setAttribute("cx", x);
  star.setAttribute("cy", y);
  star.setAttribute("r", size);

  star.classList.add("star");

  svg.appendChild(star);

  return {
    el: star,
    x,
    y,
    baseSize: size
  };
}

/* -------------------------
   Generate star field
-------------------------- */
function generateStars() {
  svg.innerHTML = "";
  stars.length = 0;

  const w = window.innerWidth;
  const h = window.innerHeight;

  for (let i = 0; i < STAR_COUNT; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const size = Math.random() * 1.2 + 0.3;

    stars.push(createStar(x, y, size));
  }
}

/* -------------------------
   Mouse tracking
-------------------------- */
window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

/* -------------------------
   Animation loop
-------------------------- */
function animate() {
  for (const s of stars) {
    const dx = s.x - mouseX;
    const dy = s.y - mouseY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // influence radius
    const influence = Math.max(0, 1 - dist / 200);

    // scale + glow response
    const scale = 1 + influence * 0.8;
    const opacity = 0.4 + influence * 0.6;
    const glow = 2 + influence * 12;

    // IMPORTANT: stable SVG transform
    s.el.setAttribute(
      "transform",
      `translate(${s.x}, ${s.y}) scale(${scale}) translate(${-s.x}, ${-s.y})`
    );

    s.el.style.opacity = opacity;

    s.el.style.filter =
      `drop-shadow(0 0 ${glow}px rgba(255,255,255,0.6))`;
  }

  requestAnimationFrame(animate);
}

/* -------------------------
   Init
-------------------------- */
generateStars();
animate();

window.addEventListener("resize", generateStars);