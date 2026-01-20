
import React from 'react';
import './index.css';

export default function App() {
  const band = {
    name: "Imagine Dragons",
    members: ["Dan Reynolds", "Wayne Sermon", "Ben McKee", "Daniel Platzman"],
    albums: [
      { title: "Night Visions", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4" },
      { title: "Smoke + Mirrors", cover: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2" },
      { title: "Evolve", cover: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f" }
    ]
  };

  const recipe = {
    name: "Борщ український",
    image: "https://images.unsplash.com/photo-1604908177522-432f6b6f8b6d",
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
    ]
  };

  const works = [
    { title: "Гамлет", year: 1603, desc: "Трагедія про принца Данії, який шукає помсту за смерть батька." },
    { title: "Отелло", year: 1604, desc: "Історія ревнощів і зради, що призводить до трагедії." },
    { title: "Макбет", year: 1606, desc: "Драма про амбіції, владу та моральне падіння." },
    { title: "Ромео і Джульєтта", year: 1597, desc: "Трагічна історія кохання двох молодих людей із ворогуючих родин." },
    { title: "Король Лір", year: 1606, desc: "Трагедія про старого короля, який розділяє королівство між дочками." },
    { title: "Сон літньої ночі", year: 1595, desc: "Комедія про кохання, магію та непорозуміння." },
    { title: "Венеціанський купець", year: 1596, desc: "Драма про дружбу, борг і милосердя." },
    { title: "Буря", year: 1611, desc: "Філософська п'єса про владу, прощення та магію." }
  ];

  const shakespeareImage = "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f";

  return (
    <div className="container">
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
      <section className="card">
        <h2>Бібліографія Шекспіра</h2>
        <img src={shakespeareImage} alt="Вільям Шекспір" className="portrait" />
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
``
