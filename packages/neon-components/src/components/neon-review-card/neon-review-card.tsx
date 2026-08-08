import { Component, Prop, h } from '@stencil/core';
@Component({ tag: 'neon-review-card', styleUrl: 'neon-review-card.css', shadow: true })
export class NeonReviewCard {
  @Prop() quote = '';
  @Prop() name = '';
  @Prop() role = '';
  render() {
    return (
      <neon-card tone="pink">
        <b class="quote">“</b>
        <p>{this.quote}</p>
        <footer>
          <span>
            {this.name
              .split(' ')
              .map(n => n[0])
              .join('')}
          </span>
          <div>
            <strong>{this.name}</strong>
            <small>{this.role}</small>
          </div>
        </footer>
      </neon-card>
    );
  }
}
