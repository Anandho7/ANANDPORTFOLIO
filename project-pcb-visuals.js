/**
 * Animated High-Tech PCB Project Visual Canvas Renderer
 * Renders custom circuit board interactive simulations for each project card.
 */

function renderProjectPCB(canvasId, projectType) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = canvas.width = canvas.parentElement ? canvas.parentElement.clientWidth : 350;
  let height = canvas.height = Math.min(220, window.innerHeight * 0.3);

  window.addEventListener('resize', () => {
    if (canvas.parentElement) {
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = Math.min(220, window.innerHeight * 0.3);
    }
  });

  let animFrame;
  let time = 0;

  function drawBoard() {
    ctx.clearRect(0, 0, width, height);

    // 1. Dark PCB Mask Base
    const bgGradient = ctx.createRadialGradient(width/2, height/2, 50, width/2, height/2, width/2);
    bgGradient.addColorStop(0, '#062013');
    bgGradient.addColorStop(1, '#030E08');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(10, 10, width - 20, height - 20);

    // Board Border & Corner Screw Vias
    ctx.strokeStyle = '#00FF66';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Corner Vias (Screw Holes)
    const corners = [[25, 25], [width - 25, 25], [25, height - 25], [width - 25, height - 25]];
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#0B0F14';
      ctx.fill();
      ctx.strokeStyle = '#FFB300';
      ctx.lineWidth = 3;
      ctx.stroke();
    });

    // Copper Grid / Ground Pour Texture
    ctx.fillStyle = 'rgba(0, 200, 83, 0.04)';
    for (let x = 20; x < width - 20; x += 15) {
      for (let y = 20; y < height - 20; y += 15) {
        ctx.fillRect(x, y, 10, 10);
      }
    }

    time += 0.03;

    if (projectType === 'regulator') {
      drawRegulatorCircuit(ctx, width, height, time);
    } else if (projectType === 'pic-water') {
      drawPicWaterCircuit(ctx, width, height, time);
    } else if (projectType === 'cnc-plotter') {
      drawCncPlotterCircuit(ctx, width, height, time);
    } else if (projectType === '4layer-atmega') {
      draw4LayerAtmegaCircuit(ctx, width, height, time);
    }

    animFrame = requestAnimationFrame(drawBoard);
  }

  drawBoard();
}

// ----------------------------------------------------
// Project 1: 2-Layer Voltage Regulator PCB
// ----------------------------------------------------
function drawRegulatorCircuit(ctx, w, h, t) {
  // Input DC Jack (Left)
  ctx.fillStyle = '#1F2937';
  ctx.fillRect(30, h/2 - 25, 45, 50);
  ctx.fillStyle = '#FFB300';
  ctx.font = '10px "Fira Code"';
  ctx.fillText('DC IN', 35, h/2 - 32);

  // LM7805 Regulator IC (Center)
  const icX = w/2 - 35;
  const icY = h/2 - 35;
  ctx.fillStyle = '#111827';
  ctx.fillRect(icX, icY, 70, 70);
  ctx.strokeStyle = '#00E5FF';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(icX, icY, 70, 70);
  
  // Heatsink Tab
  ctx.fillStyle = '#6B7280';
  ctx.fillRect(icX + 10, icY - 12, 50, 12);
  
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 11px "Orbitron"';
  ctx.fillText('LM7805', icX + 10, icY + 35);
  ctx.font = '9px "Fira Code"';
  ctx.fillStyle = '#00C853';
  ctx.fillText('+5V REG', icX + 12, icY + 50);

  // Capacitors
  // C1 (Input Cap)
  drawCapacitor(ctx, icX - 70, h/2 + 20, 'C1 100uF');
  // C2 (Output Cap)
  drawCapacitor(ctx, icX + 110, h/2 + 20, 'C2 10uF');

  // Terminal Output (Right)
  ctx.fillStyle = '#00C853';
  ctx.fillRect(w - 75, h/2 - 20, 40, 40);
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 10px "Fira Code"';
  ctx.fillText('VOUT', w - 70, h/2 - 5);
  ctx.fillText('+5V', w - 68, h/2 + 10);

  // Copper Traces & Electron Current
  drawTracesWithElectrons(ctx, [
    [{x: 75, y: h/2}, {x: icX - 70, y: h/2}, {x: icX, y: h/2 - 15}],
    [{x: icX + 70, y: h/2 - 15}, {x: icX + 110, y: h/2}, {x: w - 75, y: h/2}],
    [{x: icX + 35, y: icY + 70}, {x: icX + 35, y: h - 35}]
  ], t, '#00FF66');
}

