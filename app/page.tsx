"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import TerminalConsole from "@/components/TerminalConsole";

// Import modern cyber-themed icons
import { FiGithub, FiLinkedin, FiInstagram, FiMail } from "react-icons/fi";
import { FaDiscord } from "react-icons/fa";

const formatInteger = (num: number): string => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export default function Home() {
  const [visitorCount, setVisitorCount] = useState(1024);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const visitorTimer = setInterval(() => {
      setVisitorCount((prev) => prev + Math.floor(Math.random() * 2) + 1);
    }, 8000);

    return () => {
      clearInterval(visitorTimer);
    };
  }, []);

  const SOCIAL_LINKS = {
    github: "https://github.com/craten54",
    linkedin: "https://www.linkedin.com/in/stan-fredheric-tenszchii/",
    instagram: "https://www.instagram.com/unknown__t_e_n/",
    email: "/contact",
    discord: "https://discord.com/users/1439953365294514209"
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-center overflow-hidden text-zinc-900 dark:text-zinc-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-400">
      {/* Main Container dengan Padding Diperketat */}
      <main className="w-full mx-auto max-w-7xl px-6 py-4 flex flex-col justify-center h-full">

        {/* Section 1: Ketinggian Dihitung Dinamis Mengikuti Sisa Viewport Layar */}
        <section id="overview" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full max-h-[calc(100vh-140px)]">

          {/* Left Column: Biodata & Main Headline */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-center">
            <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 tracking-widest uppercase flex items-center gap-2">
              <span className="w-4 h-[1px] bg-emerald-500 inline-block" /> COMPUTER SCIENCE STUDENT
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-500 dark:from-emerald-400 dark:to-cyan-400 leading-tight">
              Stan Fredheric
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm max-w-xl leading-relaxed">
              Mahasiswa Computer Science di Universitas Padjadjaran dengan fokus mendalam pada <em>full-stack web development</em>, keamanan siber, dan manajemen ekosistem digital. Di satu sisi, saya aktif membangun aplikasi web interaktif berkinerja tinggi menggunakan Next.js, Tailwind CSS, dan Supabase. Di sisi lain, sebagai seorang <em>cyber enthusiast</em>, saya mendedikasikan waktu untuk mengeksplorasi tantangan CTF guna mengasah keahlian di bidang <em>penetration testing</em>, OSINT, dan analisis kerentanan sistem, sembari turut mengelola aspek operasional serta tata tertib komunitas digital. Melalui portofolio ini, saya mengintegrasikan prinsip keamanan siber ke dalam arsitektur kode modern untuk menciptakan solusi digital yang kokoh, fungsional, dan <em>production-ready</em>.
            </p>

            {/* Social Media Connectors */}
            <div className="flex flex-wrap gap-2.5 items-center pt-1">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 font-mono text-[10px] border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-950/40 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white px-3 py-2 transition-all shadow-sm dark:shadow-none"
              >
                <FiGithub className="size-3.5 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors" />
                <span className="tracking-wider">GITHUB</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 font-mono text-[10px] border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-950/40 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white px-3 py-2 transition-all shadow-sm dark:shadow-none"
              >
                <FiLinkedin className="size-3.5 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors" />
                <span className="tracking-wider">LINKEDIN</span>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 font-mono text-[10px] border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-950/40 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white px-3 py-2 transition-all shadow-sm dark:shadow-none"
              >
                <FiInstagram className="size-3.5 group-hover:text-pink-500 dark:group-hover:text-pink-400 transition-colors" />
                <span className="tracking-wider">INSTAGRAM</span>
              </a>
              <a
                href={SOCIAL_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 font-mono text-[10px] border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-950/40 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white px-3 py-2 transition-all shadow-sm dark:shadow-none"
              >
                <FaDiscord className="size-3.5 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors" />
                <span className="tracking-wider">DISCORD</span>
              </a>
              <a
                href={SOCIAL_LINKS.email}
                className="group flex items-center gap-2 font-mono text-[10px] border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-950/40 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white px-3 py-2 transition-all shadow-sm dark:shadow-none"
              >
                <FiMail className="size-3.5 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors" />
                <span className="tracking-wider">EMAIL</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/projects"
                className="bg-emerald-500 hover:bg-emerald-600 text-black font-mono text-xs font-semibold px-5 py-3 transition-all tracking-wider shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:shadow-[0_0_25px_rgba(16,185,129,0.35)]"
              >
                GET TO KNOW ME MORE
              </Link>
            </div>
          </div>

          {/* Right Column: HUD Dashboard Monitor */}
          <div className="lg:col-span-7 border border-zinc-200 dark:border-zinc-800/80 bg-white/80 dark:bg-black/80 rounded-sm shadow-2xl p-5 flex flex-col justify-between backdrop-blur-sm shadow-zinc-200/50 dark:shadow-none">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-900">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="size-1.5 rounded-full bg-red-500/60" />
                    <span className="size-1.5 rounded-full bg-yellow-500/60" />
                    <span className="size-1.5 rounded-full bg-emerald-500/60" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 tracking-wider">CORE_MONITOR.SH</span>
                </div>
                <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                  TELEMETRY: <span className="text-emerald-600 dark:text-emerald-400 font-medium">ONLINE</span>
                </div>
              </div>

              {/* Flex Layout Kiri & Kanan Dashboard */}
              <div className="flex flex-col md:flex-row gap-5 items-stretch">

                {/* Left Side: Profile Picture Box */}
                <div className="w-full md:w-[150px] shrink-0 flex flex-col items-center justify-center border border-zinc-200 dark:border-zinc-900 bg-zinc-50/20 dark:bg-zinc-950/20 p-3.5 rounded-sm self-start">
                  <div className="relative size-24 border border-emerald-500/30 dark:border-emerald-500/20 p-1 bg-zinc-950/20 shadow-[0_0_15px_rgba(16,185,129,0.08)] overflow-hidden group rounded-sm flex items-center justify-center">
                    <div className="absolute inset-x-0 h-[1.5px] bg-emerald-500/60 shadow-[0_0_8px_#10b981] animate-scan z-10 pointer-events-none" />

                    {!imageError ? (
                      <img
                        src="/profile.png"
                        alt="Profile Picture"
                        onError={() => setImageError(true)}
                        className="size-full object-cover grayscale contrast-125 brightness-95 group-hover:grayscale-0 transition-all duration-500"
                      />
                    ) : (
                      <div className="size-full flex flex-col items-center justify-center bg-zinc-900/40 dark:bg-zinc-955/50 border border-dashed border-zinc-800 text-[8px] font-mono text-zinc-500 text-center gap-1 select-none">
                        <span className="text-emerald-500 text-lg">👽</span>
                        <span>[NO_PHOTO]</span>
                        <span>public/profile.png</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-0.5 text-center mt-3 w-full">
                    <span className="font-mono text-[10px] text-zinc-800 dark:text-zinc-100 font-semibold tracking-wider truncate w-full">
                      craten@stan-os
                    </span>

                    {/* Hyperlink Kredit Art */}
                    <span className="font-mono text-[9px] text-zinc-400 dark:text-zinc-500 tracking-wide mt-0.5">
                      Art by{" "}
                      <a
                        href="https://www.youtube.com/@PoffieHunni"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium transition-all"
                      >
                        poffie hunnie
                      </a>
                    </span>

                    <span className="font-mono text-[8px] text-zinc-400 dark:text-zinc-500 animate-pulse uppercase mt-1">
                      TLM: {formatInteger(visitorCount)} PKTS
                    </span>
                  </div>
                </div>

                {/* Right Side: Terminal CLI (LIVE_ACTIVITY) */}
                <TerminalConsole />

              </div>
            </div>

            {/* Quick Connect Footer Panel */}
            <div className="pt-3 mt-3 border-t border-zinc-100 dark:border-zinc-900 flex items-center justify-between font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
              <span>QUICK_CONNECT //</span>
              <div className="flex gap-4 text-zinc-600 dark:text-zinc-400">
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"><FiGithub size={13} /></a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"><FiLinkedin size={13} /></a>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 dark:hover:text-pink-400 transition-colors"><FiInstagram size={13} /></a>
                <a href={SOCIAL_LINKS.discord} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"><FaDiscord size={13} /></a>
                <a href={SOCIAL_LINKS.email} className="hover:text-amber-500 dark:hover:text-amber-400 transition-colors"><FiMail size={13} /></a>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}