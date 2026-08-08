import { Component, Prop, h } from '@stencil/core';

const glyphs: Record<string, string> = {
  'Pepperoni': '●',
  'Mushroom': '◒',
  'Basil': '✦',
  'Olive': '●',
  'Red onion': '◌',
  'Mozzarella': '•',
  'Chilli': '✹',
};
@Component({ tag: 'neon-pizza', styleUrl: 'neon-pizza.css', shadow: true })
export class NeonPizza {
  @Prop() toppings = 'Pepperoni|Mushroom|Basil|Olive';
  @Prop() crust: 'thin' | 'classic' | 'stuffed' = 'classic';
  @Prop() size: 's' | 'm' | 'l' = 'm';
  render() {
    const toppings = this.toppings ? this.toppings.split('|') : [];
    return (
      <div
        class={`pizza ${this.crust} ${this.size}`}
        aria-label={`Custom ${this.size} pizza with ${toppings.join(', ')}`}
        role="img"
      >
        <div class="sauce" />
        <div class="cheese" />
        {toppings.map((topping, index) => (
          <span class={`topping t${index % 8}`} title={topping}>
            {glyphs[topping] || '●'}
          </span>
        ))}
        {!toppings.length && (
          <span class="empty">
            A little bare...<small>Add some good stuff.</small>
          </span>
        )}
      </div>
    );
  }
}
