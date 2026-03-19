import { useState } from 'react';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import '../styles/Reviews.css';

const REVIEWS = [
  {
    name: 'Gonzalo Techera',
    badge: 'Local Guide · 423 reseñas',
    text: 'Para los que trabajan en el puerto, Aduana o en la zona, la mejor opción para el almuerzo. Comida rica, ambiente lindo, limpio, relajado con buena música ideal para desenchufarse del trabajo y lo mejor de todo excelente atención, muy amable.',
    time: 'Hace un año',
    rating: 5,
  },
  {
    name: 'Fiama Tabarez',
    badge: 'Local Guide · 21 reseñas',
    text: 'Hermoso lugar! Las personas sumamente amables, la comida excelente! Pedimos una milanesa napolitana bien servida, 350$. La carne bien cocida y fresca, la salsa está exquisita, sabrosa. Muy recomendable!',
    time: 'Hace 8 meses',
    rating: 5,
  },
  {
    name: 'Fiorella Balduccio',
    badge: 'Local Guide · 10 reseñas',
    text: 'Todo rico y a buen precio y en un ambiente súper cálido y amigable. El dueño que además es barman sacó el primer premio con su delicioso trago en el concurso internacional de barman 2023! Súper recomendable todo!',
    time: 'Hace 2 años',
    rating: 5,
  },
  {
    name: 'Jose Luis Colina',
    badge: 'Local Guide · 157 reseñas',
    text: 'Precioso lugar. La relación precio calidad es excelente. La decoración es acogedora y la atención es muy buena. Comimos chivitos y son muy buenos. Y dato no menor: ¡TIENEN CERVEZA DE A LITRO como debe ser para los buenos uruguayos!',
    time: 'Hace 3 años',
    rating: 5,
  },
  {
    name: 'Vero G',
    badge: 'Local Guide · 91 reseñas',
    text: 'Nos encantó. Excelente atención, comida y precios. Comimos un chivito, una pechuga grillé y una milanesa napolitana de carne que era super tierna. Tienen bebidas de tamaño familiar.',
    time: 'Hace 8 meses',
    rating: 5,
  },
  {
    name: 'Daniele Dorico',
    badge: 'Local Guide · 14 reseñas',
    text: 'Comida deliciosa a un precio estupendo. Pedimos una milanesa napolitana y una ensalada. Ambas estaban riquísimas y las raciones eran muy generosas. Sin duda merece la pena visitarlo.',
    time: 'Hace 4 meses',
    rating: 5,
  },
  {
    name: 'CarlosHBrandt',
    badge: 'Local Guide · 43 reseñas',
    text: 'El lugar es muy lindo, hay muy buenos precios y la comida está espectacular. Nos atendieron hermoso. 100% vale la pena venir.',
    time: 'Hace un año',
    rating: 5,
  },
  {
    name: 'Fabián Palomino',
    badge: '1 reseña',
    text: 'La comida deliciosa, el servicio excelente, muy amables y el ambiente muy cómodo y tranquilo. Buena música y las carnes estaban en su punto. ¡Muy recomendado!',
    time: 'Hace 5 meses',
    rating: 5,
  },
  {
    name: 'Kelly Mayanne',
    badge: 'Local Guide · 16 reseñas',
    text: 'La gente puede ir sin miedo a equivocarse, ¡Charly\'s es un lugar para comer bien a un precio justo! Pedimos una milanesa y un entrecot, ambos cocinados a la perfección con abundantes guarniciones.',
    time: 'Hace 3 semanas',
    rating: 5,
  },
  {
    name: 'Rafaela Amapola',
    badge: '3 reseñas',
    text: 'Chivito rico, servicio perfecto, precio económico y un hermoso lugar, ¡volvería otra vez más!',
    time: 'Hace un año',
    rating: 5,
  },
  {
    name: 'Juliana Medero',
    badge: 'Local Guide · 15 reseñas',
    text: 'Muy lindo ambiente, riquísima la comida, porciones abundantes y precios razonables. Buena atención, rápido servicio.',
    time: 'Hace 4 años',
    rating: 5,
  },
  {
    name: 'Pablo Alejandro Alvarez',
    badge: 'Local Guide · 42 reseñas',
    text: 'El chivito es delicioso. La atención es de lo mejor.',
    time: 'Hace un año',
    rating: 5,
  },
];

const CARDS_PER_SLIDE = 3;
const totalSlides = Math.ceil(REVIEWS.length / CARDS_PER_SLIDE);

function Stars({ count = 5, size = 'small' }) {
  return (
    <div className={size === 'large' ? 'reviews-stars' : 'review-rating'}>
      {Array.from({ length: count }, (_, i) => (
        <FiStar key={i} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(totalSlides - 1, c + 1));

  return (
    <section className="reviews" id="resenas">
      <div className="container">
        <h2 className="section-title">Lo que dicen nuestros clientes</h2>
        <div className="section-divider" />
        <Stars count={5} size="large" />
        <div className="reviews-google">
          <FcGoogle className="reviews-google-icon" />
          <span>Reseñas verificadas en Google</span>
        </div>

        <div className="reviews-carousel">
          <div className="reviews-track-wrapper">
            <div
              className="reviews-track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {Array.from({ length: totalSlides }, (_, slideIdx) => (
                <div className="reviews-slide" key={slideIdx}>
                  {REVIEWS.slice(
                    slideIdx * CARDS_PER_SLIDE,
                    slideIdx * CARDS_PER_SLIDE + CARDS_PER_SLIDE
                  ).map((review) => (
                    <div className="review-card" key={review.name}>
                      <div className="review-header">
                        <div className="review-avatar">
                          {review.name.charAt(0)}
                        </div>
                        <div className="review-author">
                          <span className="review-name">{review.name}</span>
                          <span className="review-badge">{review.badge}</span>
                        </div>
                      </div>
                      <Stars count={review.rating} />
                      <p className="review-text">{review.text}</p>
                      <span className="review-time">{review.time}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="reviews-nav">
            <button
              className="reviews-arrow"
              onClick={prev}
              disabled={current === 0}
              aria-label="Anterior"
            >
              <FiChevronLeft />
            </button>

            <div className="reviews-dots">
              {Array.from({ length: totalSlides }, (_, i) => (
                <button
                  key={i}
                  className={`reviews-dot${i === current ? ' active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Ir a página ${i + 1}`}
                />
              ))}
            </div>

            <button
              className="reviews-arrow"
              onClick={next}
              disabled={current === totalSlides - 1}
              aria-label="Siguiente"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
