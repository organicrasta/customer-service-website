const toast = document.getElementById('toast');
const modal = document.getElementById('modal');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2800);
}

document.querySelectorAll('.nav-item[data-view]').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item[data-view]').forEach((nav) => nav.classList.remove('active'));
    item.classList.add('active');
    const view = item.dataset.view;
    showToast(`${view.charAt(0).toUpperCase() + view.slice(1)} view selected`);
  });
});

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((current) => current.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    document.querySelectorAll('.request-row').forEach((row) => {
      row.hidden = filter !== 'all' && row.dataset.type !== filter;
    });
  });
});

document.getElementById('newRequest').addEventListener('click', () => modal.classList.add('open'));
document.getElementById('closeModal').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.classList.remove('open');
});
document.getElementById('submitRequest').addEventListener('click', () => {
  modal.classList.remove('open');
  showToast('Request created and assigned to your service desk');
});
document.getElementById('openProfile').addEventListener('click', () => showToast('Opening James Morrison\'s client profile'));
document.getElementById('viewAll').addEventListener('click', () => showToast('Showing all priority requests'));
document.querySelectorAll('.row-arrow').forEach((button) => {
  button.addEventListener('click', () => showToast('Request details opened'));
});
