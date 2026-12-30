
var root=document.documentElement,tb=document.getElementById('theme'),mb=document.getElementById('menu'),nv=document.getElementById('nav');
function label(){var s='Switch to '+(root.dataset.theme==='dark'?'light':'dark')+' theme';tb.title=s;tb.setAttribute('aria-label',s)}
label();
tb.onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label()};
function menu(o){nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)}
mb.onclick=function(){menu(!nv.classList.contains('open'))};
nv.onclick=function(e){if(e.target.tagName==='A')menu(false)};

/* Slow section reveal on scroll with staggered card unfolding */
(function(){
  document.querySelectorAll('.reveal .grid, .reveal .contact').forEach(function(container){
    [].slice.call(container.children).forEach(function(child,idx){
      child.style.setProperty('--i',idx);
    });
  });
  var items=[].slice.call(document.querySelectorAll('.reveal'));
  if(!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('in')});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){entry.target.classList.add('in');io.unobserve(entry.target);}
    });
  },{threshold:0.08});
  items.forEach(function(el){io.observe(el)});
})();

/* Domain Studio Modal Data & Interactions */
var DOMAIN_DATA={
  uav:{
    num:'01 / domain',
    title:'UAV and Drones',
    overview:'Assembly, flight systems, autonomy, and aerial data collection engineered from airframe up.',
    projects:'Our first projects in UAV and Drones are being built by the team. Check back soon.',
    internTitle:'Join UAV and Drone Internship',
    internDesc:'96-day programme (Pilot to Mission Maker) using PX4, ArduPilot, QGroundControl, FreeCAD, and Gazebo SITL.',
    formValue:'UAV and Drones',
    href:'/internship-uav/'
  },
  robotics:{
    num:'02 / domain',
    title:'Robotics',
    overview:'Mechanisms, closed-loop motion control, rovers, and intelligent automation platforms.',
    projects:'Our first projects in Robotics are being built by the team. Check back soon.',
    internTitle:'Join Robotics Internship',
    internDesc:'96-day ROS 2 programme (Starter to System Maker) with URDF, Gazebo, SLAM, Nav2, MoveIt 2, and OpenCV.',
    formValue:'Robotics',
    href:'/internship-robotics/'
  },
  embedded:{
    num:'03 / domain',
    title:'Embedded Systems',
    overview:'Microcontrollers, Raspberry Pi, RTOS firmware, and sensor integration.',
    projects:'Our first projects in Embedded Systems are being built by the team. Check back soon.',
    internTitle:'Join Embedded Systems Internship',
    internDesc:'96-day firmware programme (Spark to Product Maker) building Sentinel with Wokwi, PlatformIO, RTOS, and MQTT.',
    formValue:'Embedded Systems',
    href:'/internship-embedded/'
  },
  wireless:{
    num:'04 / domain',
    title:'Wireless Communication',
    overview:'Software-Defined Radio (SDR), signal processing, RF link design, and connectivity solutions.',
    projects:'Our first projects in Wireless Communication are being built by the team. Check back soon.',
    internTitle:'Join Wireless Communication Internship',
    internDesc:'96-day radio & network programme (Signaller to Systems Engineer) using GNU Radio, Wireshark, ns-3, and Sionna.',
    formValue:'Wireless Communication',
    href:'/internship-wireless/'
  },
  vlsi:{
    num:'05 / domain',
    title:'VLSI and Electronics',
    overview:'Digital and analog design, RTL verification, synthesis, and practical circuit implementation.',
    projects:'Our first projects in VLSI and Electronics are being built by the team. Check back soon.',
    internTitle:'Join VLSI Internship',
    internDesc:'96-day RTL-to-GDSII programme (Cadet to Chip Maker) using Verilog, cocotb, Yosys, OpenSTA, and OpenLane sky130.',
    formValue:'VLSI Engineering',
    href:'/internship-vlsi/'
  },
  cad:{
    num:'06 / domain',
    title:'CAD and Simulation',
    overview:'Parametric 3D mechanical design, structural modelling, FEA, and physics simulation.',
    projects:'Our first projects in CAD and Simulation are being built by the team. Check back soon.',
    internTitle:'Join CAD and Product Design Internship',
    internDesc:'96-day product design programme (Sketcher to Showcase) using FreeCAD, CalculiX FEM, KiCad, and Blender.',
    formValue:'CAD and Simulation',
    href:'/internship-cad/'
  },
  ai:{
    num:'07 / domain',
    title:'AI and Software',
    overview:'Computer vision, web telemetry tools, edge inference, and intelligent data systems.',
    projects:'Our first projects in AI and Software are being built by the team. Check back soon.',
    internTitle:'Join Computer Vision & AI Internship',
    internDesc:'96-day computer vision programme (Seer to Deployer) using OpenCV, PyTorch, YOLO, and Gradio / Hugging Face Spaces.',
    formValue:'Computer Vision',
    href:'/internship-ai/'
  },
  enterprise:{
    num:'08 / domain',
    title:'Enterprise Tools',
    overview:'SAP and business systems learning, ERP workflows, and scalable engineering operations.',
    projects:'Our first projects in Enterprise Tools are being built by the team. Check back soon.',
    internTitle:'Join Enterprise Tools Track',
    internDesc:'Register for guided learning across SAP, ERP workflows, and business-systems integration alongside our 7 engineering internships.',
    formValue:'Enterprise Tools',
    href:'/internships/'
  }
};

var domainOverlay=document.getElementById('domainOverlay');
var dmArt=document.getElementById('dmArt');
var dmNum=document.getElementById('dmNum');
var dmTitle=document.getElementById('dmTitle');
var dmOverview=document.getElementById('dmOverview');
var dmProjects=document.getElementById('dmProjects');
var dmInternTitle=document.getElementById('dmInternTitle');
var dmInternDesc=document.getElementById('dmInternDesc');
var dmJoinBtn=document.getElementById('dmJoinBtn');
var dmProgrammeLink=document.getElementById('dmProgrammeLink');
var activeDomainFormValue='UAV and Drones';

function openDomainStudio(card){
  var key=card.getAttribute('data-domain');
  var d=DOMAIN_DATA[key];
  if(!d)return;
  var svgEl=card.querySelector('.domain-thumb svg');
  dmArt.innerHTML=svgEl?svgEl.outerHTML:'';
  dmNum.innerHTML=d.num.replace('/','&nbsp;/&nbsp;');
  dmTitle.textContent=d.title;
  dmOverview.textContent=d.overview;
  dmProjects.textContent=d.projects;
  dmInternTitle.textContent=d.internTitle;
  dmInternDesc.textContent=d.internDesc;
  dmProgrammeLink.href=d.href;
  activeDomainFormValue=d.formValue;
  domainOverlay.classList.add('active');
  document.body.style.overflow='hidden';
}

function closeDomainStudio(){
  domainOverlay.classList.remove('active');
  if(!registrationOverlay.classList.contains('active')){
    document.body.style.overflow='';
  }
}


document.getElementById('closeDomainModal').addEventListener('click',closeDomainStudio);
domainOverlay.addEventListener('click',function(e){if(e.target===domainOverlay)closeDomainStudio()});

/* Registration Modal Logic */
var registrationOverlay=document.getElementById('registrationOverlay');
var closeRegistration=document.getElementById('closeRegistration');
var registrationForm=document.getElementById('registrationForm');
var registrationStatus=document.getElementById('registrationStatus');
var regDomainSelect=document.getElementById('regDomainSelect');
var submitButton=registrationForm.querySelector('.registration-submit');

function openRegPopup(domainValue){
  closeDomainStudio();
  if(domainValue&&regDomainSelect){regDomainSelect.value=domainValue;}
  registrationStatus.textContent='';
  registrationOverlay.classList.add('active');
  document.body.style.overflow='hidden';
}

function closeRegistrationPopup(){
  registrationOverlay.classList.remove('active');
  document.body.style.overflow='';
}

dmJoinBtn.addEventListener('click',function(){openRegPopup(activeDomainFormValue)});
document.getElementById('openRegFromSection').addEventListener('click',function(){openRegPopup()});
closeRegistration.addEventListener('click',closeRegistrationPopup);
registrationOverlay.addEventListener('click',function(e){if(e.target===registrationOverlay)closeRegistrationPopup()});

document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
    if(registrationOverlay.classList.contains('active'))closeRegistrationPopup();
    else if(domainOverlay.classList.contains('active'))closeDomainStudio();
  }
});

registrationForm.addEventListener('submit',async function(event){
  event.preventDefault();
  if(!registrationForm.reportValidity())return;

  var scriptURL="https://script.google.com/macros/s/AKfycbyFD0uoxyFypV6LvHAxRbX6gbYnPKKlR6HzdPWAsypIsnDwqkquCAAbNd6oHBP4vEbbgA/exec";
  var formData=Object.fromEntries(new FormData(registrationForm).entries());
  formData.consent=registrationForm.elements.consent.checked;
  formData.submittedAt=new Date().toISOString();

  submitButton.disabled=true;
  submitButton.textContent="SUBMITTING...";
  registrationStatus.textContent="";

  try{
    await fetch(scriptURL,{
      method:"POST",
      mode:"no-cors",
      headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:JSON.stringify(formData)
    });
    registrationStatus.textContent="Your application has been sent. Thank you for your interest!";
    registrationStatus.style.color="#26733b";
    registrationForm.reset();
  }catch(error){
    registrationStatus.textContent="Unable to send your application. Please try again.";
    registrationStatus.style.color="#b00020";
  }finally{
    submitButton.disabled=false;
    submitButton.innerHTML='SUBMIT APPLICATION <span>&rarr;</span>';
  }
});

