(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const editable = 'input, textarea, select, [contenteditable="true"]';
  let touchStart;

  function pop(x, y) {
    const burst = document.createElement('span');
    burst.className = 'bubble-pop';
    burst.setAttribute('aria-hidden', 'true');
    burst.style.left = x + 'px';
    burst.style.top = y + 'px';
    const ring = document.createElement('i');
    ring.className = 'bubble-pop-ring';
    burst.appendChild(ring);
    for (let i = 0; i < 6; i++) {
      const spark = document.createElement('i');
      spark.className = 'bubble-pop-spark';
      spark.style.setProperty('--angle', (i * 60 + 15) + 'deg');
      spark.style.setProperty('--distance', (19 + (i % 3) * 5) + 'px');
      burst.appendChild(spark);
    }
    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), reduced.matches ? 220 : 520);
  }

  document.addEventListener('pointerdown', event => {
    if (event.target.closest(editable)) return;
    if (event.pointerType === 'mouse' && event.button === 0) {
      pop(event.clientX, event.clientY);
    } else if (event.pointerType === 'touch') {
      touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    }
  }, { passive: true });

  document.addEventListener('pointerup', event => {
    if (!touchStart || event.pointerId !== touchStart.id) return;
    if (Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y) < 12) {
      pop(event.clientX, event.clientY);
    }
    touchStart = null;
  }, { passive: true });
  document.addEventListener('pointercancel', () => { touchStart = null; }, { passive: true });
})();
