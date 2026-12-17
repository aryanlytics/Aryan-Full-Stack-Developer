/**
 * TAILWIND CSS COMPLETE REFERENCE
 * ================================
 * This file explains every concept you asked about with practical examples.
 */

// ============================================================================
// 1. TAILWIND GRID SYSTEM
// ============================================================================

/**
 * BASIC GRID CONTAINER
 * --------------------
 * display: grid + column/row definitions
 */
const gridBasics = `
<!-- Default: 1 column -->
<div class="grid">...</div>

<!-- Explicit columns -->
<div class="grid grid-cols-3">           <!-- 3 equal columns (1fr 1fr 1fr) -->
<div class="grid grid-cols-4">           <!-- 4 equal columns -->
<div class="grid grid-cols-12">          <!-- 12-column grid (like Bootstrap) -->

<!-- Custom column widths -->
<div class="grid grid-cols-[1fr_2fr_1fr]">        <!-- 1:2:1 ratio -->
<div class="grid grid-cols-[200px_1fr_100px]">    <!-- fixed + fluid + fixed -->
<div class="grid grid-cols-[auto_1fr_auto]">      <!-- content-based + fluid -->
<div class="grid grid-cols-[repeat(3,minmax(200px,1fr))]">  /* responsive minmax */
`

/**
 * GRID ROWS
 * ---------
 */
const gridRows = `
<div class="grid grid-rows-3">           <!-- 3 equal rows -->
<div class="grid grid-rows-[100px_1fr]"> <!-- fixed + fluid -->
<div class="grid grid-rows-[auto_1fr_auto]">  <!-- header/content/footer -->
`

/**
 * GAP (GUTTERS)
 * -------------
 */
const gridGap = `
<div class="grid gap-4">                 <!-- 1rem = 16px all sides -->
<div class="grid gap-x-4 gap-y-8">       <!-- horizontal 1rem, vertical 2rem -->
<div class="grid gap-2 md:gap-6 lg:gap-8">  /* responsive gaps */
`

/**
 * PLACING ITEMS - COLUMN SPAN
 * ---------------------------
 * How many columns an item spans
 */
const colSpan = `
<!-- Span N columns -->
<div class="col-span-1">  <!-- default -->
<div class="col-span-2">  <!-- spans 2 columns -->
<div class="col-span-3">  <!-- spans 3 columns -->
<div class="col-span-full"> <!-- spans all columns -->

<!-- Start/End lines (like grid-column: 2 / 4) -->
<div class="col-start-2 col-end-4">    <!-- starts at line 2, ends at line 4 -->
<div class="col-start-auto col-end-auto">  /* default */
`

/**
 * PLACING ITEMS - ROW SPAN
 * ------------------------
 */
const rowSpan = `
<div class="row-span-2">       <!-- spans 2 rows -->
<div class="row-span-3">       <!-- spans 3 rows -->
<div class="row-span-full">    <!-- spans all rows -->
<div class="row-start-2 row-end-4">  <!-- explicit lines -->
`

/**
 * RESPONSIVE GRID - THE KEY PATTERN
 * ---------------------------------
 * Mobile-first: base = mobile, then override at breakpoints
 */
const responsiveGrid = `
<!-- 1 col mobile, 2 tablet, 3 desktop, 4 large -->
<div class="grid 
  grid-cols-1 
  sm:grid-cols-2 
  md:grid-cols-3 
  lg:grid-cols-4 
  xl:grid-cols-5 
  gap-4 md:gap-6 lg:gap-8">

<!-- Complex: different spans at different breakpoints -->
<div class="grid grid-cols-12 gap-4">
  <!-- Sidebar: full width mobile, 3/12 tablet, 2/12 desktop -->
  <aside class="col-span-12 md:col-span-3 lg:col-span-2">Sidebar</aside>
  
  <!-- Main: full width mobile, 9/12 tablet, 10/12 desktop -->
  <main class="col-span-12 md:col-span-9 lg:col-span-10">Main</main>
</div>
`

// ============================================================================
// 2. TAILWIND BREAKPOINTS (RESPONSIVENESS)
// ============================================================================

