import { Component, Prop, h } from '@stencil/core';
@Component({ tag: 'neon-card', styleUrl: 'neon-card.css', shadow: true })
export class NeonCard {
  @Prop() tone: 'white' | 'peach' | 'pink' = 'white';
  @Prop() padding: 'md' | 'lg' = 'md';
  render() {
    return (
      <article class={`card ${this.tone} ${this.padding}`}>
        <slot />
      </article>
    );
  }
}
