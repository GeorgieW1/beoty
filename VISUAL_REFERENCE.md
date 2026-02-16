# 🎨 Visual Reference Guide

## Color Palette

### Dark Professional Palette

```
┌─────────────────────────────────────────────────────────┐
│                    PRIMARY BACKGROUND                   │
│                        #0D0D0D                           │
│                      Near Black                          │
│                                                          │
│  Used for: Main background, sections, base layer        │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                   SECONDARY BACKGROUND                  │
│                        #1A1A1A                           │
│                      Dark Gray                           │
│                                                          │
│  Used for: Cards, secondary containers                  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    ACCENT/HIGHLIGHT                     │
│                        #C9A961                           │
│                      Muted Gold                          │
│                                                          │
│  Used for: Buttons, highlights, borders, interactive    │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                      FOREGROUND TEXT                     │
│                        #F2F2F2                           │
│                      Off-white                           │
│                                                          │
│  Used for: Primary text, headings, labels               │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    SECONDARY TEXT                        │
│                        #999999                           │
│                      Medium Gray                         │
│                                                          │
│  Used for: Secondary text, descriptions                 │
└─────────────────────────────────────────────────────────┘
```

---

## Typography System

### Font Stack

```
Headlines (Clash Display)
┌────────────────────────────────────────┐
│ Crafting Digital Experiences           │
│ BOLD · MODERN · SANS-SERIF             │
│ Weight: 600-700                         │
│ Letter-spacing: Normal                  │
└────────────────────────────────────────┘

Body Text (DM Sans)
┌────────────────────────────────────────┐
│ Full-stack developer specializing in   │
│ modern web applications with React...  │
│ REGULAR · READABLE · SANS-SERIF        │
│ Weight: 400-600                         │
│ Line-height: 1.6                        │
└────────────────────────────────────────┘

Taglines (Playfair Display)
┌────────────────────────────────────────┐
│ ✦ Creative Developer                   │
│ ELEGANT · SERIF · LIGHT                │
│ Weight: 400                             │
│ Tracking: Widest                        │
└────────────────────────────────────────┘
```

### Size Hierarchy

```
Display (7xl/8xl)      64-88px    → Main headlines
Heading 1 (6xl)        60px       → Section titles
Heading 2 (4xl)        36px       → Subsections
Body Large (lg)        18px       → Key text
Body Regular           16px       → Standard text
Body Small (sm)        14px       → Secondary text
Label (xs)             12px       → Tags, badges
```

---

## Component Styles

### Hero Section

```
╔══════════════════════════════════════════════════════════╗
║                     HERO SECTION                          ║
║                                                           ║
║  Background: Gradient (dark to darker)                   ║
║  Overlay: Subtle grid pattern                            ║
║  Content: Center-aligned                                 ║
║                                                           ║
║  ┌────────────────────────────────────────────────┐     ║
║  │ ✦ Creative Developer                   (small) │     ║
║  │                                                  │     ║
║  │ Crafting Digital                                │     ║
║  │ Experiences         (Clash Display, 8xl)       │     ║
║  │                                                  │     ║
║  │ Full-stack developer specializing...            │     ║
║  │                (DM Sans, lg)                    │     ║
║  │                                                  │     ║
║  │ ┌──────────────────────────────────────┐       │     ║
║  │ │ View Projects  (Gold Button)         │       │     ║
║  │ └──────────────────────────────────────┘       │     ║
║  │                      ↓ (Scroll indicator)       │     ║
║  └────────────────────────────────────────────────┘     ║
║                                                           ║
║  Animations:                                             ║
║  • Text reveals with stagger (150ms each)               ║
║  • Magnetic button effect on hover                       ║
║  • Animated scroll indicator bounce                      ║
╚══════════════════════════════════════════════════════════╝
```

### Feature Section (Bento Grid)

