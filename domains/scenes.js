/* ===== Domain scenes: parts fly in, assemble, then the system "runs" ===== */
var SVGNS = 'http://www.w3.org/2000/svg';
function rnd(seed) {
  var s = seed;
  return function () {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
function frame(uid, n, fig, tag, aria, defs, inner) {
  return (
    '<svg class="rb" viewBox="0 0 800 480" role="img" aria-label="' +
    aria +
    '">' +
    '<defs><pattern id="g' +
    uid +
    '" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="var(--line)" stroke-width=".5"/></pattern>' +
    (defs || '') +
    '</defs>' +
    '<rect width="800" height="480" fill="url(#g' +
    uid +
    ')" opacity=".6"/>' +
    '<path class="tick" d="M0 60H800M60 0V480M740 0V480"/>' +
    '<text class="t b" x="24" y="34">FIG. 0' +
    n +
    ' &#8212; ' +
    fig +
    '</text><text class="t" x="776" y="34" text-anchor="end">' +
    tag +
    '</text>' +
    inner +
    '</svg>'
  );
}
function CL(x, y, txt, anchor, path) {
  return (
    '<g class="lbl" opacity="0">' +
    (path ? '<path class="lead" d="' + path + '"/>' : '') +
    '<text class="t b" x="' +
    x +
    '" y="' +
    y +
    '"' +
    (anchor ? ' text-anchor="' + anchor + '"' : '') +
    '>' +
    txt +
    '</text></g>'
  );
}
function P(from, html) {
  return '<g class="part" data-from="' + from + '">' + html + '</g>';
}
function spokes(r) {
  var h = '';
  for (var i = 0; i < 6; i++) {
    var a = (i * Math.PI) / 3;
    h +=
      '<line class="k" x1="0" y1="0" x2="' +
      (Math.cos(a) * r).toFixed(1) +
      '" y2="' +
      (Math.sin(a) * r).toFixed(1) +
      '"/>';
  }
  return h;
}
function gearPath(r, t, d) {
  var s = (2 * Math.PI) / t,
    o = [0, 0.12, 0.45, 0.57],
    rr = [r, r + d, r + d, r],
    p = '';
  for (var i = 0; i < t; i++)
    for (var k = 0; k < 4; k++) {
      var a = i * s + o[k] * s;
      p += (p ? 'L' : 'M') + (Math.cos(a) * rr[k]).toFixed(1) + ' ' + (Math.sin(a) * rr[k]).toFixed(1);
    }
  return p + 'Z';
}

var SCENES = {};

/* 01 UAV */
SCENES.uav = {
  n: 1,
  fig: 'UAV ASSEMBLY',
  tag: 'PX4 &#183; ARDUPILOT &#183; GAZEBO SITL',
  aria: 'Quadcopter drone assembled from airframe, motors, propellers and gimbal camera',
  svg: function (uid) {
    var m = [
        [270, 172],
        [530, 172],
        [300, 282],
        [500, 282],
      ],
      f = ['-200,-120,-30', '200,-120,30', '-200,120,30', '200,120,-30'],
      s = '';
    s += '<ellipse class="a shadow" cx="400" cy="400" rx="120" ry="11" opacity=".5"/>';
    s +=
      '<path class="a mpath" d="M90 428C180 446 240 392 330 404S520 446 600 404 700 372 722 388" stroke-dasharray="5 7"/>';
    [
      [90, 428],
      [330, 404],
      [600, 404],
      [722, 388],
    ].forEach(function (p) {
      s += '<circle class="s" cx="' + p[0] + '" cy="' + p[1] + '" r="5"/>';
    });
    s += '<g class="bob">';
    s += P(
      '0,-230,0',
      '<path class="k" d="M380 224L270 172M420 224L530 172M385 242L300 282M415 242L500 282"/><rect class="s" x="360" y="215" width="80" height="34" rx="8"/><rect class="s" x="378" y="203" width="44" height="12" rx="2"/><rect class="a" x="384" y="226" width="20" height="12" rx="1"/><circle class="af" cx="420" cy="232" r="3"/>'
    );
    m.forEach(function (p, i) {
      s += P(
        f[i],
        '<circle class="s" cx="' +
          p[0] +
          '" cy="' +
          p[1] +
          '" r="9"/><g transform="translate(' +
          p[0] +
          ' ' +
          (p[1] - 9) +
          ') scale(1 .16)"><ellipse rx="58" ry="58" class="a" opacity=".4" style="vector-effect:non-scaling-stroke"/><g class="spin prop"><path class="k" d="M-58 0H58" style="vector-effect:non-scaling-stroke"/></g></g>'
      );
    });
    s += P(
      '0,150,0',
      '<path class="k" d="M400 249V258"/><circle class="s" cx="400" cy="268" r="10"/><rect class="s" x="392" y="272" width="16" height="9" rx="2"/><circle class="af" cx="400" cy="268" r="3"/>'
    );
    s += '</g>';
    s += CL(456, 112, 'FLIGHT CONTROLLER &#183; PX4', '', 'M412 224L452 120H640');
    s += CL(110, 122, 'BLDC MOTORS', '', 'M262 168L215 130H110');
    s += CL(474, 322, 'GIMBAL CAMERA', '', 'M408 276L470 330H640');
    s += CL(400, 468, 'MISSION PATH &#183; QGROUNDCONTROL', 'middle');
    return frame(uid, 1, this.fig, this.tag, this.aria, '', s);
  },
  loop: function (c) {
    c.each('.prop', function (e) {
      c.an(e, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], {
        d: 350,
        e: 'linear',
        always: true,
        delay: -0,
      });
    });
    c.an(
      c.q('.bob'),
      [
        { transform: 'translateY(0)' },
        { transform: 'translateY(-14px)' },
        { transform: 'translateY(0)' },
      ],
      { db: 1800, di: 3600 }
    );
    c.an(
      c.q('.shadow'),
      [
        { transform: 'scaleX(1)', opacity: 0.5 },
        { transform: 'scaleX(.82)', opacity: 0.3 },
        { transform: 'scaleX(1)', opacity: 0.5 },
      ],
      { db: 1800, di: 3600 }
    );
    var p = c.q('.mpath'),
      L = p.getTotalLength();
    p.style.strokeDasharray = L;
    c.an(p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { db: 1500, di: 1500, once: true });
    setTimeout(
      function () {
        p.style.strokeDasharray = '5 7';
      },
      c.idle ? 1600 : c.t0 + 1600
    );
  },
};

/* 02 Robotics */
SCENES.robotics = {
  n: 2,
  fig: 'ROBOTICS ASSEMBLY',
  tag: 'ROS 2 &#183; URDF &#183; GAZEBO',
  aria: 'Mobile robot with a six-axis arm, lidar and controller assembled from parts',
  svg: function (uid) {
    var s =
      '<path class="tick" d="M0 412H800"/><path class="ground" d="M40 412H760"/><path class="tick" d="M60 412l-8 8M110 412l-8 8M160 412l-8 8M210 412l-8 8M260 412l-8 8M310 412l-8 8M360 412l-8 8M410 412l-8 8M460 412l-8 8M510 412l-8 8M560 412l-8 8M610 412l-8 8M660 412l-8 8M710 412l-8 8"/>';
    s += P(
      '-90,240,-80',
      '<g transform="translate(270 380)"><g class="spin wheel"><circle class="s" r="32"/><circle class="s" r="10"/>' +
        spokes(28) +
        '<circle class="af" r="3"/></g></g>'
    );
    s += P(
      '90,240,80',
      '<g transform="translate(530 380)"><g class="spin wheel"><circle class="s" r="32"/><circle class="s" r="10"/>' +
        spokes(28) +
        '<circle class="af" r="3"/></g></g>'
    );
    s += P(
      '-340,10,0',
      '<rect class="s" x="210" y="318" width="380" height="46" rx="3"/><path class="a" d="M222 354H330M500 354H578"/>'
    );
    s += P(
      '-220,-190,-30',
      '<g transform="translate(250 328)"><rect class="s" width="70" height="26" rx="2"/><rect class="a" x="8" y="7" width="16" height="12"/><path class="a" d="M30 8H58M30 13H50M30 18H58"/><circle class="af" cx="63" cy="6" r="2"/></g>'
    );
    s += P(
      '220,210,120',
      '<g transform="translate(470 341)"><g class="spin gearspin"><path class="s" d="' +
        gearPath(12, 10, 4) +
        '"/><circle class="a" r="4"/></g></g>'
    );
    s += P('0,-230,0', '<rect class="s" x="360" y="290" width="80" height="28" rx="2"/>');
    s += P(
      '-40,-280,25',
      '<g class="j1"><rect class="s" x="393" y="190" width="14" height="92" rx="7"/><g class="j2"><line class="link-o" x1="400" y1="190" x2="520" y2="150"/><line class="link-i" x1="400" y1="190" x2="520" y2="150"/><g transform="translate(520 150)"><path class="s" d="M6 -3L30 -12L35 -6L16 2Z"/><path class="s" d="M6 3L30 12L35 6L16 -2Z"/><circle class="s" r="8"/><circle class="af" r="3"/></g><circle class="s" cx="400" cy="190" r="11"/><circle class="af" cx="400" cy="190" r="3.5"/></g><circle class="s" cx="400" cy="282" r="15"/><circle class="af" cx="400" cy="282" r="4.5"/></g>'
    );
    s += P(
      '150,-250,18',
      '<g transform="translate(556 304)"><rect class="s" x="-17" y="-14" width="34" height="14"/><rect class="s" x="-12" y="-28" width="24" height="14"/><path class="a" d="M-12 -21H12"/></g>'
    );
    s +=
      '<g transform="translate(556 276)"><circle class="a rp" r="8" opacity="0"/><circle class="a rp" r="8" opacity="0"/><circle class="a rp" r="8" opacity="0"/></g>';
    s +=
      CL(548, 104, '6-DOF ARM', '', 'M522 142L548 112H640') +
      CL(612, 228, 'LIDAR &#183; SLAM', '', 'M576 270L612 236H700') +
      CL(172, 350, 'CONTROLLER', 'end', 'M250 346H178') +
      CL(400, 454, 'DIFFERENTIAL DRIVE &#183; NAV2', 'middle', 'M270 424V436H530V424') +
      CL(334, 268, 'J1', 'end') +
      CL(372, 178, 'J2', 'end');
    return frame(uid, 2, this.fig, this.tag, this.aria, '', s);
  },
  loop: function (c) {
    c.an(
      c.q('.j1'),
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-16deg)' },
        { transform: 'rotate(9deg)' },
        { transform: 'rotate(0deg)' },
      ],
      { db: 1700, di: 6000 }
    );
    c.an(
      c.q('.j2'),
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(26deg)' },
        { transform: 'rotate(-22deg)' },
        { transform: 'rotate(0deg)' },
      ],
      { db: 1700, di: 6000 }
    );
    c.each('.wheel', function (w) {
      c.an(
        w,
        [{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + (c.idle ? 360 : 300) + 'deg)' }],
        { db: 1700, di: 6000, e: c.idle ? 'linear' : 'ease-in-out' }
      );
    });
    c.an(c.q('.gearspin'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-360deg)' }], {
      db: 1700,
      di: 6000,
      e: 'linear',
    });
    c.each('.rp', function (e, i) {
      c.an(
        e,
        [
          { transform: 'scale(1)', opacity: 0.9 },
          { transform: 'scale(11)', opacity: 0 },
        ],
        { db: 1500, di: 1500, e: 'ease-out', delay: i * 480, n: 2 }
      );
    });
  },
};

