const getBookings = () => {
  try {
    const data = JSON.parse(localStorage.getItem('antunes_bookings') || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function renderDashboard() {
  const bookings = getBookings();
  const count = status => bookings.filter(item => item.status === status).length;
  document.querySelector('#total').textContent = bookings.length;
  document.querySelector('#pending').textContent = count('Pendente');
  document.querySelector('#confirmed').textContent = count('Confirmado');
  document.querySelector('#cancelled').textContent = count('Cancelado');

  const rows = document.querySelector('#rows');
  const empty = document.querySelector('#empty');
  empty.hidden = bookings.length > 0;
  rows.innerHTML = bookings.slice().reverse().map(item => {
    const status = ['Pendente', 'Confirmado', 'Cancelado'].includes(item.status) ? item.status : 'Pendente';
    const statusClass = status.toLowerCase();
    const id = Number(item.id);
    return `<tr>
      <td><span class="client-name">${escapeHTML(item.name)}</span><span class="client-phone">${escapeHTML(item.phone)}</span></td>
      <td>${escapeHTML(item.service)}</td>
      <td>${escapeHTML(item.date)}<br><strong>${escapeHTML(item.time)}</strong></td>
      <td><span class="status status-${statusClass}">${status}</span></td>
      <td><div class="action-group">
        ${status !== 'Confirmado' ? `<button class="action-btn confirm" data-id="${id}" data-status="Confirmado">Confirmar</button>` : ''}
        ${status !== 'Cancelado' ? `<button class="action-btn cancel" data-id="${id}" data-status="Cancelado">Cancelar</button>` : ''}
      </div></td>
    </tr>`;
  }).join('');
}

document.querySelector('#rows').addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  const bookings = getBookings();
  const target = bookings.find(item => Number(item.id) === Number(button.dataset.id));
  if (!target) return;
  target.status = button.dataset.status;
  localStorage.setItem('antunes_bookings', JSON.stringify(bookings));
  renderDashboard();
});

window.addEventListener('storage', event => {
  if (event.key === 'antunes_bookings') renderDashboard();
});

renderDashboard();
