import { Component, Prop, h } from '@stencil/core';
@Component({ tag: 'neon-stat', styleUrl: 'neon-stat.css', shadow: true })
export class NeonStat {
  @Prop() value = '';
  @Prop() label = '';
  render() {
    return (
      <div>
        <strong>{this.value}</strong>
        <span>{this.label}</span>
      </div>
    );
  }
}