/* 03 Embedded */
SCENES.embedded = {
  n: 3,
  fig: 'EMBEDDED BOARD',
  tag: 'PLATFORMIO &#183; WOKWI &#183; RTOS &#183; MQTT',
  aria: 'Circuit board with microcontroller, sensors, LEDs and wireless uplink',
  svg: function (uid) {
    var s = '',
      i,
      holes = [
        [192, 132],
        [608, 132],
        [192, 348],
        [608, 348],
      ];
    s += P(
      '0,-260,0',
      '<rect class="s" x="170" y="110" width="460" height="260" rx="8"/>' +
        holes
          .map(function (h) {
            return '<circle class="a" cx="' + h[0] + '" cy="' + h[1] + '" r="5"/>';
          })
          .join('')
    );
    s += P(
      '0,0,0',
      '<g class="traces"><path class="a pth" d="M350 220H300V170H280"/><path class="a pth" d="M450 220H500V170H530"/><path class="a pth" d="M350 260H202"/><path class="a pth" d="M370 290V335H300"/><path class="a pth" d="M450 260H540V321"/></g>'
    );
    var pins = '';
    for (i = 0; i < 5; i++) {
      pins += '<path class="k" d="M342 ' + (200 + i * 20) + 'H350M450 ' + (200 + i * 20) + 'H458"/>';
    }
    for (i = 0; i < 4; i++) {
      pins += '<path class="k" d="M' + (370 + i * 20) + ' 182V190M' + (370 + i * 20) + ' 290V298"/>';
    }
    s += P(
      '0,-190,0',
      '<rect class="s" x="350" y="190" width="100" height="100" rx="4"/>' +
        pins +
        '<circle class="af" cx="362" cy="202" r="3"/><text class="t b" x="400" y="245" text-anchor="middle">MCU</text>'
    );
    s += P(
      '-120,-120,-20',
      '<rect class="s" x="210" y="150" width="70" height="40" rx="3"/><text class="t" x="245" y="174" text-anchor="middle">IMU</text>'
    );
    s += P(
      '120,-120,20',
      '<rect class="s" x="530" y="150" width="70" height="40" rx="3"/><text class="t" x="565" y="174" text-anchor="middle">TEMP</text>'
    );
    s += P(
      '-200,40,0',
      '<rect class="s" x="176" y="240" width="26" height="50" rx="2"/><circle class="a" cx="189" cy="252" r="2"/><circle class="a" cx="189" cy="265" r="2"/><circle class="a" cx="189" cy="278" r="2"/>'
    );
    s += P(
      '0,160,0',
      '<circle class="s led" cx="230" cy="335" r="6"/><circle class="s led" cx="255" cy="335" r="6"/><circle class="s led" cx="280" cy="335" r="6"/>'
    );
    s += P(
      '160,160,0',
      '<ellipse class="s" cx="540" cy="335" rx="26" ry="14"/><path class="a" d="M528 335H552"/>'
    );
    s += P(
      '0,-80,0',
      '<g class="wfi"><path class="a wf" d="M388 92A12 12 0 0 1 412 92"/><path class="a wf" d="M380 84A22 22 0 0 1 420 84"/><path class="a wf" d="M372 76A32 32 0 0 1 428 76"/></g><circle class="af" cx="400" cy="99" r="3"/>'
    );
    s +=
      CL(666, 244, 'MCU &#183; RTOS', '', 'M450 240H660') +
      CL(104, 132, 'SENSORS &#183; I2C', 'end', 'M245 150V128H110') +
      CL(400, 66, 'MQTT UPLINK', 'middle') +
      CL(400, 414, 'PLATFORMIO &#183; WOKWI', 'middle');
    return frame(uid, 3, this.fig, this.tag, this.aria, '', s);
  },
  loop: function (c) {
    c.pulses('.pth', 1300, 260);
    c.each('.wf', function (e, i) {
      c.an(e, [{ opacity: 0.15 }, { opacity: 1 }, { opacity: 0.15 }], {
        db: 900,
        di: 1400,
        delay: i * 220,
        n: 3,
      });
    });
    c.each('.led', function (e, i) {
      c.an(e, [{ fill: 'var(--card)' }, { fill: 'var(--accent)' }, { fill: 'var(--card)' }], {
        db: 900,
        di: 1800,
        delay: i * 300,
        n: 2,
        e: 'linear',
      });
    });
  },
};