/**
 * DEFAULT BREAKPOINTS (mobile-first)
 * ----------------------------------
 * Each breakpoint = MIN-WIDTH media query
 */
const breakpoints = `
/* 
  sm:  @media (min-width: 640px)   - Small tablets, large phones
  md:  @media (min-width: 768px)   - Tablets
  lg:  @media (min-width: 1024px)  - Laptops
  xl:  @media (min-width: 1280px)  - Desktops
  2xl: @media (min-width: 1536px)  - Large desktops
*/

/* USAGE: prefix any utility with breakpoint: */
<div class="text-base sm:text-lg md:text-xl lg:text-2xl">
  <!-- 16px → 18px → 20px → 24px -->
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  <!-- 1 col → 2 cols → 3 cols -->
</div>

<div class="hidden md:block">           /* Hide mobile, show tablet+ */
<div class="md:hidden">                 /* Show mobile, hide tablet+ */
<div class="flex md:hidden lg:flex">    /* Show mobile + large, hide tablet */
`

/**
 * CUSTOM BREAKPOINTS (tailwind.config.js)
 * ---------------------------------------
 */
const customBreakpoints = `
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    screens: {
      'xs': '480px',      // Extra small phones
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl': '1920px',    // Ultra-wide
      'tall': { 'raw': '(min-height: 800px)' },  // Height-based
      'hover': { 'raw': '(hover: hover)' },      // Capability-based
    }
  }
}
`

/**
 * CONTAINER QUERIES (modern)
 * --------------------------
 * Style based on PARENT size, not viewport
 */
const containerQueries = `
/* Enable in tailwind.config.js: */
module.exports = {
  future: { containerQueries: true }
}

/* Usage: */
<div class="@container">
  <div class="@lg:grid @lg:grid-cols-3">
    <!-- This grid activates when PARENT is > 1024px -->
  </div>
</div>
`

// ============================================================================
// 3. HIDE/SHOW BASED ON VIEWPORT
// ============================================================================

/**
 * DISPLAY UTILITIES
 * -----------------
 */
const displayUtils = `
/* Display values */
.block          { display: block; }
.inline-block   { display: inline-block; }
.inline         { display: inline; }
.flex           { display: flex; }
.inline-flex    { display: inline-flex; }
.grid           { display: grid; }
.inline-grid    { display: inline-grid; }
.table          { display: table; }
.hidden         { display: none; }

/* RESPONSIVE HIDE/SHOW */
<div class="hidden md:block">           /* Hidden < 768px, block >= 768px */
<div class="block md:hidden">           /* Block < 768px, hidden >= 768px */
<div class="flex lg:hidden xl:flex">    /* Flex on mobile + xl, hidden lg */
<div class="grid lg:hidden">            /* Grid on mobile/tablet, hidden desktop */

/* PRINT SPECIFIC */
<div class="print:hidden">              /* Hidden when printing */
<div class="hidden print:block">        /* Only visible when printing */
`

// ============================================================================
// 4. CSS UNITS IN TAILWIND
// ============================================================================

/**
 * VIEWPORT UNITS
 * --------------
 */
