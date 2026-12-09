import { LitElement, html } from 'lit';

export class MiLogin extends LitElement {
  static properties = {
    _mensaje: { state: true },
    _error: { state: true },
  };

  constructor() {
    super();
    this._mensaje = '';
    this._error = '';
  }

  _enviar(e) {
    e.preventDefault();
    const email = this.renderRoot.querySelector('#email').value;
    const password = this.renderRoot.querySelector('#password').value;

    if (!email || !password) {
      this._mensaje = '';
      this._error = 'Todos los campos son obligatorios';
    } else if (email === 'ana@example.com' && password === 'secreto123') {
      this._error = '';
      this._mensaje = `Bienvenida, ${email}`;
    } else {
      this._mensaje = '';
      this._error = 'Credenciales incorrectas';
    }
  }

  render() {
    return html`
      <form @submit=${this._enviar}>
        <input id="email" type="text" placeholder="Correo" />
        <input id="password" type="password" placeholder="Contraseña" />
        <button type="submit">Ingresar</button>
      </form>
      ${this._mensaje ? html`<p id="mensaje" role="status">${this._mensaje}</p>` : ''}
      ${this._error ? html`<p id="error" role="alert">${this._error}</p>` : ''}
    `;
  }
}
customElements.define('mi-login', MiLogin);