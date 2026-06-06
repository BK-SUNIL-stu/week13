# Week 13 Assignment: Responsive Personal Portfolio Refactoring

## 📌 Project Overview
This project focuses on modern responsive web design principles, transforming a static personal portfolio into a fully dynamic layout optimized for various viewport sizes. The refactoring ensures accessibility, touch-target compliance, and absolute structural fluid integrity down to mobile screen viewports.

---

## 🛠️ Responsive Enhancements Implemented

### 1. Unified Breakpoint Matrix (`768px`)
Instead of fragmented layouts, a strict breakpoint threshold of **768px** was set across all custom elements. At or below this viewport width, components dynamically adjust to stack content cleanly.
* **Navigation Menu:** Transforms from a horizontal row layout into a clean vertical stacked block configuration.
* **Typography Scaling:** The main titles (`#main-title`) and descriptive headers dynamically scale down to fit smaller viewports without overflowing text boundaries.

### 2. Layout & Flexbox Refactoring
* **Profile Introduction Section:** Rewritten to use modern CSS Flexbox. On desktop viewports, it utilizes a side-by-side arrangement (`row`). On viewports below `768px`, it smoothly triggers `flex-direction: column` to arrange content in a clean, centered vertical stack.
* **Fluid Box Constraint Model:** Forced `.introduction-section` and the image galleries to maintain a safe `max-width: 100%` on mobile, completely eliminating horizontal overflow and accidental layout breaking.

### 3. Touch Target Compliance (Mobile Accessibility)
Following accessibility guidelines, all interactive elements—including the **Theme Toggle Button**, the interactive **Next Hobby Button**, and form controls (`input`, `textarea`, `button`)—were optimized to guarantee a minimum height/width dimension of **44px**. This provides comfortable spacing for fingers on physical touchscreens.

### 4. Code Base Optimization
* Cleaned up duplicate selector injections inside the stylesheet.
* Separated core desktop layout logic cleanly from mobile responsive media block logic.

---

## 🚀 How to Run and View the Project

1. Clone or download this project directory to your local development environment.
2. Open the `index.html` file in any modern mobile or web browser (Chrome, Safari, Edge).
3. To simulate mobile devices (such as an iPhone viewport at **390px**):
   * Right-click anywhere on the viewport page and select **Inspect** (F12).
   * Toggle the **Device Toolbar** (`Ctrl + Shift + M` / `Cmd + Shift + M`).
   * Select a mobile profile layout or change the width manually to check the responsive transitions.

---

## 📂 File Architecture
* `index.html` - Core markup structure using semantic HTML5 elements.
* `style.css` - Cleaned stylesheet featuring fluid designs, modern CSS variable states, and responsive media blocks.
* `script.js` - Lightweight client-side scripts controlling the synchronized loops, theme mutations, and secret message modules.
