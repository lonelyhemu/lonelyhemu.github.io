/* ===== Request for Service popup ===== */
(function () {
  var ov = document.getElementById('requestOverlay'),
    form = document.getElementById('requestForm'),
    dSel = document.getElementById('rqDomain'),
    sSel = document.getElementById('rqService'),
    st = document.getElementById('requestStatus'),
    btn = document.getElementById('requestSubmit');
  var KEYS = Object.keys(DOMAIN_DATA);
  dSel.innerHTML =
    KEYS.map(function (k) {
      return '<option value="' + k + '">' + DOMAIN_DATA[k].title + '</option>';
    }).join('') + '<option value="">Not sure yet</option>';
  function fillServices() {
    var k = dSel.value,
      list = (SVC[k] ? SVC[k].services : []).map(function (s) {
        return s[0];
      });
    sSel.innerHTML =
      list
        .map(function (t) {
          return '<option>' + t + '</option>';
        })
        .join('') + '<option>Something else</option>';
  }
  dSel.addEventListener('change', fillServices);
  window.openRequest = function (key) {
    dSel.value = SVC[key] ? key : '';
    fillServices();
    st.textContent = '';
    ov.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.getElementById('rqName').focus({ preventScroll: true });
  };
  function close() {
    ov.classList.remove('active');
    document.body.style.overflow = '';
  }
  document.getElementById('closeRequest').addEventListener('click', close);
  ov.addEventListener('click', function (e) {
    if (e.target === ov) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && ov.classList.contains('active')) close();
  });
  document.addEventListener('click', function (e) {
    var r = e.target.closest('[data-request]');
    if (r) {
      e.preventDefault();
      openRequest(r.getAttribute('data-request'));
    }
  });
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var data = Object.fromEntries(new FormData(form).entries());
    data.domain = DOMAIN_DATA[dSel.value] ? DOMAIN_DATA[dSel.value].title : 'Not sure yet';
    data.formType = 'Service Request';
    data.consent = form.elements.consent.checked;
    data.submittedAt = new Date().toISOString();
    btn.disabled = true;
    btn.textContent = 'SENDING...';
    st.textContent = '';
    try {
      await fetch(formEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data),
      });
      st.textContent = 'Your request has been sent. We will be in touch soon.';
      st.style.color = '#26733b';
      form.reset();
      dSel.value = '';
      fillServices();
    } catch (err) {
      st.textContent = 'Unable to send your request. Please try again or email reaperotics@gmail.com.';
      st.style.color = '#b00020';
    } finally {
      btn.disabled = false;
      btn.innerHTML = 'SEND REQUEST <span>&rarr;</span>';
    }
  });
})();