/* ===== Domain services, delivery and process (shown on each domain page) ===== */
var SVC={
 uav:{solutions:'Custom-built drones, tuned flight controllers and planned autonomous missions for mapping, inspection and monitoring.',
  value:'Your mission is flown in simulation before the aircraft leaves the ground, which cuts risk, rework and wasted flight time.',
  services:[['Custom drone design and build','Airframe, motors, ESCs, battery and payload chosen around your weight, range and flight-time needs.'],['Flight controller setup and tuning','PX4 or ArduPilot configured, calibrated and tuned for stable, predictable flight.'],['Autonomous mission planning','Waypoint, survey and inspection missions planned and tested in QGroundControl.'],['Simulation and failure testing','Missions and failsafes rehearsed in Gazebo SITL before any real flight.'],['Aerial data collection planning','Altitude, overlap and camera settings worked out for mapping and inspection jobs.']],
  deliver:['Bill of materials with sourcing notes','Wiring diagram and configured parameter files','Simulation logs and a test report','Build, flight and safety documentation'],
  steps:['We discuss what the aircraft must carry, how far and how long it must fly, and where it will operate.','Requirements are written up with weight, range and payload targets, and a plan with milestones.','Airframe and component choices are modelled in FreeCAD and checked with flight-time estimates.','The flight stack is set up, sensors are calibrated and the mission plan is prepared.','Missions run in Gazebo SITL, with failsafe and low-battery cases tried on purpose.','Files, documentation and a walkthrough are handed over, with help while you start flying.']},
 robotics:{solutions:'Robots, arms and automation prototypes, from the mechanism to the software that drives it.',
  value:'Behaviour is proven in simulation first, so the hardware build is shorter and cheaper to correct.',
  services:[['Mobile robot and rover design','Chassis, drive system, sensors and controller chosen for your terrain and payload.'],['Robot arm and mechanism design','Links, joints and grippers modelled and sized for the reach and load you need.'],['ROS 2 software and control','Nodes, drivers and motion control written and organised in ROS 2.'],['Navigation and mapping','SLAM and Nav2 set up so a robot can map a space and move through it.'],['Simulation of your robot','A URDF model and Gazebo world built so behaviour is tested before hardware.']],
  deliver:['URDF model and simulation world','ROS 2 packages with a README','Mechanical drawings and parts list','Test results and a demo recording'],
  steps:['We learn the task, the environment and what the robot must do each day.','Targets for speed, payload, reach and accuracy are agreed, with milestones.','The mechanism and URDF model are drawn, with motor and gear sizing checked.','ROS 2 packages, control code and sensor drivers are written and connected.','The robot is run in Gazebo, then tested for repeatability and edge cases.','Code, models, drawings and a demo are handed over with a short walkthrough.']},
 embedded:{solutions:'Working device prototypes: the firmware, the circuit and the connection to the cloud.',
  value:'You get a documented prototype that another engineer can pick up, not a one-off that only works on our bench.',
  services:[['Custom firmware development','Clean, documented firmware for microcontrollers and Raspberry Pi projects.'],['Sensor and actuator integration','Sensors, motors and displays wired up and read reliably over I2C, SPI and UART.'],['RTOS-based design','Tasks, timing and priorities structured so the device responds on time.'],['IoT connectivity','Devices that report data over Wi-Fi using MQTT to a dashboard.'],['Prototyping and circuit design','Circuits tried in Wokwi and on a breadboard, then drawn up as a schematic.']],
  deliver:['Firmware source with build instructions','Schematic and wiring diagram','Pin map and test log','Short user and maintenance guide'],
  steps:['We find out what the device must sense, control and report, and its power limits.','Inputs, outputs, pins, power budget and a feature list are agreed.','Circuit and firmware architecture are drawn, and the circuit is tried in Wokwi.','Firmware is written in PlatformIO and tested on the hardware step by step.','Timing, power use and failure cases such as a lost signal are checked.','Source code, schematic and guide are handed over with a demonstration.']},
 wireless:{solutions:'Link designs, signal analysis and network simulations that show what will work before you deploy.',
  value:'Numbers, captures and simulations back each recommendation, so you decide with evidence rather than guesswork.',
  services:[['Radio link design','Frequency, antenna and range planned from a link budget.'],['SDR experiments and signal capture','Signals received, decoded and analysed with software-defined radio and GNU Radio.'],['Network and protocol analysis','Traffic inspected in Wireshark to find where a link or protocol is failing.'],['Wireless network simulation','Networks modelled in ns-3 to test coverage, load and latency.'],['Antenna and range guidance','Practical advice on antenna type, size and placement for your site.']],
  deliver:['Link budget sheet','Captured signal files and analysis notes','Simulation scripts and result plots','Recommendations report'],
  steps:['We learn the distance, environment, data rate and devices involved.','Targets for range, throughput and reliability are agreed.','A link budget is built and antenna and frequency options are compared.','Captures and simulations are set up in GNU Radio, Wireshark or ns-3.','Results are compared with the targets and weak points are investigated.','Reports, scripts and recommendations are handed over and explained.']},
 vlsi:{solutions:'Digital designs, verification and early-stage chip flow runs, built with open-source tools.',
  value:'Open-source tools mean no licence cost, and every design arrives with its tests so you can re-run them yourself.',
  services:[['Digital design in Verilog','Modules and small systems written as clean, synthesisable RTL.'],['Verification and testbenches','Designs tested with cocotb so bugs are found before synthesis.'],['Synthesis and timing analysis','Designs mapped with Yosys and checked with OpenSTA.'],['RTL-to-layout flow','Small designs taken through OpenLane on sky130 toward a GDSII layout.'],['Practical electronics design','Analog and digital circuits designed, simulated and prepared for building.']],
  deliver:['RTL source and testbenches','Synthesis and timing reports','Layout run results','Circuit schematics with notes'],
  steps:['We learn the function the design must perform and its speed and size limits.','Interfaces, clock targets and test cases are written down.','The design is written in Verilog with a clear block structure.','Testbenches are written in cocotb and the design is fixed until they pass.','Yosys and OpenSTA reports are checked, and the flow is run through OpenLane.','Source, tests and reports are handed over with a walkthrough of the results.']},
 cad:{solutions:'Parts, enclosures and boards that are modelled, checked for strength and ready to manufacture.',
  value:'Stress is checked on screen before you spend on material, and you receive editable files rather than locked drawings.',
  services:[['Parametric part and assembly design','Models built in FreeCAD so dimensions can change and the design updates.'],['Strength and stress analysis','CalculiX FEM checks showing where a part bends or may fail.'],['Enclosure and bracket design','Housings, mounts and brackets sized for your electronics or mechanism.'],['PCB design','Boards drawn in KiCad with a clear schematic and layout.'],['Rendering and presentation','Blender renders and exploded views for demos, reports and proposals.']],
  deliver:['Editable CAD files','Drawings with dimensions','Analysis report with stress plots','Renders and a print-ready export where needed'],
  steps:['We learn what the part must do, carry and fit into.','Dimensions, loads, materials and the manufacturing method are agreed.','A parametric model is built and reviewed with you.','The mesh and loads are set up in CalculiX and the design is refined.','Results are compared with a safety factor and the fit is checked.','Files, drawings and the analysis report are handed over.']},
 ai:{solutions:'Vision and data tools, from a trained detector to a demo you can open in a browser.',
  value:'Accuracy is measured and reported honestly, so you know where the model works and where it does not.',
  services:[['Object detection and tracking','Models using YOLO and OpenCV to find and follow objects in images and video.'],['Custom model training','PyTorch models trained on your images, with accuracy measured and reported.'],['Image and video processing','OpenCV pipelines for measuring, counting and inspecting.'],['Demo apps and dashboards','Gradio and Hugging Face Spaces demos you can share with a link.'],['Data tools and web utilities','Small web tools and data systems that collect and present your data.']],
  deliver:['Trained model and weights','Source code with setup steps','Accuracy report with precision and recall','Hosted demo or a runnable app'],
  steps:['We learn what must be detected or measured, and in what conditions.','Success measures, data needs and the deployment target are agreed.','Data is collected, labelled and prepared with you.','Models are trained in PyTorch and the pipeline is built around them.','Precision, recall and failure cases are measured on unseen images.','Model, code and a working demo are handed over with usage notes.']},
 enterprise:{solutions:'Process maps, workflow designs and training for teams adopting business systems.',
  value:'You get clear documentation of how work should flow, which keeps later system changes cheaper.',
  services:[['SAP and ERP learning support','Guided understanding of SAP modules and how they fit together.'],['Business-process mapping','Order-to-cash and procure-to-pay flows drawn out step by step.'],['Workflow and data design','Forms, approvals and data fields arranged so teams work from one record.'],['Integration planning','How systems exchange data, planned before anything is built.'],['Reports and dashboards','Simple views of stock, sales and finance numbers.']],
  deliver:['Process maps','Requirements and data documents','Prototype workflows or dashboards','Training notes for your team'],
  steps:['We learn how your teams work today and where time is lost.','Processes in scope, users and the outcomes you need are agreed.','Current and proposed flows are drawn and reviewed with you.','Workflows, forms and reports are prototyped.','The prototype is tried with sample data and your feedback.','Documents, prototypes and training notes are handed over.']}
};

/* ===== Request for Service popup ===== */
(function(){
  var ov=document.getElementById('requestOverlay'),form=document.getElementById('requestForm'),
      dSel=document.getElementById('rqDomain'),sSel=document.getElementById('rqService'),
      st=document.getElementById('requestStatus'),btn=document.getElementById('requestSubmit');
  var KEYS=Object.keys(DOMAIN_DATA);
  dSel.innerHTML=KEYS.map(function(k){return '<option value="'+k+'">'+DOMAIN_DATA[k].title+'</option>'}).join('')+'<option value="">Not sure yet</option>';
  function fillServices(){
    var k=dSel.value,list=(SVC[k]?SVC[k].services:[]).map(function(s){return s[0]});
    sSel.innerHTML=list.map(function(t){return '<option>'+t+'</option>'}).join('')+'<option>Something else</option>';
  }
  dSel.addEventListener('change',fillServices);
  window.openRequest=function(key){
    if(typeof closeDomainStudio==='function')closeDomainStudio();
    dSel.value=SVC[key]?key:'';fillServices();st.textContent='';
    ov.classList.add('active');document.body.style.overflow='hidden';
    document.getElementById('rqName').focus({preventScroll:true});
  };
  function close(){ov.classList.remove('active');document.body.style.overflow=''}
  document.getElementById('closeRequest').addEventListener('click',close);
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('active'))close()});
  document.addEventListener('click',function(e){var r=e.target.closest('[data-request]');if(r){e.preventDefault();openRequest(r.getAttribute('data-request'))}});
  form.addEventListener('submit',async function(e){
    e.preventDefault();if(!form.reportValidity())return;
    var data=Object.fromEntries(new FormData(form).entries());
    data.domain=DOMAIN_DATA[dSel.value]?DOMAIN_DATA[dSel.value].title:'Not sure yet';
    data.formType='Service Request';data.consent=form.elements.consent.checked;data.submittedAt=new Date().toISOString();
    btn.disabled=true;btn.textContent='SENDING...';st.textContent='';
    try{
      await fetch('https://script.google.com/macros/s/AKfycbyFD0uoxyFypV6LvHAxRbX6gbYnPKKlR6HzdPWAsypIsnDwqkquCAAbNd6oHBP4vEbbgA/exec',{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)});
      st.textContent='Your request has been sent. We will be in touch soon.';st.style.color='#26733b';form.reset();dSel.value='';fillServices();
    }catch(err){st.textContent='Unable to send your request. Please try again or email reaperotics@gmail.com.';st.style.color='#b00020'}
    finally{btn.disabled=false;btn.innerHTML='SEND REQUEST <span>&rarr;</span>'}
  });
})();


