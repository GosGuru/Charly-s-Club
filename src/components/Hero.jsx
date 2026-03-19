import { FiCoffee, FiSun, FiStar } from 'react-icons/fi';
import '../styles/Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-bg">
        <img
          src="/images/img_4696-copia.webp"
          alt="Interior de Charly's Club"
        />
      </div>
      <div className="hero-overlay" />

      <div className="hero-content">
        <span className="hero-badge">Desde hace más de 10 años</span>
        <h1>Tradición, sabor y calidez en cada mesa</h1>
        <p className="hero-description">
          Somos un negocio familiar con más de 10 años en el rubro. 
          Contamos con desayunos y almuerzos, comida 100% casera. 
          Realizamos fiestas y eventos totalmente personalizados.
        </p>
        <div className="hero-features">
          <div className="hero-feature">
            <FiCoffee className="hero-feature-icon" />
            <span>Desayunos</span>
          </div>
          <div className="hero-feature">
            <FiSun className="hero-feature-icon" />
            <span>Almuerzos caseros</span>
          </div>
          <div className="hero-feature">
            <FiStar className="hero-feature-icon" />
            <span>Eventos personalizados</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Descubrir</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
