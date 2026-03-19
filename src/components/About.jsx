import '../styles/About.css';

export default function About() {
  return (
    <section className="about" id="nosotros">
      <div className="container">
        <div className="about-wrapper">
          {/* Image */}
          <div className="about-image">
            <img
              src="/images/img_4708-2.webp"
              alt="Interior de Charly's Club"
              loading="lazy"
            />
            <div className="about-image-accent" />
          </div>

          {/* Content */}
          <div className="about-content">
            <span className="about-label">Acerca de</span>
            <h2 className="about-heading">¿Quiénes somos?</h2>
            <p className="about-text">
              Charly's Club, un emprendimiento familiar fundado por Carlos
              Castellani, se ha convertido en una institución gastronómica de la
              Ciudad Vieja. Abriendo sus puertas en plena pandemia, este
              establecimiento familiar ha sabido adaptarse a los nuevos desafíos,
              manteniendo siempre la esencia de la cocina tradicional y la calidez
              de un ambiente acogedor. La experiencia y pasión de Castellani,
              forjadas a lo largo de una extensa trayectoria en el rubro, se ven
              reflejadas en cada plato.
            </p>

            <div className="about-mission">
              <div className="about-mission-label">Misión</div>
              <p>
                Brindar experiencias gastronómicas únicas, combinando sabores
                tradicionales con un ambiente cálido y familiar, donde cada
                cliente se sienta como en casa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
