(function () {
  var START = new Date('2026-12-26T11:30:00+05:30');
  var END = new Date('2026-12-26T12:30:00+05:30');
  var wrap = document.getElementById('count');
  if (!wrap) return;
  var cells = {
    d: wrap.querySelector('[data-u="d"]'),
    h: wrap.querySelector('[data-u="h"]'),
    m: wrap.querySelector('[data-u="m"]'),
    s: wrap.querySelector('[data-u="s"]')
  };
  var note = wrap.querySelector('.count-note');

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function tick() {
    var now = new Date();
    var diff = START - now;
    if (now >= END) {
      wrap.classList.add('is-done');
      if (note) { note.style.display = 'block'; note.textContent = 'Alhamdulillah'; }
      return;
    }
    if (diff < 0) diff = 0;
    var total = Math.floor(diff / 1000);
    cells.d.textContent = Math.floor(total / 86400);
    cells.h.textContent = pad(Math.floor((total % 86400) / 3600));
    cells.m.textContent = pad(Math.floor((total % 3600) / 60));
    cells.s.textContent = pad(total % 60);
  }
  tick();
  setInterval(tick, 1000);

  var btn = document.getElementById('ics');
  if (btn) {
    btn.addEventListener('click', function () {
      var dt = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
      var lines = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nikkah//EN', 'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'UID:roshan-abdulkhader-nikkah-2026@github.io',
        'DTSTAMP:' + dt(new Date()),
        'DTSTART:' + dt(START),
        'DTEND:' + dt(END),
        'SUMMARY:Nikkah of Roshan Saffeha J & Abdul Khader P A',
        'LOCATION:Fathimas Hall\\, Podanur Main Road\\, Kurichi\\, Coimbatore',
        'DESCRIPTION:With the blessings of our families\\, we invite you to our nikkah. InshaAllah.',
        'END:VEVENT', 'END:VCALENDAR'
      ];
      var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'nikkah-roshan-abdulkhader.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
    });
  }
})();
