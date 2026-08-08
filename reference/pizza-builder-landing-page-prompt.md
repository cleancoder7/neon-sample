# Prompt: Interactive "Build-Your-Own-Pizza" Landing Page

## Project Summary

Build a single-page, visually polished landing page for a pizza brand where the centerpiece is an interactive drag-and-drop "game" — users build a custom pizza by dragging ingredients onto a pizza canvas, then confirm and place an order. The page should feel playful, fast, and satisfying, like a mini-game wrapped inside a marketing site.

## Goal

Convert visitors into orders by making pizza customization fun and tactile, not a boring form with checkboxes.

---

## Page Structure (top to bottom)

1. **Hero / Header**
   - Brand name/logo, short tagline ("Build Your Perfect Pizza"), subtle background (dough texture, steam, or warm gradient).
   - A "Start Building" CTA that scrolls to the builder section.

2. **Pizza Builder (the core interactive section)**
   - **Left/Center: Pizza Canvas**
     - A large circular pizza base (raw dough → sauce → cheese as default layers) rendered as an SVG or layered image/canvas.
     - Ingredients are added as draggable elements that snap/settle onto the pizza when dropped within its radius.
     - Each ingredient placed should look somewhat randomly scattered (not perfectly gridded) to feel natural, with slight random rotation/offset — but constrained inside the pizza's circular boundary (no dragging off the edge).
     - Support at least: dragging onto pizza, removing an ingredient (drag off the pizza or double-click/tap to remove), and a "clear pizza" / reset button.
   - **Right/Side: Ingredient Tray**
     - Categorized, scrollable/tabbed panel: Sauces, Cheeses, Meats, Veggies, Extras/Finishing (basil, chili flakes, olive oil drizzle).
     - Each ingredient shown as a small draggable icon/image with its name and price (e.g., "+$0.75").
     - Selecting a size (Small/Medium/Large) or crust type (Thin/Classic/Stuffed) should be simple buttons/toggles above the canvas, not drag-based.
   - **Live Order Summary Panel** (sticky/visible while building)
     - Running list of chosen size, crust, and all added ingredients with individual prices.
     - Live total price that updates instantly as ingredients are added/removed.
     - A visual "pizza fill" indicator or max-toppings limit if you want a light challenge/game element (e.g., "8/10 topping slots used").

3. **Confirmation Step**
   - "Review Your Pizza" button transitions to (or reveals) an order summary card: a snapshot/rendering of the final pizza, itemized list, total price, estimated prep time.
   - "Edit" option to go back to the builder without losing selections.
   - "Confirm & Place Order" primary CTA.

4. **Order Confirmation State**
   - Success screen/modal: order number, estimated delivery/pickup time, a friendly confirmation message, and a "Start a New Pizza" option.
   - (No real payment/backend needed unless specified — this can be a front-end simulated flow with a mock checkout form: name, phone, delivery vs. pickup.)

5. **Supporting Sections (below or around the builder)**
   - "How It Works" 3-step visual (Pick base → Drag toppings → Order).
   - Popular/preset pizza combos users can click to auto-load onto the canvas (e.g., "Margherita," "Meat Lovers," "Veggie Supreme") as a shortcut into the builder.
   - Footer with brand info, social links, contact.

---

## Interaction & "Game Feel" Requirements

- Smooth drag with visual feedback: ingredient scales up slightly or gets a shadow/glow while being dragged.
- Snap animation when dropped successfully onto the pizza; a gentle "bounce" or "settle" effect.
- Reject animation (shake + return to tray) if dropped outside the pizza area.
- Sound-optional micro-interactions (a soft "plop" sound on drop) — optional but nice.
- Touch support: must work with drag gestures on mobile/tablet, not just mouse.
- Keyboard/tap-to-add fallback for accessibility (tap ingredient → auto-places on pizza) in case drag isn't feasible on a device.
- Ingredient limit or gentle friction (e.g., toppings start overlapping realistically) so pizzas don't look absurd with 30 items, but don't hard-block creativity unnecessarily.

## Visual/Design Direction

- Warm, appetizing color palette (reds, warm yellows/cream, deep greens for basil) against a clean neutral background so the pizza pops.
- Rounded, friendly UI elements; big tappable targets for mobile.
- Ingredient icons should be simple flat illustrations or high-quality cutout photos — consistent style across all items.
- Micro-copy should have personality (e.g., empty state: "Your pizza's looking a little bare... drag something onto it!").

## Technical Notes for the Builder

- Suggested stack: React (for state management of selected toppings/price) + a drag-and-drop library (e.g., native HTML5 drag events, or a library like `dnd-kit`/`react-dnd`) + CSS/SVG for the pizza visuals.
- Pizza and toppings can be built with layered absolute-positioned images/SVGs inside a circular container, or rendered on an HTML5 canvas — pick whichever is simpler to implement well.
- Maintain a single source of truth (state object) for: size, crust, list of placed ingredients (with type + x/y position + rotation), and derived total price.
- Price calculation should be reactive/live, no "recalculate" button.
- Keep the whole experience on one page — no page reloads between building, reviewing, and confirming (use conditional rendering / modals / smooth scroll transitions).

## Content to Include (placeholder data is fine)

- At least 4 sauces, 3 cheeses, 5 meats, 6 veggies, 3 finishing touches, each with name + price.
- 3 sizes and 3 crust types with price modifiers.
- 3 preset "popular combo" pizzas.

## Out of Scope (unless requested)

- Real payment processing.
- User accounts/login.
- Backend/order persistence beyond the current session.

## Deliverable

A single responsive landing page (desktop + mobile) implementing the above, with clean, well-commented code, ready to preview/run standalone.
