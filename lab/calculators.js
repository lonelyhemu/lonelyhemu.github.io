(function () {
  function $(i) {
    return document.getElementById(i);
  }
  function f(x, d) {
    if (!isFinite(x)) return '–';
    var s = x.toFixed(d === undefined ? 2 : d);
    return s.indexOf('.') > -1 ? s.replace(/\.?0+$/, '') : s;
  }
  function o(big, txt) {
    return '<b>' + big + '</b>' + (txt || '');
  }
  var E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  function std(r) {
    var d = Math.pow(10, Math.floor(Math.log10(r))),
      best = 1e12;
    [d / 10, d, d * 10].forEach(function (dd) {
      E12.forEach(function (e) {
        var v = e * dd;
        if (v >= r && v < best) best = v;
      });
    });
    return best;
  }
  function ohm(r) {
    return r >= 1e6 ? f(r / 1e6) + ' MΩ' : r >= 1e3 ? f(r / 1e3) + ' kΩ' : f(r, 1) + ' Ω';
  }
  var DIG = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'],
    MUL = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'gold', 'silver'],
    MEXP = [0, 1, 2, 3, 4, 5, 6, -1, -2],
    TOL = ['brown', 'red', 'gold', 'silver'],
    TV = [1, 2, 5, 10];
  var HEX = {
    black: '#151515',
    brown: '#7b4a1e',
    red: '#d33a2c',
    orange: '#f08a1c',
    yellow: '#e8cf2a',
    green: '#2e9d4a',
    blue: '#2a64d6',
    violet: '#8a43c9',
    grey: '#8a8a8a',
    white: '#f2f2f2',
    gold: '#c9a227',
    silver: '#b9bcc2',
  };
  function sel(a) {
    return a.map(function (n, i) {
      return [i, n];
    });
  }
  var T = [
    {
      c: 'VLSI & Electronics',
      t: 'LED resistor',
      d: 'Find a safe resistor for an LED.',
      fm: 'R = (Vs − Vf) ÷ I',
      f: [
        ['V', 'Supply voltage (V)', 5],
        ['F', 'LED voltage (V)', 2],
        ['I', 'LED current (mA)', 15],
      ],
      fn: function (v) {
        if (!(v.V > v.F) || !(v.I > 0)) return 'Supply voltage must be higher than the LED voltage.';
        var R = (v.V - v.F) / (v.I / 1000);
        return o(
          ohm(std(R)),
          'Exact value ' +
            f(R, 1) +
            ' Ω; use the next standard value up. About ' +
            f((v.V - v.F) * v.I, 0) +
            ' mW is lost as heat.'
        );
      },
    },
    {
      c: 'VLSI & Electronics',
      t: 'Ohm’s law solver',
      d: 'Leave one box empty and it works that one out.',
      fm: 'V = I × R',
      f: [
        ['V', 'Voltage (V)', 9],
        ['I', 'Current (mA)', ''],
        ['R', 'Resistance (Ω)', 330],
      ],
      fn: function (v) {
        var n = ['V', 'I', 'R'].filter(function (k) {
          return isNaN(v[k]);
        });
        if (n.length !== 1) return 'Leave exactly one box empty.';
        var V = v.V,
          I = v.I,
          R = v.R,
          r;
        if (n[0] === 'V') {
          V = (I / 1000) * R;
          r = f(V) + ' V';
        } else if (n[0] === 'I') {
          I = (V / R) * 1000;
          r = f(I) + ' mA';
        } else {
          R = V / (I / 1000);
          r = ohm(R);
        }
        return o(r, 'Power: ' + f(V * I, 1) + ' mW. Check your resistor can handle it.');
      },
    },
    {
      c: 'VLSI & Electronics',
      t: 'Voltage divider',
      d: 'Two resistors that scale a voltage down.',
      fm: 'Vout = Vin × R2 ÷ (R1 + R2)',
      f: [
        ['V', 'Input voltage (V)', 5],
        ['A', 'R1 (kΩ)', 10],
        ['B', 'R2 (kΩ)', 20],
      ],
      fn: function (v) {
        if (!(v.A > 0 && v.B > 0)) return 'Enter positive resistances.';
        return o(
          f((v.V * v.B) / (v.A + v.B)) + ' V',
          'Draws ' + f(v.V / (v.A + v.B), 3) + ' mA. Do not connect heavy loads to a divider output.'
        );
      },
    },
    {
      c: 'VLSI & Electronics',
      t: 'Resistor colour code',
      d: 'Choose the bands, read the value.',
      fm: '(digit 1 digit 2) × multiplier',
      f: [
        ['a', 'Band 1', 2, sel(DIG)],
        ['b', 'Band 2', 2, sel(DIG)],
        ['m', 'Band 3 (multiplier)', 2, sel(MUL)],
        ['t', 'Band 4 (tolerance)', 2, sel(TOL)],
      ],
      fn: function (v) {
        var R = (v.a * 10 + v.b) * Math.pow(10, MEXP[v.m]),
          cs = [DIG[v.a], DIG[v.b], MUL[v.m], TOL[v.t]],
          x = [62, 92, 122, 158],
          s =
            '<svg viewBox="0 0 220 60" class="resv" role="img" aria-label="Resistor"><path d="M0 30H220" stroke="#999" stroke-width="3"/><rect x="40" y="8" width="140" height="44" rx="20" fill="#d9c7a0"/>';
        cs.forEach(function (c, i) {
          s += '<rect x="' + x[i] + '" y="8" width="12" height="44" fill="' + HEX[c] + '"/>';
        });
        return s + '</svg>' + o(ohm(R) + ' ±' + TV[v.t] + '%');
      },
    },
    {
      c: 'Embedded',
      t: 'PWM explorer',
      d: 'Drag the duty cycle and watch the average voltage.',
      fm: 'Vavg = Vhigh × duty',
      f: [
        ['D', 'Duty cycle (%)', 50, 'range'],
        ['V', 'High level (V)', 5],
        ['H', 'Frequency (Hz)', 1000],
      ],
      fn: function (v) {
        var s = '<svg viewBox="0 0 240 60" class="resv" role="img" aria-label="PWM waveform"><path d="',
          i,
          on = (80 * v.D) / 100;
        for (i = 0; i < 3; i++)
          s += (i ? '' : 'M0 50') + 'V10H' + (i * 80 + on) + 'V50H' + (i * 80 + 80) + (i < 2 ? '' : '');
        s += '" fill="none" stroke="var(--accent)" stroke-width="2.5"/></svg>';
        return (
          s +
          o(
            f((v.V * v.D) / 100) + ' V average',
            'Period ' +
              f(1000 / v.H, 3) +
              ' ms, on for ' +
              f(((1000 / v.H) * v.D) / 100, 3) +
              ' ms. This is how motors and LEDs are dimmed.'
          )
        );
      },
    },
    {
      c: 'Embedded',
      t: 'Number base converter',
      d: 'Decimal to binary and hexadecimal.',
      fm: '8 bits make 1 byte (0 to 255)',
      f: [['N', 'Decimal number', 173]],
      fn: function (v) {
        var n = Math.floor(v.N);
        if (!(n >= 0 && n <= 4294967295)) return 'Enter a whole number from 0 to 4,294,967,295.';
        var b = n.toString(2);
        while (b.length % 8) b = '0' + b;
        return o(
          b.replace(/(.{4})(?=.)/g, '$1 '),
          'Hex 0x' +
            n.toString(16).toUpperCase() +
            '. Needs ' +
            b.length / 8 +
            ' byte' +
            (b.length > 8 ? 's' : '') +
            '.'
        );
      },
    },
    {
      c: 'Embedded',
      t: 'ADC resolution',
      d: 'What a microcontroller reading really means.',
      fm: 'volts = reading × Vref ÷ 2ⁿ',
      f: [
        ['B', 'ADC bits', 12],
        ['R', 'Reference voltage (V)', 3.3],
        ['X', 'Reading', 2048],
      ],
      fn: function (v) {
        var L = Math.pow(2, v.B);
        if (!(L > 1 && v.R > 0)) return 'Enter valid values.';
        return o(
          f((v.X * v.R) / L, 3) + ' V',
          'Each step is ' + f((v.R / L) * 1000, 3) + ' mV. Highest reading is ' + (L - 1) + '.'
        );
      },
    },
    {
      c: 'UAV',
      t: 'Flight time estimator',
      d: 'A rough hover time for a battery.',
      fm: 'minutes = capacity × usable ÷ current × 60',
      f: [
        ['C', 'Battery (mAh)', 3000],
        ['A', 'Average current (A)', 20],
        ['U', 'Usable battery (%)', 80],
      ],
      fn: function (v) {
        if (!(v.C > 0 && v.A > 0 && v.U > 0)) return 'Enter positive numbers.';
        return o(
          'about ' + f((((v.C / 1000) * v.U) / 100 / v.A) * 60, 1) + ' min',
          'Wind, payload and flying style change this, so keep a safety reserve.'
        );
      },
    },
    {
      c: 'UAV',
      t: 'Thrust-to-weight',
      d: 'Will it lift off with margin to spare?',
      fm: 'ratio = motors × thrust each ÷ weight',
      f: [
        ['W', 'Take-off weight (g)', 1200],
        ['N', 'Motors', 4],
        ['P', 'Max thrust per motor (g)', 900],
      ],
      fn: function (v) {
        var r = (v.N * v.P) / v.W;
        if (!(r > 0)) return 'Enter positive numbers.';
        var t =
          r < 1
            ? 'Will not lift off.'
            : r < 1.5
              ? 'Very marginal. Expect poor control.'
              : r < 2
                ? 'Gentle flying only.'
                : r < 4
                  ? 'Good for general flying.'
                  : 'Very powerful, suited to racing.';
        return o(f(r) + ' : 1', t + ' Builders usually aim for 2 : 1 or more.');
      },
    },
    {
      c: 'UAV',
      t: 'Battery pack builder',
      d: 'Cells in series and parallel.',
      fm: 'Wh = nominal volts × amp-hours',
      f: [
        ['S', 'Cells in series (S)', 4],
        ['P', 'Cells in parallel (P)', 1],
        ['M', 'Capacity per cell (mAh)', 1500],
        ['K', 'Discharge rating (C)', 25],
      ],
      fn: function (v) {
        var cap = v.P * v.M;
        if (!(v.S > 0 && cap > 0)) return 'Enter positive numbers.';
        return o(
          f(3.7 * v.S, 1) + ' V nominal',
          'Full charge ' +
            f(4.2 * v.S, 1) +
            ' V. Capacity ' +
            f(cap, 0) +
            ' mAh, energy ' +
            f((3.7 * v.S * cap) / 1000, 1) +
            ' Wh. Safe continuous current about ' +
            f((v.K * cap) / 1000, 0) +
            ' A.'
        );
      },
    },
    {
      c: 'UAV',
      t: 'Aerial map resolution',
      d: 'How sharp will your drone survey be?',
      fm: 'GSD = sensor width × altitude ÷ (focal length × image width)',
      f: [
        ['S', 'Sensor width (mm)', 13.2],
        ['L', 'Focal length (mm)', 8.8],
        ['H', 'Altitude (m)', 60],
        ['W', 'Image width (px)', 5472],
      ],
      fn: function (v) {
        var g = (v.S * v.H * 100) / (v.L * v.W);
        if (!(g > 0)) return 'Enter positive numbers.';
        return o(
          f(g) + ' cm per pixel',
          'One photo covers about ' +
            f((g * v.W) / 100, 0) +
            ' m of ground width. Fly lower for finer detail.'
        );
      },
    },
    {
      c: 'Robotics',
      t: 'Gear ratio',
      d: 'Trade speed for turning force.',
      fm: 'ratio = driven teeth ÷ driving teeth',
      f: [
        ['R', 'Motor speed (RPM)', 300],
        ['A', 'Driving gear teeth', 12],
        ['B', 'Driven gear teeth', 36],
      ],
      fn: function (v) {
        if (!(v.R > 0 && v.A > 0 && v.B > 0)) return 'Enter positive numbers.';
        return o(
          f(v.B / v.A) + ' : 1',
          'Output speed ' +
            f((v.R * v.A) / v.B, 0) +
            ' RPM. Torque rises by the same ratio, minus friction.'
        );
      },
    },
    {
      c: 'Robotics',
      t: 'Wheel speed',
      d: 'How fast will your robot actually drive?',
      fm: 'speed = RPM × π × diameter',
      f: [
        ['R', 'Wheel speed (RPM)', 100],
        ['D', 'Wheel diameter (cm)', 6.5],
      ],
      fn: function (v) {
        var s = (v.R * Math.PI * v.D) / 6000;
        if (!(s > 0)) return 'Enter positive numbers.';
        return o(
          f(s) + ' m/s',
          'That is ' + f(s * 3.6, 1) + ' km/h, or ' + f(Math.PI * v.D, 1) + ' cm per wheel turn.'
        );
      },
    },
    {
      c: 'Wireless',
      t: 'Wavelength and antenna',
      d: 'Size a simple antenna for a frequency.',
      fm: 'λ = speed of light ÷ frequency',
      f: [['F', 'Frequency (MHz)', 433]],
      fn: function (v) {
        if (!(v.F > 0)) return 'Enter a frequency.';
        var l = 29979.2458 / v.F;
        return o(
          f(l, 1) + ' cm wavelength',
          'A quarter-wave antenna is about ' + f(l / 4, 1) + ' cm long.'
        );
      },
    },
    {
      c: 'Wireless',
      t: 'Signal loss over distance',
      d: 'Free-space path loss of a radio link.',
      fm: 'FSPL = 20 log₁₀(d km) + 20 log₁₀(f MHz) + 32.44',
      f: [
        ['F', 'Frequency (MHz)', 2400],
        ['D', 'Distance (km)', 1],
      ],
      fn: function (v) {
        if (!(v.F > 0 && v.D > 0)) return 'Enter positive numbers.';
        return o(
          f(20 * Math.log10(v.D) + 20 * Math.log10(v.F) + 32.44, 1) + ' dB',
          'Every doubling of distance costs about 6 dB. Real links lose more to walls and trees.'
        );
      },
    },
    {
      c: 'Wireless',
      t: 'Link budget',
      d: 'Is there enough signal margin to keep a link working?',
      fm: 'margin = Tx power + gains − path loss − receiver sensitivity',
      f: [
        ['P', 'Transmit power (dBm)', 20],
        ['G', 'Total antenna gain (dBi)', 5],
        ['L', 'Path loss (dB)', 100],
        ['S', 'Receiver sensitivity (dBm)', -110],
      ],
      fn: function (v) {
        var m = v.P + v.G - v.L - v.S;
        if (isNaN(m)) return 'Enter all four values.';
        return o(
          f(m, 1) + ' dB margin',
          m < 0
            ? 'The link will not work. Add gain or power, or shorten the distance.'
            : m < 10
              ? 'Works on paper but is fragile. Aim for 10 dB or more.'
              : 'A healthy margin for fading and obstacles.'
        );
      },
    },
    {
      c: 'Embedded',
      t: 'UART transfer time',
      d: 'How long does a serial message take?',
      fm: 'time = bytes × 10 bits ÷ baud rate',
      f: [
        ['N', 'Message size (bytes)', 64],
        ['R', 'Baud rate', 115200],
      ],
      fn: function (v) {
        if (!(v.N > 0 && v.R > 0)) return 'Enter positive numbers.';
        return o(
          f(((v.N * 10) / v.R) * 1000, 2) + ' ms',
          'Each byte uses 10 bits (start, 8 data, stop). Top rate is about ' +
            f(v.R / 10, 0) +
            ' bytes per second.'
        );
      },
    },
    {
      c: 'Robotics',
      t: 'Two-link arm reach',
      d: 'Joint angles needed to reach a point.',
      fm: 'cos θ2 = (x² + y² − L1² − L2²) ÷ (2 · L1 · L2)',
      f: [
        ['A', 'Link 1 (cm)', 20],
        ['B', 'Link 2 (cm)', 15],
        ['X', 'Target x (cm)', 25],
        ['Y', 'Target y (cm)', 10],
      ],
      fn: function (v) {
        if (!(v.A > 0 && v.B > 0)) return 'Enter positive link lengths.';
        var c = (v.X * v.X + v.Y * v.Y - v.A * v.A - v.B * v.B) / (2 * v.A * v.B);
        if (!(c >= -1 && c <= 1))
          return (
            'Out of reach. The arm can reach ' +
            f(Math.abs(v.A - v.B), 1) +
            ' to ' +
            f(v.A + v.B, 1) +
            ' cm from its base.'
          );
        var t2 = Math.acos(c),
          t1 = Math.atan2(v.Y, v.X) - Math.atan2(v.B * Math.sin(t2), v.A + v.B * Math.cos(t2)),
          k = 180 / Math.PI;
        return o(
          'Shoulder ' + f(t1 * k, 1) + '°, elbow ' + f(t2 * k, 1) + '°',
          'One of two solutions. The mirrored pose, with the elbow bent the other way, reaches the same point.'
        );
      },
    },
    {
      c: 'VLSI & Electronics',
      t: 'Logic gate lab',
      d: 'Pick a gate and inputs, then read the truth table.',
      fm: 'NAND = NOT (A AND B)',
      f: [
        ['G', 'Gate', 0, sel(['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'])],
        ['A', 'Input A', 1, sel(['0', '1'])],
        ['B', 'Input B', 1, sel(['0', '1'])],
      ],
      fn: function (v) {
        var g = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'][v.G];
        function e(a, b) {
          return g === 'AND'
            ? a & b
            : g === 'OR'
              ? a | b
              : g === 'NAND'
                ? 1 - (a & b)
                : g === 'NOR'
                  ? 1 - (a | b)
                  : g === 'XOR'
                    ? a ^ b
                    : 1 - (a ^ b);
        }
        var t =
          '<table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:8px"><tr><th align="left">A</th><th align="left">B</th><th align="left">Out</th></tr>';
        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
        ].forEach(function (p) {
          var hit = p[0] === v.A && p[1] === v.B;
          t +=
            '<tr style="' +
            (hit ? 'font-weight:700;color:var(--accent)' : '') +
            '"><td>' +
            p[0] +
            '</td><td>' +
            p[1] +
            '</td><td>' +
            e(p[0], p[1]) +
            '</td></tr>';
        });
        return o(g + '(' + v.A + ', ' + v.B + ') = ' + e(v.A, v.B)) + t + '</table>';
      },
    },
    {
      c: 'VLSI & Electronics',
      t: 'Clock and timing',
      d: 'Will your logic finish before the next clock edge?',
      fm: 'slack = period − (clk-to-Q + logic delay + setup)',
      f: [
        ['F', 'Clock (MHz)', 100],
        ['Q', 'Clk-to-Q (ns)', 0.5],
        ['L', 'Logic delay (ns)', 6],
        ['S', 'Setup time (ns)', 0.4],
      ],
      fn: function (v) {
        if (!(v.F > 0)) return 'Enter a clock frequency.';
        var T = 1000 / v.F,
          need = v.Q + v.L + v.S,
          sl = T - need;
        return o(
          sl >= 0 ? 'Meets timing' : 'Fails timing',
          'Period ' +
            f(T, 2) +
            ' ns, path needs ' +
            f(need, 2) +
            ' ns, slack ' +
            f(sl, 2) +
            ' ns. Highest safe clock is about ' +
            f(1000 / need, 1) +
            ' MHz.'
        );
      },
    },
    {
      c: 'CAD',
      t: 'Cantilever beam check',
      d: 'Stress and bend of a rectangular beam fixed at one end.',
      fm: 'σ = 6PL ÷ (b·h²)    δ = 4PL³ ÷ (E·b·h³)',
      f: [
        ['L', 'Length (mm)', 100],
        ['B', 'Width (mm)', 20],
        ['H', 'Thickness (mm)', 5],
        ['P', 'End load (N)', 50],
        ['E', 'Modulus (GPa)', 70],
        ['Y', 'Yield strength (MPa)', 240],
      ],
      fn: function (v) {
        if (!(v.L > 0 && v.B > 0 && v.H > 0 && v.P > 0 && v.E > 0 && v.Y > 0))
          return 'Enter positive numbers.';
        var s = (6 * v.P * v.L) / (v.B * v.H * v.H),
          d = (4 * v.P * Math.pow(v.L, 3)) / (v.E * 1000 * v.B * Math.pow(v.H, 3)),
          n = v.Y / s;
        return o(
          f(s, 1) + ' MPa',
          'Tip bends ' +
            f(d, 2) +
            ' mm. Safety factor ' +
            f(n, 2) +
            (n < 1
              ? ': it would yield.'
              : n < 2
                ? ': tight, consider a thicker section.'
                : ': comfortable.')
        );
      },
    },
    {
      c: 'CAD',
      t: 'Part mass',
      d: 'Weight of a solid block from its size and material.',
      fm: 'mass = volume × density',
      f: [
        ['L', 'Length (mm)', 100],
        ['W', 'Width (mm)', 50],
        ['H', 'Height (mm)', 10],
        [
          'M',
          'Material',
          0,
          sel(['Aluminium', 'Steel', 'Titanium', 'ABS plastic', 'PLA plastic', 'Carbon fibre']),
        ],
      ],
      fn: function (v) {
        var D = [2.7, 7.85, 4.51, 1.05, 1.24, 1.6][v.M],
          V = (v.L * v.W * v.H) / 1000;
        if (!(V > 0)) return 'Enter positive sizes.';
        return o(
          f(V * D, 1) + ' g',
          'Volume ' + f(V, 1) + ' cm³ at ' + D + ' g/cm³. Real parts with holes and pockets weigh less.'
        );
      },
    },
    {
      c: 'AI & Vision',
      t: 'Detection metrics',
      d: 'Score an object detector from its counts.',
      fm: 'precision = TP ÷ (TP + FP)    recall = TP ÷ (TP + FN)',
      f: [
        ['T', 'True positives', 80],
        ['P', 'False positives', 10],
        ['N', 'False negatives', 20],
      ],
      fn: function (v) {
        var p = v.T / (v.T + v.P),
          r = v.T / (v.T + v.N);
        if (!isFinite(p) || !isFinite(r) || p + r === 0) return 'Enter counts above zero.';
        return o(
          'F1 ' + f((2 * p * r) / (p + r), 2),
          'Precision ' +
            f(p * 100, 1) +
            '%, recall ' +
            f(r * 100, 1) +
            '%. ' +
            (p > r ? 'Careful, but it misses objects.' : 'Finds most objects, but raises false alarms.')
        );
      },
    },
    {
      c: 'AI & Vision',
      t: 'Box overlap (IoU)',
      d: 'How well does a predicted box match the real one?',
      fm: 'IoU = overlap area ÷ combined area',
      f: [
        ['a', 'Box A x', 10],
        ['b', 'Box A y', 10],
        ['c', 'Box A width', 100],
        ['d', 'Box A height', 80],
        ['e', 'Box B x', 40],
        ['g', 'Box B y', 30],
        ['h', 'Box B width', 100],
        ['i', 'Box B height', 80],
      ],
      fn: function (v) {
        var w = Math.max(0, Math.min(v.a + v.c, v.e + v.h) - Math.max(v.a, v.e)),
          k = Math.max(0, Math.min(v.b + v.d, v.g + v.i) - Math.max(v.b, v.g)),
          I = w * k,
          U = v.c * v.d + v.h * v.i - I;
        if (!(U > 0)) return 'Enter positive sizes.';
        var r = I / U;
        return o(
          f(r, 2),
          r >= 0.5
            ? 'Counts as a match at the usual 0.5 threshold.'
            : 'Below the usual 0.5 threshold, so it counts as a miss.'
        );
      },
    },
    {
      c: 'AI & Vision',
      t: 'Input memory',
      d: 'How much memory does a batch of images need?',
      fm: 'bytes = width × height × channels × batch × bytes per value',
      f: [
        ['W', 'Width (px)', 640],
        ['H', 'Height (px)', 640],
        ['C', 'Channels', 3],
        ['B', 'Batch size', 8],
        ['Z', 'Number type', 2, sel(['uint8 (1 byte)', 'float16 (2 bytes)', 'float32 (4 bytes)'])],
      ],
      fn: function (v) {
        var m = (v.W * v.H * v.C * v.B * [1, 2, 4][v.Z]) / 1048576;
        if (!(m > 0)) return 'Enter positive numbers.';
        return o(f(m, 1) + ' MB', 'This is only the input. Activations and weights need more.');
      },
    },
    {
      c: 'Enterprise',
      t: 'Reorder point and EOQ',
      d: 'When to reorder stock, and how much.',
      fm: 'ROP = demand × lead time + safety stock    EOQ = √(2DS ÷ H)',
      f: [
        ['d', 'Daily demand (units)', 20],
        ['L', 'Lead time (days)', 7],
        ['S', 'Safety stock (units)', 30],
        ['D', 'Yearly demand (units)', 7300],
        ['O', 'Cost per order', 50],
        ['H', 'Holding cost per unit per year', 4],
      ],
      fn: function (v) {
        if (!(v.D > 0 && v.O > 0 && v.H > 0)) return 'Enter positive numbers.';
        var q = Math.sqrt((2 * v.D * v.O) / v.H);
        return o(
          'Reorder at ' + f(v.d * v.L + v.S, 0) + ' units',
          'Order about ' + f(q, 0) + ' units each time, roughly ' + f(v.D / q, 1) + ' orders a year.'
        );
      },
    },
    {
      c: 'Enterprise',
      t: 'Payback period',
      d: 'How long until a new system pays for itself?',
      fm: 'months = investment ÷ (monthly saving − monthly running cost)',
      f: [
        ['I', 'Investment', 60000],
        ['S', 'Monthly saving', 8000],
        ['R', 'Monthly running cost', 1500],
      ],
      fn: function (v) {
        var n = v.S - v.R;
        if (!(v.I > 0) || !(n > 0)) return 'Savings must be higher than running costs.';
        return o(f(v.I / n, 1) + ' months', 'Net gain after payback is ' + f(n, 0) + ' per month.');
      },
    },
  ];
  var cats = [
      'All',
      'UAV',
      'Robotics',
      'Embedded',
      'Wireless',
      'VLSI & Electronics',
      'CAD',
      'AI & Vision',
      'Enterprise',
    ],
    grid = $('labGrid'),
    tabs = $('labTabs');
  T.forEach(function (t, k) {
    var d = document.createElement('div');
    d.className = 'lab-card';
    d.dataset.c = t.c;
    var h = '<small>' + t.c + '</small><h3>' + t.t + '</h3><p class="lab-d">' + t.d + '</p>';
    t.f.forEach(function (x) {
      var id = 'lt' + k + x[0];
      h += '<label><span>' + x[1] + '</span>';
      if (Array.isArray(x[3]))
        h +=
          '<select id="' +
          id +
          '">' +
          x[3]
            .map(function (p) {
              return (
                '<option value="' +
                p[0] +
                '"' +
                (p[0] === x[2] ? ' selected' : '') +
                '>' +
                p[1] +
                '</option>'
              );
            })
            .join('') +
          '</select>';
      else
        h +=
          '<input id="' +
          id +
          '" type="' +
          (x[3] === 'range' ? 'range" min="0" max="100" step="1' : 'number" step="any') +
          '" value="' +
          x[2] +
          '">';
      h += '</label>';
    });
    h += '<code class="lab-fm">' + t.fm + '</code><div class="lab-out" aria-live="polite"></div>';
    d.innerHTML = h;
    grid.appendChild(d);
    var out = d.querySelector('.lab-out');
    function run() {
      var v = {};
      t.f.forEach(function (x) {
        var e = $('lt' + k + x[0]);
        v[x[0]] = parseFloat(e.value);
        if (x[3] === 'range')
          e.previousElementSibling.textContent = x[1].replace(/\s*\(.*/, '') + ': ' + e.value + ' %';
      });
      out.innerHTML = t.fn(v);
    }
    d.addEventListener('input', run);
    d.addEventListener('change', run);
    run();
  });
  cats.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = c;
    b.className = 'lab-tab' + (i ? '' : ' on');
    b.onclick = function () {
      [].forEach.call(tabs.children, function (x) {
        x.classList.toggle('on', x === b);
      });
      [].forEach.call(grid.children, function (g) {
        g.hidden = c !== 'All' && g.dataset.c !== c;
      });
    };
    tabs.appendChild(b);
  });
  var G = [
    ['ADC', 'Analog-to-digital converter. Turns a voltage into a number a microcontroller can read.'],
    [
      'Brushless motor',
      'A motor with no rubbing contacts, driven by an electronic speed controller. Standard in drones.',
    ],
    ['CAD', 'Computer-aided design. Drawing and modelling parts on a computer before they are made.'],
    [
      'CAN bus',
      'A rugged two-wire network that lets many controllers in a vehicle or robot share data.',
    ],
    ['Computer vision', 'Teaching computers to understand images and video.'],
    ['ESC', 'Electronic speed controller. Converts a throttle signal into power for a brushless motor.'],
    [
      'FEA',
      'Finite element analysis. Simulating how a part bends or heats under load before building it.',
    ],
    [
      'Firmware',
      'Software stored permanently on a device, such as the program inside a flight controller.',
    ],
    ['GPIO', 'General-purpose input/output. Pins on a board that you can switch on, off or read.'],
    ['GPS fix', 'A position calculated from signals of at least four satellites.'],
    [
      'IMU',
      'Inertial measurement unit. Gyroscope and accelerometer in one chip, used to sense motion and tilt.',
    ],
    ['I2C / SPI / UART', 'Common ways for chips to talk to each other over a few wires.'],
    [
      'Kalman filter',
      'A method that blends noisy sensor readings with predictions to give a cleaner estimate.',
    ],
    [
      'Lidar',
      'A sensor that measures distance by timing how long a pulse of light takes to bounce back.',
    ],
    ['LiPo', 'Lithium polymer battery. Light and powerful, and needs careful charging and storage.'],
    [
      'Microcontroller',
      'A tiny computer on one chip that runs a single program and reads sensors and drives outputs.',
    ],
    ['MQTT', 'A lightweight messaging method that lets small devices send data over a network.'],
    [
      'PID controller',
      'A control method that corrects error using present, past and predicted error. Keeps drones and robots stable.',
    ],
    [
      'PWM',
      'Pulse-width modulation. Switching power on and off very fast to control motor speed or LED brightness.',
    ],
    [
      'RTL',
      'Register-transfer level. Describing a chip’s behaviour in code before it becomes real circuitry.',
    ],
    [
      'RTOS',
      'Real-time operating system. Software that guarantees tasks run on time, important in firmware.',
    ],
    [
      'SDR',
      'Software-defined radio. A radio whose tuning and decoding are done in software rather than fixed hardware.',
    ],
    [
      'Sensor fusion',
      'Combining several sensors, such as a gyroscope and accelerometer, to get a more reliable reading.',
    ],
    ['SITL', 'Software in the loop. Running real flight code against a simulated aircraft.'],
    [
      'SLAM',
      'Simultaneous localisation and mapping. A robot builds a map while working out where it is on it.',
    ],
    [
      'Telemetry',
      'Data a vehicle sends back while it works, such as battery level, speed and position.',
    ],
    [
      'UAV',
      'Unmanned aerial vehicle, an aircraft flown without a pilot on board. Drones are the best-known kind.',
    ],
    ['URDF', 'A file format that describes a robot’s links and joints so it can be simulated.'],
    [
      'VLSI',
      'Very-large-scale integration. Designing chips that hold millions or billions of transistors.',
    ],
    [
      'YOLO',
      '“You only look once”. A fast object-detection model that scans an image in a single pass.',
    ],
  ];
  $('glCount').textContent = G.length;
  function gl(q) {
    q = (q || '').toLowerCase();
    var l = $('glList');
    l.innerHTML = '';
    G.filter(function (t) {
      return (t[0] + ' ' + t[1]).toLowerCase().indexOf(q) > -1;
    }).forEach(function (t) {
      var d = document.createElement('div'),
        a = document.createElement('dt'),
        b = document.createElement('dd');
      a.textContent = t[0];
      b.textContent = t[1];
      d.appendChild(a);
      d.appendChild(b);
      l.appendChild(d);
    });
    if (!l.children.length) {
      var n = document.createElement('p');
      n.style.color = 'var(--muted)';
      n.textContent = 'No matching term. Try a shorter word.';
      l.appendChild(n);
    }
  }
  $('glQ').addEventListener('input', function (e) {
    gl(e.target.value);
  });
  gl('');
})();
