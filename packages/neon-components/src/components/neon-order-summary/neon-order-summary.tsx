import { Component, Prop, h } from '@stencil/core';
@Component({ tag: 'neon-order-summary', styleUrl: 'neon-order-summary.css', shadow: true })
export class NeonOrderSummary {
  @Prop() toppings = '';
  @Prop() size = '12 inch';
  @Prop() crust = 'Classic';
  @Prop() total = 12;
  render() {
    const list = this.toppings ? this.toppings.split('|') : [];
    return (
      <section>
        <h3>Your order</h3>
        <div class="line">
          <span>
            {this.size} · {this.crust}
          </span>
          <b>€{this.total.toFixed(2)}</b>
        </div>
        {list.map((name, index) => (
          <div class="line muted">
            <span>{name}</span>
            <b>+€{(0.65 + index * 0.2).toFixed(2)}</b>
          </div>
        ))}
        <hr />
        <div class="total">
          <span>Total</span>
          <strong>€{(this.total + list.reduce((sum, _, i) => sum + 0.65 + i * 0.2, 0)).toFixed(2)}</strong>
        </div>
        <neon-button full size="lg">
          Review your pizza
        </neon-button>
        <p>Ready in {11 + Math.min(list.length, 7)} min</p>
      </section>
    );
  }
}
