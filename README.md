# ANANDH M - PCB Design Engineer & Embedded Hardware Portfolio

A high-performance, responsive portfolio showcasing PCB design expertise, Altium & KiCad schematics, 2-layer & 4-layer board layouts, and embedded system hardware projects. Built with Vite, Tailwind CSS, HTML5 Canvas interactive PCB simulations, and modern Web APIs.

---

## ⚡ Quick Start (Local Development)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory.

---

## 🚀 Deploying to Vercel

This repository is fully configured for seamless deployment on **Vercel** (`vercel.json`, `tailwind.config.js`, `postcss.config.js`, and `.gitignore` included).

### Option A: Deploy via GitHub (Recommended)

1. Push your repository to GitHub / GitLab / Bitbucket:
   ```bash
   git add .
   git commit -m "Configure project for Vercel deployment"
   git push origin main
   ```
2. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New"** > **"Project"**.
3. Import your GitHub repository.
4. Vercel will automatically detect **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **"Deploy"**. Your site will be live in seconds!

---

### Option B: Deploy via Vercel CLI

1. Install Vercel CLI globally:
   ```bash
   npm i -g vercel
   ```
2. Run the deployment command in the project root:
   ```bash
   vercel
   ```
3. Follow the prompts (accept default settings).
4. For production deployment:
   ```bash
   vercel --prod
   ```

---

## 📁 Project Structure

```
├── index.html               # Main entry point & portfolio UI structure
├── styles.css               # Tailwind directives & custom neon PCB CSS
├── pcb-canvas.js            # Background interactive PCB particle trace canvas
├── project-pcb-visuals.js   # Interactive project circuit board simulations
├── app.js                   # Interactive UI features, audio, modal logic
├── vercel.json              # Vercel deployment & routing configuration
├── vite.config.js           # Vite build & dev server config
├── tailwind.config.js       # Tailwind CSS theme tokens & palette
├── postcss.config.js        # PostCSS build plugin config
└── package.json             # Scripts & dependencies
```

---

## 🛠 Tech Stack

- **Bundler:** Vite 5
- **Styling:** Tailwind CSS + PostCSS + Glassmorphism / Neon Cyberpunk CSS
- **Visuals:** HTML5 Canvas (PCB Trace & Node Particle System, Interactive Circuit Board Visualizations)
- **Icons:** Lucide Icons
