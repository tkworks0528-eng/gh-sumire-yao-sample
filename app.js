(function() {
  'use strict';

  var toggle = document.getElementById('navToggle');
  var drawer = document.getElementById('mobileDrawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', function() {
      var isOpen = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  var dlg = document.getElementById('lineDlg');
  document.querySelectorAll('[data-line]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      if (dlg && dlg.showModal) {
        dlg.showModal();
      }
    });
  });

  var form = document.getElementById('inquiryForm');
  var msg = document.getElementById('formMsg');
  if (form && msg) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      msg.style.display = 'block';
    });
  }
})();

document.querySelectorAll('[name=way]').forEach(function(r) {
  r.addEventListener('change', function() {
    var e = document.getElementById('fTel'), m = r.value === 'mail';
    e.type = m ? 'email' : 'tel'; e.autocomplete = m ? 'email' : 'tel'; e.value = '';
    e.placeholder = m ? '例：hanako@example.com' : '例：072-000-0000';
    document.getElementById('fTelL').textContent = m ? 'メールアドレス' : '電話番号';
  });
});
