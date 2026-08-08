import { Component, Event, EventEmitter, Prop, h } from '@stencil/core';
@Component({ tag: 'neon-preset-card', styleUrl: 'neon-preset-card.css', shadow: true })
export class NeonPresetCard {
  @Prop() name = 'Margherita';
  @Prop() description = '';
  @Prop() price = '€11.00';
  @Prop() toppings = 'Mozzarella|Basil';
  @Event() presetSelect: EventEmitter<string>;
  render() {
    return (
      <button onClick={() => this.presetSelect.emit(this.toppings)}>
        <neon-pizza toppings={this.toppings} size="s" />
        <span>
          <strong>{this.name}</strong>
          <small>{this.description}</small>
        </span>
        <b>{this.price}</b>
        <i>Load →</i>
      </button>
    );
  }
}
