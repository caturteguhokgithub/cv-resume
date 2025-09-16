# Web CV - Next.js Resume Portfolio

A modern resume and portfolio website built with Next.js 15, React 18, and TypeScript.

## Recent Updates

This project has been updated to use the latest Next.js App Router structure and dependencies:

### Dependencies Updated

- **Next.js**: `12` → `15.5.3`
- **React**: `17.0.1` → `18.3.1`
- **TypeScript**: `4.1.3` → `5.7.2`
- **Tailwind CSS**: `3.4.1` → `3.4.17`
- **All other dependencies** updated to their latest versions

### Project Structure Changes

- ✅ Migrated to **App Router** (Next.js 13+)
- ✅ Created `app/` directory with proper file conventions:
  - `layout.tsx` - Root layout
  - `page.tsx` - Home page
  - `loading.tsx` - Loading UI
  - `error.tsx` - Error boundary
  - `not-found.tsx` - 404 page
- ✅ Moved all assets from `assets/` to `public/` directory
- ✅ Updated configuration files for App Router compatibility

### Configuration Files Updated

- `next.config.js` - Updated for App Router and latest Next.js features
- `tsconfig.json` - Updated for TypeScript 5.7 and App Router
- `tailwind.config.js` - Updated for App Router compatibility
- `eslint.config.mjs` - Added ESLint configuration
- `postcss.config.mjs` - Added PostCSS configuration

## Getting Started

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3015](http://localhost:3015) in your browser.

## Project Structure

```
web-cv/
├── app/                    # App Router directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── loading.tsx        # Loading UI
│   ├── error.tsx          # Error boundary
│   └── not-found.tsx      # 404 page
├── components/            # Reusable components
├── pages/                 # Legacy pages (for compatibility)
├── public/                # Static assets
├── utils/                 # Utility functions
└── helpers/               # Helper functions
```

## Features

- ⚡ **Next.js 15** with App Router
- ⚛️ **React 18** with latest features
- 🎨 **Tailwind CSS** for styling
- 📱 **Responsive design**
- 🚀 **TypeScript** for type safety
- 🎭 **Framer Motion** for animations
- 📄 **PDF resume** download

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Notes

- The project maintains backward compatibility with the existing pages structure
- All assets have been moved to the `public/` directory as per Next.js best practices
- The App Router is enabled alongside the existing Pages Router for gradual migration