```
╔══════════════════════════════════════════════════════════╗
║                    FEATURE SECTION                        ║
║                                                           ║
║  ┌──────────────────────────┬───────────┐               ║
║  │                          │  React &  │               ║
║  │   Dashboard Video        │ Next.js   │               ║
║  │   (Large Block)          │ (Feature) │               ║
║  │   2 col × 2 row         │           │               ║
║  │                          ├───────────┤               ║
║  │                          │TypeScript │               ║
║  │   [Play Button]          │(Feature)  │               ║
║  │                          │           │               ║
║  └──────────────────────────┴───────────┘               ║
║                                                           ║
║  Tech Stack Grid:                                        ║
║  ┌────────────────────────────────────────┐             ║
║  │ [React] [Next.js] [TypeScript] [Tail]  │             ║
║  │    4-column responsive grid             │             ║
║  │    Gold icons, dark backgrounds         │             ║
║  └────────────────────────────────────────┘             ║
║                                                           ║
║  Live Status Block:                                      ║
║  ┌────────────────────────────────────────┐             ║
║  │ 🟢 Available for Projects              │             ║
║  │ Lagos, Nigeria                         │             ║
║  │ Open to freelance & full-time          │             ║
║  │ [Get in Touch →]                       │             ║
║  └────────────────────────────────────────┘             ║
║                                                           ║
║  Styling:                                                ║
║  • Cards: Dark backgrounds (#1A1A1A)                    ║
║  • Borders: Gold (#C9A961) on hover                     ║
║  • Hover: Scale 1.02 + border glow                      ║
║  • Animations: Fade in + scale on scroll                ║
╚══════════════════════════════════════════════════════════╝
```

### Header/Navigation

```
╔══════════════════════════════════════════════════════════╗
║  ┌────────────────────────────────────────────────────┐  ║
║  │ ☰  [Nav Links]    Dev    [Icons]    [Cart]       │  ║
║  └────────────────────────────────────────────────────┘  ║
║                                                           ║
║  Style Details:                                          ║
║  • Background: rgba(13,13,13,0.7)                       ║
║  • Backdrop: blur-xl (16px)                             ║
║  • Border: 1px gold with opacity                        ║
║  • Logo: "Dev" (Clash Display, bold)                    ║
║  • Text: Off-white (#F2F2F2)                            ║
║  • Hover: Gold accent color                             ║
║                                                           ║
║  Glassmorphism Effect:                                   ║
║  ┌─ Frosted Glass ──────────────────────────┐            ║
║  │ Blurred background shows through (16px)  │            ║
║  │ Semi-transparent dark layer (.7 opacity) │            ║
║  │ Subtle gold border for definition        │            ║
║  └──────────────────────────────────────────┘            ║
║                                                           ║
║  Mobile: Hamburger menu collapses navigation             ║
╚══════════════════════════════════════════════════════════╝
```

### Product Cards

```
╔────────────────────────────┐
│    PRODUCT CARD            │
│                            │
│  ┌──────────────────────┐ │
│  │  Product Image       │ │  Animation on scroll:
│  │  [Hover: Scale 1.1]  │ │  • Fade in + Scale up
│  │                      │ │  • Staggered by index
│  │  🏷️ Bestseller       │ │
│  │  (Gold Badge)        │ │
│  │        🛒            │ │
│  │  [Quick Add Button]  │ │
│  └──────────────────────┘ │
│                            │  Hover Effects:
│  Product Name              │  • Scale card to 1.02
│  Description               │  • Border becomes gold
│  $58  $68 ~~              │  • Image scales to 1.1
│  (Gold price)              │
│                            │
│  Colors:                   │
│  • Background: #1A1A1A     │
│  • Border: 1px gold        │
│  • Price: Gold (#C9A961)   │
│  • Badge: Gold/Red         │
└────────────────────────────┘
```

---

## Interactive Effects

### Magnetic Button

```
Normal State:
 ╭─────────────┐
 │ View Projects│
 └─────────────┘

Cursor Approaching (200px radius):
 ╭──────────────┐
 │ View Projects │  ← Button moves toward cursor
 └──────────────┘
    ↑
   Cursor

On Hover:
 ╭──────────────┐
 │ View Projects│  ← Magnetic effect at full strength
 └──────────────┘
   (0.3 strength = moderate pull)
```

### Custom Cursor

```
Default:
       •        ← Small gold dot

Over Interactive Elements:
      ◯         ← Expands to ring
      │
      ├─ Gold border
      └─ Expands on hover
         Scale: 1.5x

Behavior:
• Follows cursor smoothly
• Expands when hovering links/buttons
• Inverts colors on some elements
• Hides when mouse leaves window
```

### Parallax Scroll

```
Viewport
┌─────────────────────┐
│  Fast Moving Layer  │
│   (speed: 0.2)      │  ↑ Quick
├─────────────────────┤
│  Medium Layer       │
│   (speed: 0.5)      │  ↕ Medium
├─────────────────────┤
│  Slow Layer         │
│   (speed: 0.8)      │  ↓ Slow
└─────────────────────┘

Result: Depth effect as you scroll
```

