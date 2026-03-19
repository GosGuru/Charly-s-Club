import { useState } from 'react';
import '../styles/Menu.css';

const CATEGORIES = ['Todo', 'Desayunos', 'Minutas', 'Sándwiches'];

const FEATURED = [
  { img: '/images/milanapolitana.webp', name: 'Milanesa Napolitana' },
  { img: '/images/promo1.webp', name: 'Promo 1' },
  { img: '/images/platoespecialdeldia.webp', name: 'Plato Especial del Día' },
];

const MENU_DATA = {
  desayunos: {
    title: 'Desayunos',
    items: [
      {
        name: 'Promo 1',
        desc: 'Café o cortado / 3 bizcochos / exprimido de naranja chico',
        price: '$180',
      },
      {
        name: 'Promo 2',
        desc: 'Café o cortado / medialuna rellena de jamón y queso / exprimido de naranja chico',
        price: '$280',
      },
      {
        name: 'Promo 3',
        desc: 'Cappuccino / sándwich caliente / exprimido de naranja chico',
        price: '$380',
      },
    ],
  },
  minutas: {
    title: 'Minutas',
    note: 'Siempre contamos con menús del día que van variando.',
    items: [
      { name: 'Chivito canadiense (carne o pollo) con fritas', price: '$350' },
      { name: 'Milanesa (carne o pollo) con guarnición', price: '$320' },
      { name: 'Milanesa napolitana (carne o pollo) con guarnición', price: '$350' },
      { name: 'Entrecot grillé con guarnición', price: '$380' },
      { name: 'Pollo grillé con guarnición', price: '$320' },
      { name: 'Milanesa al pan con fritas', price: '$350' },
    ],
  },
  sandwiches: {
    title: 'Sándwiches Calientes',
    items: [
      { name: 'Sándwich caliente', price: '$220' },
      { name: 'Sándwich caliente con muzzarella', price: '$300' },
      { name: 'Sándwich caliente con tomate', price: '$300' },
      { name: 'Sándwich caliente napolitano', price: '$330' },
    ],
  },
};

function MenuItem({ name, desc, price }) {
  return (
    <div className="menu-item">
      <div className="menu-item-info">
        <div className="menu-item-name">{name}</div>
        {desc && <div className="menu-item-desc">{desc}</div>}
      </div>
      <span className="menu-item-dots" />
      <span className="menu-item-price">{price}</span>
    </div>
  );
}

function MenuSection({ data }) {
  return (
    <div>
      <h3 className="menu-section-title">{data.title}</h3>
      {data.note && <p className="menu-section-note">{data.note}</p>}
      <div className="menu-list">
        {data.items.map((item) => (
          <MenuItem key={item.name} {...item} />
        ))}
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState('Todo');

  const showDesayunos = activeTab === 'Todo' || activeTab === 'Desayunos';
  const showMinutas = activeTab === 'Todo' || activeTab === 'Minutas';
  const showSandwiches = activeTab === 'Todo' || activeTab === 'Sándwiches';

  return (
    <section className="menu" id="menu">
      <div className="container">
        <h2 className="section-title">Nuestro Menú</h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          Comida 100% casera preparada con los mejores ingredientes
        </p>

        {/* Category tabs */}
        <div className="menu-categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`menu-tab${activeTab === cat ? ' active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured dishes */}
        {activeTab === 'Todo' && (
          <div className="menu-featured">
            {FEATURED.map((dish) => (
              <div key={dish.name} className="menu-featured-card hover-scale">
                <img src={dish.img} alt={dish.name} loading="lazy" />
                <div className="menu-featured-overlay">
                  <span className="menu-featured-name">{dish.name}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Menu items */}
        <div className="menu-grid">
          {showDesayunos && <MenuSection data={MENU_DATA.desayunos} />}
          {showMinutas && <MenuSection data={MENU_DATA.minutas} />}
          {showSandwiches && <MenuSection data={MENU_DATA.sandwiches} />}
        </div>
      </div>
    </section>
  );
}
