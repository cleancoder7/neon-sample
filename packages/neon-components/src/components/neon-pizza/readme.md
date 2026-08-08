# neon-pizza



<!-- Auto Generated Below -->


## Properties

| Property   | Attribute  | Description | Type                               | Default                               |
| ---------- | ---------- | ----------- | ---------------------------------- | ------------------------------------- |
| `crust`    | `crust`    |             | `"classic" \| "stuffed" \| "thin"` | `'classic'`                           |
| `size`     | `size`     |             | `"l" \| "m" \| "s"`                | `'m'`                                 |
| `toppings` | `toppings` |             | `string`                           | `'Pepperoni\|Mushroom\|Basil\|Olive'` |


## Dependencies

### Used by

 - [neon-landing](../neon-landing)
 - [neon-pizza-builder](../neon-pizza-builder)
 - [neon-preset-card](../neon-preset-card)

### Graph
```mermaid
graph TD;
  neon-landing --> neon-pizza
  neon-pizza-builder --> neon-pizza
  neon-preset-card --> neon-pizza
  style neon-pizza fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
