import React, { useState } from "react";
import PodcastCard from "./PodcastCard";
import podcastsData from "../data/podcasts.json";
import "./PodcastGrid.css";

const ITEMS_PER_PAGE = 9;

const PodcastGrid = () => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const visiblePodcasts = podcastsData.slice(0, visibleCount);
  const hasMore = visibleCount < podcastsData.length;

  return (
    <section className="podcast-section">
      <div className="section-header">
        <h2 className="section-title">Tune In</h2>
        <p className="section-subtitle">
          Find the best health and wellness podcasts and take a step toward a healthier you.
          From mental clarity to physical fitness, nutrition to mindfulness — we've got it all covered!
        </p>
      </div>

      <div className="podcast-grid">
        {visiblePodcasts.map((podcast) => (
          <PodcastCard key={podcast.id} podcast={podcast} />
        ))}
      </div>

      {hasMore && (
        <div className="view-all-wrapper">
          <button className="view-all-btn" onClick={() => setVisibleCount(podcastsData.length)}>
            View All Episodes
          </button>
        </div>
      )}
    </section>
  );
};

export default PodcastGrid;