/* Contact page form */
(function(){
  var form=document.getElementById('contactPageForm');if(!form)return;
  var st=document.getElementById('cpStatus'),btn=document.getElementById('cpSend');
  form.addEventListener('submit',async function(e){
    e.preventDefault();if(!form.reportValidity())return;
    var data=Object.fromEntries(new FormData(form).entries());
    data.formType='Contact Message';data.submittedAt=new Date().toISOString();
    btn.disabled=true;st.textContent='Sending...';st.style.color='';
    try{
      await fetch('https://script.google.com/macros/s/AKfycbyFD0uoxyFypV6LvHAxRbX6gbYnPKKlR6HzdPWAsypIsnDwqkquCAAbNd6oHBP4vEbbgA/exec',{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)});
      st.textContent='Thank you. Your message has been sent.';st.style.color='#26733b';form.reset();
    }catch(err){st.textContent='Could not send. Please email reaperotics@gmail.com.';st.style.color='#b00020'}
    finally{btn.disabled=false}
  });
})();

/* Quick contact popup preview interactions */
(function(){
  var popup=document.getElementById('contactPopup');
  var openBtn=document.getElementById('openContactPopup');
  var closeBtn=document.getElementById('closeContactPopup');
  var form=document.getElementById('quickContactForm');
  var feedback=document.getElementById('quickContactFeedback');
  function openPopup(){
    popup.classList.add('open');
    document.body.style.overflow='hidden';
    setTimeout(function(){document.getElementById('quickName').focus()},180);
  }
  function closePopup(){
    popup.classList.remove('open');
    document.body.style.overflow='';
    openBtn.focus();
  }
  openBtn.addEventListener('click',openPopup);
  closeBtn.addEventListener('click',closePopup);
  popup.addEventListener('click',function(e){if(e.target===popup)closePopup()});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape' && popup.classList.contains('open')) closePopup();
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.reportValidity())return;
    var data=new FormData(form);
    var subject=encodeURIComponent('Website enquiry from '+data.get('name'));
    var body=encodeURIComponent(
      'Name: '+data.get('name')+'\nEmail: '+data.get('email')+
      '\nPhone: '+(data.get('phone')||'Not provided')+
      '\n\nMessage:\n'+data.get('message')
    );
    feedback.textContent='Opening your email app to send this message…';
    window.location.href='mailto:reaperotics@gmail.com?subject='+subject+'&body='+body;
  });
})();


/* ===== Domain scenes: parts fly in, assemble, then the system "runs" ===== */
var SVGNS='http://www.w3.org/2000/svg';
function rnd(seed){var s=seed;return function(){s=(s*9301+49297)%233280;return s/233280}}
function frame(uid,n,fig,tag,aria,defs,inner){
  return '<svg class="rb" viewBox="0 0 800 480" role="img" aria-label="'+aria+'">'+
    '<defs><pattern id="g'+uid+'" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="var(--line)" stroke-width=".5"/></pattern>'+(defs||'')+'</defs>'+
    '<rect width="800" height="480" fill="url(#g'+uid+')" opacity=".6"/>'+
    '<path class="tick" d="M0 60H800M60 0V480M740 0V480"/>'+
    '<text class="t b" x="24" y="34">FIG. 0'+n+' &#8212; '+fig+'</text><text class="t" x="776" y="34" text-anchor="end">'+tag+'</text>'+inner+'</svg>';
}
function CL(x,y,txt,anchor,path){
  return '<g class="lbl" opacity="0">'+(path?'<path class="lead" d="'+path+'"/>':'')+'<text class="t b" x="'+x+'" y="'+y+'"'+(anchor?' text-anchor="'+anchor+'"':'')+'>'+txt+'</text></g>';
}
function P(from,html){return '<g class="part" data-from="'+from+'">'+html+'</g>'}
function spokes(r){var h='';for(var i=0;i<6;i++){var a=i*Math.PI/3;h+='<line class="k" x1="0" y1="0" x2="'+(Math.cos(a)*r).toFixed(1)+'" y2="'+(Math.sin(a)*r).toFixed(1)+'"/>'}return h}
function gearPath(r,t,d){var s=2*Math.PI/t,o=[0,.12,.45,.57],rr=[r,r+d,r+d,r],p='';for(var i=0;i<t;i++)for(var k=0;k<4;k++){var a=i*s+o[k]*s;p+=(p?'L':'M')+(Math.cos(a)*rr[k]).toFixed(1)+' '+(Math.sin(a)*rr[k]).toFixed(1)}return p+'Z'}

var SCENES={};

/* 01 UAV */
SCENES.uav={n:1,fig:'UAV ASSEMBLY',tag:'PX4 &#183; ARDUPILOT &#183; GAZEBO SITL',aria:'Quadcopter drone assembled from airframe, motors, propellers and gimbal camera',
  svg:function(uid){
    var m=[[270,172],[530,172],[300,282],[500,282]],f=['-200,-120,-30','200,-120,30','-200,120,30','200,120,-30'],s='';
    s+='<ellipse class="a shadow" cx="400" cy="400" rx="120" ry="11" opacity=".5"/>';
    s+='<path class="a mpath" d="M90 428C180 446 240 392 330 404S520 446 600 404 700 372 722 388" stroke-dasharray="5 7"/>';
    [[90,428],[330,404],[600,404],[722,388]].forEach(function(p){s+='<circle class="s" cx="'+p[0]+'" cy="'+p[1]+'" r="5"/>'});
    s+='<g class="bob">';
    s+=P('0,-230,0','<path class="k" d="M380 224L270 172M420 224L530 172M385 242L300 282M415 242L500 282"/><rect class="s" x="360" y="215" width="80" height="34" rx="8"/><rect class="s" x="378" y="203" width="44" height="12" rx="2"/><rect class="a" x="384" y="226" width="20" height="12" rx="1"/><circle class="af" cx="420" cy="232" r="3"/>');
    m.forEach(function(p,i){
      s+=P(f[i],'<circle class="s" cx="'+p[0]+'" cy="'+p[1]+'" r="9"/><g transform="translate('+p[0]+' '+(p[1]-9)+') scale(1 .16)"><ellipse rx="58" ry="58" class="a" opacity=".4" style="vector-effect:non-scaling-stroke"/><g class="spin prop"><path class="k" d="M-58 0H58" style="vector-effect:non-scaling-stroke"/></g></g>');
    });
    s+=P('0,150,0','<path class="k" d="M400 249V258"/><circle class="s" cx="400" cy="268" r="10"/><rect class="s" x="392" y="272" width="16" height="9" rx="2"/><circle class="af" cx="400" cy="268" r="3"/>');
    s+='</g>';
    s+=CL(456,112,'FLIGHT CONTROLLER &#183; PX4','','M412 224L452 120H640');
    s+=CL(110,122,'BLDC MOTORS','','M262 168L215 130H110');
    s+=CL(474,322,'GIMBAL CAMERA','','M408 276L470 330H640');
    s+=CL(400,468,'MISSION PATH &#183; QGROUNDCONTROL','middle');
    return frame(uid,1,this.fig,this.tag,this.aria,'',s);
  },
  loop:function(c){
    c.each('.prop',function(e){c.an(e,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{d:350,e:'linear',always:true,delay:-0})});
    c.an(c.q('.bob'),[{transform:'translateY(0)'},{transform:'translateY(-14px)'},{transform:'translateY(0)'}],{db:1800,di:3600});
    c.an(c.q('.shadow'),[{transform:'scaleX(1)',opacity:.5},{transform:'scaleX(.82)',opacity:.3},{transform:'scaleX(1)',opacity:.5}],{db:1800,di:3600});
    var p=c.q('.mpath'),L=p.getTotalLength();p.style.strokeDasharray=L;
    c.an(p,[{strokeDashoffset:L},{strokeDashoffset:0}],{db:1500,di:1500,once:true});
    setTimeout(function(){p.style.strokeDasharray='5 7'},c.idle?1600:c.t0+1600);
  }};

