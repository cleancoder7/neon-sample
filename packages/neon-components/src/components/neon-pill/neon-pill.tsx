import { Component, Event, EventEmitter, Prop, h } from '@stencil/core';
@Component({ tag: 'neon-pill', styleUrl: 'neon-pill.css', shadow: true })
export class NeonPill {
  @Prop() active = false;
  @Prop() label = '';
  @Event() pillSelect: EventEmitter<void>;
  render() {
    return (
      <button class={this.active ? 'active' : ''} onClick={() => this.pillSelect.emit()}>
        {this.label}
        <slot />
      </button>
    );
  }
}
