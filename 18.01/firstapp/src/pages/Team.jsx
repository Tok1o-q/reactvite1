
import "./pages.css";

export default function Team() {
  const members = [
    { name: "Олена", role: "Менеджер", img: "https://via.placeholder.com/150" },
    { name: "Ігор", role: "Гід", img: "https://via.placeholder.com/150" },
    { name: "Марія", role: "Консультант", img: "https://via.placeholder.com/150" },
  ];

  return (
    <div className="page-container">
      <h2>Наша команда</h2>
      <div className="team-grid">
        {members.map((m, i) => (
          <div key={i} className="team-card">
            <img src={m.img} alt={m.name} />
            <h4>{m.name}</h4>
            <p>{m.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
