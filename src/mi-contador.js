import { LitElement, html } from 'lit';

export class MiContador extends LitElement {
  static properties = { cuenta: { type: Number } };

  constructor() {
    super();
    this.cuenta = 0;
  }

  render() {
    return html`
      <p>Contador: <span id="valor">${this.cuenta}</span></p>
      <button id="incrementar" @click=${() => this.cuenta++}>+</button>
      <button id="reiniciar" @click=${() => (this.cuenta = 0)}>Reiniciar</button>
    `;
  }
}
customElements.define('mi-contador', MiContador);