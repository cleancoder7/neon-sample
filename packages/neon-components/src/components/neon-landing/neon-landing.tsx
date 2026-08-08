import { Component, Prop, h } from '@stencil/core';

@Component({ tag: 'neon-landing', styleUrl: 'neon-landing.css', shadow: true })
export class NeonLanding {
  /** `ssr` intentionally keeps the experience static; `client` enables the builder's interactions. */
  @Prop() mode: 'ssr' | 'client' = 'client';

  render() {
    return (
      <main class="landing">
        <header class="nav">
          <a class="logo" href="#top">
            Pizzalio
          </a>
          <nav>
            <a href="#builder">Builder</a>
            <a href="#how">How it works</a>
            <a href="#pies">House pies</a>
            <neon-button href="#builder" variant="secondary" size="sm">
              Order now
            </neon-button>
          </nav>
        </header>
        <section id="top" class="hero">
          <div class="hero-copy">
            <neon-section-heading
              eyebrow="Fresh out the oven · Via Roma 14"
              heading="Build the pizza you"
              accent="want"
            />
            <p>
              Seventy-two hour dough, twelve hours of sauce. You pick what goes on top, we fire it at 480°C for ninety
              seconds.
            </p>
            <div class="actions">
              <neon-button href="#builder" size="lg">
                Start building
              </neon-button>
              <neon-button href="#pies" variant="outline" size="lg">
                See house pies
              </neon-button>
            </div>
            <div class="stats">
              <neon-stat value="21" label="Toppings" />
              <neon-stat value="90s" label="In the oven" />
              <neon-stat value="4km" label="We deliver" />
            </div>
          </div>
          <div class="hero-art">
            <img src="/pizzalio/pizza-top-760.webp" alt="Wood-fired pepperoni pizza from above" />
            <i class="tomato" />
            <i class="basil" />
          </div>
        </section>
        <neon-marquee />
        <section id="how" class="how">
          <div class="how-image">
            <img src="/pizzalio/person-slice-1080.webp" alt="Guest enjoying a pizza slice" />
          </div>
          <div>
            <neon-section-heading inverse heading="Three steps, one pizza" />
            <p class="intro">No checkboxes. Drag what you want onto the dough and watch the price move with you.</p>
            <ol>
              <li>
                <b>Step 01</b>
                <span>
                  <strong>Pick your base</strong>
                  <small>Size, crust, sauce, cheese. Four taps and the dough is yours.</small>
                </span>
              </li>
              <li>
                <b>Step 02</b>
                <span>
                  <strong>Choose toppings</strong>
                  <small>They settle onto your pie with one satisfying tap.</small>
                </span>
              </li>
              <li>
                <b>Step 03</b>
                <span>
                  <strong>Place the order</strong>
                  <small>Live price, no forms to wade through.</small>
                </span>
              </li>
            </ol>
          </div>
        </section>
        {this.mode === 'client' ? (
          <neon-pizza-builder />
        ) : (
          <section class="ssr-builder">
            <div class="ssr-copy">
              <neon-section-heading eyebrow="SSR snapshot" heading="The" accent="builder" />
              <p>
                This server-rendered route composes the same custom elements without sending any interactive JavaScript.
              </p>
              <neon-button href="/client" size="lg">
                Open interactive builder
              </neon-button>
            </div>
            <neon-card padding="lg">
              <div class="ssr-controls">
                <neon-pill active label="12 inch" />
                <neon-pill active label="Classic" />
              </div>
              <neon-pizza toppings="Pepperoni|Mushroom|Basil|Olive" />
              <p class="server-note">Rendered on the server</p>
            </neon-card>
          </section>
        )}
        <section id="pies" class="pies">
          <neon-section-heading heading="House pies" />
          <p>One tap loads a classic into the client-side builder. Change anything you like from there.</p>
          <div class="preset-grid">
            <neon-preset-card
              name="Margherita"
              description="Tomato, fior di latte, basil"
              price="€11.00"
              toppings="Mozzarella|Basil"
            />
            <neon-preset-card
              name="Diavola"
              description="Tomato, pepperoni, chilli"
              price="€14.00"
              toppings="Pepperoni|Chilli|Mozzarella"
            />
            <neon-preset-card
              name="Garden"
              description="Mushroom, olive, onion, basil"
              price="€13.00"
              toppings="Mushroom|Olive|Red onion|Basil"
            />
          </div>
        </section>
        <section class="reviews">
          <neon-section-heading inverse heading="Guest love" accent="♥" />
          <div class="review-grid">
            <neon-review-card
              name="Marco R."
              role="Regular · since 2023"
              quote="Dragged extra basil on at midnight. Still blistered and hot in fourteen minutes — exactly how I built it."
            />
            <neon-review-card
              name="Giulia T."
              role="Via Roma local"
              quote="The builder is stupid simple. My Diavola landed with every topping where I dropped it."
            />
            <neon-review-card
              name="Luca B."
              role="Delivery inside 4 km"
              quote="Stuffed crust changed my life. One tap loads the house Margherita and I tweak from there."
            />
          </div>
        </section>
        <footer>
          <div>
            <neon-section-heading heading="Get one" accent="in the oven" />
            <p>Via Roma 14 · Open 12:00 — 23:00</p>
          </div>
          <neon-button href="#builder" size="lg">
            Order now →
          </neon-button>
        </footer>
      </main>
    );
  }
}