---

## Animation Timings

### Stagger Timeline

```
Hero Section Load:
0ms   ├─ Tagline fades
150ms ├─ Headline appears + rises
300ms ├─ Description fades
450ms └─ Button appears + becomes magnetic

Duration: 600ms total
Easing: ease-out
```

### Hover Animation

```
Button Hover:
150ms ├─ Scale to 1.05
150ms ├─ Border glows
150ms └─ Background opacity change
Total: 150ms (boty-transition)
```

### Scroll Animation

```
On Viewport Enter:
700ms ├─ Cards fade in
700ms ├─ Cards scale from 0.95 to 1
100ms ├─ Staggered by index (80ms increments)
      └─ Creates cascade effect
```

---

## Spacing System

### Padding/Margin Values

```
Gap & Spacing Scale:
gap-1   = 4px
gap-2   = 8px
gap-3   = 12px
gap-4   = 16px
gap-6   = 24px
gap-8   = 32px
gap-12  = 48px
gap-16  = 64px
gap-20  = 80px
gap-24  = 96px
```

### Component Spacing

```
Section: py-24 (96px top & bottom)
Container: px-6 lg:px-8 (24px mobile, 32px desktop)
Cards: p-5 to p-8 (20-32px)
Grid Gaps: gap-6 (24px)
```

---

## Shadows & Depths

```
Subtle Shadow:
.boty-shadow
  box-shadow: multiple soft shadows
  Creates depth without heaviness

Card Hover:
  No shadow change
  Border animation provides feedback

Glass Effect:
  No hard shadows
  Relies on border + backdrop
  Creates floating effect
```

---

## Responsive Breakpoints

```
Mobile First:
(base)       < 640px   ← Default styles here
sm:          640px+    ← Tablet
md:          768px+    ← Tablet+
lg:          1024px+   ← Desktop
xl:          1280px+   ← Large desktop

Grid Columns:
Base: grid-cols-1       (1 column)
sm:  sm:grid-cols-2     (2 columns)
lg:  lg:grid-cols-4     (4 columns)

Font Sizes:
Base: text-base (16px)
sm:  sm:text-sm (14px)
lg:  lg:text-lg (18px)
```

---

## CSS Classes Reference

### Utility Classes

```
Colors:
.bg-background      Dark primary background
.text-foreground    Off-white text
.border-accent      Gold borders

Animations:
.animate-blur-in        Fade in with blur
.animate-letter-rise    Letter rise effect
.animate-scale-fade-in  Scale + fade
.animate-pulse-subtle   Subtle pulse

Effects:
.glass              Glassmorphism
.boty-shadow        Soft shadow
.boty-transition    Smooth animation (400ms)
```

### Custom Properties

```
Typography:
--font-display      Clash Display (titles)
--font-sans         DM Sans (body)
--font-serif        Playfair Display (accents)

Colors:
--background        Primary dark
--foreground        Off-white text
--accent            Muted gold
--card              Card backgrounds
--border            Border color
```

---

## Design Tokens

### Complete Token Map

```
Design Token          Value          Usage
─────────────────────────────────────────────
Background           #0D0D0D         Main surface
Foreground           #F2F2F2         Primary text
Accent               #C9A961         Interactive
Card                 #1A1A1A         Secondary surface
Border               #2A2A2A         Dividers
Muted-fg             #999999         Secondary text
Destructive          #FF6B6B         Error state
Border-radius        1rem (16px)     Default corners
Shadow-md            See globals.css Premium depth
Transition-timing    400ms           Default animation
```

---

## Usage Examples

### Creating a Custom Section

```tsx
<section className="py-24 bg-background relative">
  <div className="absolute inset-0 bg-gradient-to-b from-background to-[#1a1a1a]" />
  
  <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
    <h2 className="font-display text-6xl text-foreground">
      Your Title <span className="text-accent">Here</span>
    </h2>
    
    <button className="bg-accent text-accent-foreground hover:bg-accent/90">
      Click Me
    </button>
  </div>
</section>
```

### Custom Card Component

```tsx
<div className="bg-card border border-accent/10 hover:border-accent/30 rounded-2xl p-8">
  <h3 className="text-foreground font-semibold mb-2">Title</h3>
  <p className="text-foreground/70">Description</p>
</div>
```

---

**End of Visual Reference Guide**

For questions about colors, typography, or spacing, refer back to this guide!
