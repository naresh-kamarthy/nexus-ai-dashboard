# Nexus AI — Intelligent Enterprise Data Storytelling

**Bridging the gap between raw JSON and executive insights via Gemini 2.5 Flash.**

![React 19](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=black)
![Gemini 2.5 Flash](https://img.shields.io/badge/Gemini-2.5%20Flash-4285F4?logo=google&logoColor=white)
![Tailwind 3.4.18](https://img.shields.io/badge/Tailwind-3.4.18-38B2AC?logo=tailwind-css&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-Ready-FF6600?logo=recharts)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🖼️ Visual Proof Gallery
Experience the Nexus AI dashboard interface and capabilities:
- [Nexus Main Dashboard](src/assets/nexus-main-dashboard.png)
- [Strategic Insights Panel](src/assets/strategic-insights-panel.png)
- [Polymorphic Toggle Proof](src/assets/polymorphic-toggle-proof.png)
- [PDF Report Side-by-Side](src/assets/pdf-report-side-by-side.png)
- [Error Handling Modal](src/assets/error-handling-modal.png)
- [Schema DNA Optimization](src/assets/schema-dna-optimization.png)
- [Responsive Mobile Layout](src/assets/responsive-mobile-layout.png)

*(See [ARTIFACTS.md](ARTIFACTS.md) for a detailed breakdown of each visual state).*

## 🌟 Elite Features

### 🧠 Smart Chart Selection
Nexus AI evaluates your dataset's trends, variance, and categories to automatically select the optimal visualization—dynamically switching between Line, Bar, or Area charts depending on data density and continuous vs. categorical structures.

### 💡 Automated Strategic Insights
The high-level insight engine processes raw JSON arrays to generate readable business intelligence. It powers the analytical panel that effortlessly extracts metrics like a **111.11% revenue surge**, detailing specific growth drivers directly to the user.

### 🎭 Polymorphic Visualization
Users can seamlessly toggle between different chart types (Line/Bar/Area) mid-analysis without losing state, zoom level, or contextual tooltips. This ensures an uninterrupted data storytelling flow.

### 🛡️ Self-Healing Schema
Raw JSON payloads rarely adhere to perfect structuring. Nexus AI implements `getSafeMapping()`, a resilient fuzzy-matching logic that aligns abstract AI-suggested fields perfectly with messy, real-world raw JSON schema keys in real-time.

### 🖨️ Industrial Export Pipeline
Nexus AI boasts a robust `html2canvas` and `jsPDF` powered export pipeline. It enables the extraction of pristine High-Res PNGs for slide decks and Vector-Quality PDFs for immediate C-suite distribution, embedding dynamic branding without UI clutter.

## 🛠️ Technical Stack (Deep Dive)
- **React 19 (Concurrent Mode)**: Nexus UI leverages React 19's state-of-the-art concurrent rendering, automatic batching, and `useTransition` to process large datasets without dropping frames, maintaining a buttery-smooth 60fps UI.
- **Styling**: Tailwind CSS 4 for a responsive, Obsidian-glassmorphic aesthetic.
- **Charts**: Recharts for modular, SVG-based declarative data visualizations.

## 🏗️ Architecture Outline

```mermaid
flowchart TD
    A[Raw JSON Upload] -->|Parses Array| B(Schema DNA Sampling)
    B -->|Extract Head/Mid/Tail Rows| C{Gemini 1.5 Flash Analysis}
    C -->|Identifies Data Trends| D(Smart Chart Selection)
    C -->|Extracts Drivers| E(Strategic Insights Generation)
    D --> F[Polymorphic Chart State]
    E --> G[Insights Panel Rendering]
    F --> H((Ready State))
    G --> H
```

## 💻 Verification Protocol

To verify the system functionality and AI responsiveness:
1. Launch the local development environment (`npm run dev`).
2. Click **"Upload JSON"** in the main layout.
3. Select the provided `enterprise_sales.json` test fixture.
4. Verify that data parsing initiates.
5. Confirm that the UI correctly maps the dimensions, selects the optimal chart type, and renders the AI-powered strategic insights panel without console errors.

## 📄 Professional License
This project is licensed under the **MIT License**.