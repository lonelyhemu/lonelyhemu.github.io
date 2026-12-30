
(function(){
var D={
vlsi:{tab:"VLSI",name:"VLSI Internship",desc:"Go from digital logic to a chip layout. You write Verilog, verify it, synthesise it and take a design all the way from RTL to GDSII using the open-source SkyWater sky130 process.",
levels:[["Cadet","Weeks 1–3","Digital logic, Verilog and clocked design."],["Designer","Weeks 4–8","State machines, verification, datapaths, UART, SPI and AXI."],["Engineer","Weeks 9–13","Synthesis, timing, clock crossings, CMOS circuits and layout."],["Chip Maker","Weeks 14–16","Automated RTL-to-GDSII, your capstone and Demo Day."]],
out:["Design, simulate and verify digital blocks in Verilog","Write self-checking testbenches, including Python (cocotb) tests","Synthesise a design and read timing reports","Run a complete RTL-to-GDSII flow on an open process","A capstone project on GitHub with a layout you can show","Completion certificate and a portfolio poster"],
apps:[["Chip design","Front-end RTL design for SoCs and custom silicon."],["Verification","Testbench and coverage work, the largest team in most chip companies."],["FPGA engineering","Prototyping and acceleration with the same RTL skills."],["Physical design","Timing closure, floorplanning and layout."]],
tools:[["EDA Playground","Browser Verilog simulation","https://edaplayground.com","Nothing to install. Create a free account and run Verilog in your browser.","Best first stop on a low-end laptop."],
["Icarus Verilog + GTKWave","Local simulation and waveforms","https://steveicarus.github.io/iverilog/","Ubuntu or WSL:\nsudo apt install iverilog gtkwave","Run iverilog to compile and vvp to simulate, then open the .vcd file in GTKWave."],
["Verilator","Fast simulation and linting","https://www.veripool.org/verilator/","Ubuntu or WSL:\nsudo apt install verilator","Run verilator --lint-only on your files to catch mistakes early."],
["cocotb","Verification with Python","https://www.cocotb.org","pip install cocotb","Needs Python 3 and a simulator such as Icarus."],
["Yosys","Open-source synthesis","https://yosyshq.net/yosys/","Ubuntu or WSL:\nsudo apt install yosys","Use it to turn your Verilog into a gate-level netlist and read the cell count."],
["OpenSTA","Static timing analysis","https://github.com/The-OpenROAD-Project/OpenSTA","Follow the build steps in the repository README.","Needs a netlist, a timing library and clock constraints."],
["ngspice + Xschem","Circuit simulation and schematics","https://ngspice.sourceforge.io","Ubuntu or WSL:\nsudo apt install ngspice xschem","Xschem draws the schematic and ngspice simulates it."],
["Magic + Netgen + KLayout","Layout, DRC, LVS and GDS viewing","https://github.com/RTimothyEdwards/magic","Ubuntu or WSL:\nsudo apt install magic netgen klayout","Magic for drawing and DRC, Netgen for LVS, KLayout for viewing GDS."],
["OpenLane / LibreLane + sky130","RTL-to-GDSII flow","https://github.com/The-OpenROAD-Project/OpenLane","Follow the official install guide. It usually needs Docker or Nix.","We provide a prepared environment if installation is hard on your machine."],
["Git + GitHub + VS Code","Version control and editor","https://git-scm.com","Ubuntu or WSL:\nsudo apt install git\nInstall VS Code from code.visualstudio.com","You will keep a daily journal repo from Day 2."]]},
emb:{tab:"Embedded",name:"Embedded Internship",desc:"Learn firmware the way professionals do it. You work with microcontrollers, sensors, timers, buses, an RTOS and WiFi, and build one device, Sentinel, that grows through the programme.",
levels:[["Spark","Weeks 1–3","Electricity, C for firmware, GPIO, timers, interrupts and PWM."],["Builder","Weeks 4–8","Sensors, serial communication, I2C, SPI, firmware design and testing."],["Engineer","Weeks 9–13","ARM Cortex-M, DMA, RTOS, WiFi and MQTT, power and reliability."],["Product Maker","Weeks 14–16","Professional workflow, capstone build and Demo Day."]],
out:["Write firmware from direct register control up to RTOS tasks","Read sensors, filter noisy data and talk over UART, I2C and SPI","Connect a device to the cloud with WiFi and MQTT","Test firmware with host unit tests, static analysis and CI","A capstone with a KiCad schematic, firmware repo and demo video","Completion certificate and a portfolio poster"],
apps:[["Consumer devices","Appliances, wearables and smart home products."],["IoT and agriculture","Connected sensors, loggers and controllers."],["Robotics and drones","Flight and motor control firmware."],["Industrial and medical","Reliable devices that run for years unattended."]],
tools:[["Wokwi","Browser simulator for Arduino, ESP32 and Pico","https://wokwi.com","Nothing to install. Open the site and start a new project.","Use its logic analyzer export to check your timing."],
["VS Code + PlatformIO","Editor and build system","https://platformio.org","Install VS Code, then add the PlatformIO IDE extension from the Extensions tab.","Create each project from a PlatformIO board template."],
["Compilers (avr-gcc, Arm GNU, Pico SDK)","The compilers behind the boards","https://github.com/raspberrypi/pico-sdk","Ubuntu or WSL:\nsudo apt install gcc-avr gcc-arm-none-eabi","PlatformIO installs most of these for you."],
["Renode and QEMU","Emulators for Arm boards","https://renode.io","Ubuntu or WSL:\nsudo apt install qemu-system-arm\nDownload Renode from its website.","Used for bare-metal work in Weeks 9 and 10."],
["GDB","Debugging","https://www.sourceware.org/gdb/","Ubuntu or WSL:\nsudo apt install gdb-multiarch","You will step through startup code with it."],
["GTKWave / PulseView","Logic-analyzer captures","https://sigrok.org/wiki/PulseView","Ubuntu or WSL:\nsudo apt install pulseview gtkwave","Open the captures exported from Wokwi."],
["KiCad","Schematics and bill of materials","https://www.kicad.org","Ubuntu or WSL:\nsudo apt install kicad","Used in Week 14 for the Sentinel schematic."],
["Python","Test scripts and serial tools","https://www.python.org","Ubuntu or WSL:\nsudo apt install python3 python3-pip","Install pyserial for serial tools."],
["Git + GitHub + Actions","Version control and automatic tests","https://docs.github.com/actions","Ubuntu or WSL:\nsudo apt install git","Actions builds and tests your firmware on every push."],
["cppcheck, clang-tidy, Unity","Quality tools and C unit tests","https://github.com/ThrowTheSwitch/Unity","Ubuntu or WSL:\nsudo apt install cppcheck clang-tidy\nGet Unity from its GitHub page.","Unity tests your logic on the laptop, without a board."],
["Node-RED + MQTT test broker","Cloud side of Sentinel","https://nodered.org","Needs Node.js. Then:\nnpm install -g node-red\nBroker: test.mosquitto.org","Never send private data to a public test broker."]]},
uav:{tab:"UAV and Drone",name:"UAV and Drone Internship",desc:"Fly first, then understand and design. You fly real flight software (PX4 and ArduPilot) in simulation, tune it, automate it, then design your own drone in 3D and fly that too. No drone to buy.",
levels:[["Pilot","Weeks 1–4","Fly in simulation, read flight logs, learn how a drone flies and design your own. Milestone 1: a complete design sheet."],["Controller","Weeks 5–8","Sensors, PID tuning, autonomous missions and failsafes. Milestone 2: a tuned, autonomous drone with failure tests."],["Designer","Weeks 9–13","Propulsion, FreeCAD design, your own drone flying in Gazebo, fixed-wing and VTOL. Milestone 3: a design report."],["Mission Maker","Weeks 14–16","Camera payloads, survey paths, safety case, capstone and a real-build plan."]],
out:["Fly, log and analyse flights in PX4 and ArduPilot simulation","Tune a flight controller and measure overshoot and settling time","Plan autonomous missions with failsafes and geofences","Design a drone in FreeCAD and fly it as a custom aircraft in Gazebo","A capstone mission drone with a real-build plan and India regulation notes","Completion certificate, resume entries and a portfolio poster"],
apps:[["Aerial survey and mapping","Autonomous coverage of land, farms and sites."],["Inspection and delivery","Payload drones for power lines, towers and parcels."],["Agriculture","Crop monitoring and spraying missions."],["Defence and research","Fixed-wing, VTOL and multi-drone systems."]],
tools:[["PX4 + Gazebo SITL","Flight software and simulator","https://docs.px4.io","Ubuntu or WSL:\ngit clone https://github.com/PX4/PX4-Autopilot.git --recursive\nbash ./PX4-Autopilot/Tools/setup/ubuntu.sh","Then run make px4_sitl gz_x500 to take off in simulation."],
["QGroundControl","Ground control station","https://qgroundcontrol.com","Download the installer or AppImage from the website.","It connects to the simulator automatically. Plan missions here."],
["Mission Planner","ArduPilot ground control","https://ardupilot.org/planner","Download the Windows installer from the ArduPilot site.","Windows only. Use QGroundControl on Linux or Mac."],
["PX4 Flight Review","Flight log analysis","https://review.px4.io","Nothing to install. Upload your .ulg log in the browser.","Your Day 5 log analysis starts here."],
["FreeCAD","3D design of your frame","https://www.freecad.org","Ubuntu or WSL:\nsudo apt install freecad\nWindows: use the installer.","Used in Weeks 10 and 11 to find mass and balance point."],
["Python + MAVSDK","Short automation scripts","https://mavsdk.mavlink.io","pip install mavsdk pymavlink","Needs Python 3. Scripts stay short and simple."]]},
rob:{tab:"Robotics",name:"Robotics Internship",desc:"Build a robot from its body to its brain. You use ROS 2, the platform used across the robotics industry, to describe, drive, map, navigate and then give your robot an arm and eyes. Everything runs in light simulation.",
levels:[["Starter","Weeks 1–4","Drive your first robot, write its body in URDF, add motion, lidar and camera. Milestone 1: your robot driving a course."],["Navigator","Weeks 5–8","Frames, mapping, localization and Nav2. Milestone 2: an autonomous delivery robot."],["Manipulator","Weeks 9–13","Arm kinematics, MoveIt 2, vision and a mobile manipulator. Milestone 3: a robot that fetches and delivers an object."],["System Maker","Weeks 14–16","Behavior trees, safety, performance and your capstone robot system."]],
out:["Describe a robot in URDF and drive it in Gazebo","Map a world and make the robot find itself with SLAM and AMCL","Send navigation goals and build a patrol or delivery route","Plan arm motions and pick and place with MoveIt 2","Find objects with OpenCV and combine arm, camera and base into one robot","Completion certificate, resume entries and a portfolio poster"],
apps:[["Warehouse and delivery","Autonomous carts and delivery robots."],["Service robots","Hospitals, hotels and homes."],["Industrial automation","Pick and place and mobile manipulators."],["Research and education","The same ROS 2 stack used in labs worldwide."]],
tools:[["ROS 2","Robot software platform","https://docs.ros.org","Ubuntu 24.04 or WSL2:\nFollow the ROS 2 Jazzy install guide, then:\nsudo apt install ros-jazzy-desktop","Windows users: use WSL2 with Ubuntu 24.04."],
["Gazebo","Robot simulator","https://gazebosim.org","Ubuntu or WSL:\nsudo apt install ros-jazzy-ros-gz","We use light worlds that run on an ordinary laptop."],
["RViz2 + rqt","Visualization and debugging","https://docs.ros.org","Included in ros-jazzy-desktop. Run rviz2 or rqt.","Use RViz2 to see lidar, maps and transforms."],
["Nav2 + SLAM Toolbox","Mapping and navigation","https://docs.nav2.org","Ubuntu or WSL:\nsudo apt install ros-jazzy-navigation2 ros-jazzy-nav2-bringup ros-jazzy-slam-toolbox","Used from Week 5 to Week 8."],
["MoveIt 2","Arm motion planning","https://moveit.ai","Ubuntu or WSL:\nsudo apt install ros-jazzy-moveit","Used from Week 9 for your arm."],
["OpenCV + Python","Vision and scripting","https://opencv.org","pip install opencv-python numpy","Used in Week 11 to find coloured objects."]]},
cv:{tab:"Computer Vision",name:"Computer Vision Internship",desc:"Start with pixels and finish with a deployed app. You learn classical vision, then deep learning, then train your own detector on a dataset you label yourself. Training runs on free cloud notebooks.",
levels:[["Seer","Weeks 1–4","Pixels, edges, contours, colour tracking and features. Milestone 1: a classical vision tool."],["Learner","Weeks 5–8","Classifiers, CNNs and transfer learning. Milestone 2: an image classifier with a full report."],["Detector","Weeks 9–13","Detection, your own labelled dataset, YOLO training, segmentation and tracking. Milestone 3: your own detector with tracking."],["Deployer","Weeks 14–16","Export, speed, web app, free deployment and your capstone app."]],
out:["Process images and video with OpenCV","Train, evaluate and improve a CNN classifier with a model card","Build and label your own dataset and train a YOLO detector on it","Track objects across video and count things crossing a line","Deploy a working app online for free with Gradio and Hugging Face Spaces","Completion certificate, resume entries and a portfolio poster"],
apps:[["Retail and traffic","Counting people and vehicles."],["Agriculture and health","Leaf disease and image screening."],["Manufacturing","Visual inspection and quality checks."],["Robotics and drones","Perception for machines that move."]],
tools:[["Python + OpenCV","Image processing","https://opencv.org","pip install opencv-python numpy matplotlib","Needs Python 3. Used from Day 1."],
["PyTorch","Deep learning","https://pytorch.org","Pick your system on the website, then copy the pip command it shows.","Colab already has it installed."],
["Google Colab","Free GPU notebooks","https://colab.research.google.com","Nothing to install. Sign in with a Google account.","Choose Runtime, then Change runtime type, then a GPU."],
["Ultralytics YOLO","Detection and segmentation","https://docs.ultralytics.com","pip install ultralytics","Used from Week 9 to train your own detector."],
["Label Studio","Dataset labelling","https://labelstud.io","pip install label-studio\nlabel-studio start","CVAT is a free alternative if you prefer it."],
["Gradio + Hugging Face Spaces","Web app and free hosting","https://gradio.app","pip install gradio","Deploy the finished app free on Hugging Face Spaces."]]},
wl:{tab:"Wireless",name:"Wireless Communication Internship",desc:"Build a radio link from scratch. You generate signals, modulate bits, add real channels and error correction, move to OFDM, then simulate Wi-Fi, LoRa and 5G-style networks. All in software, with free tools.",
levels:[["Signaller","Weeks 1–4","Waves, spectrum, AM and FM, digital modulation. Milestone 1: a digital radio link with an error-rate curve."],["Link Builder","Weeks 5–8","Path loss, fading, coding and OFDM. Milestone 2: a reliable OFDM link tested in realistic conditions."],["Network Designer","Weeks 9–13","Antennas, MIMO, Wi-Fi and cellular, ns-3 and LoRa. Milestone 3: a simulated wireless network testbed."],["Systems Engineer","Weeks 14–16","Ray-traced channels, 5G-style links, security, capstone and a hardware plan."]],
out:["Build a transmitter and receiver and measure bit error rate against SNR","Work out link budgets and range for real links","Build an OFDM link with coding that survives fading","Read real Wi-Fi packets in Wireshark and simulate networks in ns-3","Design an IoT network with LoRa for a campus or a farm","Completion certificate, resume entries and a portfolio poster"],
apps:[["Telecom and 5G","Radio design for cellular and Wi-Fi."],["IoT networks","Low-power sensing for farms and campuses."],["Defence and satellite","Reliable links under noise and interference."],["Research","Channel modelling and software radio."]],
tools:[["GNU Radio","Radio design with visual blocks","https://www.gnuradio.org","Ubuntu or WSL:\nsudo apt install gnuradio","Run gnuradio-companion to open the block editor."],
["Python + NumPy, SciPy","Analysis and plots","https://numpy.org","pip install numpy scipy matplotlib","Needs Python 3."],
["Wireshark","Packet analysis","https://www.wireshark.org","Ubuntu or WSL:\nsudo apt install wireshark\nWindows: use the installer.","You work with sample capture files, no live network needed."],
["ns-3","Network simulation","https://www.nsnam.org","Download the release from the website, then:\n./ns3 configure --enable-examples\n./ns3 build","Needs g++ and cmake. Use Ubuntu or WSL."],
["Sionna","Realistic channels and 5G-style links","https://nvlabs.github.io/sionna/","pip install sionna","Run it on a free cloud notebook such as Colab."],
["Inspectrum","Viewing recorded radio signals","https://github.com/miek/inspectrum","Ubuntu or WSL:\nsudo apt install inspectrum","Used with free recorded signal files in Week 14."]]},
cad:{tab:"CAD and Product",name:"CAD and Product Design Internship",desc:"Go from sketch to a manufacturable product. You learn parametric CAD, assemblies, drawings, mechanisms and strength analysis, then design a complete desktop robot arm with electronics and a manufacturing package.",
levels:[["Sketcher","Weeks 1–4","Sketches, solids, parametric design, assemblies and drawings. Milestone 1: a complete product with drawings and a parts list."],["Mechanic","Weeks 5–8","Linkages, gears, motors, bearings and strength analysis. Milestone 2: a powered mechanism with analysis."],["Product Designer","Weeks 9–13","The desktop robot arm: structure, gripper, KiCad electronics and a manufacturing package. Milestone 3."],["Showcase","Weeks 14–16","Drone frames and rovers, your capstone product, Blender renders and a portfolio page."]],
out:["Model parametric parts and assemblies that never break when edited","Produce engineering drawings with dimensions and tolerances","Check a design for strength with FEM and improve it","Design a circuit board in KiCad and fit it into your model","Prepare parts for 3D printing and laser cutting with a bill of materials","Completion certificate, resume entries and a rendered portfolio"],
apps:[["Product design","Consumer devices and enclosures."],["Mechanical engineering","Mechanisms, gears and drive systems."],["Robotics and drones","Frames, arms and chassis."],["Manufacturing and startups","From idea to a buildable package."]],
tools:[["FreeCAD","Parametric 3D design, drawings and FEM","https://www.freecad.org","Ubuntu or WSL:\nsudo apt install freecad\nWindows or Mac: use the installer.","TechDraw makes drawings and FEM runs strength analysis."],
["Onshape (free plan)","Browser CAD","https://www.onshape.com","Nothing to install. Create a free account.","Good on a low-end laptop. Free plan models are public."],
["CalculiX","Strength solver for FreeCAD FEM","https://www.calculix.de","Ubuntu or WSL:\nsudo apt install calculix-ccx","FreeCAD calls it for your analysis."],
["KiCad","Schematic and circuit board","https://www.kicad.org","Ubuntu or WSL:\nsudo apt install kicad","Used in Week 11 for the arm's controller board."],
["Blender","Rendering and animation","https://www.blender.org","Download from the website, or on Ubuntu:\nsudo snap install blender --classic","Used in Week 16 for renders and exploded animations."],
["PrusaSlicer / Cura","Print preparation","https://github.com/prusa3d/PrusaSlicer","Download the installer from the releases page.","Slice your parts and check orientation before printing."]]}
};

var MAP={vlsi:'vlsi',emb:'embedded',uav:'uav',rob:'robotics',cv:'ai',wl:'wireless',cad:'cad'};
var panel=document.querySelector('#internships .internship-panel');
if(!panel)return;
var extra=panel.nextElementSibling;
if(extra&&extra.classList.contains('dp-sec'))extra.remove();
var hub=document.createElement('div');hub.id='hub';
hub.innerHTML='<div id="hubRail" aria-label="Choose a programme"></div><div id="hubBody"></div>';
panel.parentNode.insertBefore(hub,panel);
var rail=hub.firstChild,body=hub.lastChild,cur;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function list(a){return '<ul>'+a.map(function(x){return '<li>'+(x.push?'<b>'+x[0]+'</b>'+x[1]:x)+'</li>'}).join('')+'</ul>'}
function level(i){
  var l=D[cur].levels[i];
  body.querySelector('.hb-level').textContent=l[2];
  [].forEach.call(body.querySelectorAll('.hb-weeks button'),function(b,j){b.setAttribute('aria-pressed',i===j)});
}
function show(k){
  cur=k;var d=D[k],key=MAP[k];
  [].forEach.call(rail.children,function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});
  body.innerHTML='<div class="hb-top"><div><h3>'+d.name+'</h3><p>'+d.desc+'</p><button type="button" class="btn-solid">Register for this programme</button></div><div class="hb-art">'+SCENES[key].svg('hub')+'</div></div>'+
   '<h4 class="hb-h">Your 16 weeks</h4><div class="hb-weeks">'+d.levels.map(function(l,i){return '<button type="button" data-i="'+i+'"><b>'+l[0]+'</b><span>'+l[1]+'</span></button>'}).join('')+'</div><p class="hb-level" aria-live="polite"></p>'+
   '<div class="hb-two"><div><h4 class="hb-h">What you leave with</h4>'+list(d.out)+'</div><div><h4 class="hb-h">Where these skills are used</h4>'+list(d.apps)+'</div></div>'+
   '<h4 class="hb-h">Your free toolkit</h4><div class="hb-tools">'+d.tools.map(function(t){return '<details><summary>'+t[0]+'</summary><p>'+t[1]+'</p><pre>'+esc(t[3])+'</pre><p>'+t[4]+'</p><a href="'+t[2]+'" target="_blank" rel="noopener">Official site</a></details>'}).join('')+'</div>';
  showLabelsStatic(body.querySelector('svg'));
  body.querySelector('.btn-solid').onclick=function(){openRegPopup(d.formVal||DOMAIN_DATA[key].formValue)};
  [].forEach.call(body.querySelectorAll('.hb-weeks button'),function(b){b.onclick=function(){level(+b.dataset.i)}});
  level(0);
}
Object.keys(D).forEach(function(k){
  var b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=D[k].tab;
  b.onclick=function(){show(k);try{history.pushState(null,'','/internship-'+MAP[k]+'/');window.dispatchEvent(new Event('popstate'))}catch(e){}};
  rail.appendChild(b);
});
function route(){
  var key=location.pathname.replace(/^\/+|\/+$/g,''),h=key.slice(11),k=Object.keys(MAP).filter(function(x){return MAP[x]===h})[0];
  if(key.indexOf('internship-')!==0||!k)return;
  document.getElementById('internPage').hidden=true;
  document.getElementById('internships').hidden=false;
  show(k);
}
show('vlsi');route();addEventListener('reaper-route',route);
})();
