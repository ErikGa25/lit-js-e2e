import { LitElement, html } from 'lit';

export class MiTareas extends LitElement {
  static properties = { _tareas: { state: true } };

  constructor() {
    super();
    this._tareas = [];
  }

  _agregar() {
    const input = this.renderRoot.querySelector('#nueva');
    const texto = input.value.trim();
    if (!texto) return;
    this._tareas = [...this._tareas, texto];
    input.value = '';
  }

  _eliminar(indice) {
    this._tareas = this._tareas.filter((_, i) => i !== indice);
  }

  render() {
    return html`
      <input id="nueva" placeholder="Nueva tarea" />
      <button id="agregar" @click=${this._agregar}>Agregar</button>
      <ul>
        ${this._tareas.map(
          (t, i) => html`
            <li>
              <span class="texto">${t}</span>
              <button class="eliminar" @click=${() => this._eliminar(i)}>Eliminar</button>
            </li>`
        )}
      </ul>
      <p id="total">Total: ${this._tareas.length}</p>
    `;
  }
}
customElements.define('mi-tareas', MiTareas);