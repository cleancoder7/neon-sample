/* Bundler-compatible server barrel — re-exports without .js extensions for Turbopack. */
/* Update when components are added/removed in neon-components. */
import { type SerializeShadowRootOptions } from "@stencil/react-output-target/ssr";

export const serializeShadowRoot: SerializeShadowRootOptions = { default: "declarative-shadow-dom" };

export { MyComponent } from "./my-component.server";
export { NeonButton } from "./neon-button.server";
export { NeonCard } from "./neon-card.server";
export { NeonLanding } from "./neon-landing.server";
export { NeonMarquee } from "./neon-marquee.server";
export { NeonOrderSummary } from "./neon-order-summary.server";
export { NeonPill } from "./neon-pill.server";
export { NeonPizzaBuilder } from "./neon-pizza-builder.server";
export { NeonPizza } from "./neon-pizza.server";
export { NeonPresetCard } from "./neon-preset-card.server";
export { NeonReviewCard } from "./neon-review-card.server";
export { NeonSectionHeading } from "./neon-section-heading.server";
export { NeonStat } from "./neon-stat.server";
export { NeonToppingTray } from "./neon-topping-tray.server";