/* 02 Robotics */
SCENES.robotics={n:2,fig:'ROBOTICS ASSEMBLY',tag:'ROS 2 &#183; URDF &#183; GAZEBO',aria:'Mobile robot with a six-axis arm, lidar and controller assembled from parts',
  svg:function(uid){
    var s='<path class="tick" d="M0 412H800"/><path class="ground" d="M40 412H760"/><path class="tick" d="M60 412l-8 8M110 412l-8 8M160 412l-8 8M210 412l-8 8M260 412l-8 8M310 412l-8 8M360 412l-8 8M410 412l-8 8M460 412l-8 8M510 412l-8 8M560 412l-8 8M610 412l-8 8M660 412l-8 8M710 412l-8 8"/>';
    s+=P('-90,240,-80','<g transform="translate(270 380)"><g class="spin wheel"><circle class="s" r="32"/><circle class="s" r="10"/>'+spokes(28)+'<circle class="af" r="3"/></g></g>');
    s+=P('90,240,80','<g transform="translate(530 380)"><g class="spin wheel"><circle class="s" r="32"/><circle class="s" r="10"/>'+spokes(28)+'<circle class="af" r="3"/></g></g>');
    s+=P('-340,10,0','<rect class="s" x="210" y="318" width="380" height="46" rx="3"/><path class="a" d="M222 354H330M500 354H578"/>');
    s+=P('-220,-190,-30','<g transform="translate(250 328)"><rect class="s" width="70" height="26" rx="2"/><rect class="a" x="8" y="7" width="16" height="12"/><path class="a" d="M30 8H58M30 13H50M30 18H58"/><circle class="af" cx="63" cy="6" r="2"/></g>');
    s+=P('220,210,120','<g transform="translate(470 341)"><g class="spin gearspin"><path class="s" d="'+gearPath(12,10,4)+'"/><circle class="a" r="4"/></g></g>');
    s+=P('0,-230,0','<rect class="s" x="360" y="290" width="80" height="28" rx="2"/>');
    s+=P('-40,-280,25','<g class="j1"><rect class="s" x="393" y="190" width="14" height="92" rx="7"/><g class="j2"><line class="link-o" x1="400" y1="190" x2="520" y2="150"/><line class="link-i" x1="400" y1="190" x2="520" y2="150"/><g transform="translate(520 150)"><path class="s" d="M6 -3L30 -12L35 -6L16 2Z"/><path class="s" d="M6 3L30 12L35 6L16 -2Z"/><circle class="s" r="8"/><circle class="af" r="3"/></g><circle class="s" cx="400" cy="190" r="11"/><circle class="af" cx="400" cy="190" r="3.5"/></g><circle class="s" cx="400" cy="282" r="15"/><circle class="af" cx="400" cy="282" r="4.5"/></g>');
    s+=P('150,-250,18','<g transform="translate(556 304)"><rect class="s" x="-17" y="-14" width="34" height="14"/><rect class="s" x="-12" y="-28" width="24" height="14"/><path class="a" d="M-12 -21H12"/></g>');
    s+='<g transform="translate(556 276)"><circle class="a rp" r="8" opacity="0"/><circle class="a rp" r="8" opacity="0"/><circle class="a rp" r="8" opacity="0"/></g>';
    s+=CL(548,104,'6-DOF ARM','','M522 142L548 112H640')+CL(612,228,'LIDAR &#183; SLAM','','M576 270L612 236H700')+CL(172,350,'CONTROLLER','end','M250 346H178')+CL(400,454,'DIFFERENTIAL DRIVE &#183; NAV2','middle','M270 424V436H530V424')+CL(334,268,'J1','end')+CL(372,178,'J2','end');
    return frame(uid,2,this.fig,this.tag,this.aria,'',s);
  },
  loop:function(c){
    c.an(c.q('.j1'),[{transform:'rotate(0deg)'},{transform:'rotate(-16deg)'},{transform:'rotate(9deg)'},{transform:'rotate(0deg)'}],{db:1700,di:6000});
    c.an(c.q('.j2'),[{transform:'rotate(0deg)'},{transform:'rotate(26deg)'},{transform:'rotate(-22deg)'},{transform:'rotate(0deg)'}],{db:1700,di:6000});
    c.each('.wheel',function(w){c.an(w,[{transform:'rotate(0deg)'},{transform:'rotate('+(c.idle?360:300)+'deg)'}],{db:1700,di:6000,e:c.idle?'linear':'ease-in-out'})});
    c.an(c.q('.gearspin'),[{transform:'rotate(0deg)'},{transform:'rotate(-360deg)'}],{db:1700,di:6000,e:'linear'});
    c.each('.rp',function(e,i){c.an(e,[{transform:'scale(1)',opacity:.9},{transform:'scale(11)',opacity:0}],{db:1500,di:1500,e:'ease-out',delay:i*480,n:2})});
  }};

/* 03 Embedded */
SCENES.embedded={n:3,fig:'EMBEDDED BOARD',tag:'PLATFORMIO &#183; WOKWI &#183; RTOS &#183; MQTT',aria:'Circuit board with microcontroller, sensors, LEDs and wireless uplink',
  svg:function(uid){
    var s='',i,holes=[[192,132],[608,132],[192,348],[608,348]];
    s+=P('0,-260,0','<rect class="s" x="170" y="110" width="460" height="260" rx="8"/>'+holes.map(function(h){return '<circle class="a" cx="'+h[0]+'" cy="'+h[1]+'" r="5"/>'}).join(''));
    s+=P('0,0,0','<g class="traces"><path class="a pth" d="M350 220H300V170H280"/><path class="a pth" d="M450 220H500V170H530"/><path class="a pth" d="M350 260H202"/><path class="a pth" d="M370 290V335H300"/><path class="a pth" d="M450 260H540V321"/></g>');
    var pins='';for(i=0;i<5;i++){pins+='<path class="k" d="M342 '+(200+i*20)+'H350M450 '+(200+i*20)+'H458"/>'}for(i=0;i<4;i++){pins+='<path class="k" d="M'+(370+i*20)+' 182V190M'+(370+i*20)+' 290V298"/>'}
    s+=P('0,-190,0','<rect class="s" x="350" y="190" width="100" height="100" rx="4"/>'+pins+'<circle class="af" cx="362" cy="202" r="3"/><text class="t b" x="400" y="245" text-anchor="middle">MCU</text>');
    s+=P('-120,-120,-20','<rect class="s" x="210" y="150" width="70" height="40" rx="3"/><text class="t" x="245" y="174" text-anchor="middle">IMU</text>');
    s+=P('120,-120,20','<rect class="s" x="530" y="150" width="70" height="40" rx="3"/><text class="t" x="565" y="174" text-anchor="middle">TEMP</text>');
    s+=P('-200,40,0','<rect class="s" x="176" y="240" width="26" height="50" rx="2"/><circle class="a" cx="189" cy="252" r="2"/><circle class="a" cx="189" cy="265" r="2"/><circle class="a" cx="189" cy="278" r="2"/>');
    s+=P('0,160,0','<circle class="s led" cx="230" cy="335" r="6"/><circle class="s led" cx="255" cy="335" r="6"/><circle class="s led" cx="280" cy="335" r="6"/>');
    s+=P('160,160,0','<ellipse class="s" cx="540" cy="335" rx="26" ry="14"/><path class="a" d="M528 335H552"/>');
    s+=P('0,-80,0','<g class="wfi"><path class="a wf" d="M388 92A12 12 0 0 1 412 92"/><path class="a wf" d="M380 84A22 22 0 0 1 420 84"/><path class="a wf" d="M372 76A32 32 0 0 1 428 76"/></g><circle class="af" cx="400" cy="99" r="3"/>');
    s+=CL(666,244,'MCU &#183; RTOS','','M450 240H660')+CL(104,132,'SENSORS &#183; I2C','end','M245 150V128H110')+CL(400,66,'MQTT UPLINK','middle')+CL(400,414,'PLATFORMIO &#183; WOKWI','middle');
    return frame(uid,3,this.fig,this.tag,this.aria,'',s);
  },
  loop:function(c){
    c.pulses('.pth',1300,260);
    c.each('.wf',function(e,i){c.an(e,[{opacity:.15},{opacity:1},{opacity:.15}],{db:900,di:1400,delay:i*220,n:3})});
    c.each('.led',function(e,i){c.an(e,[{fill:'var(--card)'},{fill:'var(--accent)'},{fill:'var(--card)'}],{db:900,di:1800,delay:i*300,n:2,e:'linear'})});
  }};

/* 04 Wireless */
SCENES.wireless={n:4,fig:'RF LINK',tag:'GNU RADIO &#183; WIRESHARK &#183; NS-3 &#183; SIONNA',aria:'Radio tower sending a modulated signal to a software-defined radio',
  svg:function(uid){
    var s='',y,pts='';
    for(var x=262;x<=488;x+=2){var A=26*(.55+.45*Math.sin(x*.045));pts+=(pts?'L':'M')+x+' '+(365-A*Math.sin(x*.4)).toFixed(1)}
    var mast='M180 170L150 400M180 170L210 400M150 400H210';for(y=400;y>190;y-=42){var k=(400-y)/230,l=180-30*(1-k)*1+0,w=30*(y-170)/230;mast+='M'+(180-w).toFixed(1)+' '+y+'L'+(180+w-8).toFixed(1)+' '+(y-42)}
    s+='<g transform="translate(180 160)"><circle class="a rp" r="10" opacity="0"/><circle class="a rp" r="10" opacity="0"/><circle class="a rp" r="10" opacity="0"/></g>';
    s+=P('-140,200,0','<path class="k" d="'+mast+'"/><path class="k" d="M170 160H190"/>');
    s+=P('0,-200,0','<circle class="s" cx="180" cy="160" r="10"/><circle class="af" cx="180" cy="160" r="3"/>');
    s+=P('0,0,0','<path class="a pth" d="M192 156Q400 20 592 300" stroke-dasharray="4 6"/>');
    s+=P('240,40,0','<rect class="s" x="560" y="320" width="120" height="46" rx="4"/><rect class="s" x="680" y="335" width="24" height="16"/><path class="k" d="M600 320V292"/><circle class="s" cx="600" cy="288" r="4"/><circle class="af" cx="574" cy="334" r="3"/><text class="t b" x="620" y="348">SDR</text>');
    var grid='';for(y=330;y<=400;y+=23.3)grid+='M250 '+y+'H500';for(x=300;x<=450;x+=50)grid+='M'+x+' 310V420';
    s+=P('-120,220,0','<rect class="s" x="250" y="310" width="250" height="110" rx="3"/><path class="tick" d="'+grid+'"/><path class="a wave" d="'+pts+'" style="stroke-width:1.8"/>');
    s+=CL(180,432,'TX ANTENNA','middle')+CL(744,272,'SDR &#183; GNU RADIO','end','M650 320L690 280H744')+CL(396,104,'PACKET LINK &#183; NS-3','middle')+CL(375,444,'BASEBAND SIGNAL','middle');
    return frame(uid,4,this.fig,this.tag,this.aria,'',s);
  },
  loop:function(c){
    c.each('.rp',function(e,i){c.an(e,[{transform:'scale(1)',opacity:.8},{transform:'scale(10)',opacity:0}],{db:1700,di:2400,e:'ease-out',delay:i*560,n:2})});
    c.pulses('.pth',1600,420);
    var w=c.q('.wave'),L=w.getTotalLength();w.style.strokeDasharray=L;
    c.an(w,[{strokeDashoffset:L},{strokeDashoffset:0},{strokeDashoffset:-L}],{db:1700,di:4200,e:'linear'});
  }};

