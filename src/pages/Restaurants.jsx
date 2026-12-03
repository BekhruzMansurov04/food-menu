import { useMemo, useState } from "react";
import "./Restaurants.css";
import React from "react";

const cities = [
  { id: "all", label: "All Cities", count: 4 },
  { id: "samarkand", label: "Samarkand", count: 2 },
  { id: "khiva", label: "Khiva", count: 1 },
  { id: "urgench", label: "Urgench", count: 1 },
];

const restaurants = [
  {
    id: "evos",
    name: "evos's Restaurant",
    description: "Explore our delicious menu with a variety of dishes",
    city: "samarkand",
    categories: 0,
    items: 0,
    image: null,
  },
  {
    id: "xonsaroy",
    name: "xonsaroy's Restaurant",
    description: "Explore our delicious menu with a variety of dishes",
    city: "khiva",
    categories: 5,
    items: 41,
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "fresco-2",
    name: "Fresco Cafe 2",
    description: "Family Restaurant",
    city: "urgench",
    categories: 21,
    items: 281,
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "fresco-1",
    name: "Fresco Cafe",
    description: "Family Restaurant",
    city: "samarkand",
    categories: 21,
    items: 276,
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
  },
];

function App() {
  const [activeCity, setActiveCity] = useState("all");
  const [search, setSearch] = useState("");

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((r) => {
      const matchesCity = activeCity === "all" || r.city === activeCity;
      const matchesSearch = r.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      return matchesCity && matchesSearch;
    });
  }, [activeCity, search]);

  return (
    <div className="page">
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <h1 className="hero__title">Discover Restaurants</h1>
        <p className="hero__subtitle">
          Browse digital menus from restaurants across Uzbekistan
        </p>
      </section>

      {/* ---------- Main: filter + search + grid ---------- */}
      <main className="main">
        <div className="city-filter">
          <h2 className="city-filter__title">Browse by City</h2>
          <div className="city-filter__list">
            {cities.map((city) => (
              <button
                key={city.id}
                className={`city-chip ${
                  activeCity === city.id ? "city-chip--active" : ""
                }`}
                onClick={() => setActiveCity(city.id)}
              >
                {city.label} ({city.count})
              </button>
            ))}
          </div>
        </div>

        <div className="search-bar">
          <span className="search-bar__icon">🔍</span>
          <input
            type="text"
            className="search-bar__input"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="r-grid__empty">
            Hech qanday restoran topilmadi. Boshqa shahar yoki qidiruv
            so'zini tanlab ko'ring.
          </div>
        ) : (
          <div className="r-grid">
            {filteredRestaurants.map((r) => (
              <article key={r.id} className="r-card">
                <div className="r-card__image">
                  {r.image ? (
                    <img src={r.image} alt={r.name} />
                  ) : (
                    <span className="r-card__placeholder">🍽️</span>
                  )}
                </div>

                <div className="r-card__body">
                  <h3 className="r-card__name">{r.name}</h3>
                  <p className="r-card__desc">{r.description}</p>

                  <div className="r-card__stats">
                    <span className="r-card__stat">
                      📁 <strong>{r.categories}</strong> categories
                    </span>
                    <span className="r-card__stat">
                      🍽️ <strong>{r.items}</strong> items
                    </span>
                  </div>

                  <button className="btn btn--primary btn--block">
                    View Menu →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* ---------- CTA ---------- */}
      <section className="cta">
        <h2 className="cta__title">Want to List Your Restaurant?</h2>
        <p className="cta__subtitle">Join our platform and reach more customers</p>
        <button className="btn btn--outline">Get Started →</button>
      </section>
    </div>
  );
}

export default App;
