# neon-landing



<!-- Auto Generated Below -->


## Properties

| Property | Attribute | Description                                                                                   | Type                | Default    |
| -------- | --------- | --------------------------------------------------------------------------------------------- | ------------------- | ---------- |
| `mode`   | `mode`    | `ssr` intentionally keeps the experience static; `client` enables the builder's interactions. | `"client" \| "ssr"` | `'client'` |


## Dependencies

### Depends on

- [neon-button](../neon-button)
- [neon-section-heading](../neon-section-heading)
- [neon-stat](../neon-stat)
- [neon-marquee](../neon-marquee)
- [neon-pizza-builder](../neon-pizza-builder)
- [neon-card](../neon-card)
- [neon-pill](../neon-pill)
- [neon-pizza](../neon-pizza)
- [neon-preset-card](../neon-preset-card)
- [neon-review-card](../neon-review-card)

### Graph
```mermaid
graph TD;
  neon-landing --> neon-button
  neon-landing --> neon-section-heading
  neon-landing --> neon-stat
  neon-landing --> neon-marquee
  neon-landing --> neon-pizza-builder
  neon-landing --> neon-card
  neon-landing --> neon-pill
  neon-landing --> neon-pizza
  neon-landing --> neon-preset-card
  neon-landing --> neon-review-card
  neon-pizza-builder --> neon-section-heading
  neon-pizza-builder --> neon-card
  neon-pizza-builder --> neon-pill
  neon-pizza-builder --> neon-pizza
  neon-pizza-builder --> neon-topping-tray
  neon-pizza-builder --> neon-order-summary
  neon-order-summary --> neon-button
  neon-preset-card --> neon-pizza
  neon-review-card --> neon-card
  style neon-landing fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