const viewportUnits = `
/* Viewport Width/Height */
.w-full         { width: 100%; }
.w-screen       { width: 100vw; }      /* Full viewport width */
.h-screen       { height: 100vh; }     /* Full viewport height */
.h-dvh          { height: 100dvh; }    /* Dynamic viewport height (mobile address bar) */
.h-svh          { height: 100svh; }    /* Small viewport height */
.h-lvh          { height: 100lvh; }    /* Large viewport height */
.min-h-screen   { min-height: 100vh; }
.max-h-screen   { max-height: 100vh; }

/* Viewport-based sizing */
.w-1/2          { width: 50%; }
.w-1/3          { width: 33.333%; }
.w-2/3          { width: 66.666%; }
.w-1/4          { width: 25%; }
.w-3/4          { width: 75%; }
.w-1/5          { width: 20%; }
.w-1/6          { width: 16.666%; }
.w-5/6          { width: 83.333%; }
.w-1/12         { width: 8.333%; }

/* Max-width constraints */
.max-w-xs       { max-width: 20rem; }    /* 320px */
.max-w-sm       { max-width: 24rem; }    /* 384px */
.max-w-md       { max-width: 28rem; }    /* 448px */
.max-w-lg       { max-width: 32rem; }    /* 512px */
.max-w-xl       { max-width: 36rem; }    /* 576px */
.max-w-2xl      { max-width: 42rem; }    /* 672px */
.max-w-3xl      { max-width: 48rem; }    /* 768px */
.max-w-4xl      { max-width: 56rem; }    /* 896px */
.max-w-5xl      { max-width: 64rem; }    /* 1024px */
.max-w-6xl      { max-width: 72rem; }    /* 1152px */
.max-w-7xl      { max-width: 80rem; }    /* 1280px */
.max-w-full     { max-width: 100%; }
.max-w-screen-sm  { max-width: 640px; }
.max-w-screen-md  { max-width: 768px; }
.max-w-screen-lg  { max-width: 1024px; }
.max-w-screen-xl  { max-width: 1280px; }
.max-w-screen-2xl { max-width: 1536px; }
`

/**
 * REM UNITS (Root EM)
 * -------------------
 * 1rem = 16px (default browser font-size)
 * Tailwind spacing scale: 0.25rem increments
 */
const remUnits = `
/* SPACING SCALE (padding, margin, gap, etc.) */
0      = 0rem      = 0px
0.5    = 0.125rem  = 2px
1      = 0.25rem   = 4px
1.5    = 0.375rem  = 6px
2      = 0.5rem    = 8px
2.5    = 0.625rem  = 10px
3      = 0.75rem   = 12px
3.5    = 0.875rem  = 14px
4      = 1rem      = 16px
5      = 1.25rem   = 20px
6      = 1.5rem    = 24px
7      = 1.75rem   = 28px
8      = 2rem      = 32px
9      = 2.25rem   = 36px
10     = 2.5rem    = 40px
11     = 2.75rem   = 44px
12     = 3rem      = 48px
14     = 3.5rem    = 56px
16     = 4rem      = 64px
20     = 5rem      = 80px
24     = 6rem      = 96px
28     = 7rem      = 112px
32     = 8rem      = 128px
36     = 9rem      = 144px
40     = 10rem     = 160px
44     = 11rem     = 176px
48     = 12rem     = 192px
52     = 13rem     = 208px
56     = 14rem     = 224px
60     = 15rem     = 240px
64     = 16rem     = 256px
72     = 18rem     = 288px
80     = 20rem     = 320px
96     = 24rem     = 384px

/* USAGE: p-4 = padding: 1rem (16px) */
.m-4       { margin: 1rem; }
.mx-auto   { margin-left: auto; margin-right: auto; }
.mt-8      { margin-top: 2rem; }
.p-6       { padding: 1.5rem; }
.px-4      { padding-left: 1rem; padding-right: 1rem; }
.py-8      { padding-top: 2rem; padding-bottom: 2rem; }
.gap-6     { gap: 1.5rem; }

/* TYPOGRAPHY SCALE */
.text-xs    { font-size: 0.75rem; line-height: 1rem; }     /* 12px */
.text-sm    { font-size: 0.875rem; line-height: 1.25rem; } /* 14px */
.text-base  { font-size: 1rem; line-height: 1.5rem; }      /* 16px */
.text-lg    { font-size: 1.125rem; line-height: 1.75rem; } /* 18px */
.text-xl    { font-size: 1.25rem; line-height: 1.75rem; }  /* 20px */
.text-2xl   { font-size: 1.5rem; line-height: 2rem; }      /* 24px */
.text-3xl   { font-size: 1.875rem; line-height: 2.25rem; } /* 30px */
.text-4xl   { font-size: 2.25rem; line-height: 2.5rem; }   /* 36px */
.text-5xl   { font-size: 3rem; line-height: 1; }           /* 48px */
.text-6xl   { font-size: 3.75rem; line-height: 1; }        /* 60px */
.text-7xl   { font-size: 4.5rem; line-height: 1; }         /* 72px */
.text-8xl   { font-size: 6rem; line-height: 1; }           /* 96px */
.text-9xl   { font-size: 8rem; line-height: 1; }           /* 128px */
`

