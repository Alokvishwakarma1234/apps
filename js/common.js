window.LL = (function () {
  function nav(page) {
    var links = [
      ['index.html', 'Home'],
      ['gallery.html', 'Gallery'],
      ['updates.html', 'Updates'],
      ['about.html', 'About']
    ];
    var h = '<div class="topbar"><div class="wrap">' +
      '<span>A free learning app for ages 3 to 8</span>' +
      '<span class="tright"><a href="mailto:support@visualechostudio.com">support@visualechostudio.com</a><a href="tel:+919554299567">9554299567</a></span>' +
      '</div></div>' +
      '<nav class="nav"><div class="wrap">' +
      '<a class="navlogo" href="index.html"><img src="assets/icon.png" alt="Little Learners logo"><b>Little Learners</b></a>' +
      '<button class="burger" id="burger" aria-label="Menu">&#9776;</button>' +
      '<div class="navlinks" id="navlinks">' +
      links.map(function (l) { return '<a href="' + l[0] + '"' + (l[0] === page ? ' class="act"' : '') + '>' + l[1] + '</a>'; }).join('') +
      '<a class="navbtn" data-dl href="#">&#11015; Download</a>' +
      '</div></div></nav>';
    document.body.insertAdjacentHTML('afterbegin', h);
    var b = document.getElementById('burger');
    b.onclick = function () { document.getElementById('navlinks').classList.toggle('open'); };
  }
  function foot(d, app, L, ok) {
    var f = document.getElementById('foot');
    if (!f) return;
    f.innerHTML =
      '<div><div class="fm"><img src="assets/icon.png" alt=""><b>' + app.name + '</b></div>' +
      '<p style="opacity:.8;font-weight:600;max-width:320px">' + app.tagline + '</p></div>' +
      '<div><b>Pages</b><a href="index.html">Home</a><a href="gallery.html">Gallery</a><a href="updates.html">Updates</a><a href="about.html">About</a><a href="anyfile.html">Anyfile - other app</a></div>' +
      '<div><b>Download</b><a href="' + (ok ? L.apk : '#') + '">Latest APK (v' + L.version + ')</a>' +
      (L.mirror ? '<a href="' + L.mirror + '">Mirror link</a>' : '') +
      '<a href="updates.html">Older versions</a></div>' +
      '<div><b>Contact &amp; Support</b><a href="mailto:visualechostudioo@gmail.com">visualechostudioo@gmail.com</a>' +
      '<a href="mailto:support@visualechostudio.com">support@visualechostudio.com</a>' +
      '<a href="mailto:alokvishwakarmak3i@gmail.com">alokvishwakarmak3i@gmail.com</a>' +
      '<a href="tel:+919554299567">9554299567</a></div>' +
      '<div class="cp">Made with &#10084; by ' + d.developer + '</div>';
  }
  function load(cb) {
    fetch('apps.json?' + Date.now()).then(function (r) { return r.json(); }).then(function (d) {
      var q = new URLSearchParams(location.search);
      var app = d.apps.find(function (a) { return a.id === q.get('app'); }) || d.apps[0];
      var L = app.latest, ok = L.apk && L.apk.indexOf('REPLACE') < 0;
      [].forEach.call(document.querySelectorAll('[data-dl]'), function (a) {
        if (ok) { a.href = L.apk; a.setAttribute('download', ''); } else { a.classList.add('off'); }
      });
      [].forEach.call(document.querySelectorAll('[data-ver]'), function (e) { e.textContent = 'v' + L.version; });
      foot(d, app, L, ok);
      if (cb) cb(d, app, L, ok);
    });
  }
  function colors() { return ['#e53935', '#ff9800', '#43a047', '#1e88e5', '#7e57c2', '#f06292']; }
  function rainbow(name) {
    var pal = colors(), k = 0;
    var word = function (w) { return w.split('').map(function (c) { return '<span style="color:' + pal[k++ % 6] + '">' + c + '</span>'; }).join(''); };
    var ws = name.split(' ');
    return word(ws[0]) + '<br>' + ws.slice(1).map(word).join(' ');
  }
  return { nav: nav, load: load, rainbow: rainbow };
})();
