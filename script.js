/* --------------------
   NAV RESPONSIVE 
-------------------- */
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('nav--open');
    navToggle.classList.toggle('nav-toggle--open');
  });
}

/* --------------------
   EMAILJS (CONTACTO)
-------------------- */

// Inicializa EmailJS con tu Public Key REAL
emailjs.init("hKbUdBvckGWU2ZjjD");

// Formulario
const form = document.getElementById("contact-form");
const alertBox = document.getElementById("form-alert");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const params = {
      nombre: document.getElementById("nombre").value,
      email: document.getElementById("email").value,
      mensaje: document.getElementById("mensaje").value
    };

    emailjs.send("service_a2k556e", "template_1n04jsb", params)
      .then(() => {
        alertBox.classList.add("show");
        form.reset();

        setTimeout(() => {
          alertBox.classList.remove("show");
        }, 3000);

      })
      .catch((err) => {
        console.error("Error:", err);
        alert("Hubo un error al enviar tu mensaje.");
      });
  });
}

/* --------------------
   BURBUJAS HABILIDADES
-------------------- */
const area = document.querySelector('.skills-area');
const wrappers = document.querySelectorAll('.bubble-wrapper');

const bubbles = [];
const mouse = { x: 0, y: 0, inside: false };

if (area && wrappers.length > 0) {

  wrappers.forEach(wrapper => {
    const size = wrapper.offsetWidth || 95;

    bubbles.push({
      el: wrapper,
      x: Math.random() * (area.clientWidth - size),
      y: Math.random() * (area.clientHeight - size),
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      size
    });
  });

  area.addEventListener('mouseenter', () => mouse.inside = true);
  area.addEventListener('mouseleave', () => mouse.inside = false);

  area.addEventListener('mousemove', (e) => {
    const rect = area.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function animate() {
    const W = area.clientWidth;
    const H = area.clientHeight;

    bubbles.forEach((b, i) => {

      b.x += b.vx;
      b.y += b.vy;

      if (b.x <= 0 || b.x + b.size >= W) b.vx *= -1;
      if (b.y <= 0 || b.y + b.size >= H) b.vy *= -1;

      if (mouse.inside) {
        const accel = 1.02;
        b.vx *= accel;
        b.vy *= accel;

        const cx = b.x + b.size / 2;
        const cy = b.y + b.size / 2;
        const dx = cx - mouse.x;
        const dy = cy - mouse.y;
        const dist = Math.hypot(dx, dy);
        const influence = 140;

        if (dist < influence && dist > 0) {
          const force = (influence - dist) / influence * 0.4;
          b.vx += (dx / dist) * force;
          b.vy += (dy / dist) * force;
        }
      }

      for (let j = i + 1; j < bubbles.length; j++) {
        const b2 = bubbles[j];
        const dx = b2.x - b.x;
        const dy = b2.y - b.y;
        const dist = Math.hypot(dx, dy);
        const minDist = b.size / 2 + b2.size / 2;

        if (dist < minDist && dist > 0) {
          const tmpX = b.vx; 
          const tmpY = b.vy;
          b.vx = b2.vx;
          b.vy = b2.vy;
          b2.vx = tmpX;
          b2.vy = tmpY;

          const overlap = minDist - dist;
          const angle = Math.atan2(dy, dx);
          const ox = Math.cos(angle) * overlap / 2;
          const oy = Math.sin(angle) * overlap / 2;

          b.x -= ox;  
          b.y -= oy;
          b2.x += ox;
          b2.y += oy;
        }
      }

      const speed = Math.hypot(b.vx, b.vy);
      const maxSpeed = 3;
      if (speed > maxSpeed) {
        const scale = maxSpeed / speed;
        b.vx *= scale;
        b.vy *= scale;
      }

      b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;
    });

    requestAnimationFrame(animate);
  }

  animate();
}