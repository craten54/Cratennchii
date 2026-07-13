import React from "react";
import { FiExternalLink } from "react-icons/fi";

interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  tags: string[];
  badgeImageUrl: string;
  credentialId?: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "CCNA: Enterprise Networking, Security, and Automation",
    issuer: "Cisco",
    date: "2026",
    credentialId: "5a638ad5-3a3c-41cd-92a0-b59a11b37753",
    verificationUrl: "https://www.credly.com/badges/5a638ad5-3a3c-41cd-92a0-b59a11b37753/public_url",
    tags: ["OSPF & Routing", "Network Security", "ACLs & NAT", "Automation & Programmability", "IPsec VPNs"],
    badgeImageUrl: "https://images.credly.com/images/0a6d331e-8abf-4272-a949-33f754569a76/linkedin_thumb_CCNAENSA__1_.png",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    date: "2026",
    credentialId: "decd982d-17a5-423e-b16d-39cc9da8ee91",
    verificationUrl: "https://www.credly.com/badges/decd982d-17a5-423e-b16d-39cc9da8ee91/public_url",
    tags: ["IP Addressing (IPv4/IPv6)", "Subnetting", "Ethernet Switching", "Cisco IOS", "Network Topology"],
    badgeImageUrl: "https://images.credly.com/images/70d71df5-f3dc-4380-9b9d-f22513a70417/linkedin_thumb_CCNAITN__1_.png",
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco",
    date: "2026",
    credentialId: "5ec8e8ec-2b07-43f9-8418-abc6d064bb77",
    verificationUrl: "https://www.credly.com/badges/5ec8e8ec-2b07-43f9-8418-abc6d064bb77/public_url",
    tags: ["VLANs & Trunking", "Spanning Tree Protocol (STP)", "EtherChannel", "Wireless LANs (WLAN)", "DHCP & SLAAC"],
    badgeImageUrl: "https://images.credly.com/images/f4ccdba9-dd65-4349-baad-8f05df116443/linkedin_thumb_CCNASRWE__1_.png",
  }
];

export default function CredentialsSection() {
  return (
    <section className="flex flex-col gap-16 py-12">
      {/* Centered Page Header */}
      <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
        <span className="font-mono text-xs text-emerald-500 dark:text-emerald-400 tracking-widest uppercase">
          {"// CERTIFICATIONS & BADGES"}
        </span>
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-zinc-900 dark:text-white font-sans">
          Credentials
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed font-sans">
          Verified academic and professional certifications validating my technical expertise.
        </p>
      </div>

      {/* Grid of Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
        {CERTIFICATIONS.map((cert, idx) => {
          return (
            <a
              key={idx}
              href={cert.verificationUrl || "#"}
              target={cert.verificationUrl ? "_blank" : undefined}
              rel={cert.verificationUrl ? "noopener noreferrer" : undefined}
              className="border border-zinc-200 dark:border-zinc-900/80 bg-white/60 dark:bg-black/60 hover:bg-zinc-50 dark:hover:bg-black/80 hover:border-emerald-500/30 p-6 rounded-sm flex flex-col sm:flex-row gap-6 items-center sm:items-start transition-all duration-300 group cursor-pointer shadow-sm dark:shadow-none"
            >
              {/* Tech/Badge Image */}
              <div className="shrink-0 flex items-center justify-center p-1 bg-zinc-100/50 dark:bg-zinc-900/30 border border-zinc-200/50 dark:border-zinc-800/50 rounded-sm group-hover:border-emerald-500/20 transition-all">
                <img
                  src={cert.badgeImageUrl}
                  alt={cert.title}
                  className="size-16 sm:size-20 object-contain grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500"
                />
              </div>

              {/* Certification Info */}
              <div className="flex flex-col gap-3 w-full text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-between gap-2">
                  <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-200 tracking-tight group-hover:text-zinc-955 dark:group-hover:text-white transition-colors flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
                    {cert.title}
                  </h3>
                  {cert.verificationUrl && (
                    <FiExternalLink className="size-3 text-zinc-400 dark:text-zinc-600 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors shrink-0 hidden sm:inline" />
                  )}
                </div>

                <div className="flex flex-col gap-0.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                  <div>ISSUER: {cert.issuer}</div>
                  <div>DATE: {cert.date}</div>
                  {cert.credentialId && <div className="truncate max-w-[280px] mx-auto sm:mx-0">ID: {cert.credentialId}</div>}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 text-zinc-600 dark:text-zinc-500 font-mono text-[9px] px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
