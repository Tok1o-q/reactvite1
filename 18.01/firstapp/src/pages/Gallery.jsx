
import "./pages.css";

export default function Gallery() {
  const tours = [
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300"
  ];

  return (
    <div className="page-container">
      <h2>Галерея турів</h2>
      <div className="gallery-grid">
        {tours.map((img, i) => (
          <div key={i} className="gallery-card">
            <img src={img} alt={`Тур ${i + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