/**
 * OTHER UNITS
 * -----------
 */
const otherUnits = `
/* PIXELS (arbitrary values) */
.w-[300px]    { width: 300px; }
.h-[50vh]     { height: 50vh; }
.p-[18px]     { padding: 18px; }
.gap-[2.5rem] { gap: 2.5rem; }

/* PERCENTAGES */
.w-full       { width: 100%; }
.w-1/2        { width: 50%; }
.h-full       { height: 100%; }

/* FRACTIONS (CSS Grid) */
.grid-cols-[1fr_2fr]     /* 1fr 2fr */
.grid-cols-[repeat(3,1fr)] /* 1fr 1fr 1fr */

/* MIN/MAX */
.min-w-0      { min-width: 0; }        /* Critical for flex/grid children */
.min-h-0      { min-height: 0; }
.max-w-none   { max-width: none; }
`

// ============================================================================
// 5. FLEXBOX COMPLETE GUIDE
// ============================================================================

/**
 * FLEX CONTAINER
 * --------------
 */
const flexContainer = `
/* ENABLE FLEX */
.flex         { display: flex; }
.inline-flex  { display: inline-flex; }

/* DIRECTION */
.flex-row         { flex-direction: row; }           /* Default: horizontal */
.flex-row-reverse { flex-direction: row-reverse; }   /* Horizontal, reversed */
.flex-col         { flex-direction: column; }        /* Vertical */
.flex-col-reverse { flex-direction: column-reverse; }/* Vertical, reversed */

/* RESPONSIVE DIRECTION */
<div class="flex flex-col md:flex-row">
  <!-- Column on mobile, Row on tablet+ -->
</div>

/* WRAP */
.flex-wrap        { flex-wrap: wrap; }           /* Wrap to next line */
.flex-wrap-reverse{ flex-wrap: wrap-reverse; }   /* Wrap to previous line */
.flex-nowrap      { flex-wrap: nowrap; }         /* Single line (default) */

/* JUSTIFY-CONTENT (MAIN AXIS) */
.justify-start    { justify-content: flex-start; }    /* Default: left/top */
.justify-end      { justify-content: flex-end; }      /* Right/bottom */
.justify-center   { justify-content: center; }        /* Centered */
.justify-between  { justify-content: space-between; } /* First/last at edges, equal space between */
.justify-around   { justify-content: space-around; }  /* Equal space around each */
.justify-evenly   { justify-content: space-evenly; }  /* Equal space everywhere */
.justify-stretch  { justify-content: stretch; }       /* Stretch (if no width set) */

/* ALIGN-ITEMS (CROSS AXIS) */
.items-start      { align-items: flex-start; }    /* Top/left */
.items-end        { align-items: flex-end; }      /* Bottom/right */
.items-center     { align-items: center; }        /* Centered vertically/horizontally */
.items-baseline   { align-items: baseline; }      /* Text baseline aligned */
.items-stretch    { align-items: stretch; }       /* Stretch to fill (default) */

/* ALIGN-CONTENT (MULTI-LINE CROSS AXIS) */
.content-start    { align-content: flex-start; }
.content-end      { align-content: flex-end; }
.content-center   { align-content: center; }
.content-between  { align-content: space-between; }
.content-around   { align-content: space-around; }
.content-evenly   { align-content: space-evenly; }
.content-stretch  { align-content: stretch; }     /* Default */

/* GAP */
.gap-4            { gap: 1rem; }
.gap-x-4          { column-gap: 1rem; }
.gap-y-4          { row-gap: 1rem; }
`

/**
 * FLEX ITEMS
 * ----------
 */
