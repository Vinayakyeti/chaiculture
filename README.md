# Chai Culture ☕✨

> "Brew the Royal Tradition"

Chai Culture brings you premium, ready-to-brew Indian chai rooted in heritage. This is the official "Coming Soon" landing page, designed to capture the essence of luxury, tradition, and warmth.

## 🌟 Features

- **Luxury Design System**: A custom "Royal Umber" and "Antique Gold" color palette.
- **Poster Layout**: Single-screen, fixed viewport experience (no scrolling) optimized for all devices.
- **Fluid Responsiveness**: Typography and spacing scale smoothly from mobile to desktop using CSS `clamp()`.
- **Waitlist Integration**: Functional email signup form powered by [EmailJS](https://www.emailjs.com/) with auto-replies.
- **Micro-interactions**: Subtle hover effects and entrance animations.

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Pure CSS (CSS Variables, Flexbox, Fluid Typography)
- **Email Service**: @emailjs/browser

## 🚀 Getting Started

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd chai-culture
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env` file in the root directory and add your EmailJS credentials:
    ```env
    VITE_EMAILJS_SERVICE_ID=your_service_id
    VITE_EMAILJS_TEMPLATE_ID=your_template_id
    VITE_EMAILJS_PUBLIC_KEY=your_public_key
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

## 📱 Mobile Optimization

The site uses `100dvh` (Dynamic Viewport Height) to ensure a perfect fit on mobile browsers, handling address bar resizing gracefully. Special media queries target screens smaller than 480px width or 700px height to maintain usability on compact devices.

---

*Designed with ❤️ for chai lovers everywhere.*
