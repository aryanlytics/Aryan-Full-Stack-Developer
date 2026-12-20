# Plan: Unify FloatingDock mobile/desktop, remove magnification, add separators + hover orange bg

## Goal
Refactor `components/ui/floating-dock.tsx` so the dock looks identical on mobile and desktop, remove the spring-based magnification, use slight rounding instead of `rounded-full`, remove default icon background (circle bg appears only on hover with a light burnt-orange color), and add a vertical separator between portfolio pages and social links groups.

## Files affected
- `components/ui/floating-dock.tsx` — core changes
- `components/navbar/page.tsx` — update `links` to include social links as a separate group

## Decisions (all resolved)
1. **Unified layout**: Replace `FloatingDockDesktop` + `FloatingDockMobile` with a single shared dock component rendered for both breakpoints (`md:flex` replaced by always-visible). Mobile gets same dock bar; remove the tap-to-open overlay menu.
2. **No magnification**: Delete all `useSpring`/`useTransform` width/height/icon transforms. Items stay at a static size; remove `mass`/`stiffness`/`damping` spring config entirely.
3. **Slight rounding**: Change `rounded-full` → `rounded-lg` on icon containers.
4. **Icon background**: Default `bg-transparent` / no bg. On hover, show a filled circle with light burnt-orange (`bg-orange-600/20`, transition to `/40` on hover).
5. **Separator**: Vertical line (`border-r`) between portfolio group (Home/Product/Contact) and social group (GitHub/LinkedIn/Mail).
6. **Social links**: Add GitHub, LinkedIn, Mail to `links` in navbar, grouped after portfolio links.

## Data shape
`items` keeps `{ title, icon, href }`. Grouping/separator is handled by rendering order + a separator element between groups, no new props needed.

## Implementation steps
1. Edit `components/ui/floating-dock.tsx`:
   - Remove `FloatingDockMobile` and its `useState`/`AnimatePresence` overlay.
   - Rewrite `FloatingDockDesktop` (rename to `FloatingDock`) to be a single `motion.div` dock bar visible on all breakpoints.
   - Remove `mouseX`, `useMotionValue`, `useTransform`, `useSpring` imports and logic.
   - `IconContainer`: static `width`/`height` (`w-10 h-10`), `rounded-lg`, no default bg; add `hover:bg-orange-600/20` circle bg; remove tooltip `hovered` state or keep simple title on hover (decide: keep tooltip removed for static simplicity).
   - Render items in order; insert a vertical separator `div` (`w-px h-6 bg-gray-300 dark:bg-gray-600 mx-2`) between the last portfolio item and first social item.
   - Navbar passes a `group`/`sepIndex` or dock internally splits: simpler — navbar passes all items and dock inserts separator after index 2 (hardcoded) OR accept optional `separatorAfter` index. Recommend: dock renders separator after the Nth item where N is passed via new optional prop `separatorAfter?: number`.
2. Edit `components/navbar/page.tsx`:
   - Add `CalendarIcon`/`GithubIcon`/`LinkedinIcon`/`MailIcon` imports from lucide-react.
   - Extend `links` with portfolio (Home/Product/Contact) then social (GitHub/LinkedIn/Mail).
   - Pass `separatorAfter={3}` to `FloatingDock`.

## Validation
- `pnpm run lint` passes on both files.
- `pnpm run build` typechecks (Next.js TS) with no errors.
- Visual: dock identical on mobile/desktop, no zoom on hover, slight rounding, orange circle bg on hover, separator line between groups.

## Risks / open items
- Icon components from lucide (GitHub/LinkedIn) — confirm they are exported by `lucide-react` v1.94 (they are standard exports).
- `bg-orange-600/20` uses Tailwind arbitrary opacity; Tailwind CSS 4 supports this via `bg-orange-600/20`.