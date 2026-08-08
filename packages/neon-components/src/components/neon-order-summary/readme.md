# neon-order-summary



<!-- Auto Generated Below -->


## Properties

| Property   | Attribute  | Description | Type     | Default     |
| ---------- | ---------- | ----------- | -------- | ----------- |
| `crust`    | `crust`    |             | `string` | `'Classic'` |
| `size`     | `size`     |             | `string` | `'12 inch'` |
| `toppings` | `toppings` |             | `string` | `''`        |
| `total`    | `total`    |             | `number` | `12`        |


## Dependencies

### Used by

 - [neon-pizza-builder](../neon-pizza-builder)

### Depends on

- [neon-button](../neon-button)

### Graph
```mermaid
graph TD;
  neon-order-summary --> neon-button
  neon-pizza-builder --> neon-order-summary
  style neon-order-summary fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
