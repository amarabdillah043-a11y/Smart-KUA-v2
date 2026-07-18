import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageCircle, RefreshCw, ChevronRight } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIConsultant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Selamat datang di **Smart KUA AI Consultant**! Saya adalah asisten hukum keluarga dan layanan KUA Anda. \n\nSaya menguasai rujukan resmi seperti **UU Perkawinan 1974 (termasuk UU 16/2019)**, **Kompilasi Hukum Islam (KHI)**, dan **PMA No. 24 Tahun 2024 tentang KUA**. \n\nAda yang bisa saya bantu hari ini? Anda bisa menanyakan syarat dokumen nikah, urutan wali, prosedur isbat/dispensasi nikah, atau konsultasi warisan.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const starterQuestions = [
    "Bagaimana urutan wali nikah nasab?",
    "Berapa batas usia nikah terbaru?",
    "Berapa biaya resmi pendaftaran nikah?",
    "Apa syarat mengajukan Isbat Nikah?",
    "Apa saja 9 fungsi KUA modern?"
  ];

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Simple Markdown-like formatter for UI display
  const formatContent = (text: string) => {
    return text.split("\n").map((line, lIdx) => {
      // Bold rendering
      let formattedLine = line;
      const boldRegex = /\*\*(.*?)\*\*/g;
      const matches = [...formattedLine.matchAll(boldRegex)];
      
      // If there are bold tags, replace them with styled spans
      if (matches.length > 0) {
        return (
          <p key={lIdx} className="leading-relaxed mb-2.5">
            {formattedLine.split("**").map((part, pIdx) => {
              if (pIdx % 2 === 1) {
                return <strong key={pIdx} className="font-extrabold text-teal-900">{part}</strong>;
              }
              return part;
            })}
          </p>
        );
      }

      // Check for bullet lists
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        const listText = line.replace(/^[-*]\s+/, "");
        return (
          <li key={lIdx} className="ml-4 list-disc pl-1 mb-1.5 leading-relaxed text-gray-700">
            {listText.split("**").map((part, pIdx) => {
              if (pIdx % 2 === 1) {
                return <strong key={pIdx} className="font-extrabold text-teal-900">{part}</strong>;
              }
              return part;
            })}
          </li>
        );
      }

      // Default paragraph
      if (line.trim() === "") {
        return <div key={lIdx} className="h-2" />;
      }

      return (
        <p key={lIdx} className="leading-relaxed mb-2.5">
          {line}
        </p>
      );
    });
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Build full conversation history for context
      const chatHistory = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages: chatHistory })
      });

      if (!res.ok) {
        throw new Error("Gagal terhubung dengan server AI.");
      }

      const data = await res.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.reply,
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "❌ **Maaf, terjadi kesalahan koneksi.**\n\nSaya tidak dapat menghubungi server konsultasi AI saat ini. Pastikan kunci API Gemini sudah terkonfigurasi di Secrets panel Anda.",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "Halo kembali! Mari kita mulai konsultasi baru. Tanyakan apa saja seputar pernikahan Islam, KHI, atau layanan administrasi KUA.",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="flex flex-col h-[650px] bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden" id="ai-consultant-section">
      {/* Header */}
      <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/15 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-teal-600 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-gray-900 text-sm">Smart KUA AI Consultant</h3>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
            <p className="text-[10px] text-gray-400 font-medium">Asisten Hukum Perkawinan & Kumpulan Regulasi KUA</p>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="text-xs font-bold text-gray-400 hover:text-teal-600 flex items-center gap-1 transition-colors px-2.5 py-1.5 rounded-lg hover:bg-white border border-transparent hover:border-gray-100 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Mulai Ulang Chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50/20">
        {messages.map((msg) => {
          const isAi = msg.role === "assistant";
          return (
            <div
              key={msg.id}
              className={`flex ${isAi ? "justify-start" : "justify-end"} items-start gap-3`}
            >
              {isAi && (
                <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                  KUA
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed ${
                  isAi
                    ? "bg-white border border-gray-100 text-gray-800 shadow-2xs"
                    : "bg-teal-600 text-white font-medium shadow-3xs"
                }`}
              >
                <div className="space-y-1">
                  {formatContent(msg.content)}
                </div>
                <div className={`text-[9px] mt-2 text-right ${isAi ? "text-gray-400" : "text-teal-200"}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs animate-pulse">
              KUA
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl p-4 text-xs text-gray-500 shadow-2xs flex items-center gap-2">
              <span className="font-semibold text-teal-600">Smart KUA sedang berpikir</span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Starter Questions panel */}
      {messages.length === 1 && (
        <div className="p-4 bg-white border-t border-gray-50 space-y-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Pertanyaan Populer</p>
          <div className="flex flex-wrap gap-2">
            {starterQuestions.map((q, idx) => (
              <button
                key={idx}
                id={`starter-q-${idx}`}
                onClick={() => handleSend(q)}
                className="text-xs bg-gray-50 hover:bg-teal-50 hover:text-teal-900 text-gray-600 px-3 py-1.5 rounded-full border border-gray-100 hover:border-teal-500/20 transition-all cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-4 bg-white border-t border-gray-100 flex gap-3"
      >
        <input
          type="text"
          id="chat-input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanyakan masalah hukum nikah, KUA, atau warisan..."
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-xs bg-gray-50/30 hover:bg-gray-50/10 transition-all"
          disabled={isLoading}
        />
        <button
          type="submit"
          id="chat-send-btn"
          className="p-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl transition-all shadow-xs hover:shadow-sm cursor-pointer disabled:opacity-50 flex items-center justify-center shrink-0"
          disabled={!input.trim() || isLoading}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
