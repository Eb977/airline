(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.s'));
  var stage = document.getElementById('stage'), deck = document.getElementById('deck');
  var ctr = document.getElementById('ctr'), bar = document.querySelector('#prog i');
  var nt = document.getElementById('nt'), cur = 0;

  function fit() {
    var k = Math.min(stage.clientWidth / 1280, stage.clientHeight / 720) * 0.98;
    deck.style.setProperty('--k', k > 0 ? k : 1);
  }
  function show(i) {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach(function (s, j) { s.classList.toggle('on', j === cur); });
    var n = slides[cur].querySelector('.n');
    nt.innerHTML = n ? n.innerHTML : '<p>No notes.</p>';
    ctr.textContent = (cur + 1) + ' / ' + slides.length;
    bar.style.width = ((cur + 1) / slides.length * 100) + '%';
    history.replaceState(null, '', '#' + (cur + 1));
  }
  function notes() { document.body.classList.toggle('n'); fit(); }
  function full() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  }
  function act(a) {
    if (a === 'prev') show(cur - 1);
    else if (a === 'next') show(cur + 1);
    else if (a === 'notes') notes();
    else if (a === 'full') full();
    else if (a === 'print') window.print();
  }
  document.getElementById('ctl').addEventListener('click', function (e) {
    var a = e.target.getAttribute('data-a'); if (a) act(a);
  });
  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ') { e.preventDefault(); act('next'); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); act('prev'); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k === 'n' || k === 'N') notes();
    else if (k === 'f' || k === 'F') full();
  });
  window.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', fit);
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  });
  fit();
  show((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
