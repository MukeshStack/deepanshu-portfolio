import "../styles/home.css";

export default function Home() {
  return (
    <section id="Home" className="home">
      <div className="hero-content">
        <h1>Video Editor & Cinematographer</h1>
        <p>Crafting visuals that tell stories</p>

        {/* CTA BUTTONS */}
        <div className="hero-cta">
          <a href="#work" className="btn primary">View Work</a>
          <a href="#contact" className="btn secondary">Get In Touch</a>
        </div>
      </div>
    </section>
  );
}
