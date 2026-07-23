/**
 * ANANDH M - PCB Design Engineer Portfolio Core App Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initTypingEffect();
  initNavbarScroll();
  initSoftwareCircles();
  initProjectCanvases();
  initWorkflowTimeline();
  init3DTiltEffects();
  initContactForm();
  initAudioSFX();
  initCursorSpotlight();
});

// 1. Loading Screen Animation
function initLoadingScreen() {
  const loader = document.getElementById('loading-screen');
  const progressNum = document.getElementById('loader-percent');
  const progressBar = document.getElementById('loader-bar-fill');
  const loaderText = document.getElementById('loader-status-text');

  if (!loader) return;

  const logs = [
    'INITIALIZING PCB ROUTING ENGINE...',
    'LOADING SCHEMATIC LIBRARIES (KiCad & Altium)...',
    'VERIFYING DRC CLEARANCE RULES...',
    'CALCULATING COPPER TRACE IMPEDANCE...',
    'INITIALIZING ELECTRON FLOW CANVAS...',
    'SYSTEM READY.'
  ];

  let percent = 0;
  let logIdx = 0;

  const interval = setInterval(() => {
    percent += Math.floor(Math.random() * 8) + 4;
    if (percent > 100) percent = 100;

    if (progressNum) progressNum.innerText = percent + '%';
    if (progressBar) progressBar.style.width = percent + '%';

    const logStep = Math.floor((percent / 100) * (logs.length - 1));
    if (logStep !== logIdx && logs[logStep]) {
      logIdx = logStep;
      if (loaderText) loaderText.innerText = logs[logIdx];
    }

    if (percent >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.pointerEvents = 'none';
        setTimeout(() => { loader.style.display = 'none'; }, 600);
      }, 400);
    }
  }, 40);
}

// 2. Animated Typing Effect
function initTypingEffect() {
  const typingElement = document.getElementById('hero-typing-text');
  if (!typingElement) return;

  const titles = [
    'PCB Design Engineer',
    'Embedded Hardware Enthusiast',
    'Multilayer PCB Layout Specialist',
    'Schematic & Hardware Developer'
  ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentTitle = titles[titleIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentTitle.length) {
      typeSpeed = 2200; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// 3. Navbar Sticky Glassmorphism & Scroll
function initNavbarScroll() {
  const nav = document.getElementById('main-navbar');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('bg-opacity-90', 'shadow-lg', 'border-b', 'border-cyan-500/20');
      nav.style.backdropFilter = 'blur(16px)';
    } else {
      nav.classList.remove('bg-opacity-90', 'shadow-lg');
    }
  });
}

// 4. Software Circular Progress Animations
function initSoftwareCircles() {
  const circles = document.querySelectorAll('.software-circle');
  if (!circles.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const circle = entry.target;
        const percent = circle.getAttribute('data-percent') || 80;
        const svgCircle = circle.querySelector('.circle-progress');
        const percentText = circle.querySelector('.percent-number');

        if (svgCircle) {
          const radius = svgCircle.r.baseVal.value;
          const circumference = 2 * Math.PI * radius;
          const offset = circumference - (percent / 100) * circumference;

          svgCircle.style.strokeDasharray = `${circumference} ${circumference}`;
          svgCircle.style.strokeDashoffset = circumference;
          
          setTimeout(() => {
            svgCircle.style.transition = 'stroke-dashoffset 1.8s ease-in-out';
            svgCircle.style.strokeDashoffset = offset;
          }, 200);
        }

        if (percentText) {
          percentText.innerText = 'INTERMEDIATE';
        }

        observer.unobserve(circle);
      }
    });
  }, { threshold: 0.4 });

  circles.forEach(c => observer.observe(c));
}

// 5. Initialize Project PCB Canvas Graphics
function initProjectCanvases() {
  if (typeof renderProjectPCB === 'function') {
    renderProjectPCB('canvas-project-1', 'regulator');
    renderProjectPCB('canvas-project-2', 'pic-water');
    renderProjectPCB('canvas-project-3', 'cnc-plotter');
    renderProjectPCB('canvas-project-4', '4layer-atmega');
  }
}

// 6. Interactive Workflow Steps Selection
function initWorkflowTimeline() {
  const steps = document.querySelectorAll('.workflow-step-card');
  const detailBox = document.getElementById('workflow-detail-content');

  const stepInfo = {
    1: { title: '1. Idea Formulation', desc: 'Defining electronic requirements, operating voltages, signal frequencies, system constraints, and target form factor.' },
    2: { title: '2. Circuit Design', desc: 'Synthesizing functional circuit blocks, power regulation topologies, microcontroller pin allocations, and sensor interfaces.' },
    3: { title: '3. Schematic Capture', desc: 'Drawing logical schematics in KiCad/Altium, establishing electrical connectivity, nets, power buses, and ERC verification.' },
    4: { title: '4. Component Selection', desc: 'Selecting qualified ICs, passive components (0805/0603), thermal packages, and verifying supply chain stock.' },
    5: { title: '5. Footprint Assignment', desc: 'Assigning accurate IPC-standard footprints, 3D STEP models, pinout maps, and pad dimensions.' },
    6: { title: '6. PCB Layout & Placement', desc: 'Defining board outline, layer stackup (2-Layer/4-Layer), critical component placement, and thermal zones.' },
    7: { title: '7. Trace Routing', desc: 'Manual differential signal routing, power trace sizing, ground pours, bypass capacitor via placement, and 45° bends.' },
    8: { title: '8. Design Rule Check (DRC)', desc: 'Running automated DRC clearance checks, track-to-track spacing, via sizing, and silk screen overlapping checks.' },
    9: { title: '9. Gerber & Drill Generation', desc: 'Exporting RS-274X Gerber files, Excellon drill tables, Pick and Place position files, and Bill of Materials (BOM).' },
    10: { title: '10. PCB Fabrication', desc: 'Submitting design packages to fab houses (e.g. PCBWay, JLCPCB) for FR4 manufacturing, copper plating, and solder mask.' },
    11: { title: '11. Board Assembly & Soldering', desc: 'SMD reflow soldering, THT component placement, visual inspection under optical magnification, and continuity check.' },
    12: { title: '12. Hardware Testing & Validation', desc: 'Power-on voltage rail check, firmware flashing, signal verification using oscilloscope, and stress testing.' }
  };

  steps.forEach((step, idx) => {
    step.addEventListener('click', () => {
      steps.forEach(s => s.classList.remove('border-green-500', 'bg-emerald-950/40', 'glow-green'));
      step.classList.add('border-green-500', 'bg-emerald-950/40', 'glow-green');

      const info = stepInfo[idx + 1];
      if (detailBox && info) {
        detailBox.innerHTML = `
          <div class="p-6 rounded-xl border border-cyan-500/30 bg-slate-900/80 backdrop-blur-md transition-all animate-fadeIn">
            <div class="flex items-center gap-3 mb-2">
              <span class="text-xs font-mono px-2 py-1 bg-green-500/20 text-green-400 rounded border border-green-500/40">STEP ${idx + 1} OF 12</span>
              <h4 class="text-xl font-bold font-tech text-white">${info.title}</h4>
            </div>
            <p class="text-slate-300 text-sm font-sans leading-relaxed">${info.desc}</p>
          </div>
        `;
      }
    });
  });
}

// 7. 3D Tilt Effect on Project Cards
function init3DTiltEffects() {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

// 8. Contact Form Handling
function initContactForm() {
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('contact-submit-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (btn) {
      const originalText = btn.innerHTML;
      btn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-black inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        TRANSMITTING SIGNAL...
      `;
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = `
          <svg class="w-5 h-5 text-black inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          TRANSMISSION SUCCESSFUL!
        `;
        btn.style.background = '#00FF66';

        // Reset form
        form.reset();
        
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
          btn.style.background = '';
        }, 3500);
      }, 1500);
    }
  });
}

// 9. Web Audio API High-Tech Sound Synthesis
function initAudioSFX() {
  let audioCtx = null;
  const audioToggle = document.getElementById('sfx-toggle-btn');
  let sfxEnabled = false;

  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      audioToggle.classList.toggle('text-green-400', sfxEnabled);
      audioToggle.classList.toggle('border-green-500', sfxEnabled);
      audioToggle.querySelector('span').innerText = sfxEnabled ? 'SFX: ON' : 'SFX: OFF';

      if (sfxEnabled && !audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        playBeep(880, 0.05);
      }
    });
  }

  function playBeep(freq = 600, duration = 0.04) {
    if (!sfxEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch(e){}
  }

  // Bind click sound to buttons
  document.querySelectorAll('button, a, .glass-card').forEach(el => {
    el.addEventListener('mouseenter', () => playBeep(440, 0.02));
    el.addEventListener('click', () => playBeep(880, 0.05));
  });
}

// 10. Cursor Spotlight Glow Effect
function initCursorSpotlight() {
  const spotlight = document.getElementById('cursor-spotlight');
  if (!spotlight) return;

  window.addEventListener('mousemove', (e) => {
    spotlight.style.left = e.clientX + 'px';
    spotlight.style.top = e.clientY + 'px';
  });
}

// Global Modal Handlers
window.openProjectModal = function(projectId) {
  const modal = document.getElementById('project-modal');
  const title = document.getElementById('modal-project-title');
  const content = document.getElementById('modal-project-content');

  const projectsData = {
    1: {
      title: '2-Layer Voltage Regulator PCB',
      tech: ['KiCad', 'Power Electronics', 'LM7805', 'ESD Protection', 'Gerber Generation'],
      summary: 'Designed a regulated power supply circuit selecting optimal voltage regulator ICs, filter capacitors, and thermal considerations.',
      details: [
        'Designed complete schematic for regulated power supply circuit with input/output filter capacitors and diode protection.',
        'Performed 2-layer PCB layout including component placement, trace routing, and solid ground copper pour to minimize noise.',
        'Verified footprint accuracy, clearance rules (DRC), and thermal dissipation parameters for TO-220 regulator package.',
        'Generated full manufacturing package: RS-274X Gerber files, Excellon drill files, and Bill of Materials (BOM).'
      ]
    },
    2: {
      title: 'Tank Water Level Indicator / Controller',
      tech: ['PIC Microcontroller', 'Embedded C', 'MPLAB X', 'Proteus', 'Relay Driver'],
      summary: 'Designed a microcontroller-driven sensing and automatic pump control system with anti-chatter digital filtering.',
      details: [
        'Built water level sensing and control system centered around a PIC microcontroller with multi-level sensor probes.',
        'Developed firmware in Embedded C to process digital inputs, evaluate hysteresis thresholds, and drive motor relays.',
        'Simulated complete circuit in Proteus Suite to optimize pin assignments and verify relay timing before hardware assembly.',
        'Refined sensor debouncing algorithms to eliminate false triggers caused by water turbulence.'
      ]
    },
    3: {
      title: '2D CNC Plotter (ATmega32)',
      tech: ['ATmega32 (AVR)', 'Embedded C', 'Stepper Drivers (A4988)', 'Motor Control', 'Circuit Layout'],
      summary: 'Built a 2-axis CNC plotter driven by ATmega32 controlling dual stepper motors to trace vector drawings with high precision.',
      details: [
        'Designed custom microcontroller breakout board integrating ATmega32 with A4988 stepper drivers and servo pen mechanism.',
        'Wrote Embedded C firmware translating X-Y coordinate commands into coordinated microstepping pulses.',
        'Tuned motor driver current limits and acceleration profiles to eliminate positional drift and mechanical vibration.',
        'Created PCB schematic and layout featuring decoupled power rails to prevent inductive motor noise from resetting the MCU.'
      ]
    },
    4: {
      title: '4-Layer ATmega32 Development Board',
      tech: ['Altium Designer', '4-Layer PCB Stackup', 'Signal Integrity', 'TQFP-44', 'Impedance Control'],
      summary: 'Designed a high-density 4-layer PCB development board with dedicated power and ground planes for maximum noise immunity.',
      details: [
        'Engineered 4-layer stackup (Top Signal, Ground Plane, Power Plane, Bottom Signal) for superior EMI reduction and signal integrity.',
        'Laid out TQFP-44 ATmega32 core circuit, 16MHz crystal oscillator, USB-to-UART bridge, ISP programming port, and I/O breakouts.',
        'Positioned surface-mount decoupling capacitors directly adjacent to MCU VCC/GND pins with low-inductance via placements.',
        'Executed strict Design Rule Checking (DRC) and Electrical Rule Checking (ERC), producing zero errors across all layers.'
      ]
    }
  };

  const data = projectsData[projectId];
  if (modal && data) {
    title.innerText = data.title;
    content.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-2">
          ${data.tech.map(t => `<span class="px-2.5 py-1 text-xs font-mono bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/40">${t}</span>`).join('')}
        </div>
        <p class="text-slate-300 text-sm leading-relaxed">${data.summary}</p>
        <div class="p-4 bg-slate-900/80 rounded-lg border border-slate-700/60">
          <h5 class="text-xs font-tech text-green-400 uppercase tracking-wider mb-3">Key Design Achievements:</h5>
          <ul class="space-y-2">
            ${data.details.map(d => `<li class="flex items-start gap-2 text-xs text-slate-300 font-sans"><span class="text-green-400">►</span> ${d}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
};

window.closeProjectModal = function() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.add('hidden');
};

window.openResumeModal = function() {
  const modal = document.getElementById('resume-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
};

window.closeResumeModal = function() {
  const modal = document.getElementById('resume-modal');
  if (modal) modal.classList.add('hidden');
};

window.toggleMobileMenu = function() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
};
