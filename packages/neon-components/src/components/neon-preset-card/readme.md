# neon-preset-card



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute     | Description | Type     | Default               |
| ------------- | ------------- | ----------- | -------- | --------------------- |
| `description` | `description` |             | `string` | `''`                  |
| `name`        | `name`        |             | `string` | `'Margherita'`        |
| `price`       | `price`       |             | `string` | `'€11.00'`            |
| `toppings`    | `toppings`    |             | `string` | `'Mozzarella\|Basil'` |


## Events

| Event          | Description | Type                  |
| -------------- | ----------- | --------------------- |
| `presetSelect` |             | `CustomEvent<string>` |


## Dependencies

### Used by

 - [neon-landing](../neon-landing)

### Depends on

- [neon-pizza](../neon-pizza)

### Graph
```mermaid
graph TD;
  neon-preset-card --> neon-pizza
  neon-landing --> neon-preset-card
  style neon-preset-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
