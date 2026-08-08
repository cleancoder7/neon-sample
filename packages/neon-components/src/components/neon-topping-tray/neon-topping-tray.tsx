import { Component, Event, EventEmitter, Prop, State, h } from '@stencil/core';
const toppingMap: Record<string, string[]> = {
  Sauces: ['Tomato', 'Pesto', 'Spicy nduja', 'Garlic cream'],
  Cheeses: ['Mozzarella', 'Stracciatella', 'Pecorino'],
  Meats: ['Pepperoni', 'Sausage', 'Prosciutto', 'Pancetta'],
  Veggies: ['Mushroom', 'Basil', 'Olive', 'Red onion', 'Roasted pepper', 'Artichoke'],
  Extras: ['Chilli', 'Hot honey', 'Lemon zest'],
};
@Component({ tag: 'neon-topping-tray', styleUrl: 'neon-topping-tray.css', shadow: true })
export class NeonToppingTray {
  @Prop() category = 'Meats';
  @State() active = this.category;
  @Event() toppingSelect: EventEmitter<string>;
  render() {
    const items = toppingMap[this.active];
    return (
      <section>
        <div class="tabs">
          {Object.keys(toppingMap).map(name => (
            <button class={this.active === name ? 'active' : ''} onClick={() => (this.active = name)}>
              {name}
            </button>
          ))}
        </div>
        <div class="grid">
          {items.map((name, index) => (
            <button class="item" onClick={() => this.toppingSelect.emit(name)}>
              <b>{['●', '✦', '◒', '◌'][index % 4]}</b>
              <span>
                {name}
                <small>+€{(0.65 + index * 0.2).toFixed(2)}</small>
              </span>
              <i>+</i>
            </button>
          ))}
        </div>
        <p>Tap an ingredient to scatter it onto your pizza.</p>
      </section>
    );
  }
}