// ----------------------------------------------------
// Project 2: Tank Water Level Indicator (PIC)
// ----------------------------------------------------
function drawPicWaterCircuit(ctx, w, h, t) {
  // PIC Microcontroller DIP-28/40
  const icX = w/2 - 70;
  const icY = h/2 - 45;
  const icW = 140;
  const icH = 65;

  ctx.fillStyle = '#0F172A';
  ctx.fillRect(icX, icY, icW, icH);
  ctx.strokeStyle = '#00E5FF';
  ctx.lineWidth = 2;
  ctx.strokeRect(icX, icY, icW, icH);

  // Notch
  ctx.beginPath();
  ctx.arc(icX, icY + icH/2, 8, -Math.PI/2, Math.PI/2);
  ctx.fillStyle = '#060A0F';
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 12px "Orbitron"';
  ctx.fillText('PIC16F877A', icX + 25, icY + 38);

  // Sensor Inputs (Left)
  ctx.fillStyle = '#00E5FF';
  ctx.font = '10px "Fira Code"';
  ctx.fillText('TANK SENSORS', 25, 40);

  const levels = ['EMPTY (0%)', 'LOW (25%)', 'MID (50%)', 'FULL (100%)'];
  levels.forEach((lvl, i) => {
    const sy = 65 + i * 50;
    const isActive = Math.sin(t * 2 + i) > -0.2;
    ctx.fillStyle = isActive ? '#00FF66' : '#334155';
    ctx.beginPath();
    ctx.arc(35, sy, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#94A3B8';
    ctx.font = '9px "Fira Code"';
    ctx.fillText(lvl, 50, sy + 3);

    // Trace from sensor to PIC pin
    drawTracesWithElectrons(ctx, [[{x: 80, y: sy}, {x: icX, y: icY + 10 + i * 14}]], t + i, isActive ? '#00FF66' : '#1E293B');
  });

  // Relay Output (Right)
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(w - 110, h/2 - 35, 80, 70);
  ctx.strokeStyle = '#FFB300';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(w - 110, h/2 - 35, 80, 70);
  
  ctx.fillStyle = '#FFB300';
  ctx.font = 'bold 10px "Orbitron"';
  ctx.fillText('PUMP RELAY', w - 102, h/2 - 10);
  
  const pumpActive = Math.sin(t * 1.5) > 0;
  ctx.fillStyle = pumpActive ? '#00FF66' : '#EF4444';
  ctx.fillRect(w - 100, h/2 + 10, 60, 18);
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 9px "Fira Code"';
  ctx.fillText(pumpActive ? 'MOTOR ON' : 'PUMP OFF', w - 95, h/2 + 22);

  // Relay Trigger Trace
  drawTracesWithElectrons(ctx, [[{x: icX + icW, y: icY + 30}, {x: w - 110, y: h/2}]], t * 2, pumpActive ? '#00FF66' : '#00E5FF');
}

// ----------------------------------------------------
// Project 3: 2D CNC Plotter (ATmega32)
// ----------------------------------------------------
function drawCncPlotterCircuit(ctx, w, h, t) {
  // ATmega32 Microcontroller (QFP Package Center)
  const cx = w/2 - 30;
  const cy = h/2 - 30;
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(cx, cy, 60, 60);
  ctx.strokeStyle = '#00E5FF';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx, cy, 60, 60);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 9px "Orbitron"';
  ctx.fillText('ATmega32', cx + 5, cy + 34);

  // X Stepper Driver (Left)
  drawDriverModule(ctx, 35, h/2 - 50, 'X-STEP (A4988)', '#00C853');
  // Y Stepper Driver (Right)
  drawDriverModule(ctx, w - 125, h/2 - 50, 'Y-STEP (A4988)', '#00E5FF');
  // Servo Motor Header (Bottom)
  ctx.fillStyle = '#334155';
  ctx.fillRect(w/2 - 30, h - 55, 60, 25);
  ctx.fillStyle = '#FFB300';
  ctx.font = '9px "Fira Code"';
  ctx.fillText('PEN SERVO', w/2 - 26, h - 38);

  // Step Pulse Wave Visual
  const pulseX = Math.cos(t * 3) * 20;
  const pulseY = Math.sin(t * 3) * 20;

  drawTracesWithElectrons(ctx, [
    [{x: 120, y: h/2}, {x: cx, y: cy + 15}],
    [{x: cx + 60, y: cy + 15}, {x: w - 125, y: h/2}],
    [{x: cx + 30, y: cy + 60}, {x: w/2, y: h - 55}]
  ], t * 2, '#00FF66');
}

