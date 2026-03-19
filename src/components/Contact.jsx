import { useState } from 'react';
import '../styles/Contact.css';

const INITIAL = { nombre: '', apellidos: '', email: '', mensaje: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
    setForm(INITIAL);
  };

  return (
    <section className="contact" id="contacto">
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          Comunícate con nosotros por cualquier consulta o presupuesto
        </p>

        <div className="contact-wrapper">
          {/* Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-row">
              <div className="contact-field">
                <label htmlFor="nombre">
                  Nombre <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="apellidos">
                  Apellidos <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="apellidos"
                  name="apellidos"
                  value={form.apellidos}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="email">
                Correo electrónico <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={form.mensaje}
                onChange={handleChange}
                rows="5"
              />
            </div>

            <button type="submit" className="contact-submit">
              Enviar
            </button>
          </form>

          {/* Map */}
          <div className="contact-map">
            <iframe
              title="Ubicación de Charly's Club"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3272.1!2d-56.2118669!3d-34.9052966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959f7fa0c83292d3%3A0x269c2cae22c9c587!2sCharly&#39;s%20Club!5e0!3m2!1ses!2suy!4v1710000000000!5m2!1ses!2suy"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
