/* About page: curves each label softly under its drawing, 2026-12-29.
   The plain label stays in the page for screen readers, and shows as normal text if this script can't run. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  /* For each drawing: file width, file height, circle center x, center y, radius (parts of width or height) */
  var C = [[691, 613, .496, .510, .433], [639, 646, .5, .499, .469], [605, 600, .495, .499, .495], [616, 600, .512, .499, .486], [671, 600, .446, .499, .446], [600, 600, .499, .499, .499]];
  var LINES = [['Connecting', 'with others'], ['Creative', 'problem solving'], ['Sparking joy', 'through design'], ['Amplifying the', 'voices of others'], ['Leveraging', 'psychology'], ['Designing', 'with empathy']];
  var tiles = document.querySelectorAll('.about .tiles .tile');
  if (tiles.length !== C.length || !document.createElementNS) return;

  function draw() {
    for (var i = 0; i < tiles.length; i++) {
      var tile = tiles[i], img = tile.querySelector('img'), side = img.offsetWidth, c = C[i];
      if (!side) continue;
      var k = Math.min(side / c[0], side / c[1]);
      var x = side / 2 + (c[2] - .5) * c[0] * k, up = (1 - c[3]) * c[1] * k, r = c[4] * c[0] * k;
      var svg = tile.querySelector('svg') || document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'curve');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('width', side);
      svg.setAttribute('height', 44);
      var out = '';
      for (var n = 0; n < 2; n++) {
        var R = r + 20 + n * 18, id = 'arc-' + i + '-' + n;
        out += '<path id="' + id + '" fill="none" d="M' + (x - R) + ' ' + (-up) + 'A' + R + ' ' + R + ' 0 0 0 ' + (x + R) + ' ' + (-up) + '"/>' +
          '<text text-anchor="middle"><textPath href="#' + id + '" xlink:href="#' + id + '" startOffset="50%">' + LINES[i][n] + '</textPath></text>';
      }
      svg.innerHTML = out;
      if (!svg.parentNode) { tile.appendChild(svg); tile.className += ' curved'; }
    }
  }
  var wait;
  draw();
  window.addEventListener('load', draw);
  window.addEventListener('resize', function () { clearTimeout(wait); wait = setTimeout(draw, 100); });
})();
