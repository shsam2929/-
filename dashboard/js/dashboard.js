(function () {
  const page = document.body.getAttribute('data-page');
  const links = document.querySelectorAll('.side-links a[data-page]');
  links.forEach((link) => {
    if (link.getAttribute('data-page') === page) {
      link.classList.add('active');
    }
  });

  const forms = document.querySelectorAll('form[data-toast]');
  forms.forEach((form) => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const msg = form.getAttribute('data-toast') || 'تم حفظ البيانات بنجاح';
      alert(msg);
      form.reset();
    });
  });
})();