const flexItems = `
/* FLEX GROW / SHRINK / BASIS */
.flex-1           { flex: 1 1 0%; }        /* Grow/shrink equally, base 0 */
.flex-auto        { flex: 1 1 auto; }      /* Grow/shrink, base = content size */
.flex-initial     { flex: 0 1 auto; }      /* Don't grow, can shrink, base = content */
.flex-none        { flex: none; }          /* Don't grow/shrink, base = content */

/* INDIVIDUAL PROPERTIES */
.flex-grow        { flex-grow: 1; }
.flex-grow-0      { flex-grow: 0; }
.flex-shrink      { flex-shrink: 1; }
.flex-shrink-0    { flex-shrink: 0; }      /* Prevent shrinking (important!) */

/* BASIS (initial size before grow/shrink) */
.basis-1/2        { flex-basis: 50%; }
.basis-1/3        { flex-basis: 33.333%; }
.basis-full       { flex-basis: 100%; }
.basis-auto       { flex-basis: auto; }
.basis-[200px]    { flex-basis: 200px; }

/* ALIGN-SELF (override align-items for single item) */
.self-auto        { align-self: auto; }
.self-start       { align-self: flex-start; }
.self-end         { align-self: flex-end; }
.self-center      { align-self: center; }
.self-stretch     { align-self: stretch; }
.self-baseline    { align-self: baseline; }

/* ORDER (visual reordering without HTML change) */
.order-first      { order: -9999; }
.order-last       { order: 9999; }
.order-none       { order: 0; }
.order-1          { order: 1; }
.order-2          { order: 2; }
.order-[999]      { order: 999; }
`

/**
 * FLEXBOX VISUAL CHEATSHEET
 * -------------------------
 * 
 * FLEX-ROW (default):
 * ┌─────────────────────────────────────┐
 * │  justify-content                    │
 * │  start:     [■][■][■]               │
 * │  center:       [■][■][■]            │
 * │  end:              [■][■][■]        │
 * │  between:  [■]       [■]       [■]  │
 * │  around:   [■]     [■]     [■]      │
 * │  evenly:  [■]   [■]   [■]   [■]     │
 * │                                     │
 * │  align-items (single line)          │
 * │  start:    ██  ████  █              │
 * │  center:     ██  ████  █            │
 * │  end:          ██  ████  █          │
 * │  stretch:  ████████████████████    │
 * └─────────────────────────────────────┘
 * 
 * FLEX-COL:
 * ┌─────────────────────────────────────┐
 * │  justify-content (vertical)         │
 * │  start:    █                        │
 * │            ████                     │
 * │            █                        │
 * │  center:       █                    │
 * │              ████                   │
 * │              █                      │
 * │  between:  █                        │
 * │                              ████   │
 * │                              █      │
 * │                                     │
 * │  align-items (horizontal)           │
 * │  start:    █  ████  █               │
 * │  center:    █  ████  █              │
 * │  end:       █  ████  █              │
 * │  stretch:  ████████████████████    │
 * └─────────────────────────────────────┘
 * 
 * MAIN AXIS = flex-direction direction
 * CROSS AXIS = perpendicular to main axis
 * 
 * flex-row:    main = horizontal, cross = vertical
 * flex-col:    main = vertical, cross = horizontal
 */

// ============================================================================
// 6. PRACTICAL PATTERNS
// ============================================================================

/**
 * HOLY GRAIL LAYOUT (Header, Sidebar, Main, Footer)
 * --------------------------------------------------
 */
const holyGrail = `
<div class="grid min-h-screen grid-rows-[auto_1fr_auto] grid-cols-[auto_1fr]">
  <!-- Header: spans both columns -->
  <header class="col-span-2">Header</header>
  
  <!-- Sidebar: fixed width -->
  <aside class="w-64 bg-gray-100">Sidebar</aside>
  
  <!-- Main: fluid -->
  <main class="min-w-0">Main</main>
  
  <!-- Footer: spans both columns -->
  <footer class="col-span-2">Footer</footer>
</div>

/* RESPONSIVE: Stack on mobile */
<div class="grid min-h-screen grid-cols-1 md:grid-cols-[250px_1fr] md:grid-rows-[auto_1fr_auto]">
  <header class="md:col-span-2">Header</header>
  <aside>Sidebar</aside>
  <main class="min-w-0">Main</main>
  <footer class="md:col-span-2">Footer</footer>
</div>
`

