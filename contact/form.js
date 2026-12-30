/* Contact page form */
(function () {
  var form = document.getElementById('contactPageForm');
  if (!form) return;
  var st = document.getElementById('cpStatus'),
    btn = document.getElementById('cpSend');
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var data = Object.fromEntries(new FormData(form).entries());
    data.formType = 'Contact Message';
    data.submittedAt = new Date().toISOString();
    btn.disabled = true;
    st.textContent = 'Sending...';
    st.style.color = '';
    try {
      await fetch(formEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data),
      });
      st.textContent = 'Thank you. Your message has been sent.';
      st.style.color = '#26733b';
      form.reset();
    } catch (err) {
      st.textContent = 'Could not send. Please email reaperotics@gmail.com.';
      st.style.color = '#b00020';
    } finally {
      btn.disabled = false;
    }
  });
})();
