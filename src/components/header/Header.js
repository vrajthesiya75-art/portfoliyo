import React, { useEffect ,useState} from "react";
import "./Header.css";

export default function Header() {
     const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);


  const NAV_HEIGHT = 96; // must match CSS height

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y =
      el.getBoundingClientRect().top + window.pageYOffset - NAV_HEIGHT;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  // Optional: add scrolled class
  useEffect(() => {
    const header = document.querySelector(".nav-fixed");
    const onScroll = () => {
      if (window.scrollY > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav-fixed">
      <div className="container-header">
        {/* Logo */}
        <div
          className="logo-wrapper"
          onClick={() => scrollToSection("home")}
        >
          
          <img src="../../../logo.svg" alt="Logo Light" class="logo logo-light"/>
          <img src="../../../logo-white.svg" alt="Logo Dark" class="logo logo-dark"/>
          

        </div>

        {/* Navigation */}
        <nav className="nav-menu">
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("services")}>Services</button>
          <button onClick={() => scrollToSection("portfolio")}>Portfolio</button>
          <button onClick={() => scrollToSection("blog")}>Blog</button>
          <button onClick={() => scrollToSection("contact")}>Contact</button>
        </nav>
        <button
          className={`theme-toggle ${theme}`}
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}