// ----------------------------------------------------
// Project 4: 4-Layer ATmega32 Development Board
// ----------------------------------------------------
function draw4LayerAtmegaCircuit(ctx, w, h, t) {
  // 4-Layer Stackup Indicator Box (Top Left)
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(25, 20, 140, 75);
  ctx.strokeStyle = '#00E5FF';
  ctx.lineWidth = 1;
  ctx.strokeRect(25, 20, 140, 75);

  ctx.font = 'bold 9px "Orbitron"';
  ctx.fillStyle = '#00E5FF';
  ctx.fillText('4-LAYER STACKUP', 32, 34);
  
  const layers = [
    { name: 'L1: Top Signal', col: '#00FF66' },
    { name: 'L2: GND Plane', col: '#00E5FF' },
    { name: 'L3: PWR (+5V)', col: '#FFB300' },
    { name: 'L4: Bot Signal', col: '#A855F7' }
  ];
  layers.forEach((l, i) => {
    ctx.fillStyle = l.col;
    ctx.fillRect(32, 42 + i * 11, 8, 8);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '8px "Fira Code"';
    ctx.fillText(l.name, 45, 49 + i * 11);
  });

  // Main TQFP ATmega32 MCU (Center)
  const cx = w/2 - 40;
  const cy = h/2 - 40;
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(cx, cy, 80, 80);
  ctx.strokeStyle = '#00FF66';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx, cy, 80, 80);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 11px "Orbitron"';
  ctx.fillText('ATmega32', cx + 10, cy + 42);
  ctx.font = '8px "Fira Code"';
  ctx.fillStyle = '#00E5FF';
  ctx.fillText('16MHz XTAL', cx + 12, cy + 56);

  // 16MHz Crystal Oscillator (Near MCU)
  ctx.fillStyle = '#D1D5DB';
  ctx.fillRect(cx + 95, cy + 20, 25, 40);
  ctx.fillStyle = '#000000';
  ctx.font = '8px "Fira Code"';
  ctx.fillText('16M', cx + 98, cy + 43);

  // ISP Programmer Header (Right)
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(w - 75, h/2 - 30, 45, 60);
  ctx.strokeStyle = '#FFB300';
  ctx.strokeRect(w - 75, h/2 - 30, 45, 60);
  ctx.fillStyle = '#FFB300';
  ctx.font = '9px "Fira Code"';
  ctx.fillText('ISP', w - 65, h/2 - 12);
  
  // 6 Pins
  for(let p = 0; p < 6; p++) {
    const px = w - 68 + (p % 2) * 16;
    const py = h/2 + Math.floor(p / 2) * 14;
    ctx.fillStyle = '#FFB300';
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Multi-layer Blind/Buried Vias Array
  for (let v = 0; v < 8; v++) {
    const vx = cx - 40 + (v % 4) * 20;
    const vy = cy + 95 + Math.floor(v / 4) * 15;
    ctx.beginPath();
    ctx.arc(vx, vy, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#00E5FF';
    ctx.fill();
    ctx.strokeStyle = '#00FF66';
    ctx.stroke();
  }

  // Multi-layer Traces
  drawTracesWithElectrons(ctx, [
    [{x: 170, y: 50}, {x: cx, y: cy + 20}],
    [{x: cx + 80, y: cy + 30}, {x: cx + 95, y: cy + 30}],
    [{x: cx + 80, y: cy + 60}, {x: w - 75, y: h/2}]
  ], t * 1.8, '#00E5FF');
}

// Helpers
function drawCapacitor(ctx, x, y, label) {
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(x, y, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#00FF66';
  ctx.fillRect(x - 16, y - 4, 8, 8); // polarity stripe

  ctx.fillStyle = '#94A3B8';
  ctx.font = '8px "Fira Code"';
  ctx.fillText(label, x - 20, y + 26);
}

function drawDriverModule(ctx, x, y, title, col) {
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(x, y, 90, 100);
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, 90, 100);

  // Heatsink
  ctx.fillStyle = '#475569';
  ctx.fillRect(x + 20, y + 25, 50, 40);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 8px "Orbitron"';
  ctx.fillText(title, x + 6, y + 15);
}

function drawTracesWithElectrons(ctx, traceList, t, color) {
  traceList.forEach(pts => {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.4;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.globalAlpha = 1.0;

    // Moving current electron
    const totalSegs = pts.length - 1;
    const progress = (t % totalSegs);
    const segIdx = Math.floor(progress);
    const segT = progress - segIdx;

    if (pts[segIdx] && pts[segIdx + 1]) {
      const ex = pts[segIdx].x + (pts[segIdx + 1].x - pts[segIdx].x) * segT;
      const ey = pts[segIdx].y + (pts[segIdx + 1].y - pts[segIdx].y) * segT;

      ctx.beginPath();
      ctx.arc(ex, ey, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });
}
