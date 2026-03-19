import { FiCheck } from 'react-icons/fi';
import '../styles/Services.css';

const FEATURES = [
  'Dos plantas totalmente habilitadas',
  'Dos baños',
  'Sala de fumadores',
  'Ambientación de luces y sonido',
];

const SERVICES = [
  {
    title: 'Cumpleaños',
    desc: 'Presupuesto totalmente personalizado',
    img: '/images/cumpleaños-servicios.webp',
  },
  {
    title: 'Reuniones',
    desc: 'Presupuesto totalmente personalizado',
    img: '/images/reuniones-servicios.webp',
  },
  {
    title: 'Despedidas',
    desc: 'Presupuesto totalmente personalizado',
    img: '/images/Despedidas-servicios.webp',
  },
];

export default function Services() {
  return (
    <section className="services" id="servicios">
      <div className="container">
        <h2 className="section-title">Servicios</h2>
        <div className="section-divider" />

        <div className="services-intro">
          <h3 className="services-intro-heading">
            Fiestas y Eventos
          </h3>
          <p>
            En Charly's Club podés realizar tu fiesta o evento totalmente
            personalizado, con el local exclusivo para ti.
          </p>

          <div className="services-features">
            {FEATURES.map((feat) => (
              <div key={feat} className="services-feature-item">
                <FiCheck className="services-feature-icon" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Logo */}
        <div className="services-logo-wrapper">
          <img
            src="/images/charly-negroLOGO-Completo.webp"
            alt="Charly's Club Logo"
            className="services-logo"
            loading="lazy"
          />
        </div>

        {/* Service cards */}
        <div className="services-grid">
          {SERVICES.map((svc) => (
            <div key={svc.title} className="service-card hover-scale">
              <img src={svc.img} alt={svc.title} loading="lazy" />
              <div className="service-card-overlay">
                <h4 className="service-card-title">{svc.title}</h4>
                <p className="service-card-desc">{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
