(function () {
  var root = document.documentElement;
  document.getElementById('theme').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
