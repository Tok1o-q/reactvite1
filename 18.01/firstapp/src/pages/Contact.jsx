
import React, { useState, useEffect } from "react";
import "./pages.css";

export default function Contact() {
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  return (
    <div className="page-container">
      <h2>Контакти</h2>
      <p>Email: info@travelpro.com | Телефон: +380 50 123 4567</p>
      <h3 className="timer">Забронюйте тур протягом {timeLeft} секунд!</h3>
      {timeLeft === 0 && <p>Час вийшов! Зв'яжіться з нами для деталей.</p>}
    </div>
  );
}
