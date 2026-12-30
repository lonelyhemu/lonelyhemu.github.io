(function () {
  var panel = document.getElementById('dcPanel'),
    tabs = document.getElementById('dcTabs');
  if (!panel || !tabs) return;
  var D = [
    {
      n: 'UAV',
      t: 'UAV and Drones',
      b: 'Aircraft that fly themselves: airframe, flight controller, sensors and a mission plan.',
      ex: [
        'Size a pack in Battery pack builder and note the flight time',
        'Check a 1.2 kg quad reaches at least 2 : 1 thrust-to-weight',
        'Plan a survey at 60 m and read the ground resolution',
        'Write a pre-flight checklist: props off, polarity, failsafe, GPS fix',
      ],
      q: [
        [
          'Which kind of flight mode holds position using GPS?',
          'Position hold (Loiter)',
          'Acro',
          'Manual rate',
          'Position-hold modes use GPS and a barometer. Acro gives raw rate control with no self-levelling.',
        ],
        [
          'What does SITL let you do?',
          'Run real flight code on a simulated aircraft',
          'Charge a battery faster',
          'Print an airframe',
          'Software in the loop runs the actual flight stack against a simulated vehicle, so crashes cost nothing.',
        ],
        [
          'Before testing motors indoors you should',
          'Remove the propellers',
          'Set full throttle',
          'Disconnect the receiver',
          'Props off prevents injury if a motor spins up by accident.',
        ],
      ],
    },
    {
      n: 'Robotics',
      t: 'Robotics',
      b: 'Mechanisms, control and software that let a machine sense, decide and move.',
      ex: [
        'Pick a wheel size and gear ratio, then work out top speed',
        'Use the two-link arm tool to reach a point 20 cm away',
        'Sketch a URDF with two links and one joint',
        'List three sensors a robot needs to know where it is',
      ],
      q: [
        [
          'What does SLAM produce?',
          'A map and the robot position within it',
          'A faster motor',
          'A battery report',
          'Simultaneous localisation and mapping builds a map while tracking where the robot is.',
        ],
        [
          'In ROS 2, nodes talk to each other through',
          'Topics',
          'Gears',
          'Capacitors',
          'Nodes publish and subscribe to topics, and also use services and actions.',
        ],
        [
          'More gear reduction gives',
          'More torque and less speed',
          'More speed and less torque',
          'No change',
          'A reduction trades speed for turning force.',
        ],
      ],
    },
    {
      n: 'Embedded',
      t: 'Embedded Systems',
      b: 'Small computers inside devices: firmware, sensors and connectivity.',
      ex: [
        'Convert an ADC reading to volts with the ADC tool',
        'Set a PWM duty to dim an LED to about 25%',
        'Work out how long 64 bytes take at 115200 baud',
        'Write down which pins an I2C sensor needs',
      ],
      q: [
        [
          'How many signal wires does I2C use?',
          'Two (SDA and SCL)',
          'One',
          'Eight',
          'Data and clock, plus a shared ground.',
        ],
        [
          'What does an RTOS help guarantee?',
          'Tasks run within predictable deadlines',
          'Free memory',
          'Faster Wi-Fi',
          'A real-time operating system schedules tasks so time-critical work is not missed.',
        ],
        [
          'A pull-up resistor on a button input keeps the pin',
          'High when the button is not pressed',
          'Low at all times',
          'Floating',
          'Without it the pin floats and gives random readings.',
        ],
      ],
    },
    {
      n: 'Wireless',
      t: 'Wireless Communication',
      b: 'Radio links, signals and networks, from antenna to packet.',
      ex: [
        'Find the quarter-wave length for 868 MHz',
        'Work out path loss at 2.4 GHz over 500 m',
        'Build a link budget and read the margin',
        'Explain why walls reduce range',
      ],
      q: [
        [
          'Higher frequencies usually',
          'Lose more signal over distance and through walls',
          'Travel further',
          'Need no antenna',
          'Free-space loss rises with frequency, and walls absorb higher frequencies more.',
        ],
        [
          'What does an SDR do?',
          'Handles tuning and decoding in software',
          'Charges phones',
          'Prints antennas',
          'Software-defined radio moves much of the radio into code you can change.',
        ],
        [
          'A decibel (dB) is',
          'A ratio on a logarithmic scale',
          'A unit of voltage',
          'A unit of frequency',
          'Decibels compare two power levels, which is why gains and losses simply add.',
        ],
      ],
    },
    {
      n: 'VLSI & Electronics',
      t: 'VLSI and Electronics',
      b: 'Digital and analog design, from a logic gate to a chip layout.',
      ex: [
        'Fill a gate truth table by hand, then check it in Logic gate lab',
        'Test a clock path in Clock and timing',
        'Choose a resistor for a 2 V LED on 5 V',
        'Write a one-line Verilog assign for an XOR',
      ],
      q: [
        [
          'What does synthesis do?',
          'Turns RTL code into gates',
          'Draws the PCB',
          'Tests the battery',
          'Synthesis maps your hardware description onto a library of logic gates.',
        ],
        [
          'Setup time is',
          'How long data must be stable before the clock edge',
          'Time to install software',
          'Battery life',
          'If data changes too close to the clock edge, the flip-flop can capture the wrong value.',
        ],
        [
          'A NAND gate outputs 0 only when',
          'Both inputs are 1',
          'Either input is 1',
          'Both inputs are 0',
          'NAND is the opposite of AND, so it is 0 only when both inputs are 1.',
        ],
      ],
    },
    {
      n: 'CAD',
      t: 'CAD and Simulation',
      b: 'Parametric models, strength checks and parts ready to make.',
      ex: [
        'Find the mass of a bracket in Part mass',
        'Check a 5 mm plate in Cantilever beam check',
        'Change the thickness from 5 to 6 mm and compare the safety factor',
        'Note which dimensions you would make parametric',
      ],
      q: [
        [
          'FEA is used to',
          'Predict stress and deflection before building',
          'Print parts',
          'Order materials',
          'Finite element analysis shows where a part bends or may fail on screen.',
        ],
        [
          'Doubling a beam thickness changes its stiffness by about',
          '8 times',
          '2 times',
          'No change',
          'Bending stiffness rises with the cube of thickness, so 2 cubed is 8.',
        ],
        [
          'Why make a CAD model parametric?',
          'Dimensions can change and the model updates',
          'It prints faster',
          'It weighs less',
          'Parametric models are driven by dimensions, so edits flow through the whole design.',
        ],
      ],
    },
    {
      n: 'AI & Vision',
      t: 'AI and Software',
      b: 'Computer vision, trained models and tools that people can actually use.',
      ex: [
        'Score a detector in Detection metrics',
        'Check IoU for two overlapping boxes',
        'Estimate input memory for a batch of eight 640 by 640 images',
        'List what could make your training data biased',
      ],
      q: [
        [
          'IoU measures',
          'Overlap between two boxes',
          'Image brightness',
          'Training time',
          'Intersection over union compares a predicted box with the true one.',
        ],
        [
          'High precision but low recall means',
          'It is right when it detects, but it misses many objects',
          'It detects everything',
          'It never errs',
          'Precision counts false alarms. Recall counts missed objects.',
        ],
        [
          'Overfitting is when a model',
          'Memorises training data and fails on new data',
          'Trains too fast',
          'Uses too little memory',
          'An overfitted model looks great on training images and poor on unseen ones.',
        ],
      ],
    },
    {
      n: 'Enterprise',
      t: 'Enterprise Tools',
      b: 'Business systems, workflows and the data that connects them.',
      ex: [
        'Calculate a reorder point in Reorder point and EOQ',
        'Work out the order quantity for a part',
        'Trace an order from sales to finance on paper',
        'List which department owns each step',
      ],
      q: [
        [
          'What does ERP stand for?',
          'Enterprise resource planning',
          'Electronic route protocol',
          'Engineering report process',
          'ERP software joins finance, stock, sales and purchasing in one system.',
        ],
        [
          'A single source of truth means',
          'All teams use the same data',
          'One person holds all data',
          'Data is deleted weekly',
          'Everyone works from one record, so numbers agree across departments.',
        ],
        [
          'The reorder point is',
          'The stock level that triggers a new order',
          'The price of an item',
          'The size of a warehouse',
          'When stock falls to this level, it is time to order again.',
        ],
      ],
    },
  ];
  var st = {},
    cur = 0;
  function S(i) {
    return st[i] || (st[i] = { chk: [], qi: 0, score: 0, ans: null });
  }
  function order(s) {
    var r = (cur + s.qi) % 3;
    return [0, 1, 2].map(function (k) {
      return (k + r) % 3;
    });
  }
  function quiz() {
    var d = D[cur],
      s = S(cur);
    if (s.qi >= d.q.length)
      return (
        '<small class="lc-k">Mini quiz</small><p class="q-text">You scored ' +
        s.score +
        ' of ' +
        d.q.length +
        '.</p><button class="btn-outline" type="button" data-a="again">Try again <b>&rarr;</b></button>'
      );
    var q = d.q[s.qi],
      a = order(s),
      h =
        '<small class="lc-k">Mini quiz &middot; question ' +
        (s.qi + 1) +
        ' of ' +
        d.q.length +
        '</small><p class="q-text">' +
        q[0] +
        '</p><div class="q-opts">';
    a.forEach(function (o, i) {
      var c = 'q-opt',
        dis = '';
      if (s.ans !== null) {
        dis = ' disabled';
        if (o === 0) c += ' right';
        else if (i === s.ans) c += ' wrong';
      }
      h +=
        '<button type="button" class="' +
        c +
        '" data-a="opt" data-i="' +
        i +
        '"' +
        dis +
        '>' +
        q[1 + o] +
        '</button>';
    });
    h += '</div>';
    if (s.ans !== null)
      h +=
        '<div class="q-fb"><p>' +
        (a[s.ans] === 0 ? 'Correct. ' : 'Not quite. ') +
        q[4] +
        '</p><button type="button" class="btn-outline" data-a="next">' +
        (s.qi + 1 < d.q.length ? 'Next question' : 'See score') +
        ' <b>&rarr;</b></button></div>';
    return h;
  }
  function prog() {
    var d = D[cur],
      s = S(cur),
      n = s.chk.filter(Boolean).length;
    document.getElementById('dcProg').textContent = n + ' of ' + d.ex.length + ' exercises done';
    document.getElementById('dcBar').style.width = (n / d.ex.length) * 100 + '%';
  }
  function render() {
    var d = D[cur],
      s = S(cur);
    panel.innerHTML =
      '<div><small class="lc-k">Bench exercises</small><h3>' +
      d.t +
      '</h3><p class="lc-b">' +
      d.b +
      '</p><ul class="lc-list">' +
      d.ex
        .map(function (x, i) {
          return (
            '<li><label><input type="checkbox" class="lc-chk" data-i="' +
            i +
            '"' +
            (s.chk[i] ? ' checked' : '') +
            '><span>' +
            x +
            '</span></label></li>'
          );
        })
        .join('') +
      '</ul><p class="lc-prog" id="dcProg"></p><div class="lc-bar"><i id="dcBar"></i></div><button class="btn-outline" type="button" data-a="calc">Open ' +
      d.n +
      ' calculators <b>&rarr;</b></button></div><div id="dcQuiz">' +
      quiz() +
      '</div>';
    prog();
    [].forEach.call(tabs.children, function (b, i) {
      b.classList.toggle('on', i === cur);
    });
  }
  D.forEach(function (d, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lab-tab' + (i ? '' : ' on');
    b.textContent = d.n;
    b.onclick = function () {
      cur = i;
      render();
    };
    tabs.appendChild(b);
  });
  panel.addEventListener('change', function (e) {
    if (e.target.classList.contains('lc-chk')) {
      S(cur).chk[+e.target.dataset.i] = e.target.checked;
      prog();
    }
  });
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]');
    if (!b) return;
    var a = b.dataset.a,
      s = S(cur),
      qz = document.getElementById('dcQuiz');
    if (a === 'opt') {
      var i = +b.dataset.i;
      s.ans = i;
      if (order(s)[i] === 0) s.score++;
      qz.innerHTML = quiz();
    } else if (a === 'next') {
      s.qi++;
      s.ans = null;
      qz.innerHTML = quiz();
    } else if (a === 'again') {
      s.qi = 0;
      s.score = 0;
      s.ans = null;
      qz.innerHTML = quiz();
    } else if (a === 'calc') {
      var name = D[cur].n;
      [].forEach.call(document.querySelectorAll('#labTabs .lab-tab'), function (t) {
        if (t.textContent === name) t.click();
      });
      document.getElementById('labTabs').scrollIntoView();
    }
  });
  render();
})();
