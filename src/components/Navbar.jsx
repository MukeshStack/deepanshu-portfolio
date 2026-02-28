import { useEffect, useState } from "react";
import "../styles/navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={scrolled ? "navbar scrolled" : "navbar"}>
        <div className="logo">Deepanshu Thapa </div>

        {/* DESKTOP LINKS */}
        <div className="nav-links">
          <a href="#Home">Home</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        {/* HAMBURGER */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={menuOpen ? "mobile-menu open" : "mobile-menu"}>
        <a href="#Home" onClick={()=>setMenuOpen(false)}>Home</a>
        <a href="#work" onClick={()=>setMenuOpen(false)}>Work</a>
        <a href="#about" onClick={()=>setMenuOpen(false)}>About</a>
        <a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a>
      </div>
    </>
  );
}
