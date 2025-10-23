import React from "react";
import "../App.css";


function About() {
  return (
    <section id="contact-form" className="inner form-container">
  <header>
    <h2>Contáctanos</h2>
    <p>Completa el formulario y te responderemos lo antes posible.</p>
  </header>
  <form id="contactForm">
    <div className="fields">
      <div className="field half">
        <label htmlFor="user_email">Correo electrónico</label>
        <input
          type="email"
          name="user_email"
          id="user_email"
          placeholder="Ingrese su correo..."
          required=""
        />
      </div>
      <div className="field half">
        <label htmlFor="subject">Asunto</label>
        <input
          type="text"
          name="subject"
          id="subject"
          placeholder="Asunto..."
          required=""
        />
      </div>
      <div className="field">
        <label htmlFor="message">Mensaje</label>
        <textarea
          name="message"
          id="message"
          rows={5}
          placeholder="Escribe tu mensaje aquí..."
          required=""
          defaultValue={""}
        />
      </div>
    </div>
    <ul className="actions">
      <li>
        <input type="submit" defaultValue="Enviar" className="primary" />
      </li>
      <li>
        <input type="reset" defaultValue="Borrar" />
      </li>
    </ul>
  </form>
</section>

  );
}

export default About;
