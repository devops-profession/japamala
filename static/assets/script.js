// Service Worker registration + auto-reload on update
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
    .then(reg => {
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            // New version ready – reload to get fresh content
            window.location.reload();
          }
        });
      });
    })
    .catch(err => console.log('SW registration failed:', err));
}

// Modal open handlers
document.querySelectorAll('.openModal01').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    openModal('openModal01');
  });
});

document.querySelectorAll('.openModal02').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    openModal('openModal02');
  });
});

document.querySelectorAll('.openModal03').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    openModal('openModal03');
  });
});

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.style.display = 'flex';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.style.display = 'none';
}

// Close when clicking outside the modal
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) {
      overlay.style.display = 'none';
    }
  });
});

// Close with Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay').forEach(m => {
      if (m.style.display === 'flex') m.style.display = 'none';
    });
  }
});
