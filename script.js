/* Hecho por Rebeca Cristóbal */

/* =========================
   MENÚ MÓVIL
   ========================= */

const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('nav--open');
    navToggle.classList.toggle('nav-toggle--open');
  });
}

/* =========================
   FORMULARIO – FORMSPREE
   ========================= */

const contactForm = document.getElementById('contact-form');
const formAlert = document.getElementById('form-alert');

if (contactForm && formAlert) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);

    try {
      const response = await fetch('https://formspree.io/f/xanrnvdv', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      });

      if (response.ok) {
        showAlert('Mensaje enviado correctamente');
        contactForm.reset();
      } else {
        showAlert('Ha ocurrido un error. Inténtalo de nuevo más tarde.');
      }
    } catch (error) {
      showAlert('Error de conexión. Revisa tu red.');
    }
  });
}

function showAlert(message) {
  formAlert.textContent = message;
  formAlert.classList.add('show');

  setTimeout(() => {
    formAlert.classList.remove('show');
  }, 3000);
}

/* =========================
   BURBUJAS FLOTANTES
   ========================= */

const area = document.querySelector('.skills-area');
const wrappers = document.querySelectorAll('.bubble-wrapper');

const bubbles = [];
const mouse = {
  x: 0,
  y: 0,
  inside: false
};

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

  area.addEventListener('mouseenter', () => {
    mouse.inside = true;
  });

  area.addEventListener('mouseleave', () => {
    mouse.inside = false;
  });

  area.addEventListener('mousemove', (e) => {
    const rect = area.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function animate() {
    const W = area.clientWidth;
    const H = area.clientHeight;

    bubbles.forEach((b, i) => {
      // Movimiento base
      b.x += b.vx;
      b.y += b.vy;

      // Rebote contra bordes
      if (b.x <= 0 || b.x + b.size >= W) b.vx *= -1;
      if (b.y <= 0 || b.y + b.size >= H) b.vy *= -1;

      // Interacción con ratón
      if (mouse.inside) {
        const accel = 1.02;
        b.vx *= accel;
        b.vy *= accel;

        const centerX = b.x + b.size / 2;
        const centerY = b.y + b.size / 2;
        const dxm = centerX - mouse.x;
        const dym = centerY - mouse.y;
        const distm = Math.hypot(dxm, dym);
        const influenceRadius = 140;

        if (distm > 0 && distm < influenceRadius) {
          const force = (influenceRadius - distm) / influenceRadius * 0.4;
          b.vx += (dxm / distm) * force;
          b.vy += (dym / distm) * force;
        }
      } else {
        const damping = 0.995;
        b.vx *= damping;
        b.vy *= damping;
      }

      // Colisiones entre burbujas
      for (let j = i + 1; j < bubbles.length; j++) {
        const b2 = bubbles[j];

        const dx = b2.x - b.x;
        const dy = b2.y - b.y;
        const dist = Math.hypot(dx, dy);
        const minDist = b.size / 2 + b2.size / 2;

        if (dist < minDist && dist > 0) {
          const tempVx = b.vx;
          const tempVy = b.vy;
          b.vx = b2.vx;
          b.vy = b2.vy;
          b2.vx = tempVx;
          b2.vy = tempVy;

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

      // Limitar velocidad máxima
      const speed = Math.hypot(b.vx, b.vy);
      const maxSpeed = 3;
      if (speed > maxSpeed) {
        const scale = maxSpeed / speed;
        b.vx *= scale;
        b.vy *= scale;
      }

      // Aplicar transformación
      b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;
    });

    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    const newW = area.clientWidth;
    const newH = area.clientHeight;

    bubbles.forEach(b => {
      if (b.x + b.size > newW) b.x = newW - b.size;
      if (b.y + b.size > newH) b.y = newH - b.size;
    });
  });
}