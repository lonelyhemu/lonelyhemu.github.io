(function () {
  var popup = document.getElementById('contactPopup');
  var openBtn = document.getElementById('openContactPopup');
  var closeBtn = document.getElementById('closeContactPopup');
  var form = document.getElementById('quickContactForm');
  var feedback = document.getElementById('quickContactFeedback');
  function openPopup() {
    popup.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      document.getElementById('quickName').focus();
    }, 180);
  }
  function closePopup() {
    popup.classList.remove('open');
    document.body.style.overflow = '';
    openBtn.focus();
  }
  openBtn.addEventListener('click', openPopup);
  closeBtn.addEventListener('click', closePopup);
  popup.addEventListener('click', function (e) {
    if (e.target === popup) closePopup();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && popup.classList.contains('open')) closePopup();
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var data = new FormData(form);
    var subject = encodeURIComponent('Website enquiry from ' + data.get('name'));
    var body = encodeURIComponent(
      'Name: ' +
        data.get('name') +
        '\nEmail: ' +
        data.get('email') +
        '\nPhone: ' +
        (data.get('phone') || 'Not provided') +
        '\n\nMessage:\n' +
        data.get('message')
    );
    feedback.textContent = 'Opening your email app to send this message…';
    window.location.href = 'mailto:reaperotics@gmail.com?subject=' + subject + '&body=' + body;
  });
})();
