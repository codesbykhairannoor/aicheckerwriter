"use client";

import { useState, useEffect } from "react";
import { Menu, X, BrainCircuit, Moon, Sun } from "lucide-react";
import type { Locale } from "../app/dictionaries";
import { getDictionary } from "../app/dictionaries";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({ lang, dict }: { lang: Locale, dict: ReturnType<typeof getDictionary> }) {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const pathname = usePathname();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const switchLang = () => {
    const newLang = lang === "en" ? "id" : "en";
    const pathWithoutLang = pathname.replace(`/${lang}`, "");
    return `/${newLang}${pathWithoutLang}`;
  };

  return (
    <nav className="navbar glass-panel" style={{ margin: '1rem 2rem' }}>
      <div className="nav-brand">
        <BrainCircuit size={28} color="var(--accent-primary)" />
        <span>AI Humanizer</span>
      </div>
      
      <div className={`nav-links ${isOpen ? "mobile-open" : ""}`}>
        <a href="#">{dict.nav.home}</a>
        <a href="#">{dict.nav.features}</a>
        <a href="#">{dict.nav.pricing}</a>
        
        <Link href={switchLang()} className="lang-switcher" style={{ fontWeight: 'bold' }}>
          {lang === "en" ? "ID" : "EN"}
        </Link>
        
        <button onClick={toggleTheme} title={dict.nav.themeToggle} className="btn-icon">
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </nav>
  );
}
