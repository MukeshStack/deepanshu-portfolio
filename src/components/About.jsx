import "../styles/About.css";
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current.classList.add("show");
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(ref.current);
  }, []);

  return (
    <section id="about" className="about">
      <div className="about-container" ref={ref}>
        <h2>About Me</h2>
        <p>
     I’m Deepanshu, a passionate video editor and photographer with a strong focus on cinematic storytelling and creative visuals. I specialize in creating reels, wedding films, YouTube content, travel edits, and cinematic projects that feel smooth, engaging, and emotionally powerful.

Creativity is at the core of everything I do. I love experimenting with cinematic styles, unique transitions, and artistic compositions to give every project its own mood and identity. Travel and cinematic filmmaking inspire me the most, and I enjoy turning simple moments into visually striking stories.

With hands-on experience in both shooting and editing, I pay close attention to pacing, color grading, sound design, and storytelling. Color grading is one of my strongest skills — I focus on creating rich tones and cinematic depth that make visuals look polished and premium.

As a freelancer, I believe in clean visuals, strong storytelling, and delivering work that feels modern and high-quality. Whether it’s a short Instagram reel or a full cinematic film, my goal is always the same — to create content that connects emotionally and leave a lasting impression.

I’m constantly learning, evolving, and pushing my creativity to the next level to produce visuals that stand out and truly represent the client’s vision.
        </p>
      </div>
    </section>
  );
}
