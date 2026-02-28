import React, { useState } from "react";
import "../styles/work.css";

const Work = () => {

  const [activeVideo, setActiveVideo] = useState(null);

  const handleEnter = (video) => video.play();

  const handleLeave = (video) => {
    video.pause();
    video.currentTime = 0;
  };

  return (
    <section id="work" className="work">
      <h2 className="work-title">My Work</h2>

      {/* ================= CINEMATIC ================= */}
      <h3 className="work-category">Cinematic</h3>

      <div className="work-grid">

        <div
          className="work-card wide"
          onClick={() =>
            setActiveVideo("https://drive.google.com/file/d/1REISrw8WnHN8f8fo8nslSb8HyeqPRdJ6/preview")
          }
          style={{ cursor: "pointer" }}
        >
          <video src="/assets/cinematic1.mp4" autoPlay loop muted playsInline />
          <p>Cinematic Film</p>
        </div>

        <div
          className="work-card small"
          onClick={() =>
            setActiveVideo("https://drive.google.com/file/d/1CjZ2jx4cYaXvMsdF5l9EU6XKRICAREPl/preview")
          }
          style={{ cursor: "pointer" }}
        >
          <video
            src="/assets/cinematic2.mp4"
            muted
            playsInline
            onMouseEnter={(e) => handleEnter(e.target)}
            onMouseLeave={(e) => handleLeave(e.target)}
          />
          <p>Cinematic Reel</p>
        </div>

        <div
          className="work-card merged"
          onClick={() =>
            setActiveVideo("https://drive.google.com/file/d/1PnMeLgpRZBiO18TLnvCL9uktnEwHzQw4/preview")
          }
          style={{ cursor: "pointer" }}
        >
          <video
            src="/assets/cinematic3.mp4"
            muted
            playsInline
            onMouseEnter={(e) => handleEnter(e.target)}
            onMouseLeave={(e) => handleLeave(e.target)}
          />
          <p>Adventure Cinematic</p>
        </div>

      </div>

      {/* ================= EVENTS ================= */}
      <h3 className="work-category">Events</h3>

      <div className="work-grid">

        <div
          className="work-card small"
          onClick={() =>
            setActiveVideo("https://drive.google.com/file/d/1siTFQMKkoA2Gurk1WWEDG8UfFZpb-wOe/preview")
          }
          style={{ cursor: "pointer" }}
        >
          <video src="/assets/event1.mp4" muted playsInline
            onMouseEnter={(e) => handleEnter(e.target)}
            onMouseLeave={(e) => handleLeave(e.target)}
          />
          <p>Wedding Event</p>
        </div>

        <div
          className="work-card small"
          onClick={() =>
            setActiveVideo("https://drive.google.com/file/d/1CiLQAQTMTNDlMc9xoTm8Fe7E4MwgxLdC/preview")
          }
          style={{ cursor: "pointer" }}
        >
          <video src="/assets/event2.mp4" muted playsInline
            onMouseEnter={(e) => handleEnter(e.target)}
            onMouseLeave={(e) => handleLeave(e.target)}
          />
          <p>Picnic</p>
        </div>

        <div
          className="work-card small"
          onClick={() =>
            setActiveVideo("https://drive.google.com/file/d/1G6UhET598DZHhFpQmZRghCMcCsULBeh9/preview")
          }
          style={{ cursor: "pointer" }}
        >
          <video src="/assets/event3.mp4" muted playsInline
            onMouseEnter={(e) => handleEnter(e.target)}
            onMouseLeave={(e) => handleLeave(e.target)}
          />
          <p>Anniversary</p>
        </div>

      </div>

      {/* ================= PROMOTIONS ================= */}
      <h3 className="work-category">Promotions</h3>

      <div className="work-grid promo-grid">

        <div
          className="work-card small"
          onClick={() =>
            setActiveVideo("https://drive.google.com/file/d/1mrZIycJUcpwusr5UU4LcFTUFAcuIP0Pr/preview")
          }
          style={{ cursor: "pointer" }}
        >
          <video src="/assets/brend-promo1.mp4" muted playsInline
            onMouseEnter={(e) => handleEnter(e.target)}
            onMouseLeave={(e) => handleLeave(e.target)}
          />
          <p>Cafe Ad</p>
        </div>

        <div
          className="work-card small"
          onClick={() =>
            setActiveVideo("https://drive.google.com/file/d/1moyS_wFAFhzNXAqu7zh4vfha2GFbPO2H/preview")
          }
          style={{ cursor: "pointer" }}
        >
          <video src="/assets/brend-promo2.mp4" muted playsInline
            onMouseEnter={(e) => handleEnter(e.target)}
            onMouseLeave={(e) => handleLeave(e.target)}
          />
          <p>Brand Promo</p>
        </div>

      <div className="promo-view-wrap">
  <a
    href="https://drive.google.com/drive/folders/1bvggIVYHpd3-mN2AXAnbgvEJLEAWyyqr"
    target="_blank"
    rel="noopener noreferrer"
    className="view-btn promo-btn"
  >
    View All
  </a>
</div>
        </div>

      

      {/* ===== GLOBAL VIDEO POPUP ===== */}
      {activeVideo && (
        <div className="video-modal" onClick={() => setActiveVideo(null)}>
          <div
            className="video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={activeVideo}
              width="100%"
              height="500"
              allow="autoplay"
              allowFullScreen
              title="Video"
            ></iframe>
          </div>
        </div>
      )}

    </section>
  );
};

export default Work;