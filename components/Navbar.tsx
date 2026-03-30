"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 glass px-6 py-4 flex justify-between">
      <h1 className="font-bold text-xl">Hung.dev</h1>

      <div className="hidden md:flex gap-6">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <Menu
          className="md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        />
      </div>

      {open && (
        <div className="absolute top-16 left-0 w-full bg-black text-white p-4 flex flex-col gap-4 md:hidden">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
        </div>
      )}
    </nav>
  );
}