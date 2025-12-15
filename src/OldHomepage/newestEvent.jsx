import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../EventSection.css";

function NewestEvents() {
  const images = [
    { src: "/images/c7.jpg"},
    { src: "/images/c12.jpg"},
    { src: "/images/n1.jpg"},
    { src: "/images/c3.jpg" },
    { src: "/images/b1.jpg" }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(handleNext, 2000); //2s
    return () => clearInterval(interval);
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handleImageClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="section-box" role="region" aria-labelledby="newest-events-title">
      <div className="trendingE">
        <h1 id="nTitle">Newest Events</h1>
      </div>

      <p id="nEventsText">
        We just had some events wrap up and have even more on the way! Visit our events page for extra info!
      </p>

      <div className="carousel-container">
        <button className="arrow left" onClick={handlePrev}>{"<"}</button>

        <div className="carousel">
          {images.map((img, index) => (
            <div
              key={index}
              className={`carousel-item ${index === activeIndex ? "active" : ""}`}
              onClick={() => handleImageClick(index)}
            >
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={handleNext}>{">"}</button>
      </div>

      <div id="moreNew">
        <Link to = "/events">See All New Events {"→"}</Link> //error fix
      </div>
    </div>
  );
}

export default NewestEvents;
