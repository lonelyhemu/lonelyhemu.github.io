(function () {
  function $(i) {
    return document.getElementById(i);
  }
  var Q = [
      [
        'Drones',
        'Why do quadcopters spin two motors clockwise and two anticlockwise?',
        'To cancel the twisting force on the body',
        'To look symmetrical',
        'To save battery',
        'Each spinning propeller twists the drone the opposite way. Balanced pairs cancel the spin so it can hold its heading.',
      ],
      [
        'Embedded',
        'A motor on a 12 V supply is driven with 25% PWM. What average voltage does it get?',
        '3 V',
        '6 V',
        '12 V',
        'Average voltage is the supply times the duty cycle: 12 × 0.25 = 3 V.',
      ],
      [
        'Drones',
        'How many GPS satellites are needed for a position and time fix?',
        '4',
        '2',
        '8',
        'Three give a position, and a fourth corrects the receiver’s clock error.',
      ],
      [
        'Robotics',
        'Which gear setup gives more torque and less speed?',
        'Small gear driving a large gear',
        'Large gear driving a small gear',
        'Two gears of equal size',
        'A bigger driven gear turns slower but with more turning force.',
      ],
      [
        'Electronics',
        'A resistor has brown, black and red bands. What is its value?',
        '1 kΩ',
        '100 Ω',
        '10 kΩ',
        'Brown is 1, black is 0, red means ×100, so 10 × 100 = 1,000 Ω.',
      ],
      [
        'Drones',
        'What thrust-to-weight ratio do builders commonly aim for?',
        'At least 2 : 1',
        'Exactly 1 : 1',
        '10 : 1',
        'At 1 : 1 a drone barely hovers. Around 2 : 1 gives control and margin.',
      ],
      [
        'Wireless',
        'About how long is a quarter-wave antenna for 433 MHz?',
        '17 cm',
        '70 cm',
        '1.7 m',
        'The wavelength is about 69 cm, and a quarter of that is roughly 17 cm.',
      ],
      [
        'Drones',
        'What voltage is a fully charged LiPo cell?',
        '4.2 V',
        '3.7 V',
        '5.0 V',
        '3.7 V is nominal, and 4.2 V is full. Going much below 3.3 V damages the cell.',
      ],
      [
        'Robotics',
        'Which sensor measures distance with pulses of light?',
        'Lidar',
        'Gyroscope',
        'Thermistor',
        'Lidar times how long a light pulse takes to bounce back.',
      ],
      [
        'Embedded',
        'A 10-bit ADC can tell apart how many voltage levels?',
        '1,024',
        '10',
        '100',
        'Ten bits give 2¹⁰ = 1,024 distinct readings.',
      ],
      [
        'VLSI',
        'Which of these describes digital hardware?',
        'Verilog',
        'HTML',
        'CSS',
        'Verilog describes circuits, and its lines run in parallel like real hardware.',
      ],
      [
        'Embedded',
        'What sets the angle of a hobby servo?',
        'The width of a 1 to 2 ms pulse',
        'The wire colour',
        'The supply voltage',
        'A pulse every 20 ms is sent, and its width chooses the angle.',
      ],
      ['Electronics', 'What is binary 1010 in decimal?', '10', '5', '12', '8 + 0 + 2 + 0 = 10.'],
      [
        'Wireless',
        'In free space, doubling the distance adds about how much signal loss?',
        '6 dB',
        '3 dB',
        '20 dB',
        'Path loss grows with the square of distance, which is 6 dB per doubling.',
      ],
      [
        'AI',
        'What is YOLO known for?',
        'Detecting objects in an image in one pass',
        'Compressing video',
        'Writing circuit code',
        '“You only look once” scans the whole image in a single pass, so it is fast.',
      ],
      [
        'Drones',
        'Which of these is free, open-source flight control software?',
        'PX4',
        'Photoshop',
        'MATLAB',
        'PX4 and ArduPilot fly real aircraft around the world.',
      ],
      [
        'Robotics',
        'What does sensor fusion do?',
        'Combines sensors for a more reliable reading',
        'Makes a sensor cheaper',
        'Charges the battery',
        'Blending a gyroscope and accelerometer, for example, gives a steadier tilt estimate.',
      ],
    ],
    deck = [],
    pos = 0,
    last = -1,
    score = 0,
    seen = 0,
    cur = null;
  function shuf(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)),
        t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  function qdeck() {
    deck = shuf(
      Q.map(function (_, i) {
        return i;
      })
    );
    if (deck[0] === last) deck.push(deck.shift());
    pos = 0;
  }
  function ask() {
    if (pos >= deck.length) qdeck();
    var q = Q[deck[pos]];
    last = deck[pos];
    pos++;
    cur = q;
    $('qN').textContent = '· ' + q[0] + ' · ' + pos + ' of ' + Q.length;
    $('qScore').textContent = seen ? 'Score ' + score + ' / ' + seen : '';
    $('qText').textContent = q[1];
    $('qFb').hidden = true;
    var box = $('qOpts');
    box.innerHTML = '';
    shuf(
      [2, 3, 4].map(function (n, i) {
        return { t: q[n], ok: i === 0 };
      })
    ).forEach(function (op) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-opt';
      b.textContent = op.t;
      b.onclick = function () {
        pick(b, op.ok);
      };
      box.appendChild(b);
    });
  }
  function pick(btn, ok) {
    seen++;
    if (ok) score++;
    [].forEach.call($('qOpts').children, function (b) {
      b.disabled = true;
    });
    btn.classList.add(ok ? 'right' : 'wrong');
    if (!ok) {
      [].forEach.call($('qOpts').children, function (b) {
        if (b.textContent === cur[2]) b.classList.add('right');
      });
    }
    $('qWhy').textContent = (ok ? 'Correct. ' : 'Not quite. ') + cur[5];
    $('qScore').textContent = 'Score ' + score + ' / ' + seen;
    $('qFb').hidden = false;
  }
  qdeck();
  $('qNext').addEventListener('click', ask);
  ask();
})();
