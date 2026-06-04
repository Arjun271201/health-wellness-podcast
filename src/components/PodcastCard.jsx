import React from "react";
import "./PodcastCard.css";

const PodcastCard = ({ podcast }) => {
  return (
    <div className="podcast-card">
      <div className="card-image-wrapper">
        <img src={podcast.image} alt={podcast.title} className="card-image" />
        <span className="card-category">{podcast.category}</span>
      </div>
      <div className="card-body">
        <span className="card-date">{podcast.date}</span>
        <h3 className="card-title">{podcast.title}</h3>
        <p className="card-description">{podcast.description}</p>
        <button className="play-btn">
          <span className="play-icon">▶</span> Play Now
        </button>
      </div>
    </div>
  );
};

export default PodcastCard;