/* 04 Wireless */
SCENES.wireless = {
  n: 4,
  fig: 'RF LINK',
  tag: 'GNU RADIO &#183; WIRESHARK &#183; NS-3 &#183; SIONNA',
  aria: 'Radio tower sending a modulated signal to a software-defined radio',
  svg: function (uid) {
    var s = '',
      y,
      pts = '';
    for (var x = 262; x <= 488; x += 2) {
      var A = 26 * (0.55 + 0.45 * Math.sin(x * 0.045));
      pts += (pts ? 'L' : 'M') + x + ' ' + (365 - A * Math.sin(x * 0.4)).toFixed(1);
    }
    var mast = 'M180 170L150 400M180 170L210 400M150 400H210';
    for (y = 400; y > 190; y -= 42) {
      var k = (400 - y) / 230,
        l = 180 - 30 * (1 - k) * 1 + 0,
        w = (30 * (y - 170)) / 230;
      mast += 'M' + (180 - w).toFixed(1) + ' ' + y + 'L' + (180 + w - 8).toFixed(1) + ' ' + (y - 42);
    }
    s +=
      '<g transform="translate(180 160)"><circle class="a rp" r="10" opacity="0"/><circle class="a rp" r="10" opacity="0"/><circle class="a rp" r="10" opacity="0"/></g>';
    s += P('-140,200,0', '<path class="k" d="' + mast + '"/><path class="k" d="M170 160H190"/>');
    s += P(
      '0,-200,0',
      '<circle class="s" cx="180" cy="160" r="10"/><circle class="af" cx="180" cy="160" r="3"/>'
    );
    s += P('0,0,0', '<path class="a pth" d="M192 156Q400 20 592 300" stroke-dasharray="4 6"/>');
    s += P(
      '240,40,0',
      '<rect class="s" x="560" y="320" width="120" height="46" rx="4"/><rect class="s" x="680" y="335" width="24" height="16"/><path class="k" d="M600 320V292"/><circle class="s" cx="600" cy="288" r="4"/><circle class="af" cx="574" cy="334" r="3"/><text class="t b" x="620" y="348">SDR</text>'
    );
    var grid = '';
    for (y = 330; y <= 400; y += 23.3) grid += 'M250 ' + y + 'H500';
    for (x = 300; x <= 450; x += 50) grid += 'M' + x + ' 310V420';
    s += P(
      '-120,220,0',
      '<rect class="s" x="250" y="310" width="250" height="110" rx="3"/><path class="tick" d="' +
        grid +
        '"/><path class="a wave" d="' +
        pts +
        '" style="stroke-width:1.8"/>'
    );
    s +=
      CL(180, 432, 'TX ANTENNA', 'middle') +
      CL(744, 272, 'SDR &#183; GNU RADIO', 'end', 'M650 320L690 280H744') +
      CL(396, 104, 'PACKET LINK &#183; NS-3', 'middle') +
      CL(375, 444, 'BASEBAND SIGNAL', 'middle');
    return frame(uid, 4, this.fig, this.tag, this.aria, '', s);
  },
  loop: function (c) {
    c.each('.rp', function (e, i) {
      c.an(
        e,
        [
          { transform: 'scale(1)', opacity: 0.8 },
          { transform: 'scale(10)', opacity: 0 },
        ],
        { db: 1700, di: 2400, e: 'ease-out', delay: i * 560, n: 2 }
      );
    });
    c.pulses('.pth', 1600, 420);
    var w = c.q('.wave'),
      L = w.getTotalLength();
    w.style.strokeDasharray = L;
    c.an(w, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }, { strokeDashoffset: -L }], {
      db: 1700,
      di: 4200,
      e: 'linear',
    });
  },
};

