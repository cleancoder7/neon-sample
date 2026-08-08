/* Bundler-compatible server barrel — outside src/generated/ so Stencil rebuilds don't delete it. */
import { type SerializeShadowRootOptions } from '@stencil/react-output-target/ssr';

export const serializeShadowRoot: SerializeShadowRootOptions = { default: 'declarative-shadow-dom' };

export { MyComponent } from './generated/my-component.server';
export { NeonButton } from './generated/neon-button.server';
export { NeonCard } from './generated/neon-card.server';
export { NeonLanding } from './generated/neon-landing.server';
export { NeonMarquee } from './generated/neon-marquee.server';
export { NeonOrderSummary } from './generated/neon-order-summary.server';
export { NeonPill } from './generated/neon-pill.server';
export { NeonPizzaBuilder } from './generated/neon-pizza-builder.server';
export { NeonPizza } from './generated/neon-pizza.server';
export { NeonPresetCard } from './generated/neon-preset-card.server';
export { NeonReviewCard } from './generated/neon-review-card.server';
export { NeonSectionHeading } from './generated/neon-section-heading.server';
export { NeonStat } from './generated/neon-stat.server';
export { NeonToppingTray } from './generated/neon-topping-tray.server';
