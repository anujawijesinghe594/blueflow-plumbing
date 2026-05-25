// FILE STRUCTURE
// blueflow-plumbing/
// ├─ package.json
// ├─ tailwind.config.js
// ├─ postcss.config.js
// ├─ app/
// │  ├─ layout.tsx
// │  ├─ globals.css
// │  └─ page.tsx

// package.json
{
  "name": "blueflow-plumbing",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  }
}

// app/layout.tsx
export const metadata = {
  title: 'BlueFlow Plumbing Services',
  description: 'Fast, Reliable Plumbing Solutions — 24/7 Emergency Service in Austin, Texas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

// app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  font-family: Arial, sans-serif;
}

// app/page.tsx
// Paste the full BlueFlow Plumbing website code from the previous canvas file named:
// "Blueflow-plumbing-website-code"
// directly here replacing this comment.
