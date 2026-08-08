import { Component, State, h } from '@stencil/core';
@Component({ tag: 'neon-pizza-builder', styleUrl: 'neon-pizza-builder.css', shadow: true })
export class NeonPizzaBuilder {
  @State() toppings = ['Pepperoni', 'Mushroom', 'Basil'];
  @State() size: 's' | 'm' | 'l' = 'm';
  @State() crust: 'thin' | 'classic' | 'stuffed' = 'classic';
  private addTopping = (event: CustomEvent<string>) => {
    const value = event.detail;
    if (this.toppings.length < 12 && !this.toppings.includes(value)) this.toppings = [...this.toppings, value];
  };
  render() {
    const toppingList = this.toppings.join('|');
    return (
      <section id="builder">
        <div class="heading">
          <neon-section-heading eyebrow="Make it your way" heading="The" accent="builder" />
          <p>Every element here is a Stencil custom element. Tap a topping and watch the shared order state update.</p>
        </div>
        <div class="grid">
          <neon-card padding="lg">
            <div class="controls">
              <div>
                <label>Size</label>
                <div>
                  {(['s', 'm', 'l'] as const).map(size => (
                    <neon-pill
                      active={this.size === size}
                      label={`${size === 's' ? '10' : size === 'm' ? '12' : '16'} inch`}
                      onPillSelect={() => (this.size = size)}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label>Crust</label>
                <div>
                  {(['thin', 'classic', 'stuffed'] as const).map(crust => (
                    <neon-pill active={this.crust === crust} label={crust} onPillSelect={() => (this.crust = crust)} />
                  ))}
                </div>
              </div>
            </div>
            <neon-pizza toppings={toppingList} size={this.size} crust={this.crust} />
            <div class="slots">
              <span>
                Topping slots <b>{this.toppings.length}/12</b>
              </span>
              <button onClick={() => (this.toppings = [])}>Clear pizza</button>
            </div>
            <div class="meter">
              <i style={{ width: `${(this.toppings.length / 12) * 100}%` }} />
            </div>
          </neon-card>
          <aside>
            <neon-topping-tray onToppingSelect={this.addTopping} />
            <neon-order-summary
              toppings={toppingList}
              size={this.size === 's' ? '10 inch' : this.size === 'm' ? '12 inch' : '16 inch'}
              crust={this.crust}
              total={this.size === 's' ? 10 : this.size === 'm' ? 12 : 15}
            />
          </aside>
        </div>
      </section>
    );
  }
}
