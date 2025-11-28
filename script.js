const modal = document.getElementById('booking-modal');
const bookingForm = document.getElementById('booking-form');
const successMessage = document.getElementById('form-success');
const carSelect = bookingForm?.querySelector('select[name="car"]');
const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');

const openModal = (carName) => {
  if (carSelect && carName) {
    carSelect.value = carName;
  }
  modal?.classList.add('is-visible');
  modal?.setAttribute('aria-hidden', 'false');
};

const closeModal = () => {
  modal?.classList.remove('is-visible');
  modal?.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('[data-open-booking]').forEach((btn) => {
  btn.addEventListener('click', () => openModal());
});

document.querySelectorAll('[data-book-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const carName = btn.getAttribute('data-car');
    openModal(carName);
  });
});

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('is-visible')) {
    closeModal();
  }
});

const setMinDates = () => {
  if (!startDateInput || !endDateInput) return;
  const today = new Date().toISOString().split('T')[0];
  startDateInput.min = today;
  if (!startDateInput.value) startDateInput.value = today;
  endDateInput.min = startDateInput.value || today;
  if (!endDateInput.value || endDateInput.value < startDateInput.value) {
    endDateInput.value = startDateInput.value;
  }
};

startDateInput?.addEventListener('change', () => {
  if (!endDateInput) return;
  endDateInput.min = startDateInput.value;
  if (endDateInput.value < startDateInput.value) {
    endDateInput.value = startDateInput.value;
  }
});

setMinDates();

bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  successMessage?.removeAttribute('hidden');
  bookingForm.querySelectorAll('input, textarea, select').forEach((field) => {
    field.setAttribute('aria-busy', 'true');
    setTimeout(() => field.removeAttribute('aria-busy'), 400);
  });
});
