/**
 * PCB Animated Canvas Background Engine
 * Renders glowing PCB tracks, traveling electrons, pulsing vias, and IC nodes.
 */
class PCBBackgroundCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.traces = [];
    this.electrons = [];
    this.nodes = [];
    this.icChips = [];
    this.mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };
    this.animId = null;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = e.clientX;
      this.mouse.targetY = e.clientY;
    });

    this.generatePCBNetwork();
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.generatePCBNetwork();
  }

  generatePCBNetwork() {
    this.traces = [];
    this.electrons = [];
    this.nodes = [];
    this.icChips = [];

    const numNodes = Math.floor((this.width * this.height) / 35000);
    const gridSize = 40;

    // Generate PCB Vias / Junction Nodes
    for (let i = 0; i < numNodes; i++) {
      const gx = Math.floor((Math.random() * (this.width - 100) + 50) / gridSize) * gridSize;
      const gy = Math.floor((Math.random() * (this.height - 100) + 50) / gridSize) * gridSize;
      this.nodes.push({
        x: gx,
        y: gy,
        radius: Math.random() > 0.7 ? 4 : 2.5,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        color: Math.random() > 0.35 ? '#00C853' : '#00E5FF'
      });
    }

    // Connect Nodes with 45/90-degree PCB Traces
    for (let i = 0; i < this.nodes.length; i++) {
      const n1 = this.nodes[i];
      // Find 1-2 nearest nodes
      const nearest = this.nodes
        .filter((n, idx) => idx !== i)
        .map(n => ({ node: n, dist: Math.hypot(n.x - n1.x, n.y - n1.y) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 2);

      nearest.forEach(item => {
        const n2 = item.node;
        if (item.dist < 320 && Math.random() > 0.3) {
          // Generate angled trace segments
          const points = this.createPcbRoutePoints(n1.x, n1.y, n2.x, n2.y);
          const traceColor = Math.random() > 0.3 ? 'rgba(0, 200, 83, ' : 'rgba(0, 229, 255, ';
          const alpha = 0.12 + Math.random() * 0.15;
          const trace = { points, colorPrefix: traceColor, baseAlpha: alpha, width: Math.random() > 0.7 ? 2 : 1 };
          this.traces.push(trace);

          // Add electron to travel along this trace
          if (Math.random() > 0.4) {
            this.electrons.push({
              points,
              segmentIdx: 0,
              progress: Math.random(),
              speed: 0.005 + Math.random() * 0.008,
              color: Math.random() > 0.4 ? '#00FF66' : '#00E5FF',
              size: 2.5 + Math.random() * 1.5
            });
          }
        }
      });
    }

    // Generate Floating IC Microchips in Background
    const icCount = Math.min(4, Math.floor(this.width / 400));
    for (let i = 0; i < icCount; i++) {
      this.icChips.push({
        x: (i + 0.5) * (this.width / icCount) + (Math.random() * 100 - 50),
        y: Math.random() * (this.height - 200) + 100,
        w: 60 + Math.random() * 30,
        h: 60 + Math.random() * 30,
        pins: 6 + Math.floor(Math.random() * 6),
        label: ['ATmega32', 'PIC16F877A', 'LM7805', 'FT232RL', 'ESP32'][i % 5],
        rot: (Math.random() - 0.5) * 0.2,
        driftY: Math.random() * Math.PI * 2
      });
    }
  }

  createPcbRoutePoints(x1, y1, x2, y2) {
    const points = [{ x: x1, y: y1 }];
    const dx = x2 - x1;
    const dy = y2 - y1;

    if (Math.abs(dx) > Math.abs(dy)) {
      const midX = x1 + (dx > 0 ? Math.abs(dy) : -Math.abs(dy));
      points.push({ x: midX, y: y2 });
    } else {
      const midY = y1 + (dy > 0 ? Math.abs(dx) : -Math.abs(dx));
      points.push({ x: x2, y: midY });
    }

    points.push({ x: x2, y: y2 });
    return points;
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Smooth mouse position interpolation
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // 1. Draw Traces
    this.traces.forEach(trace => {
      this.ctx.beginPath();
      this.ctx.moveTo(trace.points[0].x, trace.points[0].y);
      for (let p = 1; p < trace.points.length; p++) {
        this.ctx.lineTo(trace.points[p].x, trace.points[p].y);
      }

      // Check mouse distance for glow boost
      let mouseBoost = 0;
      for (let p = 0; p < trace.points.length; p++) {
        const d = Math.hypot(trace.points[p].x - this.mouse.x, trace.points[p].y - this.mouse.y);
        if (d < 180) {
          mouseBoost = Math.max(mouseBoost, (1 - d / 180) * 0.4);
        }
      }

      this.ctx.strokeStyle = trace.colorPrefix + (trace.baseAlpha + mouseBoost) + ')';
      this.ctx.lineWidth = trace.width + (mouseBoost > 0 ? 1 : 0);
      this.ctx.stroke();
    });

    // 2. Draw & Move Electrons
    this.electrons.forEach(el => {
      el.progress += el.speed;
      if (el.progress >= 1) {
        el.progress = 0;
        el.segmentIdx = (el.segmentIdx + 1) % (el.points.length - 1);
      }

      const p1 = el.points[el.segmentIdx];
      const p2 = el.points[(el.segmentIdx + 1) % el.points.length] || p1;
      const ex = p1.x + (p2.x - p1.x) * el.progress;
      const ey = p1.y + (p2.y - p1.y) * el.progress;

      // Glow circle around traveling electron
      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(ex, ey, el.size, 0, Math.PI * 2);
      this.ctx.fillStyle = el.color;
      this.ctx.shadowColor = el.color;
      this.ctx.shadowBlur = 10;
      this.ctx.fill();
      this.ctx.restore();
    });

    // 3. Draw Vias / Nodes
    this.nodes.forEach(node => {
      node.pulse += node.pulseSpeed;
      const pulseVal = Math.sin(node.pulse) * 0.3 + 0.7;

      const mouseDist = Math.hypot(node.x - this.mouse.x, node.y - this.mouse.y);
      const isMouseNear = mouseDist < 150;

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius + (isMouseNear ? 2 : 0), 0, Math.PI * 2);
      this.ctx.fillStyle = node.color;
      this.ctx.globalAlpha = (isMouseNear ? 0.9 : 0.4 * pulseVal);
      this.ctx.shadowColor = node.color;
      this.ctx.shadowBlur = isMouseNear ? 15 : 6;
      this.ctx.fill();

      // Outer Via Ring
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius + 3.5, 0, Math.PI * 2);
      this.ctx.strokeStyle = node.color;
      this.ctx.lineWidth = 1;
      this.ctx.globalAlpha = isMouseNear ? 0.6 : 0.2 * pulseVal;
      this.ctx.stroke();
      this.ctx.restore();
    });

    // 4. Draw Floating IC Microchips
    this.icChips.forEach(chip => {
      chip.driftY += 0.015;
      const offsetY = Math.sin(chip.driftY) * 8;

      this.ctx.save();
      this.ctx.translate(chip.x, chip.y + offsetY);
      this.ctx.rotate(chip.rot);
      this.ctx.globalAlpha = 0.08;

      // IC Body
      this.ctx.fillStyle = '#00E5FF';
      this.ctx.fillRect(-chip.w / 2, -chip.h / 2, chip.w, chip.h);
      this.ctx.strokeStyle = '#00FF66';
      this.ctx.lineWidth = 1.5;
      this.ctx.strokeRect(-chip.w / 2, -chip.h / 2, chip.w, chip.h);

      // Pins
      const pinSpacing = chip.w / (chip.pins + 1);
      for (let p = 1; p <= chip.pins; p++) {
        const px = -chip.w / 2 + p * pinSpacing;
        // Top pin
        this.ctx.fillRect(px - 1.5, -chip.h / 2 - 6, 3, 6);
        // Bottom pin
        this.ctx.fillRect(px - 1.5, chip.h / 2, 3, 6);
      }

      // Label
      this.ctx.font = '10px "Fira Code", monospace';
      this.ctx.fillStyle = '#FFFFFF';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText(chip.label, 0, 0);

      this.ctx.restore();
    });

    this.animId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animId) cancelAnimationFrame(this.animId);
  }
}

// Auto instantiate on DOM load if canvas exists
window.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('pcb-bg-canvas')) {
    window.pcbCanvasInstance = new PCBBackgroundCanvas('pcb-bg-canvas');
  }
});
