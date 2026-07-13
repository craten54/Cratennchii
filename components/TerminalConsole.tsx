"use client";

import React, { useState, useEffect, useRef } from "react";

interface TerminalLog {
  id: string;
  time: string;
  category: "info" | "warn" | "success" | "critical";
  message: string;
}

export default function TerminalConsole() {
  const [logs, setLogs] = useState<TerminalLog[]>([]);
  const [commandInput, setCommandInput] = useState("");
  const [isRolling, setIsRolling] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logs.length === 0) {
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];
      setLogs([
        { id: "init-1", time: timeStr, category: "info", message: "System core trace initialized successfully." },
        { id: "init-2", time: timeStr, category: "info", message: "Type 'help' to fetch active environment command console." }
      ]);
    }
  }, [logs]);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setTimeout(() => {
      if (logEndRef.current) {
        logEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);

    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];

    const args = trimmed.split(" ");
    const commandName = args[0].toLowerCase();

    if (commandName === "gacha" || commandName === "coin" || commandName === "roll") {
      if (isRolling) {
        setLogs((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            time: timeStr,
            category: "critical",
            message: "⚠️ PROCESS_LOCKED: Gacha spin is already in progress!"
          }
        ]);
        setCommandInput("");
        return;
      }

      setIsRolling(true);
      const gachaSymbols = ["🪙", "💎", "🍀", "💀", "⚡", "🔥"];
      const rollDuration = 1800; // ms
      const intervalTime = 150; // ms

      const inputLog: TerminalLog = {
        id: Math.random().toString(),
        time: timeStr,
        category: "info",
        message: `visitor@stan-os:~$ ${trimmed}`
      };

      setLogs((prev) => [
        ...prev,
        inputLog,
        {
          id: Math.random().toString(),
          time: timeStr,
          category: "info",
          message: "🪙 Inserting credit... Initializing Slot Machine..."
        }
      ]);

      let elapsed = 0;
      const rollTimer = setInterval(() => {
        elapsed += intervalTime;
        const sym1 = gachaSymbols[Math.floor(Math.random() * gachaSymbols.length)];
        const sym2 = gachaSymbols[Math.floor(Math.random() * gachaSymbols.length)];
        const sym3 = gachaSymbols[Math.floor(Math.random() * gachaSymbols.length)];

        setLogs((prev) => {
          const withoutLast = prev.filter(l => l.id !== "spinning-gacha");
          return [
            ...withoutLast,
            {
              id: "spinning-gacha",
              time: new Date().toTimeString().split(" ")[0],
              category: "info",
              message: `🎰 SPINNING: [ ${sym1} ] [ ${sym2} ] [ ${sym3} ]`
            }
          ];
        });

        if (elapsed >= rollDuration) {
          clearInterval(rollTimer);
          setIsRolling(false);

          const s1 = gachaSymbols[Math.floor(Math.random() * gachaSymbols.length)];
          const s2 = gachaSymbols[Math.floor(Math.random() * gachaSymbols.length)];
          const s3 = gachaSymbols[Math.floor(Math.random() * gachaSymbols.length)];

          let winMessage = "";
          let winCategory: TerminalLog["category"] = "warn";

          if (s1 === s2 && s2 === s3) {
            if (s1 === "💀") {
              winMessage = `🎰 RESULT: [ 💀 ] [ 💀 ] [ 💀 ] - TRIPLE DEATH! You got cursed... 💀`;
              winCategory = "critical";
            } else if (s1 === "🪙" || s1 === "💎") {
              winMessage = `🎰 RESULT: [ ${s1} ] [ ${s1} ] [ ${s1} ] - JACKPOT! 🎉 You won the grand treasure!`;
              winCategory = "success";
            } else {
              winMessage = `🎰 RESULT: [ ${s1} ] [ ${s1} ] [ ${s1} ] - TRIPLE MATCH! Super lucky! 🍀`;
              winCategory = "success";
            }
          } else if (s1 === s2 || s2 === s3 || s1 === s3) {
            winMessage = `🎰 RESULT: [ ${s1} ] [ ${s2} ] [ ${s3} ] - Double match! Good spin! 🍀`;
            winCategory = "success";
          } else {
            winMessage = `🎰 RESULT: [ ${s1} ] [ ${s2} ] [ ${s3} ] - No match. Try again! 🪙`;
            winCategory = "warn";
          }

          setLogs((prev) => {
            const withoutLast = prev.filter(l => l.id !== "spinning-gacha");
            return [
              ...withoutLast,
              {
                id: Math.random().toString(),
                time: new Date().toTimeString().split(" ")[0],
                category: winCategory,
                message: winMessage
              }
            ];
          });

          setTimeout(() => {
            if (logEndRef.current) {
              logEndRef.current.scrollIntoView({ behavior: "smooth" });
            }
          }, 50);
        }
      }, intervalTime);

      setCommandInput("");
      return;
    }

    const inputLog: TerminalLog = {
      id: Math.random().toString(),
      time: timeStr,
      category: "info",
      message: `visitor@stan-os:~$ ${trimmed}`
    };

    let outputs: { category: TerminalLog["category"]; message: string }[] = [];

    switch (commandName) {
      case "help":
        outputs = [
          { category: "info", message: "Available Commands:" },
          { category: "info", message: "  help      - Show this command reference list" },
          { category: "info", message: "  about     - Retrieve developer bio & profile data" },
          { category: "info", message: "  neofetch  - Output system status & ASCII brand logo" },
          { category: "info", message: "  skills    - Print key technical capabilities" },
          { category: "info", message: "  certs     - Retrieve list of active certifications" },
          { category: "info", message: "  theme     - Trigger light/dark mode site transition" },
          { category: "info", message: "  gacha     - Spin the interactive coin gacha slot" },
          { category: "info", message: "  clear     - Clean/wipe the terminal workspace" },
          { category: "info", message: "  sudo      - Attempt superuser command injection" }
        ];
        break;
      case "about":
        outputs = [
          { category: "success", message: "STAN FREDHERIC // Computer Science Student at Universitas Padjadjaran." },
          { category: "info", message: "Focus: Full-stack Web Development, Cyber Security, Digital Ecosystem Management." },
          { category: "info", message: "Special interest in CTF challenges, penetration testing, and OSINT analysis." }
        ];
        break;
      case "certs":
      case "credentials":
        outputs = [
          { category: "success", message: "[CompTIA Security+] Issued by CompTIA, 2025" },
          { category: "success", message: "[Junior Penetration Tester (eJPT)] Issued by INE Security, 2025" },
          { category: "success", message: "[Cisco Certified Network Associate (CCNA)] Issued by Cisco, 2024" }
        ];
        break;
      case "skills":
        outputs = [
          { category: "success", message: "[FRONTEND] React, Next.js, TypeScript, Tailwind CSS, Astro" },
          { category: "success", message: "[BACKEND] Node.js, Prisma ORM, Supabase, PostgreSQL" },
          { category: "success", message: "[SECURITY] Nmap, Sqlmap, OSINT, Linux Scripting" }
        ];
        break;
      case "theme":
        outputs = [
          { category: "success", message: "Initiating transition sequence..." }
        ];
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event("trigger-theme-toggle"));
        }
        break;
      case "clear":
        setLogs([]);
        setCommandInput("");
        return;
      case "sudo":
        outputs = [
          { category: "critical", message: "Permission Denied: Nice try, hacker! 😉" }
        ];
        break;
      case "neofetch":
        outputs = [
          { category: "success", message: "   _____ _                 " },
          { category: "success", message: "  / ____| |                " },
          { category: "success", message: " | (___ | |_ __ _ _ __     " },
          { category: "success", message: "  \\___ \\| __/ _` | '_ \\    " },
          { category: "success", message: "  ____) | || (_| | | | |   " },
          { category: "success", message: " |_____/ \\__\\__,_|_| |_|   " },
          { category: "info", message: "------------------------" },
          { category: "info", message: "OS: Stan-OS v1.0.4 (Next.js)" },
          { category: "info", message: "SHELL: sh/bash (Telemetry Mode)" },
          { category: "info", message: "STATUS: Online & building." }
        ];
        break;
      default:
        outputs = [
          { category: "critical", message: `Command not found: '${commandName}'. Type 'help' for options.` }
        ];
        break;
    }

    const newLogsToAppend = [
      inputLog,
      ...outputs.map((out) => ({
        id: Math.random().toString(),
        time: timeStr,
        category: out.category,
        message: out.message
      }))
    ];

    setLogs((prev) => {
      const combined = [...prev, ...newLogsToAppend];
      if (combined.length > 30) {
        return combined.slice(combined.length - 30);
      }
      return combined;
    });

    setCommandInput("");
  };

  return (
    <div className="w-full md:flex-1 flex flex-col justify-between h-[175px]">
      <div className="flex flex-col gap-1.5 font-mono text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-300 overflow-y-auto pr-1 h-[145px] custom-scrollbar">
        {logs.length === 0 ? null : (
          logs.map((log) => (
            <div key={log.id} className="flex gap-2 items-start">
              <span className="text-zinc-400 dark:text-zinc-600 shrink-0">[{log.time}]</span>
              <span className={`shrink-0 uppercase text-[8px] px-1 font-bold rounded-xs leading-4 ${
                log.category === "success" ? "bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400" :
                log.category === "warn" ? "bg-yellow-100 dark:bg-yellow-950 border border-yellow-300 dark:border-yellow-500/30 text-yellow-800 dark:text-yellow-400" :
                log.category === "critical" ? "bg-red-100 dark:bg-red-950 border border-red-300 dark:border-red-500/30 text-red-800 dark:text-red-400" :
                "bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
              }`}>
                {log.category}
              </span>
              <span className="text-zinc-700 dark:text-zinc-300 break-words whitespace-pre-wrap flex-1">{log.message}</span>
            </div>
          ))
        )}
        <div ref={logEndRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(commandInput);
        }}
        className="flex gap-2 items-center border-t border-zinc-100 dark:border-zinc-900/60 pt-2 shrink-0"
      >
        <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono text-[11px] shrink-0">visitor@stan-os:~$</span>
        <input
          type="text"
          value={commandInput}
          onChange={(e) => setCommandInput(e.target.value)}
          className="bg-transparent text-zinc-800 dark:text-zinc-100 focus:outline-none flex-grow font-mono text-[11px] border-none outline-none p-0 focus:ring-0"
          placeholder="type 'help'..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>
    </div>
  );
}