/**
 * CARD GRID (Auto-fit columns)
 * ----------------------------
 */
const cardGrid = `
/* Columns adapt to container width - no breakpoints needed! */
<div class="grid gap-6 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
  <article class="card">Card 1</article>
  <article class="card">Card 2</article>
  <article class="card">Card 3</article>
  <!-- Automatically 1/2/3/4 columns based on space -->
</div>

/* With minimum 300px, max 1fr */
<div class="grid gap-6 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
  <!-- auto-fill keeps empty tracks, auto-fit collapses them -->
</div>
`

/**
 * CENTERED CONTENT (Vertical + Horizontal)
 * ----------------------------------------
 */
const centered = `
/* FLEX METHOD */
<div class="flex min-h-screen items-center justify-center">
  <div>Perfectly centered</div>
</div>

/* GRID METHOD (simpler) */
<div class="grid min-h-screen place-items-center">
  <div>Perfectly centered</div>
</div>

/* GRID: place-items = align-items + justify-items */
.place-items-center    { place-items: center; }
.place-items-start     { place-items: start; }
.place-items-end       { place-items: end; }
.place-items-stretch   { place-items: stretch; }
`

/**
 * STICKY FOOTER
 * -------------
 */
const stickyFooter = `
/* FLEX */
<body class="flex min-h-screen flex-col">
  <header>Header</header>
  <main class="flex-1">Main content (grows)</main>
  <footer>Footer (sticks to bottom)</footer>
</body>

/* GRID */
<body class="grid min-h-screen grid-rows-[auto_1fr_auto]">
  <header>Header</header>
  <main>Main</main>
  <footer>Footer</footer>
</body>
`

/**
 * RESPONSIVE NAVBAR
 * -----------------
 */
const responsiveNavbar = `
<nav class="flex items-center justify-between px-4 py-3 bg-white border-b">
  <!-- Logo -->
  <a href="/" class="flex-shrink-0 text-xl font-bold">Logo</a>
  
  <!-- Desktop Links -->
  <div class="hidden md:flex md:items-center md:gap-8">
    <a href="#work" class="text-sm font-medium">Work</a>
    <a href="#about" class="text-sm font-medium">About</a>
    <a href="#contact" class="text-sm font-medium">Contact</a>
  </div>
  
  <!-- Mobile Menu Button -->
  <button class="md:hidden p-2" @click="mobileOpen = !mobileOpen">
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  </button>
</nav>

<!-- Mobile Dropdown -->
<div class="md:hidden" x-show="mobileOpen" x-transition>
  <a href="#work" class="block px-4 py-3">Work</a>
  <a href="#about" class="block px-4 py-3">About</a>
  <a href="#contact" class="block px-4 py-3">Contact</a>
</div>
`

/**
 * MEDIA OBJECT (Image + Text)
 * ---------------------------
 */
const mediaObject = `
/* Side by side on desktop, stacked on mobile */
<div class="flex flex-col md:flex-row gap-6 items-start">
  <div class="flex-shrink-0 w-full md:w-64">
    <img src="..." class="rounded-lg" />
  </div>
  <div class="flex-1 min-w-0">
    <h3 class="text-lg font-semibold">Title</h3>
    <p class="text-gray-600">Description...</p>
  </div>
</div>

/* Reverse order on mobile */
<div class="flex flex-col-reverse md:flex-row gap-6">
  <!-- Image appears FIRST on mobile, second on desktop -->
</div>
`

// ============================================================================
// 7. ADVANCED GRID TECHNIQUES
// ============================================================================

/**
 * NAMED GRID LINES
 * ----------------
 * Use with Tailwind's arbitrary values
 */
const namedLines = `
<div class="grid grid-cols-[sidebar_main] grid-rows-[header_content_footer]">
  <header class="col-start-sidebar col-end-main row-start-header">Header</header>
  <aside class="row-start-content row-end-footer col-start-sidebar">Sidebar</aside>
  <main class="row-start-content row-end-footer col-start-main">Main</main>
  <footer class="col-start-sidebar col-end-main row-start-footer">Footer</footer>
</div>

/* In Tailwind: use arbitrary values for custom line names */
<div class="grid grid-cols-[200px_1fr] grid-rows-[auto_1fr_auto]">
  <!-- Lines are automatically numbered: 1, 2, 3... -->
</div>
`

