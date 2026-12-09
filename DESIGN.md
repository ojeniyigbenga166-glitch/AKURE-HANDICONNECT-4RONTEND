# Design System Specification: The Architectural Minimalist

## 1. Overview & Creative North Star
This design system is built upon the concept of **"Architectural Minimalism."** In the context of a task management application, the goal is to eliminate the "noise" of traditional productivity tools. Instead of a cluttered dashboard of boxes and lines, we treat the UI as a serene, curated workspace.

The **Creative North Star** is the "Digital Gallery." We use expansive white space, intentional asymmetry, and extreme tonal depth to guide the user’s eye. We break the standard "template" look by favoring editorial-style typography scales and a "No-Line" philosophy, where the architecture of the page is defined by light and shadow rather than rigid containers. This approach transforms a utilitarian tool into a high-end professional environment that promotes focus and calm.

---

## 2. Colors & Tonal Architecture
The palette is rooted in a sophisticated range of cool grays and deep slates, providing a neutral stage where priority accents can speak clearly without shouting.

### Surface Hierarchy & The "No-Line" Rule
To achieve a premium feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries are created through background color shifts and nesting.

*   **The Foundation:** Use `surface` (#f7f9fb) for the main application background.
*   **The Sectional Shift:** Use `surface-container-low` (#f0f4f7) to define large sidebars or secondary navigation areas.
*   **The Focal Point:** Cards and active work areas should use `surface-container-lowest` (#ffffff). This creates a natural "lift" against the background without requiring a stroke.
*   **Signature Textures:** For primary actions or hero states, utilize a subtle linear gradient transitioning from `primary` (#565e74) to `primary-container` (#dae2fd) at a 135-degree angle. This adds a "soul" to the UI that flat hex codes cannot replicate.

### Priority Accents (Functional Tones)
*   **Low Priority (Subtle):** Use `secondary` (#005bc4) for a calm, dependable blue.
*   **Medium Priority (Intentional):** Use `on_secondary_container` (#004eaa) or a curated orange accent to draw the eye without creating alarm.
*   **High Priority (Urgent):** Use `tertiary` (#ba1b24). This red is sophisticated and authoritative, avoiding the "system error" look of standard web reds.

---

## 3. Typography: The Editorial Edge
We employ a dual-typeface strategy to create a high-contrast, editorial hierarchy.

*   **Display & Headlines (Manrope):** We use Manrope for all `display` and `headline` roles. Its geometric yet warm curves provide a modern, bespoke feel. 
    *   *Direction:* Use `display-lg` (3.5rem) with tight tracking (-0.02em) for empty states or dashboard greetings to create a "magazine" feel.
*   **Interface & Body (Inter):** Inter is used for all `title`, `body`, and `label` roles. Its high x-height ensures maximum legibility for task names and descriptions.
    *   *Direction:* Use `body-md` (0.875rem) for primary task lists to maintain a high information density without sacrificing breathing room.

---

## 4. Elevation & Depth: Tonal Layering
In this system, depth is a feeling, not a structure. We move away from the "floating card" cliché toward an integrated, layered experience.

*   **The Layering Principle:** Stack `surface-container` tiers to create hierarchy. A task detail panel (Highest) should sit atop a task list (Low), creating a natural stack.
*   **Ambient Shadows:** For floating elements like Modals or Popovers, use an extra-diffused shadow. 
    *   *Spec:* `0px 12px 32px rgba(42, 52, 57, 0.06)`. The shadow color is derived from `on-surface` (#2a3439), making it feel like a natural light obstruction rather than a gray smudge.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use `outline-variant` (#a9b4b9) at **15% opacity**. It should be felt, not seen.
*   **Glassmorphism:** For global navigation bars or floating action buttons, use `surface` (#f7f9fb) at 80% opacity with a `20px` backdrop-blur. This allows the colors of the task list to bleed through, integrating the UI.

---

## 5. Components

### Cards & Task Items
*   **Rule:** Forbid divider lines between list items. Use `24px` (spacing-xl) of vertical white space to separate tasks.
*   **Style:** On hover, a task card should transition from `surface` to `surface-container-highest` (#d9e4ea) with a `DEFAULT` (0.25rem) corner radius.

### Buttons
*   **Primary:** A gradient-fill using the `primary` to `primary-container` transition. Use `md` (0.375rem) roundedness.
*   **Secondary:** Ghost style. No background, no border. Use `title-sm` typography with `primary` (#565e74) text color.
*   **Tertiary (Priority):** Use `tertiary-container` (#fd4e4d) with `on-tertiary-container` (#1f0001) text for "High Priority" action chips.

### Input Fields
*   **Style:** Minimalist underline or soft-filled. Use `surface-container-high` (#e1e9ee) as the field background with a `none` border. On focus, transition the background to `surface-container-lowest` (#ffffff) and apply a `Ghost Border`.

### Additional Component: The "Focus Pillar"
*   A specialized vertical progress indicator for tasks. Instead of a standard bar, use a slim, `full` roundedness pillar using `primary-dim` (#4a5268) that fills with a gradient as sub-tasks are completed.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical layouts. Align a large `display-md` headline to the left and offset the primary action button to the far right with significant white space between them.
*   **Do** rely on `title-sm` (Inter, 1rem) for most navigation labels to maintain a sophisticated "pro" aesthetic.
*   **Do** use `surface-tint` (#565e74) at low opacities for subtle background patterns or icons to keep them within the tonal family.

### Don’t
*   **Don't** use pure black (#000000) for text. Use `on-surface` (#2a3439) to maintain a soft, premium contrast.
*   **Don't** use standard `1px` dividers to separate a sidebar. Use the transition from `surface-container-low` to `surface`.
*   **Don't** use high-saturation "traffic light" colors. Stick to the defined `secondary`, `orange-accent`, and `tertiary` tokens to keep the application feeling professional and expensive.