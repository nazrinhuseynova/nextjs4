"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "./ui/Button";

const links = [["Home", "/"], ["Recipes", "/recipes"], ["Search", "/search"], ["Favorites", "/favorites"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.theme = isDark ? "dark" : "light";
  }

  return (
    <header className="bg-surface shadow">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-xl font-bold text-primary">RecipeHub</Link>
        <div className="flex gap-2 sm:order-last">
          <Button variant="outline" onClick={toggleTheme} aria-label="Toggle theme">◐</Button>
          <Button className="sm:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>☰</Button>
        </div>
        <nav className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 sm:flex sm:w-auto sm:flex-row sm:gap-6`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="hover:text-primary">{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}