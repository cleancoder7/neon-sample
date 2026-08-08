import { Component, Prop, h } from '@stencil/core';

@Component({ tag: 'neon-button', styleUrl: 'neon-button.css', shadow: true })
export class NeonButton {
  @Prop() variant: 'primary' | 'secondary' | 'outline' | 'cream' = 'primary';
  @Prop() size: 'sm' | 'md' | 'lg' = 'md';
  @Prop() href?: string;
  @Prop() full = false;

  render() {
    const className = `button ${this.variant} ${this.size} ${this.full ? 'full' : ''}`;
    return this.href ? (
      <a class={className} href={this.href}>
        <slot />
      </a>
    ) : (
      <button class={className}>
        <slot />
      </button>
    );
  }
}