/* 05 VLSI */
SCENES.vlsi={n:5,fig:'DIE LAYERS',tag:'VERILOG &#183; YOSYS &#183; OPENSTA &#183; OPENLANE SKY130',aria:'Chip die assembled in layers from code to metal routing, with timing waveforms',
  svg:function(uid){
    var r=rnd(7),s='',i,j,x,cells='',metal='',code='',pads='',wv='';
    for(i=0;i<10;i++){x=300;while(x<496){var w=12+Math.floor(r()*26);if(x+w>498)w=498-x;cells+='<rect class="s" x="'+x+'" y="'+(136+i*21)+'" width="'+(w-2)+'" height="16"/>';x+=w}}
    for(i=0;i<9;i++){var yy=146+i*24;metal+='M296 '+yy+'H'+(330+Math.floor(r()*160))}
    for(i=0;i<8;i++){var xx=310+i*26;metal+='M'+xx+' 128V'+(180+Math.floor(r()*170))}
    for(i=0;i<11;i++){pads+='<rect class="s" x="'+(296+i*19)+'" y="112" width="8" height="8"/><rect class="s" x="'+(296+i*19)+'" y="360" width="8" height="8"/>'}
    for(i=0;i<11;i++){code+='<rect class="'+(i%3===0?'af':'tick')+'" x="64" y="'+(158+i*16)+'" width="'+(i%3===0?18:0)+'" height="6" style="fill:'+(i%3===0?'var(--accent)':'none')+'"/><path class="a" d="M'+(i%3===0?88:64+(i%4)*10)+' '+(161+i*16)+'h'+(40+Math.floor(r()*90))+'" style="stroke:var(--muted);stroke-width:3;opacity:.7"/>'}
    var base=[190,250,310];['M580 190H600V170H630V190H660V170H690V190H720','M580 250H610V230H640V250H680V230H700V250H720','M580 310H625V290H655V310H690V290H720'].forEach(function(d,k){wv+='<path class="a wv" d="'+d.replace(/(\d+)(?=[HV])/,'$1')+'" style="stroke-width:1.8" transform="translate(0 '+(0)+')"/>'});
    s+=P('-200,0,0','<rect class="s" x="50" y="140" width="190" height="200" rx="3"/>'+code+'<text class="t b" x="64" y="154">module top</text>');
    s+=P('0,110,0','<rect class="s" x="290" y="120" width="220" height="240" rx="3"/>'+pads);
    s+=P('0,-130,0',cells);
    s+=P('0,-250,0','<path class="a" d="'+metal+'"/>');
    s+=P('200,0,0','<rect class="s" x="560" y="140" width="190" height="200" rx="3"/>'+wv);
    s+='<path class="a" d="M240 240H280M272 234l8 6-8 6M510 240H550M542 234l8 6-8 6"/>';
    s+='<rect class="sweep" x="290" y="120" width="30" height="240" style="fill:var(--accent);opacity:.18"/>';
    s+=CL(145,118,'RTL &#183; VERILOG','middle')+CL(400,98,'SYNTHESIS &#183; YOSYS','middle')+CL(400,392,'SKY130 &#183; OPENLANE','middle')+CL(655,124,'TIMING &#183; OPENSTA','middle');
    return frame(uid,5,this.fig,this.tag,this.aria,'',s);
  },
  loop:function(c){
    c.an(c.q('.sweep'),[{transform:'translateX(0)',opacity:0},{opacity:.25,offset:.2},{transform:'translateX(190px)',opacity:0}],{db:1500,di:2600,n:2,e:'ease-in-out'});
    c.each('.wv',function(w,i){var L=w.getTotalLength();w.style.strokeDasharray=L;c.an(w,[{strokeDashoffset:L},{strokeDashoffset:0}],{db:1200,di:1200,once:true,delay:i*250,e:'linear'})});
  }};

/* 06 CAD */
SCENES.cad={n:6,fig:'PARAMETRIC PART',tag:'FREECAD &#183; CALCULIX FEM &#183; KICAD &#183; BLENDER',aria:'Isometric block modelled, meshed and stress analysed',
  svg:function(uid){
    var A=[400,150],B=[520,205],C=[400,260],D=[280,205],s='',i,mesh='',lerp=function(p,q,t){return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]};
    for(i=1;i<6;i++){var t=i/6,a=lerp(A,D,t),b=lerp(B,C,t),c2=lerp(A,B,t),d=lerp(D,C,t);mesh+='M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1]+'M'+c2[0]+' '+c2[1]+'L'+d[0]+' '+d[1]}
    var R=[[400,260],[520,205],[520,305],[400,360]];
    for(i=1;i<5;i++){var t2=i/5,a2=lerp(R[0],R[1],t2),b2=lerp(R[3],R[2],t2);mesh+='M'+a2[0]+' '+a2[1]+'L'+b2[0]+' '+b2[1];var a3=lerp(R[0],R[3],t2),b3=lerp(R[1],R[2],t2);mesh+='M'+a3[0]+' '+a3[1]+'L'+b3[0]+' '+b3[1]}
    var defs='<linearGradient id="st'+uid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".1"/><stop offset=".55" stop-color="var(--accent)" stop-opacity=".5"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".95"/></linearGradient>';
    s+=P('-150,50,0','<polygon class="s" style="fill:var(--bg)" points="280,205 400,260 400,360 280,305"/>');
    s+=P('150,50,0','<polygon class="s" points="400,260 520,205 520,305 400,360"/>');
    s+=P('0,-160,0','<polygon class="s" points="400,150 520,205 400,260 280,205"/>');
    s+=P('0,-230,0','<ellipse class="s" style="fill:var(--bg)" cx="400" cy="205" rx="34" ry="19"/><path class="a" d="M366 205V225A34 19 0 0 0 434 225V205"/>');
    s+='<path class="a late" d="'+mesh+'" style="stroke-width:.9" opacity="0"/>';
    s+='<polygon class="late stress" points="400,260 520,205 520,305 400,360" fill="url(#st'+uid+')" opacity="0"/>';
    s+=P('0,0,0','<path class="k" d="M262 205V305M256 205H268M256 305H268"/><text class="t b" x="250" y="260" text-anchor="end">H</text><path class="k" d="M286 322L394 376M283 316L289 328M391 370L397 382"/><text class="t b" x="318" y="364" text-anchor="end">W</text>');
    s+=CL(740,102,'PARAMETRIC MODEL &#183; FREECAD','end','M424 168L560 110H744')+CL(740,182,'FEA MESH &#183; CALCULIX','end','M470 190L600 190H744')+CL(740,352,'STRESS FIELD','end','M500 330L600 360H744');
    return frame(uid,6,this.fig,this.tag,this.aria,defs,s);
  },
  loop:function(c){
    c.an(c.q('path.late'),[{opacity:0},{opacity:.9}],{db:700,di:1400,once:true});
    c.an(c.q('.stress'),[{opacity:0},{opacity:1}],{db:800,di:1600,once:true,delay:500});
    if(c.idle)c.an(c.q('.stress'),[{opacity:1},{opacity:.55},{opacity:1}],{di:3600,delay:2200});
  }};

