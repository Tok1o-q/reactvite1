
import React from 'react';

export default function App() {
  // Музична група
  const band = {
    name: "Imagine Dragons",
    members: ["Dan Reynolds", "Wayne Sermon", "Ben McKee", "Daniel Platzman"],
    albums: [
      { title: "Night Visions", cover: "https://upload.wikimedia.org/wikipedia/en/1/1f/Night_Visions_Album_Cover.jpeg" },
      { title: "Smoke + Mirrors", cover: "https://upload.wikimedia.org/wikipedia/en/7/7e/Smoke_%2B_Mirrors_cover.png" },
      { title: "Evolve", cover: "https://upload.wikimedia.org/wikipedia/en/f/f3/ImagineDragonsEvolve.jpg" }
    ]
  };

  // Рецепт
  const recipe = {
    name: "Борщ український",
    ingredients: [
      { name: "Свинина", amount: "500 г" },
      { name: "Буряк", amount: "2 шт" },
      { name: "Капуста", amount: "300 г" },
      { name: "Картопля", amount: "3 шт" }
    ],
    steps: [
      "Зварити бульйон зі свинини.",
      "Додати нарізані овочі.",
      "Варити до готовності.",
      "Подавати зі сметаною."
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Borscht_served.jpg"
  };

  // Шекспір
  const works = [
    { title: "Гамлет", year: 1603, desc: "Трагедія про принца Данії, який шукає помсту за смерть батька." },
    { title: "Отелло", year: 1604, desc: "Історія ревнощів і зради, що призводить до трагедії." },
    { title: "Макбет", year: 1606, desc: "Драма про амбіції, владу та моральне падіння." },
    { title: "Ромео і Джульєтта", year: 1597, desc: "Трагічна історія кохання двох молодих людей із ворогуючих родин." },
    { title: "Король Лір", year: 1606, desc: "Трагедія про старого короля, який розділяє королівство між дочками." }
  ];

  return (
    <div className="container">
      <h1>React Домашнє завдання</h1>

      {/* Музична група */}
      <section className="card">
        <h2>Улюблена музична група</h2>
        <h3>{band.name}</h3>
        <ul>
          {band.members.map((member, index) => <li key={index}>{member}</li>)}
        </ul>
        <div className="albums">
          {band.albums.map((album, index) => (
            <div key={index} className="album">
              <p>{album.title}</p>
              <img src={album.cover} alt={album.title} />
            </div>
          ))}
        </div>
      </section>

      {/* Рецепт */}
      <section className="card">
        <h2>Кулінарний рецепт</h2>
        <h3>{recipe.name}</h3>
        <img src={recipe.image} alt={recipe.name} className="recipe-img" />
        <h4>Інгредієнти:</h4>
        <ul>
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item.name} — {item.amount}</li>
          ))}
        </ul>
        <h4>Приготування:</h4>
        <ol>
          {recipe.steps.map((step, index) => <li key={index}>{step}</li>)}
        </ol>
      </section>

      {/* Шекспір */}
      <section className="card">
        <h2>Бібліографія Шекспіра</h2>
        <p>Вільям Шекспір — англійський драматург, поет і актор, один із найвідоміших письменників у світі.</p>
        {works.map((work, index) => (
          <div key={index} className="work">
            <strong>{work.title}</strong> (Рік: {work.year})
            <p>{work.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
