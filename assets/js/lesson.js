/* Weekly lessons. Nothing a student types or clicks is stored or sent anywhere.

   Use it on a page by adding `lesson: true` to the front matter.

   Quiz (feedback sits inside each option, `right` marks the good one):
     <div class="quiz" markdown="1">
     What does it print?

     - `5` <span class="say">Look at the second line again.</span>
     - `6` <span class="say right">The new value replaces the old one.</span>
     </div>

   Prediction (the part in `compare` appears after the student wrote something):
     <div class="predict" markdown="1">
     What will happen?

     <div class="compare" markdown="1">
     What really happens.
     </div>
     </div>

   Simulations (add markdown="0"):
     <div class="sim game-sim"></div>               the reaction game with its code
     <div class="sim game-sim" data-rules></div>    the same game with a choice of rules, without code
     <div class="sim game-sim" data-diagram></div>  the game with its diagram: the current state lights up
     <div class="sim timer-sim"></div>              what timer_expired() works out
     <div class="sim pin-practice"></div>           cable and pin number
     <div class="sim pad-sim" data-pad="stuck"></div>   game controller; also "flood", "works", and "diagram" (works, with code and diagram)
     <div class="sim threshold-sim"></div>          distance sensor as a button; data-two for two thresholds
     <div class="sim network-sim"></div>            two walkie-talkies, a broker and their topics
     <div class="sim press-sim"></div>              hold a button: dot or dash, as the board measures it
     <div class="sim block-sim"></div>              two creatures: one with time.sleep, one non-blocking
     <div class="sim seq-sim" data-seq="..."></div> write a VarSpeed sequence and see the light move;
                                                    data-seq holds the starting text, lines split by |
     <div class="sim creature-sim"></div>           a creature that sleeps and wakes; data-naive for one threshold
*/
(function () {
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function button(text) {
    var b = el('button', 'lesson-btn', text);
    b.type = 'button';
    return b;
  }

  /* --- Quiz: a list in which every item holds its own feedback --- */
  function quiz(box) {
    var list = box.querySelector('ul, ol');
    if (!list) return;
    var options = el('div', 'options');
    var feedback = el('div', 'feedback');
    feedback.setAttribute('aria-live', 'polite');
    Array.prototype.forEach.call(list.children, function (item) {
      var say = item.querySelector('.say');
      var right = say.classList.contains('right');
      say.remove();
      var b = button('');
      b.innerHTML = item.innerHTML.trim();
      b.addEventListener('click', function () {
        b.classList.add(right ? 'is-right' : 'is-wrong');
        feedback.innerHTML = (right ? '<strong>Yes.</strong> ' : '<strong>Not quite.</strong> ') + say.innerHTML;
        if (right) Array.prototype.forEach.call(options.children, function (o) { o.disabled = true; });
        else b.disabled = true;
      });
      options.appendChild(b);
    });
    list.replaceWith(options);
    options.after(feedback);
  }

  /* --- Predict: write something first, then compare --- */
  function predict(box) {
    var answer = box.querySelector('.compare');
    var text = el('textarea');
    var b = button('Compare your answer');
    text.setAttribute('aria-label', 'Your prediction');
    text.placeholder = 'I think that...';
    b.disabled = true;
    answer.hidden = true;
    text.addEventListener('input', function () { b.disabled = text.value.trim().length < 8; });
    b.addEventListener('click', function () { answer.hidden = false; b.remove(); });
    answer.before(text, b);
  }

  /* --- Pin practice: does the code listen where the cable is? --- */
  function pins(box) {
    var connectors = [6, 8, 10, 12, 14];
    function select(label, options) {
      var l = el('label', '', label + ' ');
      var s = el('select');
      options.forEach(function (o) { var x = el('option', '', o[1]); x.value = o[0]; s.appendChild(x); });
      l.appendChild(s);
      return [l, s];
    }
    var cable = select('The button is plugged into', connectors.map(function (n) { return [n, 'D' + n + '/D' + (n + 1)]; }));
    var all = [];
    for (var n = 6; n <= 15; n++) all.push([n, 'board.D' + n]);
    var code = select('The code says red_pin =', all);
    cable[1].value = 8;
    var press = button('Press the red button');
    var out = el('p', 'feedback', 'Press the button and see what the code notices.');
    out.setAttribute('aria-live', 'polite');
    function reset() { out.textContent = 'You changed something. Predict first, then press the button.'; }
    cable[1].addEventListener('change', reset);
    code[1].addEventListener('change', reset);
    press.addEventListener('click', function () {
      var c = +cable[1].value, p = +code[1].value;
      if (c === p) out.textContent = 'red_button.value is True. The cable and the code agree, so the game notices the press.';
      else if (p === 15) out.textContent = 'Nothing. Pin D15 is also wired to the small button on the Pico Expander itself, so the code is listening to that one.';
      else if (p === c + 1) out.textContent = 'Nothing. Right connector, wrong pin: the code listens to the second pin, and this button uses the first one.';
      else out.textContent = 'Nothing useful. The code is listening to D' + p + ', but your button is on D' + c + '. There is no error message: Python cannot see where your cable is.';
    });
    var r1 = el('div', 'sim-row'), r2 = el('div', 'sim-row');
    r1.append(cable[0], code[0]);
    r2.append(press);
    box.append(r1, r2, out);
  }

  /* --- The reaction game, with the running part of the code lit up --- */
  var NAMES = ['state_wait', 'state_start_game', 'state_wait_button_press', 'state_red_wins', 'state_blue_wins'];
  var CODE = [
    [-1, 'while True:'],
    [0, '    if current_state == state_wait:'],
    [0, '        set_led_color(led_off)'],
    [0, '        set_timer(random.randint(3, 10))'],
    [0, '        print("starting game!")'],
    [0, '        current_state = state_start_game'],
    [-1, ''],
    [1, '    elif current_state == state_start_game:'],
    [1, '        if timer_expired():'],
    [1, '            print("timer expired, press your buttons!")'],
    [1, '            set_led_color(led_white)'],
    [1, '            current_state = state_wait_button_press'],
    [-1, ''],
    [2, '    elif current_state == state_wait_button_press:'],
    [2, '        if red_button.value:'],
    [2, '            print("red won")'],
    [2, '            current_state = state_red_wins'],
    [2, '        elif blue_button.value:'],
    [2, '            print("blue won")'],
    [2, '            current_state = state_blue_wins'],
    [-1, ''],
    [4, '    elif current_state == state_blue_wins:'],
    [4, '        set_led_color(led_blue)'],
    [4, '        time.sleep(3)'],
    [4, '        current_state = state_wait'],
    [-1, ''],
    [3, '    elif current_state == state_red_wins:'],
    [3, '        set_led_color(led_red)'],
    [3, '        time.sleep(3)'],
    [3, '        current_state = state_wait']
  ];

  /* --- A state diagram drawn on the page, so the current state can light up ---
     spec: { w, h, states: [{ id, x, y, r, lines: [..], start: true }], arrows: [{ id, d, label: [..], lx, ly, anchor }] } */
  function stateDiagram(spec) {
    var NS = 'http://www.w3.org/2000/svg';
    function svg(tag, attrs, text) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (text !== undefined) e.textContent = text; return e; }
    var root = svg('svg', { viewBox: '0 0 ' + spec.w + ' ' + spec.h, 'class': 'sd' + (spec.big ? ' sd-big' : ''), role: 'img' });
    var slh = spec.big ? 21 : 17;
    var uid = 'sd' + Math.random().toString(36).slice(2, 8);
    var defs = svg('defs', {});
    [['', '#8a8690'], ['-on', '#b57900']].forEach(function (m) {
      var mk = svg('marker', { id: uid + m[0], viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
      mk.appendChild(svg('path', { d: 'M0,0 L10,5 L0,10 z', fill: m[1] }));
      defs.appendChild(mk);
    });
    root.appendChild(defs);
    var arrows = {}, states = {};
    spec.arrows.forEach(function (a) {
      var g = svg('g', { 'class': 'sd-arrow' });
      var path = svg('path', { d: a.d, 'marker-end': 'url(#' + uid + ')' });
      g.appendChild(path);
      (a.label || []).forEach(function (t, i) { g.appendChild(svg('text', { x: a.lx, y: a.ly + i * (spec.big ? 21 : 15), 'text-anchor': a.anchor || 'middle' }, t)); });
      root.appendChild(g);
      arrows[a.id] = { g: g, path: path };
    });
    spec.states.forEach(function (st) {
      var g = svg('g', { 'class': 'sd-state' });
      g.appendChild(svg('circle', { cx: st.x, cy: st.y, r: st.r }));
      if (st.start) g.appendChild(svg('circle', { cx: st.x, cy: st.y, r: st.r - 6, 'class': 'sd-inner' }));
      var n = st.lines.length;
      st.lines.forEach(function (t, i) { g.appendChild(svg('text', { x: st.x, y: st.y + 6 + (i - (n - 1) / 2) * slh, 'text-anchor': 'middle' }, t)); });
      root.appendChild(g);
      states[st.id] = g;
    });
    if (spec.entry) {
      root.appendChild(svg('circle', { cx: spec.entry.x, cy: spec.entry.y, r: 7, 'class': 'sd-dot' }));
      var e = svg('path', { d: spec.entry.d, 'class': 'sd-entry', 'marker-end': 'url(#' + uid + ')' });
      root.appendChild(e);
    }
    var flashTimer = null;
    return {
      el: root,
      show: function (id, label) {
        for (var k in states) states[k].classList.toggle('on', id !== null && k === String(id));
        root.setAttribute('aria-label', 'State diagram. The active state is ' + label + '.');
      },
      flash: function (id) {
        function off(k) { arrows[k].g.classList.remove('on'); arrows[k].path.setAttribute('marker-end', 'url(#' + uid + ')'); }
        for (var k in arrows) off(k);
        if (!arrows[id]) return;
        arrows[id].g.classList.add('on'); arrows[id].path.setAttribute('marker-end', 'url(#' + uid + '-on)');
        clearTimeout(flashTimer);
        flashTimer = setTimeout(function () { off(id); }, 1200);
      }
    };
  }

  /* The reaction game's diagram from assignment 1. Two states in the code belong to the circle "wait". */
  var GAME_DIAGRAM = {
    w: 570, h: 450,
    entry: { x: 24, y: 160, d: 'M31,158 Q60,150 74,196' },
    states: [
      { id: 'wait', x: 110, y: 240, r: 44, lines: ['wait'], start: true },
      { id: 'start', x: 320, y: 70, r: 44, lines: ['start', 'game'] },
      { id: 'p1', x: 320, y: 240, r: 44, lines: ['player1', 'wins'] },
      { id: 'p2', x: 320, y: 395, r: 44, lines: ['player2', 'wins'] }
    ],
    arrows: [
      { id: 'timeout', d: 'M128,199 Q170,90 274,68', label: ['game timeout /', 'make LED white'], lx: 150, ly: 112, anchor: 'end' },
      { id: 'b1', d: 'M320,115 L320,194', label: ['button1 pressed /', 'make LED blue'], lx: 312, ly: 148, anchor: 'end' },
      { id: 'b2', d: 'M361,88 Q480,230 362,380', label: ['button2 pressed /', 'make LED red'], lx: 418, ly: 236, anchor: 'start' },
      { id: 'back1', d: 'M275,244 L157,244', label: ['/ start', 'game timer'], lx: 216, ly: 266 },
      { id: 'back2', d: 'M276,402 Q150,410 124,286', label: ['/ start game timer'], lx: 200, ly: 432 }
    ]
  };
  /* Code on the left, diagram on the right; stacked on a phone */
  function codeAndDiagram(codeEl, diagram) {
    var panels = el('div', 'sim-panels with-diagram'), a = el('div'), b = el('div');
    a.append(el('p', 'sim-caption', 'The code'), codeEl);
    b.append(el('p', 'sim-caption', 'The diagram'), diagram.el);
    panels.append(a, b);
    return panels;
  }
  /* Two states side by side, as in the diagrams of assignment 3 and week 7 */
  function twoStates(a, b, top, bottom) {
    var lh = 21, t = top.length, n = bottom.length, y = 92 + t * lh;
    return {
      big: true, w: 460, h: y + 96 + n * lh,
      entry: { x: 16, y: y - 78, d: 'M22,' + (y - 74) + ' Q42,' + (y - 64) + ' 52,' + (y - 40) },
      states: [
        { id: 0, x: 90, y: y, r: 54, lines: a, start: true },
        { id: 1, x: 370, y: y, r: 54, lines: b }
      ],
      arrows: [
        { id: '0>1', d: 'M130,' + (y - 37) + ' Q230,' + (y - 100) + ' 330,' + (y - 39), label: top, lx: 230, ly: y - 79 - (t - 1) * lh },
        { id: '1>0', d: 'M330,' + (y + 37) + ' Q230,' + (y + 100) + ' 132,' + (y + 39), label: bottom, lx: 230, ly: y + 92 }
      ]
    };
  }

  var GAME_CIRCLE = ['wait', 'wait', 'start', 'p2', 'p1'];
  var GAME_ARROW = { '1>2': 'timeout', '2>4': 'b1', '2>3': 'b2', '4>0': 'back1', '3>0': 'back2' };
  var GAMES = [];

  function game(box) {
    var TICK = 40, state, entered, clock, busyUntil, timerMark, timerDuration, led, timer = null;
    var down = { red: false, blue: false };
    /* A quick tap can start and end between two passes. Remember it until the next pass has seen it. */
    var tapped = { red: false, blue: false };
    function pressed(colour) { return down[colour] || tapped[colour]; }

    var start = button('Start');
    var again = button('Restart');
    /* With data-rules the student tries out repaired versions. The code stays hidden: writing it is the exercise. */
    var choose = box.hasAttribute('data-rules') ? el('select') : null;
    if (choose) {
      [['original', 'Original game'], ['penalty', 'Rule A: too early is losing'], ['restart', 'Rule B: too early, wait again']].forEach(function (o) {
        var x = el('option', '', o[1]); x.value = o[0]; choose.appendChild(x);
      });
    }
    var showTimer = el('input'); showTimer.type = 'checkbox';
    var timerLabel = el('label'); timerLabel.append(showTimer, 'Show the timer (spoils the game)');
    var row = el('div', 'sim-row');
    if (choose) { var chooseLabel = el('label', '', 'Version '); chooseLabel.append(choose); row.append(chooseLabel); }
    row.append(start, again, timerLabel);

    var ledEl = el('div', 'sim-led');
    ledEl.setAttribute('role', 'img');
    function player(colour, key) {
      var b = el('button', 'sim-player ' + colour, colour + ' (' + key + ')');
      b.type = 'button';
      function set(v) { return function (e) { if (e.type === 'pointerdown') b.setPointerCapture(e.pointerId); press(colour, v); }; }
      b.addEventListener('pointerdown', set(true));
      ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(function (n) { b.addEventListener(n, set(false)); });
      b.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); press(colour, true); } });
      b.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') press(colour, false); });
      return b;
    }
    var players = { red: player('red', 'A'), blue: player('blue', 'L') };
    var table = el('div', 'sim-table'); table.append(players.red, ledEl, players.blue);

    var codeEl = el('div', 'sim-code');
    codeEl.tabIndex = 0;
    codeEl.setAttribute('aria-label', 'Main loop of the game, the active part is highlighted');
    var lines = CODE.map(function (l) { var d = el('div', '', l[1] || ' '); codeEl.appendChild(d); return d; });
    var vars = el('div', 'sim-vars'), serial = el('div', 'sim-serial');
    serial.tabIndex = 0;
    var left = el('div'), right = el('div');
    if (!choose) left.append(el('p', 'sim-caption', 'The main loop'), codeEl);
    (choose ? left : right).append(el('p', 'sim-caption', 'Variables right now'), vars);
    right.append(el('p', 'sim-caption', 'Serial monitor'), serial);
    var diagram = box.hasAttribute('data-diagram') && !choose ? stateDiagram(GAME_DIAGRAM) : null;
    var panels = el('div', 'sim-panels');
    if (diagram) {
      var dcol = el('div');
      dcol.append(el('p', 'sim-caption', 'The diagram'), diagram.el);
      panels.classList.add('with-diagram');
      panels.append(left, dcol);
      right.classList.add('sim-below');
      box.append(row, table, panels, right);
    } else {
      panels.append(left, right);
      box.append(row, table, panels);
    }

    function press(colour, v) {
      down[colour] = v;
      if (v && timer) tapped[colour] = true;
      players[colour].classList.toggle('down', v);
      draw();
    }
    function say(t) { serial.textContent += t + '\n'; serial.scrollTop = serial.scrollHeight; }
    function go(next) {
      if (diagram && GAME_ARROW[state + '>' + next]) diagram.flash(GAME_ARROW[state + '>' + next]);
      state = next; entered = false;
    }

    /* One pass through `while True`, same order of checks as the Python code.
       state_wait is held for a moment, otherwise it is too fast to see. */
    function pass() {
      if (clock < busyUntil) return;
      if (state === 0) {
        if (!entered) {
          led = 'off'; timerDuration = 3 + Math.floor(Math.random() * 8);
          say('starting game!'); entered = true; busyUntil = clock + 1000;
        } else { timerMark = clock; go(1); }
      } else if (state === 1) {
        var rule = choose ? choose.value : 'original';
        if (rule === 'penalty' && pressed('red')) { say('red was too early'); go(4); }
        else if (rule === 'penalty' && pressed('blue')) { say('blue was too early'); go(3); }
        else if (rule === 'restart' && (pressed('red') || pressed('blue'))) {
          timerMark = clock; timerDuration = 3 + Math.floor(Math.random() * 8);
        } else if (clock - timerMark > timerDuration * 1000) {
          say('timer expired, press your buttons!'); led = 'white'; go(2);
        }
      } else if (state === 2) {
        if (pressed('red')) { say('red won'); go(3); }
        else if (pressed('blue')) { say('blue won'); go(4); }
      } else if (!entered) {
        led = state === 3 ? 'red' : 'blue'; entered = true; busyUntil = clock + 3000;
      } else go(0);
    }
    function draw() {
      var lit = started() ? state : -2;
      ledEl.className = 'sim-led ' + led;
      ledEl.textContent = led;
      ledEl.setAttribute('aria-label', 'LED is ' + led);
      lines.forEach(function (d, i) { d.classList.toggle('on', CODE[i][0] === lit); });
      if (diagram) diagram.show(started() ? GAME_CIRCLE[state] : null, started() ? GAME_CIRCLE[state] : 'none');
      var t = 'current_state = ' + state + '\n  (' + NAMES[state] + ')\n' +
        'red_button.value = ' + (pressed('red') ? 'True' : 'False') + '\n' +
        'blue_button.value = ' + (pressed('blue') ? 'True' : 'False');
      if (showTimer.checked) t += '\ntimer: ' + (state === 1 ? ((clock - timerMark) / 1000).toFixed(1) + ' of ' + timerDuration + ' s' : 'not checked now');
      vars.style.whiteSpace = 'pre-wrap';
      vars.textContent = t;
    }
    function started() { return clock > 0; }
    function run(on) {
      if (on) GAMES.forEach(function (g) { if (g !== api) g.run(false); });
      clearInterval(timer);
      timer = on ? setInterval(function () { clock += TICK; pass(); draw(); tapped.red = tapped.blue = false; }, TICK) : null;
      start.textContent = on ? 'Pause' : 'Start';
    }
    function reset() {
      run(false);
      state = 0; entered = false; clock = 0; busyUntil = 0; timerMark = 0; timerDuration = 0; led = 'off';
      serial.textContent = '';
      draw();
    }
    var api = { run: run };
    GAMES.push(api);
    box._sim = { state: function () { return state; }, press: press, run: run };
    start.addEventListener('click', function () { run(!timer); });
    again.addEventListener('click', function () { reset(); run(true); });
    showTimer.addEventListener('change', draw);
    if (choose) choose.addEventListener('change', reset);
    function key(v) {
      return function (e) {
        if (v && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target !== showTimer) return;
        if (v && (e.ctrlKey || e.metaKey || e.altKey || !timer)) return;
        var k = e.key.toLowerCase();
        if (k === 'a') press('red', v);
        if (k === 'l') press('blue', v);
      };
    }
    document.addEventListener('keydown', key(true));
    document.addEventListener('keyup', key(false));
    /* Never leave a button stuck when the student switches to another window */
    window.addEventListener('blur', function () { press('red', false); press('blue', false); });
    reset();
  }

  /* --- The timer: the same sum as timer_expired() in the game --- */
  function timerSim(box) {
    var born = Date.now() - 120000, mark = 0, duration = 0;
    function now() { return (Date.now() - born) / 1000; }
    var label = el('label', '', 'Seconds ');
    var secs = el('select');
    [3, 5, 10].forEach(function (n) { var o = el('option', '', String(n)); o.value = n; secs.appendChild(o); });
    secs.value = 5;
    label.append(secs);
    var set = button('');
    function name() { set.textContent = 'Run set_timer(' + secs.value + ')'; }
    secs.addEventListener('change', name);
    name();
    set.addEventListener('click', function () { duration = +secs.value; mark = now(); draw(); });
    var row = el('div', 'sim-row'); row.append(label, set);
    var out = el('div', 'sim-vars sim-timer');
    function draw() {
      var t = now(), past = t - mark, done = past > duration;
      out.textContent = 'time.monotonic()  ' + t.toFixed(1) + '   the clock, always running\n' +
        'timer_mark        ' + mark.toFixed(1) + '   the time when the timer was set\n' +
        'timer_duration    ' + duration + '\n\n' +
        t.toFixed(1) + ' - ' + mark.toFixed(1) + ' > ' + duration + '\n' +
        past.toFixed(1) + ' > ' + duration + '\n' +
        'timer_expired() gives back ' + (done ? 'True' : 'False');
      out.classList.toggle('done', done);
    }
    box.append(row, out);
    draw();
    setInterval(draw, 100);
  }

  /* --- Game controller: what the button does and what the laptop notices --- */
  function pad(box) {
    var kind = box.getAttribute('data-pad'), CELLS = 60;
    var held = false, tapped = false, keyDown = false, count = 0;
    var b = el('button', 'sim-player red', 'button');
    b.type = 'button';
    function set(v) { held = v; if (v) tapped = true; b.classList.toggle('down', v); }
    b.addEventListener('pointerdown', function (e) { b.setPointerCapture(e.pointerId); set(true); });
    ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(function (n) { b.addEventListener(n, function () { set(false); }); });
    b.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) set(true); } });
    b.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') set(false); });
    window.addEventListener('blur', function () { set(false); });

    var info = el('div', 'sim-vars');
    info.style.whiteSpace = 'pre-wrap';
    var again = button('Unplug and start again');
    var row = el('div', 'sim-row'); row.append(b, info, again);
    function strip(name) {
      var line = el('div', 'strip'), cells = [];
      line.appendChild(el('span', 'strip-name', name));
      var track = el('div', 'strip-track');
      for (var i = 0; i < CELLS; i++) { var c = el('i'); cells.push(c); track.appendChild(c); }
      line.appendChild(track);
      return { el: line, push: function (cls) {
        for (var i = 0; i < CELLS - 1; i++) cells[i].className = cells[i + 1].className;
        cells[CELLS - 1].className = cls;
      } };
    }
    var buttonStrip = strip('Button'), keyStrip = strip('Space key');
    var strips = el('div', 'strips');
    strips.setAttribute('aria-hidden', 'true');
    strips.append(buttonStrip.el, keyStrip.el);
    box.append(row, strips);
    /* data-pad="diagram": the working controller, with its code and diagram lighting up */
    var diagram = null, codeRows = null;
    if (kind === 'diagram') {
      var PAD_CODE = [
        [-1, 'while True:'], [0, '    if current_state == state_wait:'], [0, '        if button.value:'], [0, '            keyboard.press(key)'],
        [0, '            print("button is pressed")'], [0, '            current_state = state_button_is_pressed'], [-1, ''],
        [1, '    elif current_state == state_button_is_pressed:'], [1, '        if not button.value:'], [1, '            keyboard.release_all()'],
        [1, '            print("button is released")'], [1, '            current_state = state_wait'], [-1, ''], [-1, '    time.sleep(0.07)']
      ];
      var codeEl = el('div', 'sim-code');
      codeEl.tabIndex = 0;
      codeEl.setAttribute('aria-label', 'Main loop of the controller, the active part is highlighted');
      codeRows = PAD_CODE.map(function (l) { var d = el('div', '', l[1] || ' '); codeEl.appendChild(d); return d; });
      diagram = stateDiagram(twoStates(['wait'], ['key is', 'pressed'], ['button is pressed /', 'activate keypress'], ['button is released /', 'deactivate keypress']));
      box.append(codeAndDiagram(codeEl, diagram));
    }

    /* One pass every 0.07 s, just like the code of the assignment */
    function pass() {
      var pressed = held || tapped, mark = '';
      tapped = false;
      if (kind === 'flood') {
        if (pressed) { count++; mark = 'tap'; }
      } else {
        if (pressed && !keyDown) { keyDown = true; count++; if (diagram) diagram.flash('0>1'); }
        else if (!pressed && keyDown && kind !== 'stuck') { keyDown = false; if (diagram) diagram.flash('1>0'); }
        mark = keyDown ? 'down' : '';
      }
      if (diagram) {
        var st = keyDown ? 1 : 0;
        diagram.show(st, keyDown ? 'key is pressed' : 'wait');
        codeRows.forEach(function (d, i) { d.classList.toggle('on', PAD_CODE[i][0] === st); });
      }
      buttonStrip.push(pressed ? 'down' : '');
      keyStrip.push(mark);
      info.textContent = 'button.value = ' + (pressed ? 'True' : 'False') + '\n' +
        'Space key on the laptop: ' + (mark === 'tap' ? 'down and up' : keyDown ? 'down' : 'up') + '\n' +
        'Times the key went down: ' + count;
    }
    again.addEventListener('click', function () {
      keyDown = false; count = 0;
      for (var i = 0; i < CELLS; i++) { buttonStrip.push(''); keyStrip.push(''); }
    });
    pass();
    setInterval(pass, 70);
  }

  /* --- A distance sensor used as a button, with one or two thresholds --- */
  function threshold(box) {
    var two = box.hasAttribute('data-two'), N = 90, MAX = 400, W = 600, H = 200;
    var samples = [], keyDown = false, count = 0, last = 250;
    function slider(label, min, max, value, step) {
      var l = el('label', '', label + ' ');
      var i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.value = value; i.step = step || 5;
      var v = el('strong'); l.append(i, v);
      function show() { v.textContent = i.value + ' mm'; }
      i.addEventListener('input', show); show();
      return { label: l, input: i, get: function () { return +i.value; }, set: function (x) { i.value = x; show(); } };
    }
    var hand = slider('Your hand is at', 20, 380, 250);
    var near = slider(two ? 'Press below' : 'Threshold', 40, 300, 100);
    var far = two ? slider('Let go above', 40, 340, 150) : null;
    if (far) {
      near.input.addEventListener('input', function () { if (far.get() < near.get()) far.set(near.get()); });
      far.input.addEventListener('input', function () { if (far.get() < near.get()) near.set(far.get()); });
    }
    var row = el('div', 'sim-row'); row.append(hand.label);
    var row2 = el('div', 'sim-row'); row2.append(near.label); if (far) row2.append(far.label);

    var NS = 'http://www.w3.org/2000/svg';
    function svg(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
    var plot = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, 'class': 'plot', role: 'img', 'aria-label': 'Graph of the measured distance over time' });
    var nearLine = svg('line', { x1: 0, x2: W, 'class': 'plot-near' });
    var farLine = svg('line', { x1: 0, x2: W, 'class': 'plot-far' });
    var trace = svg('polyline', { 'class': 'plot-trace' });
    var farText = svg('text', { x: 8, y: 20, 'class': 'plot-label' }); farText.textContent = 'far';
    var closeText = svg('text', { x: 8, y: H - 10, 'class': 'plot-label' }); closeText.textContent = 'close';
    plot.append(farText, closeText, nearLine); if (far) plot.append(farLine); plot.append(trace);
    var y = function (mm) { return (H - Math.min(MAX, mm) / MAX * H).toFixed(1); };

    var info = el('div', 'sim-vars'); info.style.whiteSpace = 'pre-wrap';
    var again = button('Start again');
    var row3 = el('div', 'sim-row'); row3.append(info, again);
    var keyCells = [];
    var keyTrack = el('div', 'strip-track');
    for (var i = 0; i < N; i++) { var c = el('i'); keyCells.push(c); keyTrack.appendChild(c); }
    var strip = el('div', 'strip'); strip.append(el('span', 'strip-name', 'Space key'), keyTrack);
    strip.setAttribute('aria-hidden', 'true');
    box.append(row, plot, strip, row2, row3);

    /* One pass every 0.07 s: measure, then the two states of week 3 */
    function pass() {
      var d = Math.round(hand.get() + (Math.random() - 0.5) * 24);
      last = d;
      if (!keyDown && d < near.get()) { keyDown = true; count++; }
      else if (keyDown && d > (far ? far.get() : near.get())) keyDown = false;
      samples.push(d); if (samples.length > N) samples.shift();
      keyCells.forEach(function (cell, i) { cell.className = keyCells[i + 1] ? keyCells[i + 1].className : ''; });
      keyCells[N - 1].className = keyDown ? 'down' : '';
      trace.setAttribute('points', samples.map(function (v, i) { return (i * W / (N - 1)).toFixed(1) + ',' + y(v); }).join(' '));
      nearLine.setAttribute('y1', y(near.get())); nearLine.setAttribute('y2', y(near.get()));
      if (far) { farLine.setAttribute('y1', y(far.get())); farLine.setAttribute('y2', y(far.get())); }
      info.textContent = 'distance = ' + d + ' mm\n' +
        'Space key on the laptop: ' + (keyDown ? 'down' : 'up') + '\n' +
        'Times the key went down: ' + count;
    }
    again.addEventListener('click', function () { keyDown = false; count = 0; keyCells.forEach(function (c) { c.className = ''; }); });
    pass();
    setInterval(pass, 70);
  }

  /* --- Two devices and a broker: a message only arrives if the topics match exactly --- */
  function network(box) {
    var devices = [
      { name: 'Sam', speak: 'Studio05-Sam-WalkieTalkie', listen: 'Studio05-Alex-WalkieTalkie' },
      { name: 'Alex', speak: 'Studio05-Alex-WalkieTalkie', listen: 'Studio05-sam-WalkieTalkie' }
    ];
    var log = el('div', 'sim-serial');
    log.setAttribute('aria-live', 'polite');
    var cols = el('div', 'net');
    function field(d, key, label) {
      var l = el('label', 'net-field', label);
      var i = el('input'); i.type = 'text'; i.value = d[key]; i.spellcheck = false;
      i.addEventListener('input', function () { d[key] = i.value; });
      l.appendChild(i);
      return l;
    }
    function device(d, other) {
      var col = el('div', 'net-device');
      col.append(el('p', 'sim-caption', d.name + "'s walkie-talkie"), field(d, 'speak', 'Speak topic'), field(d, 'listen', 'Listen topic'));
      var send = button('Send ping');
      var got = el('p', 'net-got', 'Nothing received yet');
      d.got = got;
      send.addEventListener('click', function () {
        var line = d.name + ' publishes "ping" on ' + d.speak;
        if (d.speak === other.listen) {
          line += '\n  -> passed on to ' + other.name;
          other.got.textContent = 'Received "ping" on ' + other.listen;
          other.got.classList.remove('flash'); void other.got.offsetWidth; other.got.classList.add('flash');
        } else {
          line += '\n  -> nobody listens to this topic. No error, the message is simply gone.';
        }
        log.textContent += line + '\n';
        log.scrollTop = log.scrollHeight;
      });
      col.append(send, got);
      return col;
    }
    var broker = el('div', 'net-broker');
    broker.append(el('p', 'sim-caption', 'The broker (like the Shiftr dashboard)'), log);
    cols.append(device(devices[0], devices[1]), device(devices[1], devices[0]));
    box.append(cols, broker);
  }

  /* --- Press length to dot or dash. The board only looks once per pass of about 0.22 s --- */
  function pressLength(box) {
    var PASS = 0.22, start = null;
    var hold = button('Hold to transmit');
    hold.classList.add('press-hold');
    var l = el('label', '', 'dash_time = ');
    var dash = el('input'); dash.type = 'range'; dash.min = 0.1; dash.max = 1; dash.step = 0.05; dash.value = 0.5;
    var dv = el('strong'); l.append(dash, dv);
    function showDash() { dv.textContent = (+dash.value).toFixed(2) + ' s'; }
    dash.addEventListener('input', showDash); showDash();
    var info = el('div', 'sim-vars'); info.style.whiteSpace = 'pre-wrap';
    info.textContent = 'Hold the button, short or long.';
    var got = el('div', 'press-got');
    var partner = el('div', 'net-device');
    partner.append(el('p', 'sim-caption', "Your partner's walkie-talkie shows"), got);
    function now() { return performance.now() / 1000; }
    function down(e) {
      if (e) e.preventDefault();
      if (start !== null) return;
      start = now(); hold.classList.add('is-down'); info.textContent = 'Button down...';
    }
    function up() {
      if (start === null) return;
      var held = now() - start;
      var phase = Math.random() * PASS;
      var passes = Math.max(0, Math.ceil((held + phase) / PASS) - 1);
      var measured = passes * PASS;
      start = null; hold.classList.remove('is-down');
      if (passes === 0) {
        info.textContent = 'You held it:   ' + held.toFixed(2) + ' s\nThe board never saw this press. It was shorter than one pass of the loop.';
        return;
      }
      var kind = measured < +dash.value ? 'dot' : 'dash';
      info.textContent = 'You held it:   ' + held.toFixed(2) + ' s\ntime_down:     ' + measured.toFixed(2) + ' s  (what the board measured)\npublished:     "' + kind + '"';
      var mark = el('span', 'press-mark ' + kind, kind === 'dot' ? '\u2022' : '\u2014');
      got.appendChild(mark);
      while (got.childNodes.length > 14) got.removeChild(got.firstChild);
    }
    hold.addEventListener('pointerdown', function (e) { hold.setPointerCapture && hold.setPointerCapture(e.pointerId); down(e); });
    hold.addEventListener('pointerup', up);
    hold.addEventListener('pointercancel', up);
    hold.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) down(e); else if (e.key === ' ' || e.key === 'Enter') e.preventDefault(); });
    hold.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
    hold.addEventListener('click', function (e) { e.preventDefault(); });
    window.addEventListener('blur', up);
    var clear = button('Clear');
    clear.addEventListener('click', function () { got.textContent = ''; info.textContent = 'Hold the button, short or long.'; });
    var row = el('div', 'sim-row'); row.append(hold, l);
    var row2 = el('div', 'sim-row'); row2.append(info, clear);
    box.append(row, partner, row2);
  }

  /* --- Blocking and non-blocking: the same creature written twice --- */
  function blocking(box) {
    var touched = false, t = 0, TICK = 0.02;
    var CODE_A = [
      'while True:',
      '    if touch.value:',
      '        set_led_color(led_red)',
      '        time.sleep(0.1)',
      '    else:',
      '        set_led_color(led_white)',
      '        time.sleep(1)',
      '        set_led_color(led_off)',
      '        time.sleep(1)'
    ];
    var CODE_B = [
      'start_timer(1)',
      'while True:',
      '    if touch.value:',
      '        set_led_color(led_red)',
      '    elif is_timer_expired():',
      '        if light_on:',
      '            set_led_color(led_off)',
      '            light_on = False',
      '        else:',
      '            set_led_color(led_white)',
      '            light_on = True',
      '        start_timer(1)',
      '    time.sleep(0.05)'
    ];
    function creature(title, lines) {
      var head = el('div', 'net-device');
      var led = el('div', 'blk-led');
      var said = el('p', 'net-got', 'Not touched yet');
      var pre = el('div', 'sim-code'), rows = lines.map(function (l) { var x = el('div', '', l); pre.appendChild(x); return x; });
      head.append(el('p', 'sim-caption', title), led, said);
      var code = el('div', 'net-device'); code.append(el('p', 'sim-caption', title), pre);
      return { head: head, code: code, led: led, said: said, rows: rows, colour: 'off', wake: 0, pc: 0, touchAt: null };
    }
    var A = creature('With time.sleep', CODE_A), B = creature('Non-blocking, with a timer', CODE_B);
    B.timer = 0; B.on = false; B.wake = 0;
    function show(c, colour, line) {
      c.colour = colour; c.led.className = 'blk-led ' + colour;
      c.rows.forEach(function (r, i) { r.classList.toggle('on', i === line); });
      if (colour === 'red' && c.touchAt !== null) {
        c.said.textContent = 'Reacted after ' + (t - c.touchAt).toFixed(2) + ' s';
        c.touchAt = null;
      }
    }
    function stepA() {
      if (t < A.wake) return;
      if (A.pc === 1) { show(A, 'off', 7); A.wake = t + 1; A.pc = 0; return; }
      if (touched) { show(A, 'red', 3); A.wake = t + 0.1; }
      else { show(A, 'white', 6); A.wake = t + 1; A.pc = 1; }
    }
    function stepB() {
      if (t < B.wake) return;
      if (touched) show(B, 'red', 3);
      else if (t - B.timer > 1) {
        if (B.on) { show(B, 'off', 6); B.on = false; } else { show(B, 'white', 9); B.on = true; }
        B.timer = t;
      } else B.rows.forEach(function (r, i) { r.classList.toggle('on', i === 12); });
      B.wake = t + 0.05;
    }
    var touch = button('Touch both creatures');
    touch.classList.add('press-hold');
    function down(e) { if (e) e.preventDefault(); if (touched) return; touched = true; touch.classList.add('is-down'); A.touchAt = B.touchAt = t; A.said.textContent = B.said.textContent = 'Touched...'; }
    function up() {
      if (!touched) return; touched = false; touch.classList.remove('is-down');
      [A, B].forEach(function (c) { if (c.touchAt !== null) { c.said.textContent = 'Missed your touch'; c.touchAt = null; } });
    }
    touch.addEventListener('pointerdown', function (e) { touch.setPointerCapture && touch.setPointerCapture(e.pointerId); down(e); });
    touch.addEventListener('pointerup', up); touch.addEventListener('pointercancel', up);
    touch.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) down(); } });
    touch.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
    window.addEventListener('blur', up);
    var heads = el('div', 'blk-heads'); heads.append(A.head, B.head);
    var codes = el('div', 'net'); codes.append(A.code, B.code);
    var row = el('div', 'sim-row'); row.append(touch, el('span', 'sim-caption', 'Hold it, or give a short tap'));
    box.append(row, heads, codes);
    box._sim = { tick: function (dt) { var end = t + dt; while (t < end) { t += TICK; stepA(); stepB(); } }, down: down, up: up };
    setInterval(function () { if (document.hidden) return; box._sim.tick(0.04); }, 40);
  }

  /* --- VarSpeed, ported line by line so the page does what the library does on the board --- */
  var EASE = (function () {
    var P = Math.PI, pw = Math.pow, sin = Math.sin, cos = Math.cos, sq = Math.sqrt;
    function bOut(t) {
      if (t < 4 / 11) return 121 * t * t / 16;
      if (t < 8 / 11) return (363 / 40 * t * t) - (99 / 10 * t) + 17 / 5;
      if (t < 9 / 10) return (4356 / 361 * t * t) - (35442 / 1805 * t) + 16061 / 1805;
      return (54 / 5 * t * t) - (513 / 25 * t) + 268 / 25;
    }
    function bIn(t) { return 1 - bOut(1 - t); }
    return {
      LinearInOut: function (t) { return t; },
      QuadEaseInOut: function (t) { return t < 0.5 ? 2 * t * t : (-2 * t * t) + (4 * t) - 1; },
      QuadEaseIn: function (t) { return t * t; },
      QuadEaseOut: function (t) { return -(t * (t - 2)); },
      CubicEaseIn: function (t) { return t * t * t; },
      CubicEaseOut: function (t) { return (t - 1) * (t - 1) * (t - 1) + 1; },
      CubicEaseInOut: function (t) { if (t < 0.5) return 4 * t * t * t; var p = 2 * t - 2; return 0.5 * p * p * p + 1; },
      QuarticEaseIn: function (t) { return t * t * t * t; },
      QuarticEaseOut: function (t) { return (t - 1) * (t - 1) * (t - 1) * (1 - t) + 1; },
      QuarticEaseInOut: function (t) { if (t < 0.5) return 8 * t * t * t * t; var p = t - 1; return -8 * p * p * p * p + 1; },
      QuinticEaseIn: function (t) { return t * t * t * t * t; },
      QuinticEaseOut: function (t) { return (t - 1) * (t - 1) * (t - 1) * (t - 1) * (t - 1) + 1; },
      QuinticEaseInOut: function (t) { if (t < 0.5) return 16 * t * t * t * t * t; var p = 2 * t - 2; return 0.5 * p * p * p * p * p + 1; },
      SineEaseIn: function (t) { return sin((t - 1) * P / 2) + 1; },
      SineEaseOut: function (t) { return sin(t * P / 2); },
      SineEaseInOut: function (t) { return 0.5 * (1 - cos(t * P)); },
      CircularEaseIn: function (t) { return 1 - sq(1 - t * t); },
      CircularEaseOut: function (t) { return sq((2 - t) * t); },
      CircularEaseInOut: function (t) { return t < 0.5 ? 0.5 * (1 - sq(1 - 4 * t * t)) : 0.5 * (sq(-((2 * t) - 3) * ((2 * t) - 1)) + 1); },
      ExponentialEaseIn: function (t) { return t === 0 ? 0 : pw(2, 10 * (t - 1)); },
      ExponentialEaseOut: function (t) { return t === 1 ? 1 : 1 - pw(2, -10 * t); },
      ExponentialEaseInOut: function (t) { if (t === 0 || t === 1) return t; return t < 0.5 ? 0.5 * pw(2, 20 * t - 10) : -0.5 * pw(2, -20 * t + 10) + 1; },
      ElasticEaseIn: function (t) { return sin(13 * P / 2 * t) * pw(2, 10 * (t - 1)); },
      ElasticEaseOut: function (t) { return sin(-13 * P / 2 * (t + 1)) * pw(2, -10 * t) + 1; },
      ElasticEaseInOut: function (t) { return t < 0.5 ? 0.5 * sin(13 * P / 2 * (2 * t)) * pw(2, 10 * (2 * t - 1)) : 0.5 * (sin(-13 * P / 2 * ((2 * t - 1) + 1)) * pw(2, -10 * (2 * t - 1)) + 2); },
      BackEaseIn: function (t) { return t * t * t - t * sin(t * P); },
      BackEaseOut: function (t) { var p = 1 - t; return 1 - (p * p * p - p * sin(p * P)); },
      BackEaseInOut: function (t) { var p; if (t < 0.5) { p = 2 * t; return 0.5 * (p * p * p - p * sin(p * P)); } p = 1 - (2 * t - 1); return 0.5 * (1 - (p * p * p - p * sin(p * P))) + 0.5; },
      BounceEaseIn: bIn,
      BounceEaseOut: bOut,
      BounceEaseInOut: function (t) { return t < 0.5 ? 0.5 * bIn(t * 2) : 0.5 * bOut(t * 2 - 1) + 0.5; }
    };
  })();
  function pyRound(x) {           // Python's round(): halves go to the even number
    var f = Math.floor(x), d = x - f;
    if (d === 0.5) return f % 2 === 0 ? f : f + 1;
    return Math.round(x);
  }
  // Runs a sequence once, calling vs.sequence() every `pass` seconds, like the main loop does.
  function runSequence(seq, lo, hi, pass, limit) {
    var now = 0, pos = lo, last = lo, started = false, target = null, startT = 0, stepDelay = 0, steps = 0, step = 0, easeF = null, from = 0, delay = 0, delayDone = false;
    var seqPos = -1, next = true, out = [[0, lo]];
    while (now <= limit) {
      if (next) {
        seqPos += 1;
        if (seqPos >= seq.length) return { points: out, end: now };
        next = false;
      }
      var m = seq[seqPos];
      if (!started || m[0] !== target) {
        target = m[0]; startT = now; stepDelay = m[1] / m[2]; steps = m[2]; step = 0; started = true;
        easeF = EASE[m[3]]; from = pos; delay = m[4] || 0; delayDone = false;
      }
      var running = true;
      if (now - startT >= delay && !delayDone) delayDone = true;
      if (now - startT > stepDelay && delayDone) {
        step += 1; startT = now;
        var a = easeF(step / steps); pos = target * a + from * (1 - a);
        if (step >= steps) { pos = target; running = false; started = false; }
      }
      var p = pyRound(pos);
      p = Math.max(lo, Math.min(p, hi));
      pos = p;
      if (p !== last) out.push([now, p]);
      last = p;
      if (!running) next = true;
      now = Math.round((now + pass) * 1e6) / 1e6;
    }
    return { points: out, end: null };
  }

  // The same library, one call at a time, for simulations that run live.
  function Vspeed(init, lo, hi) {
    this.position = init; this.last = init; this.target = init; this.started = false;
    this.lo = lo; this.hi = hi; this.seqOld = null; this.seqPos = 0; this.next = true; this.loops = 0;
  }
  Vspeed.prototype.move = function (m, now) {
    if (!this.started || m[0] !== this.target) {
      this.target = m[0]; this.startT = now; this.stepDelay = m[1] / m[2]; this.steps = m[2]; this.step = 0; this.started = true;
      this.easeF = EASE[m[3]]; this.from = this.position; this.delay = m[4] || 0; this.delayDone = false;
    }
    var running = true;
    this.started = true;
    if (now - this.startT >= this.delay && !this.delayDone) this.delayDone = true;
    if (now - this.startT > this.stepDelay && this.delayDone) {
      this.step += 1; this.startT = now;
      var a = this.easeF(this.step / this.steps); this.position = this.target * a + this.from * (1 - a);
      if (this.step >= this.steps) { this.position = this.target; running = false; this.started = false; }
    }
    var p = pyRound(this.position);
    p = Math.max(this.lo, Math.min(p, this.hi));
    var changed = p !== this.last;
    this.position = p; this.last = p;
    return [p, running, changed];
  };
  Vspeed.prototype.sequence = function (seq, loopMax, now) {
    if (seq !== this.seqOld) { this.seqOld = seq; this.seqPos = -1; this.loops = 0; this.next = true; }
    if (this.next) {
      this.seqPos += 1;
      if (this.seqPos >= seq.length) {
        if (this.loops + 1 < loopMax || loopMax === 0) { this.seqPos = 0; this.loops += 1; }
        else return [this.position, false, false];
      }
      this.next = false;
    }
    var r = this.move(seq[this.seqPos], now);
    if (!r[1]) this.next = true;
    if (r[2]) return [r[0], true, true];
    return [r[0], true, false];
  };

  /* --- A creature with two states, played by the library, woken by a distance sensor --- */
  function creatureSim(box) {
    var naive = box.hasAttribute('data-naive'), PASS = 0.01, now = 0, last = 250, flips = 0, timerMark = 0;
    var SLEEP = [[80, 3.0, 15, 'SineEaseInOut'], [0, 3.0, 15, 'SineEaseInOut']];
    var AWAKE = [[255, 0.3, 2, 'QuadEaseOut'], [60, 0.3, 2, 'QuadEaseIn']];
    var vs = new Vspeed(0, 0, 255), state = 0, colour = 'white', pos = 0;
    var CODE = naive ? [
      'while True:',
      '    distance = dist_sensor.range',
      '',
      '    if current_state == state_sleeping:',
      '        position, running, changed = vs.sequence(sequence=sleep_sequence, loop_max=0)',
      '        if changed:',
      '            set_led_color((0, 0, 0, position))',
      '        if distance < 100:',
      '            current_state = state_awake',
      '',
      '    elif current_state == state_awake:',
      '        position, running, changed = vs.sequence(sequence=awake_sequence, loop_max=0)',
      '        if changed:',
      '            set_led_color((position, 0, 0, 0))',
      '        if distance > 100:',
      '            current_state = state_sleeping',
      '',
      '    time.sleep(0.01)'
    ] : [
      'while True:',
      '    distance = dist_sensor.range',
      '',
      '    if current_state == state_sleeping:',
      '        position, running, changed = vs.sequence(sequence=sleep_sequence, loop_max=0)',
      '        if changed:',
      '            set_led_color((0, 0, 0, position))',
      '        if distance < wake_below:',
      '            current_state = state_awake',
      '            start_timer(3)',
      '',
      '    elif current_state == state_awake:',
      '        position, running, changed = vs.sequence(sequence=awake_sequence, loop_max=0)',
      '        if changed:',
      '            set_led_color((position, 0, 0, 0))',
      '        if distance > sleep_above and is_timer_expired():',
      '            current_state = state_sleeping',
      '',
      '    time.sleep(0.01)'
    ];
    var awakeFrom = naive ? 10 : 11;
    var hand = el('input'); hand.type = 'range'; hand.min = 20; hand.max = 380; hand.step = 5; hand.value = 250;
    var hv = el('strong'); var hl = el('label', '', 'Your hand is at '); hl.append(hand, hv);
    function showHand() { hv.textContent = hand.value + ' mm'; } hand.addEventListener('input', showHand); showHand();
    var led = el('div', 'blk-led'), said = el('p', 'net-got'), info = el('div', 'sim-vars'); info.style.whiteSpace = 'pre-wrap';
    var head = el('div', 'net-device'); head.append(el('p', 'sim-caption', 'Your creature'), led, said);
    var code = el('div', 'sim-code'), rows = CODE.map(function (l) { var x = el('div', '', l || ' '); code.appendChild(x); return x; });
    var restart = button('Start again');
    restart.addEventListener('click', function () { flips = 0; });
    var row = el('div', 'sim-row'); row.append(hl);
    var diagram = stateDiagram(naive
      ? twoStates(['sleeping'], ['awake'], ['hand closer', 'than 100 mm'], ['hand further than 100 mm'])
      : twoStates(['sleeping'], ['awake'], ['hand closer than 100 mm /', 'start a 3 s timer'], ['hand further than 150 mm', 'and the timer has expired']));
    code.tabIndex = 0;
    code.setAttribute('aria-label', 'Main loop of the creature, the active part is highlighted');
    /* The code lines are long: the diagram goes next to the creature, the code gets the full width */
    var top = el('div', 'sim-panels with-diagram'), side = el('div', 'creature-side'), dcol = el('div');
    side.append(head, info);
    dcol.append(el('p', 'sim-caption', 'The diagram'), diagram.el);
    top.append(side, dcol);
    box.append(row, top, el('p', 'sim-caption', 'The code'), code, restart);
    function pass() {
      now = Math.round((now + PASS) * 1e6) / 1e6;
      var target = +hand.value, noise = (Math.random() * 2 - 1) * 12;
      var distance = Math.round(Math.max(20, last + (target - last) * 0.1 + noise));
      last = last + (target - last) * 0.1;
      var r;
      if (state === 0) {
        r = vs.sequence(SLEEP, 0, now); if (r[2]) { pos = r[0]; colour = 'white'; }
        if (distance < (naive ? 100 : 100)) { state = 1; flips++; timerMark = now; diagram.flash('0>1'); }
      } else {
        r = vs.sequence(AWAKE, 0, now); if (r[2]) { pos = r[0]; colour = 'red'; }
        if (naive ? distance > 100 : (distance > 150 && now - timerMark > 3)) { state = 0; flips++; diagram.flash('1>0'); }
      }
      led.className = 'blk-led ' + (pos > 0 ? colour : '');
      led.style.opacity = 0.25 + 0.75 * pos / 255;
      said.textContent = state === 0 ? 'sleeping' : 'awake';
      diagram.show(state, state === 0 ? 'sleeping' : 'awake');
      var left = Math.max(0, 3 - (now - timerMark));
      info.textContent = 'distance      = ' + distance + ' mm\ncurrent_state = ' + (state === 0 ? 'state_sleeping' : 'state_awake') +
        (naive ? '' : '\ntimer left    = ' + (state === 1 ? left.toFixed(1) + ' s' : '-')) + '\nposition      = ' + pos + '\nTimes it woke up or fell asleep: ' + flips;
      rows.forEach(function (x, i) { x.classList.toggle('on', state === 0 ? (i >= 3 && i < awakeFrom - 1) : (i >= awakeFrom && i < CODE.length - 2)); });
    }
    box._sim = { pass: pass, hand: hand, info: info, flips: function () { return flips; }, state: function () { return state; } };
    setInterval(function () { if (document.hidden) return; for (var k = 0; k < 4; k++) pass(); }, 40);
  }

  function sequenceSim(box) {
    var LO = 0, HI = 255, W = 600, H = 180;
    var text = el('textarea', 'seq-text'); text.spellcheck = false; text.rows = 5;
    text.value = 'my_sequence = [\n' + (box.getAttribute('data-seq') || '(MAX, 2.0, 20, "SineEaseInOut")|(MIN, 2.0, 20, "SineEaseInOut")').split('|').map(function (l) { return '    ' + l.trim() + ','; }).join('\n') + '\n]';
    var pass = el('select');
    [['0.01', 'time.sleep(0.01), as in the template'], ['0.05', 'time.sleep(0.05)'], ['0.1', 'time.sleep(0.1)']].forEach(function (o) { var x = el('option', '', o[1]); x.value = o[0]; pass.appendChild(x); });
    var passL = el('label', '', 'Main loop: '); passL.appendChild(pass);
    var play = button('Play the sequence once');
    var led = el('div', 'blk-led seq-led');
    var info = el('div', 'sim-vars'); info.style.whiteSpace = 'pre-wrap';
    var NS = 'http://www.w3.org/2000/svg';
    function svg(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
    var plot = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, 'class': 'plot', role: 'img', 'aria-label': 'Graph of the light over time' });
    var trace = svg('polyline', { 'class': 'plot-trace' }), wanted = svg('line', { y1: 0, y2: H, 'class': 'plot-far' }), dot = svg('circle', { r: 5, 'class': 'seq-dot' });
    var lab1 = svg('text', { x: W - 8, y: 18, 'class': 'plot-label', 'text-anchor': 'end' }); lab1.textContent = 'MAX';
    var lab2 = svg('text', { x: W - 8, y: H - 14, 'class': 'plot-label', 'text-anchor': 'end' }); lab2.textContent = 'MIN';
    plot.append(lab1, lab2, wanted, trace, dot);
    var anim = null;
    function parse() {
      var steps = [], bad = null;
      var body = text.value.replace(/#.*$/gm, '');
      var re = /\(([^()]*)\)/g, m;
      while ((m = re.exec(body))) {
        var parts = m[1].split(',').map(function (x) { return x.trim(); }).filter(function (x, i, a) { return x !== '' || i < a.length - 1; });
        function num(x) { if (x === 'MIN') return LO; if (x === 'MAX') return HI; return /^-?\d+(\.\d+)?$/.test(x) ? parseFloat(x) : NaN; }
        var q = parts[3] ? parts[3].match(/^"([^"]*)"$|^'([^']*)'$/) : null;
        var st = [num(parts[0]), num(parts[1]), num(parts[2]), q ? (q[1] !== undefined ? q[1] : q[2]) : null, parts[4] ? num(parts[4]) : 0];
        if ((parts.length !== 4 && parts.length !== 5) || isNaN(st[0]) || isNaN(st[1]) || isNaN(st[2]) || st[3] === null || isNaN(st[4])) { bad = 'This step has the wrong shape: (' + m[1].trim() + ')\nA step needs four values: (position, seconds, steps, "Easing")'; break; }
        if (!/^\d+$/.test(parts[2]) || st[2] < 1) { bad = 'The number of steps must be a whole number of at least 1: (' + m[1].trim() + ')'; break; }
        if (!EASE[st[3]]) { bad = 'On the board this stops with an error: the library has no easing called "' + st[3] + '".\nCheck the spelling and the capital letters, for example "QuadEaseInOut".'; break; }
        steps.push(st);
      }
      if (!bad && !steps.length) bad = 'There are no steps in the list yet. A step looks like (MAX, 2.0, 20, "SineEaseInOut")';
      return { steps: steps, bad: bad };
    }
    function x(tt, T) { return (tt / T * (W - 20) + 10).toFixed(1); }
    function y(v) { return (H - 10 - (v - LO) / (HI - LO) * (H - 30)).toFixed(1); }
    function run() {
      if (anim) { clearInterval(anim); anim = null; }
      var p = parse();
      if (p.bad) { info.textContent = p.bad; trace.setAttribute('points', ''); return; }
      var asked = p.steps.reduce(function (a, s) { return a + s[1] + s[4]; }, 0);
      var res = runSequence(p.steps, LO, HI, +pass.value, 60);
      var end = res.end === null ? 60 : res.end, T = Math.max(end, asked, 0.5) * 1.05;
      var pts = [], prev = LO;
      res.points.forEach(function (q) { pts.push(x(q[0], T) + ',' + y(prev)); pts.push(x(q[0], T) + ',' + y(q[1])); prev = q[1]; });
      pts.push(x(end, T) + ',' + y(prev));
      trace.setAttribute('points', pts.join(' '));
      wanted.setAttribute('x1', x(asked, T)); wanted.setAttribute('x2', x(asked, T));
      info.textContent = 'Your steps ask for:   ' + asked.toFixed(2) + ' s\nOn the board it takes: ' + (res.end === null ? 'more than 60 s' : end.toFixed(2) + ' s') + '\nThe light changed ' + (res.points.length - 1) + ' times.';
      var t0 = performance.now(), i = 0, cur = LO;
      anim = setInterval(function () {
        var tt = (performance.now() - t0) / 1000;
        while (i < res.points.length && res.points[i][0] <= tt) { cur = res.points[i][1]; i++; }
        led.style.opacity = 0.08 + 0.92 * (cur - LO) / (HI - LO);
        dot.setAttribute('cx', x(Math.min(tt, end), T)); dot.setAttribute('cy', y(cur));
        if (tt > end) { clearInterval(anim); anim = null; }
      }, 30);
    }
    play.addEventListener('click', run);
    var top = el('div', 'seq-top'); top.append(text, led);
    var row = el('div', 'sim-row'); row.append(play, passL);
    box.append(top, row, plot, info);
    box._sim = { run: run, parse: parse, text: text, pass: pass, info: info, simulate: runSequence };
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.quiz').forEach(quiz);
    document.querySelectorAll('.predict').forEach(predict);
    document.querySelectorAll('.pin-practice').forEach(pins);
    document.querySelectorAll('.game-sim').forEach(game);
    document.querySelectorAll('.timer-sim').forEach(timerSim);
    document.querySelectorAll('.pad-sim').forEach(pad);
    document.querySelectorAll('.threshold-sim').forEach(threshold);
    document.querySelectorAll('.network-sim').forEach(network);
    document.querySelectorAll('.press-sim').forEach(pressLength);
    document.querySelectorAll('.block-sim').forEach(blocking);
    document.querySelectorAll('.seq-sim').forEach(sequenceSim);
    document.querySelectorAll('.creature-sim').forEach(creatureSim);
  });
})();