/**
 * SUBGRID (Nested grids inherit parent tracks)
 * --------------------------------------------
 */
const subgrid = `
/* Enable in config: future: { subgrid: true } */
<div class="grid grid-cols-3 gap-4">
  <div class="col-span-3 grid grid-cols-subgrid gap-4">
    <!-- This nested grid uses PARENT's 3 columns! -->
    <div>Aligns with parent col 1</div>
    <div>Aligns with parent col 2</div>
    <div>Aligns with parent col 3</div>
  </div>
</div>
`

/**
 * MASONRY / PINTEREST LAYOUT
 * --------------------------
 * CSS-only (experimental) or JS
 */
const masonry = `
/* CSS Masonry (firefox only currently) */
<div class="grid grid-cols-3 grid-rows-[masonry] gap-4">
  <div class="h-32">Item 1</div>
  <div class="h-64">Item 2</div>
  <div class="h-48">Item 3</div>
  <!-- Items pack tightly like Pinterest -->
</div>

/* Tailwind config for masonry: */
module.exports = {
  future: { masonry: true }
}
`

// ============================================================================
// 8. QUICK REFERENCE TABLES
// ============================================================================

/**
 * SPACING QUICK REFERENCE
 * -----------------------
 * All utilities use this scale: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96
 * 
 * Margin: m, mt, mr, mb, ml, mx, my
 * Padding: p, pt, pr, pb, pl, px, py
 * Gap: gap, gap-x, gap-y
 * Inset: inset, top, right, bottom, left, inset-x, inset-y
 * Space: space-x, space-y (between children)
 * Divide: divide-x, divide-y (borders between children)
 */

/**
 * SIZING QUICK REFERENCE
 * ----------------------
 * Width: w, min-w, max-w
 * Height: h, min-h, max-h
 * 
 * Fractions: 1/2, 1/3, 2/3, 1/4, 3/4, 1/5, 2/5, 3/5, 4/5, 1/6, 5/6, 1/12...11/12, full
 * Viewport: screen, min, max, dvh, svh, lvh, dvw, svw, lvw
 * Fixed: 0-96, px, 0.5-96
 * Arbitrary: [300px], [50%], [10rem]
 */

/**
 * RESPONSIVE PREFIXES
 * -------------------
 * sm:  640px   -
 * md:  768px   |
 * lg:  1024px  |  All are MIN-WIDTH
 * xl:  1280px  |  Mobile-first!
 * 2xl: 1536px  -
 * 
 * Usage: {prefix}:{utility}
 * md:flex, lg:grid-cols-3, xl:gap-8
 * 
 * Stack: sm:md:lg:utility (applies at largest matching breakpoint)
 */

/**
 * STATE VARIANTS
 * --------------
 * hover:       Hover
 * focus:       Focus
 * focus-within: Focus within
 * focus-visible: Visible focus
 * active:      Active (mousedown)
 * disabled:    Disabled
 * group-hover: Parent has .group + hover
 * peer-hover:  Peer has hover
 * 
 * Dark mode:   dark:
 * Print:       print:
 * RTL:         rtl:
 * Motion:      motion-reduce:, motion-safe:
 * 
 * Stack: hover:focus:dark:bg-blue-500
 */

// ============================================================================
// EXPORT ALL FOR REFERENCE
// ============================================================================

export const tailwindReference = {
  gridBasics,
  gridRows,
  gridGap,
  colSpan,
  rowSpan,
  responsiveGrid,
  breakpoints,
  customBreakpoints,
  containerQueries,
  displayUtils,
  viewportUnits,
  remUnits,
  otherUnits,
  flexContainer,
  flexItems,
  holyGrail,
  cardGrid,
  centered,
  stickyFooter,
  responsiveNavbar,
  mediaObject,
  namedLines,
  subgrid,
  masonry,
};