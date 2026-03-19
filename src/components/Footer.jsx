import { FiMapPin, FiPhone, FiInstagram } from 'react-icons/fi';
import '../styles/Footer.css';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#contacto', label: 'Contacto' },
];

const SERVICES_LINKS = [
  'Desayuno',
  'Almuerzo del día',
  'Cumpleaños',
  'Reuniones',
  'Despedidas',
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-brand-header">
              <img
                src="/images/Logo.png"
                alt="Charly's Club"
                className="footer-logo"
                width="36"
                height="36"
              />
              <span className="footer-brand-name">CHARLY'S CLUB</span>
            </div>
            <p>
              Negocio familiar con más de 10 años de tradición.
              Comida 100% casera, desayunos, almuerzos y eventos personalizados.
            </p>
            <div className="footer-social">
              <a
                href="https://www.instagram.com/charlys_club"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>Navegación</h4>
            <ul>
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>Servicios</h4>
            <ul>
              {SERVICES_LINKS.map((svc) => (
                <li key={svc}>
                  <a href="#servicios">{svc}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contacto</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li className="footer-contact-item">
                <FiMapPin className="footer-contact-icon" />
                <span>Rambla 25 de Agosto, 238</span>
              </li>
              <li className="footer-contact-item">
                <FiPhone className="footer-contact-icon" />
                <a href="tel:095009309">095 009 309</a>
              </li>
              <li className="footer-contact-item">
                <FiPhone className="footer-contact-icon" />
                <a href="tel:29168581">2916 8581</a>
              </li>
              <li className="footer-contact-item">
                <FiInstagram className="footer-contact-icon" />
                <a
                  href="https://www.instagram.com/charlys_club"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @charlys_club
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} Charly's Club. Todos los derechos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