/* 05 VLSI */
SCENES.vlsi = {
  n: 5,
  fig: 'DIE LAYERS',
  tag: 'VERILOG &#183; YOSYS &#183; OPENSTA &#183; OPENLANE SKY130',
  aria: 'Chip die assembled in layers from code to metal routing, with timing waveforms',
  svg: function (uid) {
    var r = rnd(7),
      s = '',
      i,
      j,
      x,
      cells = '',
      metal = '',
      code = '',
      pads = '',
      wv = '';
    for (i = 0; i < 10; i++) {
      x = 300;
      while (x < 496) {
        var w = 12 + Math.floor(r() * 26);
        if (x + w > 498) w = 498 - x;
        cells +=
          '<rect class="s" x="' +
          x +
          '" y="' +
          (136 + i * 21) +
          '" width="' +
          (w - 2) +
          '" height="16"/>';
        x += w;
      }
    }
    for (i = 0; i < 9; i++) {
      var yy = 146 + i * 24;
      metal += 'M296 ' + yy + 'H' + (330 + Math.floor(r() * 160));
    }
    for (i = 0; i < 8; i++) {
      var xx = 310 + i * 26;
      metal += 'M' + xx + ' 128V' + (180 + Math.floor(r() * 170));
    }
    for (i = 0; i < 11; i++) {
      pads +=
        '<rect class="s" x="' +
        (296 + i * 19) +
        '" y="112" width="8" height="8"/><rect class="s" x="' +
        (296 + i * 19) +
        '" y="360" width="8" height="8"/>';
    }
    for (i = 0; i < 11; i++) {
      code +=
        '<rect class="' +
        (i % 3 === 0 ? 'af' : 'tick') +
        '" x="64" y="' +
        (158 + i * 16) +
        '" width="' +
        (i % 3 === 0 ? 18 : 0) +
        '" height="6" style="fill:' +
        (i % 3 === 0 ? 'var(--accent)' : 'none') +
        '"/><path class="a" d="M' +
        (i % 3 === 0 ? 88 : 64 + (i % 4) * 10) +
        ' ' +
        (161 + i * 16) +
        'h' +
        (40 + Math.floor(r() * 90)) +
        '" style="stroke:var(--muted);stroke-width:3;opacity:.7"/>';
    }
    var base = [190, 250, 310];
    [
      'M580 190H600V170H630V190H660V170H690V190H720',
      'M580 250H610V230H640V250H680V230H700V250H720',
      'M580 310H625V290H655V310H690V290H720',
    ].forEach(function (d, k) {
      wv +=
        '<path class="a wv" d="' +
        d.replace(/(\d+)(?=[HV])/, '$1') +
        '" style="stroke-width:1.8" transform="translate(0 ' +
        0 +
        ')"/>';
    });
    s += P(
      '-200,0,0',
      '<rect class="s" x="50" y="140" width="190" height="200" rx="3"/>' +
        code +
        '<text class="t b" x="64" y="154">module top</text>'
    );
    s += P('0,110,0', '<rect class="s" x="290" y="120" width="220" height="240" rx="3"/>' + pads);
    s += P('0,-130,0', cells);
    s += P('0,-250,0', '<path class="a" d="' + metal + '"/>');
    s += P('200,0,0', '<rect class="s" x="560" y="140" width="190" height="200" rx="3"/>' + wv);
    s += '<path class="a" d="M240 240H280M272 234l8 6-8 6M510 240H550M542 234l8 6-8 6"/>';
    s +=
      '<rect class="sweep" x="290" y="120" width="30" height="240" style="fill:var(--accent);opacity:.18"/>';
    s +=
      CL(145, 118, 'RTL &#183; VERILOG', 'middle') +
      CL(400, 98, 'SYNTHESIS &#183; YOSYS', 'middle') +
      CL(400, 392, 'SKY130 &#183; OPENLANE', 'middle') +
      CL(655, 124, 'TIMING &#183; OPENSTA', 'middle');
    return frame(uid, 5, this.fig, this.tag, this.aria, '', s);
  },
  loop: function (c) {
    c.an(
      c.q('.sweep'),
      [
        { transform: 'translateX(0)', opacity: 0 },
        { opacity: 0.25, offset: 0.2 },
        { transform: 'translateX(190px)', opacity: 0 },
      ],
      { db: 1500, di: 2600, n: 2, e: 'ease-in-out' }
    );
    c.each('.wv', function (w, i) {
      var L = w.getTotalLength();
      w.style.strokeDasharray = L;
      c.an(w, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], {
        db: 1200,
        di: 1200,
        once: true,
        delay: i * 250,
        e: 'linear',
      });
    });
  },
};

