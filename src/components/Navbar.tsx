"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.07] bg-[#0a0a0f]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.jpeg"
            alt="Rocket Consultoria"
            width={36}
            height={36}
            className="rounded-full"
          />
          <span className="font-syne font-bold text-[15px] text-cream">
            Rocket <span className="text-accent">ERP</span>
          </span>
        </Link>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#como-funciona" className="text-[13px] text-muted hover:text-cream transition-colors">Como funciona</a>
          <a href="#modulos" className="text-[13px] text-muted hover:text-cream transition-colors">Módulos</a>
          <a href="#planos" className="text-[13px] text-muted hover:text-cream transition-colors">Planos</a>
        </div>

        {/* CTAs desktop */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://rocketrocket-64c29.web.app/login"
            className="text-[13px] text-muted hover:text-cream hover:bg-white/5 px-4 py-2 rounded-lg transition-all"
          >
            Entrar
          </a>
          <a
            href="#planos"
            className="text-[13px] font-medium bg-accent hover:bg-accent2 text-white px-5 py-2 rounded-lg transition-colors"
          >
            Contratar agora
          </a>
        </div>

        {/* Burger mobile */}
        <button
          className="md:hidden text-muted"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <><path d="M3 7h18"/><path d="M3 12h18"/><path d="M3 17h18"/></>
            )}
          </svg>
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="md:hidden bg-dark2 border-t border-white/[0.07] px-6 py-4 flex flex-col gap-4">
          <a href="#como-funciona" className="text-[14px] text-muted" onClick={() => setMenuOpen(false)}>Como funciona</a>
          <a href="#modulos" className="text-[14px] text-muted" onClick={() => setMenuOpen(false)}>Módulos</a>
          <a href="#planos" className="text-[14px] text-muted" onClick={() => setMenuOpen(false)}>Planos</a>
          <hr className="border-white/[0.07]" />
          <a href="https://rocketrocket-64c29.web.app/login" className="text-[14px] text-muted">Entrar</a>
          <a href="#planos" className="text-[14px] font-medium bg-accent text-white px-4 py-2 rounded-lg text-center">Contratar agora</a>
        </div>
      )}
    </nav>
  );
}
