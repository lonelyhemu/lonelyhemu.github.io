/* Registration Modal Logic */
var registrationOverlay = document.getElementById('registrationOverlay');
var closeRegistration = document.getElementById('closeRegistration');
var registrationForm = document.getElementById('registrationForm');
var registrationStatus = document.getElementById('registrationStatus');
var regDomainSelect = document.getElementById('regDomainSelect');
var submitButton = registrationForm.querySelector('.registration-submit');

function openRegPopup(domainValue) {
  if (domainValue && regDomainSelect) {
    regDomainSelect.value = domainValue;
  }
  registrationStatus.textContent = '';
  registrationOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeRegistrationPopup() {
  registrationOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

closeRegistration.addEventListener('click', closeRegistrationPopup);
registrationOverlay.addEventListener('click', function (e) {
  if (e.target === registrationOverlay) closeRegistrationPopup();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    if (registrationOverlay.classList.contains('active')) closeRegistrationPopup();
  }
});

registrationForm.addEventListener('submit', async function (event) {
  event.preventDefault();
  if (!registrationForm.reportValidity()) return;

  var formData = Object.fromEntries(new FormData(registrationForm).entries());
  formData.consent = registrationForm.elements.consent.checked;
  formData.submittedAt = new Date().toISOString();

  submitButton.disabled = true;
  submitButton.textContent = 'SUBMITTING...';
  registrationStatus.textContent = '';

  try {
    await fetch(formEndpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(formData),
    });
    registrationStatus.textContent = 'Your application has been sent. Thank you for your interest!';
    registrationStatus.style.color = '#26733b';
    registrationForm.reset();
  } catch (error) {
    registrationStatus.textContent = 'Unable to send your application. Please try again.';
    registrationStatus.style.color = '#b00020';
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'SUBMIT APPLICATION <span>&rarr;</span>';
  }
});

document.addEventListener('click', function (event) {
  const button = event.target.closest('[data-join]');
  if (button) openRegPopup(button.dataset.join);
});
