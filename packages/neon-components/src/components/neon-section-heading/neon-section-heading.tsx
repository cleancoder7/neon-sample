import { Component, Prop, h } from '@stencil/core';
@Component({ tag: 'neon-section-heading', styleUrl: 'neon-section-heading.css', shadow: true })
export class NeonSectionHeading {
  @Prop() eyebrow?: string;
  @Prop() heading = '';
  @Prop() accent?: string;
  @Prop() inverse = false;
  render() {
    return (
      <header class={this.inverse ? 'inverse' : ''}>
        {this.eyebrow && <p>{this.eyebrow}</p>}
        <h2>
          {this.heading} {this.accent && <em>{this.accent}</em>}
        </h2>
        <slot />
      </header>
    );
  }
}