/* 07 AI */
SCENES.ai={n:7,fig:'VISION PIPELINE',tag:'OPENCV &#183; PYTORCH &#183; YOLO &#183; GRADIO',aria:'Camera frame with detected objects feeding a neural network',
  svg:function(uid){
    var s='',L=[[4,480],[5,560],[5,640],[3,720]],nodes=[],i,j,k;
    L.forEach(function(l,li){var arr=[];for(i=0;i<l[0];i++)arr.push([l[1],240+(i-(l[0]-1)/2)*54]);nodes.push(arr)});
    var conn='';for(i=0;i<nodes.length-1;i++)nodes[i].forEach(function(a){nodes[i+1].forEach(function(b){conn+='M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1]})});
    s+=P('-240,0,0','<rect class="s" x="80" y="120" width="300" height="220" rx="3"/><path class="tick" d="M80 300H380"/><circle class="s" cx="170" cy="235" r="10"/><rect class="s" x="158" y="247" width="24" height="53" rx="4"/><rect class="s" x="262" y="262" width="70" height="38" rx="4"/><circle class="s" cx="276" cy="300" r="8"/><circle class="s" cx="318" cy="300" r="8"/><circle class="a" cx="340" cy="150" r="14"/>');
    s+='<g class="bx" opacity="0"><rect class="a" x="146" y="218" width="48" height="90" style="stroke-width:2"/><text class="t b" x="146" y="212">PERSON 0.97</text></g>';
    s+='<g class="bx" opacity="0"><rect class="a" x="252" y="250" width="90" height="62" style="stroke-width:2"/><text class="t b" x="252" y="244">VEHICLE 0.94</text></g>';
    s+='<rect class="scanl" x="80" y="120" width="3" height="220" style="fill:var(--accent)" opacity="0"/>';
    s+=P('0,0,0','<path class="a" d="'+conn+'" style="stroke-width:.7;opacity:.6"/>');
    nodes.forEach(function(arr,li){s+=P((120+li*40)+',0,0',arr.map(function(n){return '<circle class="s nd" cx="'+n[0]+'" cy="'+n[1]+'" r="9"/>'}).join(''))});
    s+='<path class="a" d="M388 240H460M452 234l8 6-8 6"/>';
    s+=CL(230,372,'INPUT FRAME &#183; OPENCV','middle')+CL(600,372,'DETECTOR &#183; YOLO','middle')+CL(600,112,'PYTORCH MODEL','middle');
    return frame(uid,7,this.fig,this.tag,this.aria,'',s);
  },
  loop:function(c){
    c.an(c.q('.scanl'),[{transform:'translateX(0)',opacity:1},{transform:'translateX(297px)',opacity:1},{transform:'translateX(297px)',opacity:0}],{db:1100,di:2400,e:'linear'});
    c.each('.bx',function(e,i){c.an(e,[{opacity:0,transform:'scale(1.15)'},{opacity:1,transform:'scale(1)'}],{db:450,di:450,once:true,delay:700+i*350,e:'ease-out'});e.style.transformBox='fill-box';e.style.transformOrigin='center'});
    c.each('.nd',function(e,i){c.an(e,[{fill:'var(--card)'},{fill:'var(--accent)'},{fill:'var(--card)'}],{db:700,di:2400,delay:(i%5)*90+Math.floor(i/5)*160,n:2,e:'linear'})});
  }};

/* 08 Enterprise */
SCENES.enterprise={n:8,fig:'BUSINESS SYSTEM',tag:'SAP &#183; ERP WORKFLOWS &#183; INTEGRATION',aria:'Finance, procurement, inventory and sales modules connected through an ERP hub',
  svg:function(uid){
    var M=[[120,110,'FINANCE','-180,-120'],[510,110,'SALES','180,-120'],[120,290,'INVENTORY','-180,120'],[510,290,'PROCUREMENT','180,120']],s='';
    M.forEach(function(m){s+='<path class="a pth" d="M400 240L'+(m[0]+85)+' '+(m[1]+40)+'" stroke-dasharray="3 5"/>'});
    M.forEach(function(m,i){
      var bars='';[.5,.8,.35,.65].forEach(function(h,k){bars+='<rect class="af bar" x="'+(m[0]+104+k*14)+'" y="'+(m[1]+66-h*40)+'" width="9" height="'+(h*40)+'" style="opacity:.8;transform-box:fill-box;transform-origin:bottom"/>'});
      s+=P(m[3]+',0','<rect class="s" x="'+m[0]+'" y="'+m[1]+'" width="170" height="80" rx="3"/><text class="t b" x="'+(m[0]+14)+'" y="'+(m[1]+26)+'">'+m[2]+'</text><path class="tick" d="M'+(m[0]+14)+' '+(m[1]+40)+'h74M'+(m[0]+14)+' '+(m[1]+52)+'h54M'+(m[0]+14)+' '+(m[1]+64)+'h64" style="stroke:var(--muted)"/>'+bars);
    });
    s+=P('0,0,0','<circle class="a ring spin" cx="400" cy="240" r="58" stroke-dasharray="3 7"/><circle class="s" cx="400" cy="240" r="42"/><text class="t b" x="400" y="244" text-anchor="middle">ERP</text>');
    s+=CL(400,444,'SAP &#183; WORKFLOW &#183; INTEGRATION','middle')+CL(400,92,'ONE SOURCE OF TRUTH','middle');
    return frame(uid,8,this.fig,this.tag,this.aria,'',s);
  },
  loop:function(c){
    c.pulses('.pth',1300,240);
    c.an(c.q('.ring'),[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{db:3000,di:14000,e:'linear',always:true});
    c.each('.bar',function(e,i){c.an(e,[{transform:'scaleY(.2)'},{transform:'scaleY(1)'},{transform:'scaleY(.5)'}],{db:1400,di:3600,delay:i*90,e:'ease-in-out'})});
  }};

function playScene(key,svg,mode){
  var sc=SCENES[key],idle=mode==='idle',t0=idle?0:1500,parts=[].slice.call(svg.querySelectorAll('.part'));
  if(!idle){
    var step=Math.min(110,1050/Math.max(parts.length,1));
    parts.forEach(function(p,i){
      var f=p.getAttribute('data-from').split(',');
      p.animate([{transform:'translate('+f[0]+'px,'+f[1]+'px) rotate('+(f[2]||0)+'deg)',opacity:0},{transform:'none',opacity:1}],{duration:900,delay:100+i*step,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
    });
  }
  var c={svg:svg,idle:idle,t0:t0,
    q:function(s){return svg.querySelector(s)},
    each:function(s,fn){[].forEach.call(svg.querySelectorAll(s),fn)},
    an:function(el,kf,o){
      o=o||{};
      var dur=o.d||(idle?(o.di||o.db||4000):(o.db||o.di||1700));
      var it=(idle||o.always)&&!o.once?Infinity:(o.n||1);
      return el.animate(kf,{duration:dur,delay:(o.delay!==undefined?o.delay:0)+(o.always?0:t0),easing:o.e||'ease-in-out',fill:'both',iterations:it});
    },
    pulses:function(sel,dur,gap){
      [].forEach.call(svg.querySelectorAll(sel),function(p,i){
        var len=p.getTotalLength(),kf=[],k,N=24;
        for(k=0;k<=N;k++){var pt=p.getPointAtLength(len*k/N),f=k/N;kf.push({transform:'translate('+pt.x.toFixed(1)+'px,'+pt.y.toFixed(1)+'px)',opacity:(f<.06||f>.94)?0:1,offset:f})}
        var ci=document.createElementNS(SVGNS,'circle');ci.setAttribute('class','af');ci.setAttribute('r','3.2');ci.setAttribute('opacity','0');
        p.parentNode.appendChild(ci);
        ci.animate(kf,{duration:dur||1400,delay:t0+i*(gap||300),iterations:idle?Infinity:2,easing:'linear',fill:'both'});
      });
    }};
  sc.loop(c);
  [].forEach.call(svg.querySelectorAll('.lbl'),function(l,i){
    l.animate([{opacity:0},{opacity:1}],{duration:500,delay:(idle?200:t0+200)+i*140,fill:'both'});
  });
}
function showLabelsStatic(svg){[].forEach.call(svg.querySelectorAll('.lbl'),function(l){l.setAttribute('opacity',1)});[].forEach.call(svg.querySelectorAll('.late,.bx'),function(l){l.setAttribute('opacity',1)})}

/* ===== Multi-page router, dropdown menus, domain / internship / person pages ===== */
(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var secs=[].slice.call(document.querySelectorAll('main>section'));
  var nav=document.getElementById('nav');
  var KEYS=Object.keys(DOMAIN_DATA);
  var VIEWS={home:['home','overview'],overview:['home','overview'],about:['about'],people:['about'],'about-vision':['about'],'about-mission':['about'],domains:['domains'],projects:['projects'],lab:['lab'],internships:['internships'],faq:['faq'],contact:['contact']};

  var TOOLS={
    uav:['PX4','ArduPilot','QGroundControl','FreeCAD','Gazebo SITL'],
    robotics:['ROS 2','URDF','Gazebo','SLAM','Nav2','MoveIt 2','OpenCV'],
    embedded:['Wokwi','PlatformIO','RTOS','MQTT'],
    wireless:['GNU Radio','Wireshark','ns-3','Sionna'],
    vlsi:['Verilog','cocotb','Yosys','OpenSTA','OpenLane sky130'],
    cad:['FreeCAD','CalculiX FEM','KiCad','Blender'],
    ai:['OpenCV','PyTorch','YOLO','Gradio','Hugging Face Spaces'],
    enterprise:['SAP','ERP workflows','Business-systems integration']
  };
  var FLOW={
    uav:[['Build','Airframe modelled in FreeCAD'],['Configure','Flight stack set up in PX4 and ArduPilot'],['Simulate','Missions rehearsed in Gazebo SITL'],['Fly','Mission planned and flown from QGroundControl']],
    robotics:[['Model','Links and joints described in URDF'],['Simulate','Physics and sensors tested in Gazebo'],['Map','SLAM builds a map from lidar and odometry'],['Navigate','Nav2 plans paths and drives the base'],['Manipulate','MoveIt 2 plans the arm motion']],
    embedded:[['Prototype','Circuits tried out in Wokwi'],['Write firmware','Projects built with PlatformIO'],['Schedule','Tasks managed by an RTOS'],['Connect','Devices report over MQTT']],
    wireless:[['Capture','Signals received with an SDR and GNU Radio'],['Analyse','Traffic inspected in Wireshark'],['Simulate','Networks modelled in ns-3'],['Model','Link behaviour studied with Sionna']],
    vlsi:[['Describe','Hardware written in Verilog'],['Verify','Tested with cocotb'],['Synthesise','Mapped to gates with Yosys'],['Check timing','Signed off with OpenSTA'],['Lay out','Taken to GDSII with OpenLane sky130']],
    cad:[['Model','Parametric parts in FreeCAD'],['Analyse','Stress checked with CalculiX FEM'],['Wire','Boards designed in KiCad'],['Present','Renders made in Blender']],
    ai:[['See','Images handled with OpenCV'],['Train','Models trained in PyTorch'],['Detect','Objects found with YOLO'],['Deploy','Demos shipped on Gradio and Hugging Face Spaces']],
    enterprise:[['Learn','SAP fundamentals'],['Map','ERP workflows laid out end to end'],['Connect','Business systems integrated']]
  };
  var PEOPLE=[
    {slug:'hemanth',name:'K. Hemanth',role:'Founder and Proprietor',domain:'uav',img:'/assets/people/hemanth.jpeg',li:'https://www.linkedin.com/in/hemanth-katumala-2b0b77262/',ig:'https://www.instagram.com/lonely_hemu'},
    {slug:'reshma',name:'Ommi Reshma',role:'Co-Founder',domain:'robotics',img:'/assets/people/reshma.jpeg',li:'https://www.linkedin.com/in/ommi-reshma-2246a5300/'},
    {slug:'manohar',name:'P. Manohar',role:'Co-Founder',domain:'embedded',img:'/assets/people/manohar.jpeg',li:'https://www.linkedin.com/in/manohara-reddy-penumallu-8915aa457/'},
    {slug:'karthik',name:'S. Karthik',role:'Co-Founder',domain:'ai',img:'/assets/people/karthik.jpeg',li:'https://www.linkedin.com/in/s-karthik-23181a363/'},
    {slug:'syam',name:'K. Syam',role:'Co-Founder',domain:'cad',img:'/assets/people/syam.jpeg',li:'#'}
  ];
  var BADGE={uav:'UAV',robotics:'Robotics',embedded:'Embedded Systems',ai:'Computer Vision',cad:'CAD'};
  function personFor(key){return PEOPLE.filter(function(p){return p.domain===key})[0]}
  function internName(k){return DOMAIN_DATA[k].internTitle.replace(/^Join\s+/,'')}
  function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
  function prog(k){return (DOMAIN_DATA[k].internDesc.match(/\(([^)]+)\)/)||[])[1]}
  function pad(n){return (n<10?'0':'')+n}
  /* Social icons. A link of '#' is a placeholder: the icon shows but does not navigate until a real URL is set in PEOPLE. */
  var SOCIAL_SVG={li:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',gh:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>'},SOCIAL_NAME={li:'LinkedIn',gh:'GitHub',ig:'Instagram'};
  function socials(p){
    var out='';['li','gh','ig'].forEach(function(k){if(p[k])out+='<a class="soc" href="'+p[k]+'"'+(p[k]==='#'?' data-pending="1"':' target="_blank" rel="noopener"')+' aria-label="'+p.name+' on '+SOCIAL_NAME[k]+'">'+SOCIAL_SVG[k]+'</a>'});
    return out?'<div class="soc-row">'+out+'</div>':'';
  }

  /* ---------- Dropdown menus ---------- */
  function makeDD(href,items){
    var a=nav.querySelector(':scope>a[href="'+href+'"]');if(!a)return;
    var w=document.createElement('div');w.className='dd';
    a.replaceWith(w);w.appendChild(a);
    var t=document.createElement('button');t.type='button';t.className='ddt';t.setAttribute('aria-label','Show pages under '+a.textContent);t.setAttribute('aria-expanded','false');t.innerHTML='+';
    t.onclick=function(){var o=w.classList.toggle('open');t.setAttribute('aria-expanded',o);t.innerHTML=o?'&minus;':'+'};
    w.appendChild(t);
    var p=document.createElement('div');p.className='ddp';
    p.innerHTML='<div class="ddp-in">'+items.map(function(it){return '<a href="'+it.h+'"'+(it.go?' data-go="'+it.go+'"':'')+'>'+(it.n?'<span>'+it.n+'</span>':'')+it.l+'</a>'}).join('')+'</div>';
    w.appendChild(p);
    p.addEventListener('click',function(){w.classList.add('closed')});
    w.addEventListener('mouseleave',function(){w.classList.remove('closed')});
  }
  makeDD('#domains',KEYS.map(function(k,i){return {h:'#domain-'+k,l:DOMAIN_DATA[k].title,n:pad(i+1),go:k}}));
  makeDD('#internships',KEYS.map(function(k,i){return {h:'#internship-'+k,l:internName(k).replace(/ Internship$| Track$/,''),n:pad(i+1)}}));
  var topLinks=[].slice.call(nav.querySelectorAll(':scope>a,:scope>.dd>a'));

  /* ---------- Shared builders ---------- */
  function artFor(key,target,uid,mode){
    target.innerHTML=SCENES[key].svg(uid);
    var svg=target.firstChild;
    if(reduce||mode==='static')showLabelsStatic(svg);else playScene(key,svg,mode||'idle');
  }
  function chipsFor(key){return (TOOLS[key]||[]).map(function(t){return '<span>'+t+'</span>'}).join('')}
  function flowFor(key,title){
    var f=FLOW[key];if(!f)return '';
    return '<div class="dp-pipe"><small>'+title+'</small><ol class="dp-steps" style="--n:'+f.length+'">'+f.map(function(p){return '<li><b>'+p[0]+'</b><span>'+p[1]+'</span></li>'}).join('')+'</ol></div>';
  }
  function offers(key){
    var d=DOMAIN_DATA[key],t=TOOLS[key],pr=prog(key),ent=key==='enterprise',who=personFor(key),o=[];
    if(ent)o.push(['Guided learning track','Structured learning across SAP, ERP workflows and business-systems integration, alongside our seven engineering internships.']);
    else{
      var parts=pr?pr.split(/\s+to\s+/):[];
      o.push(['A 96-day guided programme','Hands-on engineering'+(parts.length===2?' from '+parts[0]+' to '+parts[1]:'')+', built around '+t.slice(0,3).join(', ')+' and more.']);
      o.push(['A real build to finish','Every programme ends in a capstone that you present on Demo Day.']);
      o.push(['Free, open-source toolkit',t.join(', ')+'. Everything you need to follow along is open source.']);
    }
    o.push(['Mentors from the team',who?'Learn alongside '+who.name+', '+who.role+', who works in '+d.title+'.':'Guidance from the Reaperotics team as you work through the domain.']);
    o.push(['Live projects','Join the team as our first '+d.title+' projects take shape.']);
    return o;
  }

  /* ---------- Domain page ---------- */
  var PSTEPS=['Understand','Scope','Design','Build','Test','Deliver'];
  var HOWWE=[['Simulation first','Ideas are tested on screen before hardware or spend.'],['Milestone reviews','You see progress and approve each stage.'],['Open formats','Files you can open and edit without us.'],['Clear documentation','So anyone can maintain what we hand over.']];
  function renderDomain(key){
    var d=DOMAIN_DATA[key],S=SVC[key],i=KEYS.indexOf(key),n=KEYS.length,pK=KEYS[(i+n-1)%n],nK=KEYS[(i+1)%n];
    var focus=d.overview.replace(/\.$/,'').replace(/,\s*and\s+/,', ').split(/,\s*/).map(cap);
    var tools=(TOOLS[key]||[]).join(', ');
    var client=[['Solutions we build',S.solutions],['What you receive',S.deliver.join('; ')+'.'],['Practical value',S.value],[key==='enterprise'?'Tools we work with':'Toolchain with no licence fees',key==='enterprise'?tools+'.':tools+'. Open-source tools, so there is nothing extra for you to buy.']];
    var learn=offers(key);
    document.getElementById('dpBody').innerHTML=
      '<div class="dp-head"><div>'+
        '<p class="eyebrow">'+d.num.replace('/','&nbsp;/&nbsp;')+'</p><h2>'+d.title+'</h2><p class="intro">'+d.overview+'</p>'+
        '<div class="dp-actions"><button class="btn-solid" type="button" data-request="'+key+'">Request for Service <b>&rarr;</b></button>'+
        '<a class="btn-outline" href="/internship-'+key+'/">Internship programme <b>&rarr;</b></a></div>'+
      '</div><div class="dp-art" id="dpArt"></div></div>'+
      '<div class="dp-sec"><small>What Reaperotics provides</small>'+
        '<div class="dp-offers">'+client.map(function(o,k){return '<div class="dp-offer" style="--d:'+k+'"><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div>'+
        '<p class="dp-sub">Learning and programmes</p>'+
        '<div class="dp-offers'+(learn.length===5?' n5':'')+'">'+learn.map(function(o,k){return '<div class="dp-offer" style="--d:'+k+'"><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div></div>'+
      '<div class="dp-sec"><small>Services we offer</small><div class="dp-offers">'+S.services.map(function(o,k){return '<div class="dp-offer" style="--d:'+k+'"><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div></div>'+
      '<div class="dp-sec"><small>How we deliver</small><div class="dp-split">'+
        '<div class="dp-block"><small>What you receive</small><ul class="dp-focus">'+S.deliver.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul></div>'+
        '<div class="dp-block" style="--d:1"><small>How we work with you</small><ul class="dp-rules">'+HOWWE.map(function(r){return '<li><b>'+r[0]+'</b>'+r[1]+'</li>'}).join('')+'</ul></div>'+
      '</div></div>'+
      '<div class="dp-pipe"><small>Our working process: from requirement to delivery</small><ol class="dp-steps six">'+S.steps.map(function(t,k){return '<li><em>0'+(k+1)+'</em><b>'+PSTEPS[k]+'</b><span>'+t+'</span></li>'}).join('')+'</ol></div>'+
      '<div class="dp-grid">'+
        '<div class="dp-block" style="--d:0"><small>What we work on</small><ul class="dp-focus">'+focus.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul></div>'+
        '<div class="dp-block" style="--d:1"><small>Toolchain</small><div class="dp-chips">'+chipsFor(key)+'</div></div>'+
        '<div class="dp-block" style="--d:2"><small>Projects</small><p>'+d.projects+'</p><div class="dp-status"><i></i>In progress</div></div>'+
      '</div>'+flowFor(key,'How the learning programme flows')+
      '<div class="internship-panel dp-intern"><div class="internship-copy"><span class="internship-kicker">Have a requirement?</span><h3>Tell us what you need in '+d.title+'</h3><p>Describe your requirements and we will reply with the next steps.</p></div>'+
      '<div class="internship-actions"><button class="btn-solid" type="button" data-request="'+key+'">Request for Service <b>&rarr;</b></button></div></div>'+
      '<div class="dp-nav" aria-label="Other domains"><a href="/domain-'+pK+'/" data-go="'+pK+'"><span>&larr; Previous</span><strong>'+DOMAIN_DATA[pK].title+'</strong></a><a href="/domain-'+nK+'/" data-go="'+nK+'"><span>Next &rarr;</span><strong>'+DOMAIN_DATA[nK].title+'</strong></a></div>';
    artFor(key,document.getElementById('dpArt'),'pg');
  }

  /* ---------- Internship page ---------- */
  function renderIntern(key){
    var d=DOMAIN_DATA[key],i=KEYS.indexOf(key),n=KEYS.length,pK=KEYS[(i+n-1)%n],nK=KEYS[(i+1)%n],ent=key==='enterprise',pr=prog(key);
    document.getElementById('ipBody').innerHTML=
      '<div class="dp-head"><div>'+
        '<p class="eyebrow">05&nbsp;/&nbsp;internships&nbsp;/&nbsp;'+pad(i+1)+'</p><h2>'+internName(key)+'</h2><p class="intro">'+d.internDesc+'</p>'+
        '<div class="dp-actions"><button class="btn-solid" type="button" data-join="'+d.formValue+'">Register now <b>&rarr;</b></button>'+
        '<a class="btn-outline" href="/domain-'+key+'/" data-go="'+key+'">Explore the domain <b>&rarr;</b></a></div>'+
      '</div><div class="dp-art" id="ipArt"></div></div>'+
      '<div class="dp-facts"><div><small>Length</small><b>'+(ent?'Alongside the seven engineering internships':'96 days, hands on')+'</b></div>'+
        '<div><small>Path</small><b>'+(pr||'Guided learning')+'</b></div>'+
        '<div><small>Finale</small><b>'+(ent?'Practice across business workflows':'Capstone shown on Demo Day')+'</b></div>'+
        '<div><small>Toolkit</small><b>'+(ent?'SAP and ERP tools':'Free and open source')+'</b></div></div>'+
      '<div class="dp-sec"><small>Toolchain</small><div class="dp-chips">'+chipsFor(key)+'</div></div>'+
      flowFor(key,'How the programme flows')+
      '<div class="internship-panel dp-intern"><div class="internship-copy"><span class="internship-kicker">Next batch</span><h3>Ready to start?</h3><p>Register for '+internName(key)+' and tell us a little about your interests and experience. The team will guide you from there.</p></div>'+
      '<div class="internship-actions"><button class="btn-solid" type="button" data-join="'+d.formValue+'">Register now <b>&rarr;</b></button><a class="btn-outline" href="/internships/">All internships <b>&rarr;</b></a></div></div>'+
      '<div class="dp-nav" aria-label="Other internships"><a href="/internship-'+pK+'/"><span>&larr; Previous</span><strong>'+internName(pK)+'</strong></a><a href="/internship-'+nK+'/"><span>Next &rarr;</span><strong>'+internName(nK)+'</strong></a></div>';
    artFor(key,document.getElementById('ipArt'),'ip','static');
  }

  /* ---------- Person page ---------- */
  function fbImg(img){
    var d=document.createElement('div');d.className='photo-fallback';
    d.textContent=(img.alt||'').split(/\s+/).map(function(w){return w.replace(/[^A-Za-z]/g,'').charAt(0)}).join('').slice(0,2);
    d.setAttribute('role','img');d.setAttribute('aria-label',img.alt);img.replaceWith(d);
  }
  function renderPerson(slug){
    var i=0;PEOPLE.forEach(function(p,k){if(p.slug===slug)i=k});
    var p=PEOPLE[i],n=PEOPLE.length,pr=PEOPLE[(i+n-1)%n],nx=PEOPLE[(i+1)%n],d=DOMAIN_DATA[p.domain];
    document.getElementById('ppBody').innerHTML=
      '<div class="pp-head"><div class="pp-photo"><img src="'+p.img+'" alt="'+p.name+'"><span class="person-badge">'+BADGE[p.domain]+'</span></div><div>'+
        '<p class="eyebrow">people&nbsp;/&nbsp;'+pad(i+1)+'</p><h2>'+p.name+'</h2><p class="pp-role">'+p.role+'</p>'+
        '<div class="pp-domain"><small>Works in</small><h3>'+d.title+'</h3><p>'+d.overview+'</p></div>'+
        socials(p)+'<div class="dp-actions"><a class="btn-solid" href="/domain-'+p.domain+'/" data-go="'+p.domain+'">Explore '+d.title+' <b>&rarr;</b></a>'+
        '<button class="btn-outline" type="button" id="ppContact">Contact the team <b>&rarr;</b></button></div>'+
        '<p class="pp-note">A longer profile for '+p.name+' will appear here.</p></div></div>'+
      '<div class="dp-nav" aria-label="Other team members"><a href="/person-'+pr.slug+'/"><span>&larr; Previous</span><strong>'+pr.name+'</strong></a><a href="/person-'+nx.slug+'/"><span>Next &rarr;</span><strong>'+nx.name+'</strong></a></div>';
    [].forEach.call(document.querySelectorAll('#ppBody [data-pending]'),function(a){a.addEventListener('click',function(e){e.preventDefault()})});
    var img=document.querySelector('#ppBody .pp-photo img');
    img.addEventListener('error',function(){fbImg(img)});
    document.getElementById('ppContact').onclick=function(){document.getElementById('openContactPopup').click()};
  }

  /* ---------- Router ---------- */
  var cur='',rio=null;
  if('IntersectionObserver' in window){
    rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}})},{threshold:.08});
  }
  function routeKey(){var h=location.hash.slice(1),p=location.pathname.replace(/^\/+|\/+$/g,'');return h||p||'home'}
  function routePath(k){return k==='home'?'/':'/'+k+'/'}
  function navigate(k){if(routeKey()!==k||location.hash){history.pushState(null,'',routePath(k));}show();window.dispatchEvent(new Event('reaper-route'));}
  function syncRoute(){var k=routeKey();if(location.hash&&(["home","overview","about","people","about-vision","about-mission","domains","projects","lab","internships","faq","contact","domain-uav","domain-robotics","domain-embedded","domain-wireless","domain-vlsi","domain-cad","domain-ai","domain-enterprise","internship-uav","internship-robotics","internship-embedded","internship-wireless","internship-vlsi","internship-cad","internship-ai","internship-enterprise","person-hemanth","person-reshma","person-manohar","person-karthik","person-syam"]).indexOf(k)>=0)history.replaceState(null,'',routePath(k));show();window.dispatchEvent(new Event('reaper-route'));}
  document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download')||a.hasAttribute('data-go'))return;var u=new URL(a.href,location.href),k=u.hash.slice(1)||u.pathname.replace(/^\/+|\/+$/g,'')||'home';if(u.origin===location.origin&&(["home","overview","about","people","about-vision","about-mission","domains","projects","lab","internships","faq","contact","domain-uav","domain-robotics","domain-embedded","domain-wireless","domain-vlsi","domain-cad","domain-ai","domain-enterprise","internship-uav","internship-robotics","internship-embedded","internship-wireless","internship-vlsi","internship-cad","internship-ai","internship-enterprise","person-hemanth","person-reshma","person-manohar","person-karthik","person-syam"]).indexOf(k)>=0&&(!u.hash||a.getAttribute('href').startsWith('#'))){e.preventDefault();navigate(k);}});
  function show(force){
    var h=routeKey(),ids,navKey,kind=null,arg=null;
    if(h.indexOf('domain-')===0&&DOMAIN_DATA[h.slice(7)]){kind='domain';arg=h.slice(7);ids=['domainPage'];navKey='domains'}
    else if(h.indexOf('internship-')===0&&DOMAIN_DATA[h.slice(11)]){kind='intern';arg=h.slice(11);ids=['internPage'];navKey='internships'}
    else if(h.indexOf('person-')===0&&PEOPLE.some(function(p){return p.slug===h.slice(7)})){kind='person';arg=h.slice(7);ids=['personPage'];navKey='about'}
    else if(VIEWS[h]){ids=VIEWS[h];navKey=(h==='overview')?'home':(h.indexOf('about-')===0||h==='people'?'about':h)}
    else{h='home';ids=VIEWS.home;navKey='home'}
    if(h===cur&&!force)return;
    cur=h;
    secs.forEach(function(s){s.hidden=ids.indexOf(s.id)<0});
    if(kind==='domain')renderDomain(arg);else if(kind==='intern')renderIntern(arg);else if(kind==='person')renderPerson(arg);
    topLinks.forEach(function(a){a.classList.toggle('on',a.pathname===routePath(navKey))});
    if(h==='overview')document.getElementById('overview').scrollIntoView({behavior:'instant'});
    else if(h==='about-vision')document.querySelector('#about .vision-panel').scrollIntoView({behavior:'instant'});
    else if(h==='about-mission')document.querySelector('#about .mission-list').scrollIntoView({behavior:'instant'});
    else window.scrollTo({top:0,behavior:'instant'});
    secs.forEach(function(s){
      if(s.hidden)return;
      if(s.id!=='home'&&s.id!=='overview'&&!reduce){s.classList.remove('page-enter');void s.offsetWidth;s.classList.add('page-enter')}
      [].forEach.call(s.querySelectorAll('.reveal'),function(r){r.classList.remove('in');if(rio)rio.observe(r);else r.classList.add('in')});
    });
    window.dispatchEvent(new Event('resize'));
  }
  addEventListener('hashchange',syncRoute);addEventListener('popstate',syncRoute);

  /* ---------- Domain transition ---------- */
  var tr=document.getElementById('tr'),trStage=document.getElementById('trStage'),trTitle=document.getElementById('trTitle'),
      trSub=document.getElementById('trSub'),trKicker=document.getElementById('trKicker'),trBar=document.getElementById('trBar'),trSkip=document.getElementById('trSkip');
  var busy=false,timer=null,pending=null;
  function openDomain(key){
    if(busy||!DOMAIN_DATA[key])return;
    if(reduce){navigate('domain-'+key);return}
    busy=true;
    var d=DOMAIN_DATA[key],total=3300;
    trKicker.textContent='Reaperotics  /  Domain '+d.num.slice(0,2);
    trTitle.textContent=d.title;trSub.textContent=d.overview;
    trStage.innerHTML=SCENES[key].svg('tr');
    tr.hidden=false;void tr.offsetWidth;tr.classList.add('on');
    document.body.style.overflow='hidden';
    trSkip.focus({preventScroll:true});
    playScene(key,trStage.firstChild,'build');
    trTitle.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:700,delay:total-1400,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
    trSub.animate([{opacity:0},{opacity:1}],{duration:600,delay:total-1150,fill:'both'});
    trBar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:total,easing:'linear',fill:'both'});
    pending=key;
    timer=setTimeout(finish,total);
  }
  function finish(){
    if(!pending)return;
    clearTimeout(timer);
    var key=pending;pending=null;
    navigate('domain-'+key);
    tr.classList.remove('on');
    document.body.style.overflow='';
    setTimeout(function(){tr.hidden=true;trStage.innerHTML='';busy=false;
      var h=document.querySelector('#dpBody h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}},380);
  }
  trSkip.addEventListener('click',finish);
  document.addEventListener('keydown',function(e){if(pending&&(e.key==='Escape'||e.key==='Enter'))finish()});

  document.querySelectorAll('.domain-card').forEach(function(card){
    card.addEventListener('click',function(){openDomain(card.getAttribute('data-domain'))});
    card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openDomain(card.getAttribute('data-domain'))}});
  });
  document.addEventListener('click',function(e){
    var g=e.target.closest('[data-go]');if(g){e.preventDefault();openDomain(g.getAttribute('data-go'));return}
    var j=e.target.closest('[data-join]');if(j){openRegPopup(j.getAttribute('data-join'))}
  });

  /* People cards on the People page open the person's page */
  document.querySelectorAll('.person-card').forEach(function(card,i){
    card.style.cursor='pointer';card.setAttribute('tabindex','0');card.setAttribute('role','link');
    var go=function(){navigate('person-'+PEOPLE[i].slug)};
    card.querySelector('.person-info').insertAdjacentHTML('beforeend',socials(PEOPLE[i]));
    card.addEventListener('click',function(e){if(e.target.closest('.soc')){if(e.target.closest('[data-pending]'))e.preventDefault();return}go()});
    card.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.target.closest('.soc')){go()}});
  });
  /* Internship panel on the Internships page links to the individual programmes */
  (function(){
    var panel=document.querySelector('#internships .internship-panel');
    if(!panel)return;
    var list=document.createElement('div');list.className='dp-sec';
    list.innerHTML='<small>Choose a programme</small><div class="dp-offers">'+KEYS.map(function(k,i){return '<a class="dp-offer" href="/internship-'+k+'/" style="--d:'+i+'"><h4>'+internName(k)+'</h4><p>'+DOMAIN_DATA[k].overview+'</p></a>'}).join('')+'</div>';
    panel.insertAdjacentElement('afterend',list);
  })();

  /* Portraits that are not available fall back to initials */
  document.querySelectorAll('.person-photo img').forEach(function(img){
    img.addEventListener('error',function(){fbImg(img)});
    if(img.complete&&img.naturalWidth===0&&img.getAttribute('src'))fbImg(img);
  });

  syncRoute();
})();