/* 06 CAD */
SCENES.cad = {
  n: 6,
  fig: 'PARAMETRIC PART',
  tag: 'FREECAD &#183; CALCULIX FEM &#183; KICAD &#183; BLENDER',
  aria: 'Isometric block modelled, meshed and stress analysed',
  svg: function (uid) {
    var A = [400, 150],
      B = [520, 205],
      C = [400, 260],
      D = [280, 205],
      s = '',
      i,
      mesh = '',
      lerp = function (p, q, t) {
        return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      };
    for (i = 1; i < 6; i++) {
      var t = i / 6,
        a = lerp(A, D, t),
        b = lerp(B, C, t),
        c2 = lerp(A, B, t),
        d = lerp(D, C, t);
      mesh +=
        'M' +
        a[0] +
        ' ' +
        a[1] +
        'L' +
        b[0] +
        ' ' +
        b[1] +
        'M' +
        c2[0] +
        ' ' +
        c2[1] +
        'L' +
        d[0] +
        ' ' +
        d[1];
    }
    var R = [
      [400, 260],
      [520, 205],
      [520, 305],
      [400, 360],
    ];
    for (i = 1; i < 5; i++) {
      var t2 = i / 5,
        a2 = lerp(R[0], R[1], t2),
        b2 = lerp(R[3], R[2], t2);
      mesh += 'M' + a2[0] + ' ' + a2[1] + 'L' + b2[0] + ' ' + b2[1];
      var a3 = lerp(R[0], R[3], t2),
        b3 = lerp(R[1], R[2], t2);
      mesh += 'M' + a3[0] + ' ' + a3[1] + 'L' + b3[0] + ' ' + b3[1];
    }
    var defs =
      '<linearGradient id="st' +
      uid +
      '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".1"/><stop offset=".55" stop-color="var(--accent)" stop-opacity=".5"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".95"/></linearGradient>';
    s += P(
      '-150,50,0',
      '<polygon class="s" style="fill:var(--bg)" points="280,205 400,260 400,360 280,305"/>'
    );
    s += P('150,50,0', '<polygon class="s" points="400,260 520,205 520,305 400,360"/>');
    s += P('0,-160,0', '<polygon class="s" points="400,150 520,205 400,260 280,205"/>');
    s += P(
      '0,-230,0',
      '<ellipse class="s" style="fill:var(--bg)" cx="400" cy="205" rx="34" ry="19"/><path class="a" d="M366 205V225A34 19 0 0 0 434 225V205"/>'
    );
    s += '<path class="a late" d="' + mesh + '" style="stroke-width:.9" opacity="0"/>';
    s +=
      '<polygon class="late stress" points="400,260 520,205 520,305 400,360" fill="url(#st' +
      uid +
      ')" opacity="0"/>';
    s += P(
      '0,0,0',
      '<path class="k" d="M262 205V305M256 205H268M256 305H268"/><text class="t b" x="250" y="260" text-anchor="end">H</text><path class="k" d="M286 322L394 376M283 316L289 328M391 370L397 382"/><text class="t b" x="318" y="364" text-anchor="end">W</text>'
    );
    s +=
      CL(740, 102, 'PARAMETRIC MODEL &#183; FREECAD', 'end', 'M424 168L560 110H744') +
      CL(740, 182, 'FEA MESH &#183; CALCULIX', 'end', 'M470 190L600 190H744') +
      CL(740, 352, 'STRESS FIELD', 'end', 'M500 330L600 360H744');
    return frame(uid, 6, this.fig, this.tag, this.aria, defs, s);
  },
  loop: function (c) {
    c.an(c.q('path.late'), [{ opacity: 0 }, { opacity: 0.9 }], { db: 700, di: 1400, once: true });
    c.an(c.q('.stress'), [{ opacity: 0 }, { opacity: 1 }], {
      db: 800,
      di: 1600,
      once: true,
      delay: 500,
    });
    if (c.idle)
      c.an(c.q('.stress'), [{ opacity: 1 }, { opacity: 0.55 }, { opacity: 1 }], {
        di: 3600,
        delay: 2200,
      });
  },
};

