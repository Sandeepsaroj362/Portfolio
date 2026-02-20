# 🚀 Sandeep Portfolio

A modern, fully animated developer portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Designed for performance, responsiveness, SEO optimization, and smooth UI interactions.

---

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Deployment:** Vercel

---

## 📦 Installation & Setup

### 1️⃣ Create Project Directory

⚠️ Do NOT run npm commands inside your Windows user folder.

```bash
mkdir C:\Projects\sandeep-portfolio
cd C:\Projects\sandeep-portfolio
```

Copy all project files into this folder.

---

### 2️⃣ Install Dependencies

Make sure `package.json` exists inside the project folder, then run:

```bash
npm install
```

---

### 3️⃣ Start Development Server

```bash
npm run dev
```

Open your browser:

```
http://localhost:3000
```

---

## ❌ Common Error

If npm throws an error, ensure you're inside the project root.

Incorrect directory:
```
C:\Users\HP\
```

Correct directory:
```
C:\Projects\sandeep-portfolio\
```

All npm commands must be executed where `package.json` exists.

---

## 📁 Project Structure

```
sandeep-portfolio/
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   └── globals.css
    └── components/
        ├── data.ts
        ├── hooks.ts
        ├── utils.ts
        ├── Loader.tsx
        ├── Nav.tsx
        ├── ScrollProgress.tsx
        ├── Hero.tsx
        ├── ImageViewer360.tsx
        ├── sections.tsx
        └── About/
        └── Experience/
        └── Projects/
        └── Skills/
        └── Leadership/
        └── Contact/
        └── Footer/
```

---

## 🎨 Customization

### Update Portfolio Content
Edit:
```
src/components/data.ts
```

---

### Add Resume PDF

1. Place your file inside:
```
public/resume.pdf
```

2. Update `downloadResume()` inside:
```
src/components/utils.ts
```

Example:
```ts
export const downloadResume = () => {
  window.open("/resume.pdf", "_blank");
};
```

---

### Replace Profile Image

Inside:
```
src/components/ImageViewer360.tsx
```

Example:
```tsx
<img
  src="/profile.jpg"
  alt="Sandeep Saroj"
  className="rounded-2xl w-72 h-72 object-cover"
/>
```

Place image inside `/public`.

---

### Modify Theme Colors

Edit:
```
src/app/globals.css
```

---

## 🏗 Production Build

Before deployment, verify build:

```bash
npm run build
```

If the build completes successfully, the project is production-ready.

---

## 🌍 Deployment (Vercel)

Install Vercel CLI:

```bash
npm install -g vercel
```

Deploy:

```bash
vercel
```

The CLI automatically detects the Next.js configuration.

---

## 📈 Features

- Fully Responsive Design
- Smooth Page Animations
- Scroll Progress Indicator
- Animated Hero Section
- 3D Image Viewer
- Modular Component Architecture
- SEO Metadata Configuration
- Optimized for Performance

---

## 📄 License

This project is open-source and available under the MIT License.

---

### 👨‍💻 Author

Sandeep Saroj  
Full Stack Developer  