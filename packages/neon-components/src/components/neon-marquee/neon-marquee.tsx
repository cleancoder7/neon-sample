import { Component, Prop, h } from '@stencil/core';
@Component({ tag: 'neon-marquee', styleUrl: 'neon-marquee.css', shadow: true })
export class NeonMarquee {
  @Prop() items = '72 hour dough|480° oven|90 seconds|21 toppings';
  render() {
    const values = this.items.split('|');
    return (
      <div class="bar">
        <div class="track">
          {[...values, ...values].map(value => (
            <span>
              {value}
              <i />
            </span>
          ))}
        </div>
      </div>
    );
  }
}
