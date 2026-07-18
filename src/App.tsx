import React, { useState } from "react";
import { Sparkles, Calculator, ClipboardList, Users, BookOpen, Heart, Building2, ExternalLink, MapPin } from "lucide-react";
import AIConsultant from "./components/AIConsultant";
import WarisCalculator from "./components/WarisCalculator";
import MarriageChecklist from "./components/MarriageChecklist";
import WaliTree from "./components/WaliTree";
import LegalDocs from "./components/LegalDocs";
import KuaDirectory from "./components/KuaDirectory";

type TabId = "ai" | "waris" | "checklist" | "wali" | "docs" | "kua";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("ai");

  const tabs = [
    { id: "ai", label: "Konsultasi AI", icon: Sparkles, color: "text-teal-600" },
    { id: "waris", label: "Kalkulator Waris", icon: Calculator, color: "text-emerald-600" },
    { id: "checklist", label: "Alur & Syarat Nikah", icon: ClipboardList, color: "text-cyan-600" },
    { id: "wali", label: "Wali Nikah Checker", icon: Users, color: "text-indigo-600" },
    { id: "docs", label: "E-Regulasi Hukum", icon: BookOpen, color: "text-amber-600" },
    { id: "kua", label: "Direktori KUA", icon: MapPin, color: "text-teal-700" }
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col justify-between">
      {/* Upper Top Minimal Banner */}
      <div className="bg-[#0f172a] text-white py-2 px-4 text-center text-[11px] font-semibold tracking-wider flex items-center justify-center gap-2">
        <Building2 className="w-3.5 h-3.5 text-teal-400" />
        SISTEM KONSULTASI DIGITAL HUKUM PERKAWINAN ISLAM & LAYANAN ADMINISTRASI KUA MODERN
      </div>

      <div className="max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex-1 space-y-6">
        {/* Main Branding Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-teal-600 text-white px-2.5 py-1 text-[10px] font-bold uppercase rounded-md tracking-widest shadow-2xs">
                KEMENTERIAN AGAMA RI (UNOFFICIAL)
              </span>
              <span className="bg-amber-100 text-amber-800 px-2.5 py-1 text-[10px] font-bold uppercase rounded-md tracking-widest">
                VERSI PMA 24/2024
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
              Smart KUA <span className="text-teal-600 font-medium">AI Portal</span>
            </h1>
            <p className="text-xs text-gray-500 max-w-xl">
              Asisten berbasis AI dan instrumen kalkulasi syariah terpadu untuk pendaftaran nikah, penentuan wali nasab, pembagian waris faraid sesuai KHI, dan pencarian regulasi hukum perkawinan.
            </p>
          </div>

          {/* Quick Stats/Badges */}
          <div className="flex items-center gap-3">
            <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-2xs flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Bimbingan</span>
                <span className="text-xs font-bold text-gray-800">Keluarga Sakinah</span>
              </div>
            </div>
            <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-2xs flex items-center gap-2">
              <Building2 className="w-4 h-4 text-teal-600" />
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Layanan</span>
                <span className="text-xs font-bold text-gray-800">Terintegrasi 9 Fungsi</span>
              </div>
            </div>
          </div>
        </header>

        {/* Tab System Selector */}
        <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-2xs flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id as TabId)}
                className={`flex items-center gap-2 px-4.5 py-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-teal-600 text-white shadow-xs"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <IconComponent className={`w-4 h-4 ${isActive ? "text-white" : tab.color}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Panel Content */}
        <main className="transition-all duration-300">
          {activeTab === "ai" && <AIConsultant />}
          {activeTab === "waris" && <WarisCalculator />}
          {activeTab === "checklist" && <MarriageChecklist />}
          {activeTab === "wali" && <WaliTree />}
          {activeTab === "docs" && <LegalDocs />}
          {activeTab === "kua" && <KuaDirectory />}
        </main>
      </div>

      {/* Modern Professional Footer */}
      <footer className="bg-white border-t border-gray-100 mt-12 py-8 px-4">
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-gray-300" />
            <span>&copy; {new Date().getFullYear()} <strong>Smart KUA AI</strong>. Seluruh data dilindungi dan bersumber dari regulasi resmi Republik Indonesia.</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://simkah.kemenag.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-600 font-semibold flex items-center gap-1 transition-colors"
            >
              SIMKAH Kemenag <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-gray-200">|</span>
            <span className="font-medium text-gray-500 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100">Powered by Gemini 3.5 Flash</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
