# 📂 SoumyaRanjan Sahoo - Portfolio Documentation

Welcome to your personalized, AI-powered portfolio website! This guide will help you understand the structure, how to edit content, and how to maintain the site.

---
- Portfolio preview: [Visit Now](https://soumya074.github.io/soumya_Portfolio/)
## 💻 Running Locally

If you have downloaded this project to your local machine, follow these steps to run it:

### 1. Prerequisites
*   **Node.js** (v16 or higher) installed.
*   A **Code Editor** (like VS Code).

### 2. Installation
Open your terminal in the project folder and run:

```bash
npm install
```

### 3. Setup API Key
To make the AI Chatbot work locally, you need to tell the app your Gemini API Key.

1.  Create a file named `.env` in the root folder.
2.  Add this line inside it:
    ```
    VITE_API_KEY=your_actual_api_key_here
    ```
    *(Get your key from [aistudio.google.com](https://aistudio.google.com))*

### 4. Start the App
Run the development server:

```bash
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173`) in your browser.

---

## 🚀 Quick Start: How to Edit Content

You **do not** need to edit code to change your personal details, projects, or text. 

**Everything is controlled by one file:** `data.ts`.

### 1. Open `data.ts`
This file is located in the root directory (or `src/` depending on your setup, but here it is alongside `App.tsx`).

### 2. What you can change:

*   **`personalDetails`**:
    *   **`avatar`**: The URL for the 3D character on the home screen. 
        *   *Pro Tip*: Use a transparent PNG for the best "Holographic/Floating" effect.
        *   The system now applies a **pulsating glow** automatically to whatever image you put here.
    *   Update `name`, `role`, `email`, `phone`, etc.
    *   Update `social` links (GitHub, LinkedIn, etc.).
    *   Update your `bio` and `leadership` descriptions.
*   **`siteConfig`**:
    *   Change section titles (e.g., change "Selected Projects" to "My Work").
    *   Change the **Marquee** scrolling text.
    *   Change the AI Chat's welcome message.
*   **`philosophy`**:
    *   This controls the "My Strengths" section. Add or remove strengths here.
*   **`skills`**:
    *   A simple list of strings. Add "React Native" or "Node.js" here, and it will appear in the About section and **automatically** be taught to the AI.
*   **`projects`**:
    *   Add new projects here.
    *   Required fields: `id`, `title`, `category`, `image`, `year`.
    *   Optional: `description` (Used by the AI to explain your work).
*   **`services`**:
    *   Update the "Expertise" section cards.

---

## 🤖 AI Chatbot (Gemini Integration)

Your portfolio includes "SR-Bot", a custom AI that answers questions about you.

### How it works:
The file `services/geminiService.ts` automatically reads the data from `data.ts`. It constructs a "System Instruction" prompt that tells the AI who you are, what your skills are, and what projects you have built.

**Note:**
*   For the AI to work, you need a **Gemini API Key**.
*   The app expects `process.env.API_KEY` (in production) or `VITE_API_KEY` (locally).

---

## 🎨 Styling & Customization

This project uses **Tailwind CSS** and **Framer Motion**.

### 1. Colors & Fonts
*   **Fonts**: The site uses `Inter` (Body) and `Syne` (Headings). These are loaded in `index.html`.
*   **Colors**: The site is primarily monochrome (Black/White/Gray) with **Blue** accents.
    *   To change the accent color, search for `blue-500` or `blue-600` in the component files and replace them with your desired Tailwind color (e.g., `emerald-500`, `purple-600`).

### 2. Dark Mode
*   The site defaults to **Dark Mode**.
*   It uses the `dark` class on the HTML element.
*   Logic is handled in `App.tsx`.
*   Tailwind classes use the `dark:` prefix (e.g., `bg-white dark:bg-black`).

### 3. Animations
*   Animations are handled by **Framer Motion**.
*   **Hero Avatar**: The 3D robot now features a custom `drop-shadow` animation that pulses in the `Hero.tsx` file.

---

## 📁 Project Structure

```
/
├── index.html              # Entry HTML (Fonts, Tailwind CDN)
├── index.tsx               # React Entry Point
├── App.tsx                 # Main Layout & Component Assembly
├── data.ts                 # 🛑 EDIT THIS FILE FOR CONTENT
├── types.ts                # TypeScript Definitions
├── package.json            # Project Dependencies
├── vite.config.ts          # Build Configuration
├── services/
│   └── geminiService.ts    # AI Logic
├── components/
│   ├── Header.tsx          # Navigation & Theme Toggle
│   ├── Hero.tsx            # 3D Avatar & Intro
│   ├── About.tsx           # Bio & Skills
│   ├── Philosophy.tsx      # Strengths Section (Grid Layout)
│   ├── Work.tsx            # Projects Showcase
│   ├── Services.tsx        # Expertise Cards
│   ├── Contact.tsx         # Footer & Contact Info
│   ├── AIChat.tsx          # Floating Chat Widget
│   └── ui/                 # Reusable UI Components
│       ├── CustomCursor.tsx
│       ├── Marquee.tsx
│       ├── SectionHeader.tsx
│       └── ScrollToTop.tsx
```

---

## 🛠️ Adding a New Section

If you want to add a "Blog" section in the future:

1.  Create `components/Blog.tsx`.
2.  Add your data to `data.ts` (e.g., `export const blogs = [...]`).
3.  Import `blogs` in `Blog.tsx` and map over it.
4.  Import `Blog` in `App.tsx` and place it where you want.

---

## 🚀 Deployment

This project is a standard React Single Page Application (SPA).

1.  **Build Command**: `npm run build`
2.  **Environment Variables**: Set `API_KEY` to your Google Gemini API key in your hosting provider's settings (Netlify, Vercel, etc.).

### Vercel / Netlify
Just connect your GitHub repository. The framework should be detected automatically. **Don't forget to add the Environment Variable!**

---

**Enjoy your new portfolio!**
