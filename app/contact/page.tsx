"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", message: "" });
                setTimeout(() => setStatus("idle"), 5000);
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        }
    };

    return (
        // Hapus bg-[#050505], biarkan transparan agar partikel global terlihat
        <div className="w-full flex-1 flex items-center justify-center p-6 font-mono selection:bg-emerald-500/30 relative z-10 h-[calc(100vh-140px)]">

            {/* Tombol kembali */}
            <Link
                href="/"
                className="absolute top-4 left-8 text-zinc-500 hover:text-emerald-500 text-[10px] tracking-widest transition-colors"
            >
                {"< RETURN_TO_HOME"}
            </Link>

            {/* Terminal Window Box (Ditambah efek transparan & blur) */}
            <div className="w-full max-w-2xl bg-zinc-950/80 dark:bg-black/80 backdrop-blur-md border border-zinc-200 dark:border-zinc-800/80 p-8 shadow-2xl relative rounded-sm">

                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4 mb-8">
                    <div className="text-emerald-600 dark:text-emerald-500 text-xs font-bold tracking-wide">
                        root@portofolio:~$ <span className="text-zinc-800 dark:text-zinc-100">sendmail</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                    </div>
                </div>

                {/* Notifikasi Status Pengiriman */}
                {status === "success" && (
                    <div className="mb-6 p-3 border border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] tracking-wider font-bold">
                        [SUCCESS] PAYLOAD DELIVERED TO TARGET SERVER.
                    </div>
                )}
                {status === "error" && (
                    <div className="mb-6 p-3 border border-red-500/50 bg-red-500/10 text-red-600 dark:text-red-400 text-[10px] tracking-wider font-bold">
                        [ERROR] CONNECTION REFUSED. TRANSMISSION FAILED.
                    </div>
                )}

                {/* Form Email */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Input Name */}
                        <div className="flex flex-col gap-2">
                            <label className="text-emerald-600 dark:text-emerald-500 text-[10px] font-bold tracking-widest uppercase">
                                Sender_Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Anonymous"
                                className="bg-transparent border-b border-zinc-300 dark:border-zinc-700 pb-2 text-xs text-zinc-800 dark:text-zinc-300 placeholder-zinc-400 dark:placeholder-zinc-700 focus:outline-none focus:border-emerald-500 transition-colors"
                            />
                        </div>

                        {/* Input Email */}
                        <div className="flex flex-col gap-2">
                            <label className="text-emerald-600 dark:text-emerald-500 text-[10px] font-bold tracking-widest uppercase">
                                Sender_Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="user@network.local"
                                className="bg-transparent border-b border-zinc-300 dark:border-zinc-700 pb-2 text-xs text-zinc-800 dark:text-zinc-300 placeholder-zinc-400 dark:placeholder-zinc-700 focus:outline-none focus:border-emerald-500 transition-colors"
                            />
                        </div>
                    </div>

                    {/* Input Message */}
                    <div className="flex flex-col gap-2">
                        <label className="text-emerald-600 dark:text-emerald-500 text-[10px] font-bold tracking-widest uppercase">
                            Message_Payload
                        </label>
                        <textarea
                            name="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Type your message here."
                            className="bg-zinc-100/50 dark:bg-zinc-950/30 border border-zinc-200 dark:border-zinc-800 p-4 text-xs text-zinc-800 dark:text-zinc-300 placeholder-zinc-400 dark:placeholder-zinc-700 focus:outline-none focus:border-emerald-500 transition-colors resize-none custom-scrollbar"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full border border-emerald-500 py-3 mt-2 text-emerald-600 dark:text-emerald-500 font-bold tracking-[0.2em] text-[10px] uppercase hover:bg-emerald-500 hover:text-white dark:hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        {status === "loading" ? "UPLOADING_PAYLOAD..." : "SEND_MESSAGE >"}
                    </button>
                </form>

            </div>
        </div>
    );
}