/* 07 AI */
SCENES.ai = {
  n: 7,
  fig: 'VISION PIPELINE',
  tag: 'OPENCV &#183; PYTORCH &#183; YOLO &#183; GRADIO',
  aria: 'Camera frame with detected objects feeding a neural network',
  svg: function (uid) {
    var s = '',
      L = [
        [4, 480],
        [5, 560],
        [5, 640],
        [3, 720],
      ],
      nodes = [],
      i,
      j,
      k;
    L.forEach(function (l, li) {
      var arr = [];
      for (i = 0; i < l[0]; i++) arr.push([l[1], 240 + (i - (l[0] - 1) / 2) * 54]);
      nodes.push(arr);
    });
    var conn = '';
    for (i = 0; i < nodes.length - 1; i++)
      nodes[i].forEach(function (a) {
        nodes[i + 1].forEach(function (b) {
          conn += 'M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1];
        });
      });
    s += P(
      '-240,0,0',
      '<rect class="s" x="80" y="120" width="300" height="220" rx="3"/><path class="tick" d="M80 300H380"/><circle class="s" cx="170" cy="235" r="10"/><rect class="s" x="158" y="247" width="24" height="53" rx="4"/><rect class="s" x="262" y="262" width="70" height="38" rx="4"/><circle class="s" cx="276" cy="300" r="8"/><circle class="s" cx="318" cy="300" r="8"/><circle class="a" cx="340" cy="150" r="14"/>'
    );
    s +=
      '<g class="bx" opacity="0"><rect class="a" x="146" y="218" width="48" height="90" style="stroke-width:2"/><text class="t b" x="146" y="212">PERSON 0.97</text></g>';
    s +=
      '<g class="bx" opacity="0"><rect class="a" x="252" y="250" width="90" height="62" style="stroke-width:2"/><text class="t b" x="252" y="244">VEHICLE 0.94</text></g>';
    s +=
      '<rect class="scanl" x="80" y="120" width="3" height="220" style="fill:var(--accent)" opacity="0"/>';
    s += P('0,0,0', '<path class="a" d="' + conn + '" style="stroke-width:.7;opacity:.6"/>');
    nodes.forEach(function (arr, li) {
      s += P(
        120 + li * 40 + ',0,0',
        arr
          .map(function (n) {
            return '<circle class="s nd" cx="' + n[0] + '" cy="' + n[1] + '" r="9"/>';
          })
          .join('')
      );
    });
    s += '<path class="a" d="M388 240H460M452 234l8 6-8 6"/>';
    s +=
      CL(230, 372, 'INPUT FRAME &#183; OPENCV', 'middle') +
      CL(600, 372, 'DETECTOR &#183; YOLO', 'middle') +
      CL(600, 112, 'PYTORCH MODEL', 'middle');
    return frame(uid, 7, this.fig, this.tag, this.aria, '', s);
  },
  loop: function (c) {
    c.an(
      c.q('.scanl'),
      [
        { transform: 'translateX(0)', opacity: 1 },
        { transform: 'translateX(297px)', opacity: 1 },
        { transform: 'translateX(297px)', opacity: 0 },
      ],
      { db: 1100, di: 2400, e: 'linear' }
    );
    c.each('.bx', function (e, i) {
      c.an(
        e,
        [
          { opacity: 0, transform: 'scale(1.15)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { db: 450, di: 450, once: true, delay: 700 + i * 350, e: 'ease-out' }
      );
      e.style.transformBox = 'fill-box';
      e.style.transformOrigin = 'center';
    });
    c.each('.nd', function (e, i) {
      c.an(e, [{ fill: 'var(--card)' }, { fill: 'var(--accent)' }, { fill: 'var(--card)' }], {
        db: 700,
        di: 2400,
        delay: (i % 5) * 90 + Math.floor(i / 5) * 160,
        n: 2,
        e: 'linear',
      });
    });
  },
};

/* 08 Enterprise */
SCENES.enterprise = {
  n: 8,
  fig: 'BUSINESS SYSTEM',
  tag: 'SAP &#183; ERP WORKFLOWS &#183; INTEGRATION',
  aria: 'Finance, procurement, inventory and sales modules connected through an ERP hub',
  svg: function (uid) {
    var M = [
        [120, 110, 'FINANCE', '-180,-120'],
        [510, 110, 'SALES', '180,-120'],
        [120, 290, 'INVENTORY', '-180,120'],
        [510, 290, 'PROCUREMENT', '180,120'],
      ],
      s = '';
    M.forEach(function (m) {
      s +=
        '<path class="a pth" d="M400 240L' +
        (m[0] + 85) +
        ' ' +
        (m[1] + 40) +
        '" stroke-dasharray="3 5"/>';
    });
    M.forEach(function (m, i) {
      var bars = '';
      [0.5, 0.8, 0.35, 0.65].forEach(function (h, k) {
        bars +=
          '<rect class="af bar" x="' +
          (m[0] + 104 + k * 14) +
          '" y="' +
          (m[1] + 66 - h * 40) +
          '" width="9" height="' +
          h * 40 +
          '" style="opacity:.8;transform-box:fill-box;transform-origin:bottom"/>';
      });
      s += P(
        m[3] + ',0',
        '<rect class="s" x="' +
          m[0] +
          '" y="' +
          m[1] +
          '" width="170" height="80" rx="3"/><text class="t b" x="' +
          (m[0] + 14) +
          '" y="' +
          (m[1] + 26) +
          '">' +
          m[2] +
          '</text><path class="tick" d="M' +
          (m[0] + 14) +
          ' ' +
          (m[1] + 40) +
          'h74M' +
          (m[0] + 14) +
          ' ' +
          (m[1] + 52) +
          'h54M' +
          (m[0] + 14) +
          ' ' +
          (m[1] + 64) +
          'h64" style="stroke:var(--muted)"/>' +
          bars
      );
    });
    s += P(
      '0,0,0',
      '<circle class="a ring spin" cx="400" cy="240" r="58" stroke-dasharray="3 7"/><circle class="s" cx="400" cy="240" r="42"/><text class="t b" x="400" y="244" text-anchor="middle">ERP</text>'
    );
    s +=
      CL(400, 444, 'SAP &#183; WORKFLOW &#183; INTEGRATION', 'middle') +
      CL(400, 92, 'ONE SOURCE OF TRUTH', 'middle');
    return frame(uid, 8, this.fig, this.tag, this.aria, '', s);
  },
  loop: function (c) {
    c.pulses('.pth', 1300, 240);
    c.an(c.q('.ring'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], {
      db: 3000,
      di: 14000,
      e: 'linear',
      always: true,
    });
    c.each('.bar', function (e, i) {
      c.an(e, [{ transform: 'scaleY(.2)' }, { transform: 'scaleY(1)' }, { transform: 'scaleY(.5)' }], {
        db: 1400,
        di: 3600,
        delay: i * 90,
        e: 'ease-in-out',
      });
    });
  },
};

function playScene(key, svg, mode) {
  var sc = SCENES[key],
    idle = mode === 'idle',
    t0 = idle ? 0 : 1500,
    parts = [].slice.call(svg.querySelectorAll('.part'));
  if (!idle) {
    var step = Math.min(110, 1050 / Math.max(parts.length, 1));
    parts.forEach(function (p, i) {
      var f = p.getAttribute('data-from').split(',');
      p.animate(
        [
          {
            transform: 'translate(' + f[0] + 'px,' + f[1] + 'px) rotate(' + (f[2] || 0) + 'deg)',
            opacity: 0,
          },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 900, delay: 100 + i * step, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }
      );
    });
  }
  var c = {
    svg: svg,
    idle: idle,
    t0: t0,
    q: function (s) {
      return svg.querySelector(s);
    },
    each: function (s, fn) {
      [].forEach.call(svg.querySelectorAll(s), fn);
    },
    an: function (el, kf, o) {
      o = o || {};
      var dur = o.d || (idle ? o.di || o.db || 4000 : o.db || o.di || 1700);
      var it = (idle || o.always) && !o.once ? Infinity : o.n || 1;
      return el.animate(kf, {
        duration: dur,
        delay: (o.delay !== undefined ? o.delay : 0) + (o.always ? 0 : t0),
        easing: o.e || 'ease-in-out',
        fill: 'both',
        iterations: it,
      });
    },
    pulses: function (sel, dur, gap) {
      [].forEach.call(svg.querySelectorAll(sel), function (p, i) {
        var len = p.getTotalLength(),
          kf = [],
          k,
          N = 24;
        for (k = 0; k <= N; k++) {
          var pt = p.getPointAtLength((len * k) / N),
            f = k / N;
          kf.push({
            transform: 'translate(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px)',
            opacity: f < 0.06 || f > 0.94 ? 0 : 1,
            offset: f,
          });
        }
        var ci = document.createElementNS(SVGNS, 'circle');
        ci.setAttribute('class', 'af');
        ci.setAttribute('r', '3.2');
        ci.setAttribute('opacity', '0');
        p.parentNode.appendChild(ci);
        ci.animate(kf, {
          duration: dur || 1400,
          delay: t0 + i * (gap || 300),
          iterations: idle ? Infinity : 2,
          easing: 'linear',
          fill: 'both',
        });
      });
    },
  };
  sc.loop(c);
  [].forEach.call(svg.querySelectorAll('.lbl'), function (l, i) {
    l.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 500,
      delay: (idle ? 200 : t0 + 200) + i * 140,
      fill: 'both',
    });
  });
}
function showLabelsStatic(svg) {
  [].forEach.call(svg.querySelectorAll('.lbl'), function (l) {
    l.setAttribute('opacity', 1);
  });
  [].forEach.call(svg.querySelectorAll('.late,.bx'), function (l) {
    l.setAttribute('opacity', 1);
  });
}
