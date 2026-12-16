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

  function game(box) {
    var TICK = 40, state, entered, clock, busyUntil, timerMark, timerDuration, led, timer = null;
    var down = { red: false, blue: false };
    /* A quick tap can start and end between two passes. Remember it until the next pass has seen it. */
    var tapped = { red: false, blue: false };
    function pressed(colour) { return down[colour] || tapped[colour]; }

    var start = button('Start');
    var again = button('Restart');
    var showTimer = el('input'); showTimer.type = 'checkbox';
    var timerLabel = el('label'); timerLabel.append(showTimer, 'Show the timer (spoils the game)');
    var row = el('div', 'sim-row'); row.append(start, again, timerLabel);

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
    left.append(el('p', 'sim-caption', 'The main loop'), codeEl);
    right.append(el('p', 'sim-caption', 'Variables right now'), vars, el('p', 'sim-caption', 'Serial monitor'), serial);
    var panels = el('div', 'sim-panels'); panels.append(left, right);
    box.append(row, table, panels);

    function press(colour, v) {
      down[colour] = v;
      if (v && timer) tapped[colour] = true;
      players[colour].classList.toggle('down', v);
      draw();
    }
    function say(t) { serial.textContent += t + '\n'; serial.scrollTop = serial.scrollHeight; }
    function go(next) { state = next; entered = false; }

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
        if (clock - timerMark > timerDuration * 1000) {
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
      var t = 'current_state = ' + state + '\n  (' + NAMES[state] + ')\n' +
        'red_button.value = ' + (pressed('red') ? 'True' : 'False') + '\n' +
        'blue_button.value = ' + (pressed('blue') ? 'True' : 'False');
      if (showTimer.checked) t += '\ntimer: ' + (state === 1 ? ((clock - timerMark) / 1000).toFixed(1) + ' of ' + timerDuration + ' s' : 'not checked now');
      vars.style.whiteSpace = 'pre-wrap';
      vars.textContent = t;
    }
    function started() { return clock > 0; }
    function run(on) {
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
    start.addEventListener('click', function () { run(!timer); });
    again.addEventListener('click', function () { reset(); run(true); });
    showTimer.addEventListener('change', draw);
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

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.quiz').forEach(quiz);
    document.querySelectorAll('.predict').forEach(predict);
    document.querySelectorAll('.pin-practice').forEach(pins);
    document.querySelectorAll('.game-sim').forEach(game);
  });
})();
