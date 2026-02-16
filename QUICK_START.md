# Quick Start Guide - Personalized Boty Portfolio Template

## 🚀 Getting Started

Your Boty template has been transformed into a **premium professional portfolio** with advanced animations and dark mode aesthetics. Here's what's new and how to customize it further.

---

## 📦 Installation & Setup

```bash
# Install dependencies (automatically installed)
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

Visit `http://localhost:3000` to see your portfolio in action.

---

## 🎨 What's Changed

### Visual Transformation
- ✨ **Dark Professional Theme**: Deep black background (#0D0D0D) with off-white text
- ✨ **Premium Gold Accents**: Muted gold (#C9A961) for important elements
- ✨ **Modern Typography**: Clash Display for headlines, DM Sans for body
- ✨ **Advanced Animations**: Framer Motion-powered reveal effects

### Key New Features
1. **Magnetic Buttons** - CTAs pull toward your cursor
2. **Custom Cursor** - Gold circle cursor that expands on hover
3. **Text Reveal Animation** - Letter-by-letter rise effect on hero
4. **Tech Stack Showcase** - Bento grid showcasing your expertise
5. **Parallax Scrolling** - Smooth depth effects as you scroll
6. **Glassmorphism Header** - Premium frosted glass navigation

---

## 🎯 Customization Guide

### 1. Update Hero Section Copy
**File**: `components/boty/hero.tsx`

```tsx
// Change the headline
<motion.h2>
  Crafting Digital
  <br />
  <span className="text-accent">Experiences</span>
</motion.h2>

// Change the description
<motion.p>
  Your custom description here...
</motion.p>
```

### 2. Customize Tech Stack
**File**: `components/boty/feature-section.tsx`

```tsx
const techStack = [
  {
    icon: Code2,
    title: 'React & Next.js',
    description: 'Your description here',
  },
  // Add more tech items
];
```

### 3. Update Logo/Branding
**File**: `components/boty/header.tsx`

```tsx
<Link href="/" className="absolute left-1/2 -translate-x-1/2">
  <h1 className="font-display text-2xl font-bold">Your Brand</h1>
</Link>
```

### 4. Change Availability Status
**File**: `components/boty/feature-section.tsx`

```tsx
<h3 className="text-3xl font-display text-foreground mb-4">
  Your custom status here
</h3>
<p className="text-foreground/70 text-sm mb-6">Your location</p>
```

### 5. Update Metadata
**File**: `app/layout.tsx`

```tsx
export const metadata: Metadata = {
  title: 'Your Name — Portfolio',
  description: 'Your custom description',
  keywords: ['your', 'keywords', 'here'],
};
```

---

## 🎨 Color System

### Primary Colors
- **Background**: `#0D0D0D` (use as `bg-background`)
- **Foreground**: `#F2F2F2` (use as `text-foreground`)
- **Accent**: `#C9A961` (use as `bg-accent`, `text-accent`)

### Using Colors in Components
```tsx
// Dark card with gold border
<div className="bg-card border border-accent/20 hover:border-accent/40">
  Content here
</div>

// Gold button
<button className="bg-accent text-accent-foreground hover:bg-accent/90">
  Click me
</button>
```

---

## ✨ Custom Hooks

### useMagneticCursor
Make any element magnetic to the cursor:

```tsx
import { useMagneticCursor } from '@/hooks/useMagneticCursor';

export function MyComponent() {
  const { elementRef, position } = useMagneticCursor(0.3);
  
  return (
    <div ref={elementRef} style={{ transform: `translate(${position.x}px, ${position.y}px)` }}>
      I'm magnetic!
    </div>
  );
}
```

### useParallax
Add parallax scroll effect to elements:

```tsx
import { useParallax } from '@/hooks/useParallax';

export function MyComponent() {
  const { elementRef, offset } = useParallax(0.5);
  
  return (
    <div 
      ref={elementRef}
      style={{ transform: `translateY(${offset.y}px)`, opacity: offset.opacity }}
    >
      Parallax content
    </div>
  );
}
```

---

## 🎬 Animation Framework

All animations use **Framer Motion** for smooth 60fps performance.

### Basic Animation Pattern
```tsx
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

<motion.div variants={containerVariants} initial="hidden" animate="visible">
  <motion.div variants={itemVariants}>Item 1</motion.div>
  <motion.div variants={itemVariants}>Item 2</motion.div>
</motion.div>
```

---

## 📱 Responsive Design

The template is mobile-first and fully responsive.

### Breakpoints
- `sm:` - 640px (tablets)
- `md:` - 768px (tablets/desktops)
- `lg:` - 1024px (desktops)
- `xl:` - 1280px (large desktops)

### Example
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* 1 col mobile, 2 cols tablet, 4 cols desktop */}
</div>
```

---

## 🔧 Important Files

| File | Purpose | Customization |
|------|---------|---------------|
| `app/layout.tsx` | Root layout, fonts, metadata | Update title, fonts |
| `app/globals.css` | Global styles, animations, variables | Modify colors, animations |
| `components/boty/hero.tsx` | Hero section | Update copy, CTA |
| `components/boty/feature-section.tsx` | Tech stack showcase | Update tech items, status |
| `components/boty/header.tsx` | Navigation | Update logo, links |
| `components/boty/product-grid.tsx` | Product showcase | Update products, styling |

---

## 🎨 CSS Custom Properties

Access design tokens as CSS variables:

```css
/* Colors */
var(--background)           /* #0D0D0D */
var(--foreground)           /* #F2F2F2 */
var(--accent)               /* #C9A961 */
var(--card)                 /* #1A1A1A */
var(--border)               /* #2A2A2A */

/* Effects */
.glass                      /* Glassmorphism */
.boty-shadow               /* Premium shadow */
.boty-transition           /* Smooth animation */
.animate-blur-in           /* Blur reveal */
.animate-letter-rise       /* Letter rise animation */
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push your changes to GitHub
2. Connect repository to Vercel
3. Vercel automatically deploys on push

```bash
# Or deploy directly from CLI
pnpm exec vercel --prod
```

### Environment Variables
Add to `.env.local` if needed:
```env
NEXT_PUBLIC_SITE_URL=your-domain.com
```

---

## 📚 Documentation

- **Framer Motion**: https://www.framer.com/motion/
- **Next.js**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Shadcn/ui**: https://ui.shadcn.com

---

## 🐛 Troubleshooting

### Animations not working?
- Ensure Framer Motion is installed: `pnpm ls framer-motion`
- Clear `.next` build cache: `rm -rf .next`
- Restart dev server: `pnpm dev`

### Custom cursor not showing?
- Check if `CustomCursor` component is in `layout.tsx`
- Verify CSS is loading: `app/globals.css`
- Check browser console for errors

### Colors not updating?
- CSS variables are in `:root` section of `globals.css`
- Clear browser cache
- Check if dark mode is enabled

---

## 💡 Pro Tips

1. **Use Tailwind CSS**: All styling uses utility classes - no custom CSS needed
2. **Leverage Motion**: Framer Motion is already imported in hero and feature sections
3. **Magnetic Effects**: Add `useMagneticCursor` to any button for premium feel
4. **Dark Mode**: All components automatically use dark theme
5. **Performance**: Animations use GPU acceleration - safe for performance

---

## 🎯 Next Steps

1. ✅ Update hero section copy to your bio
2. ✅ Change logo to your name/brand
3. ✅ Update tech stack items to match your skills
4. ✅ Modify availability status
5. ✅ Update contact email in feature section
6. ✅ Add your projects to product grid
7. ✅ Deploy to Vercel

---

## 📧 Support

For issues or questions:
- Check the PERSONALIZATION_NOTES.md for detailed info
- Review IMPLEMENTATION_CHECKLIST.md for what's changed
- Inspect component files for code examples

---

**Your portfolio is ready to showcase your work! 🚀**

Happy building! 
