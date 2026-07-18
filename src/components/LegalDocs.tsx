import React, { useState } from "react";
import { LEGAL_DOCUMENTS, LawDocument, LawArticle } from "../data/legalContext";
import { Search, BookOpen, FileText, ChevronRight } from "lucide-react";

export default function LegalDocs() {
  const [selectedDocIndex, setSelectedDocIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const activeDoc = LEGAL_DOCUMENTS[selectedDocIndex];

  // Search filter
  const filteredSections = activeDoc.sections.map(section => {
    const matchingArticles = section.articles.filter(article => 
      article.pasal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return {
      ...section,
      articles: matchingArticles
    };
  }).filter(section => section.articles.length > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="legal-docs-section">
      {/* Sidebar: Doc Selector */}
      <div className="lg:col-span-1 space-y-3">
        <h3 className="font-semibold text-gray-700 text-sm tracking-wider uppercase mb-4 px-1">
          Pilih Regulasi
        </h3>
        <div className="space-y-2">
          {LEGAL_DOCUMENTS.map((doc, idx) => {
            const isSelected = selectedDocIndex === idx;
            return (
              <button
                key={doc.abbreviation}
                id={`doc-tab-${doc.abbreviation.toLowerCase().replace(/\s|\//g, "-")}`}
                onClick={() => {
                  setSelectedDocIndex(idx);
                  setSearchQuery("");
                }}
                className={`w-full text-left p-3.5 rounded-xl transition-all duration-200 border cursor-pointer ${
                  isSelected
                    ? "bg-teal-50/70 border-teal-500/30 text-teal-900 shadow-xs"
                    : "bg-white border-gray-100 hover:border-gray-200 text-gray-600 hover:text-gray-900"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg mt-0.5 ${isSelected ? "bg-teal-500/10 text-teal-600" : "bg-gray-50 text-gray-400"}`}>
                    <FileText className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider block mb-0.5 text-teal-600">
                      {doc.abbreviation}
                    </span>
                    <h4 className="text-xs font-semibold leading-relaxed line-clamp-2">
                      {doc.title}
                    </h4>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-4 bg-amber-50/50 border border-amber-200/40 rounded-xl mt-6">
          <p className="text-xs text-amber-800 leading-relaxed font-medium">
            💡 <strong>Info:</strong> Regulasi ini terintegrasi langsung dengan kecerdasan Smart KUA AI untuk memberikan konsultasi hukum berkekuatan hukum positif di Indonesia.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-3 space-y-6">
        {/* Document Header */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 text-xs font-bold bg-teal-50 text-teal-700 rounded-full border border-teal-100 uppercase tracking-widest">
                Dokumen Resmi {activeDoc.abbreviation}
              </span>
              <h2 className="text-xl font-bold text-gray-900 mt-2">
                {activeDoc.title}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {activeDoc.description}
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative mt-6">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              id="article-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Cari pasal atau materi dalam ${activeDoc.abbreviation}...`}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-sm transition-all bg-gray-50/40 hover:bg-gray-50/10"
            />
          </div>
        </div>

        {/* Articles List */}
        <div className="space-y-6">
          {filteredSections.length > 0 ? (
            filteredSections.map((section, sIdx) => (
              <div key={sIdx} className="space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
                  {section.title}
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {section.articles.map((article) => (
                    <div
                      key={article.id}
                      id={`article-card-${article.id}`}
                      className="bg-white p-5 rounded-xl border border-gray-100 hover:border-gray-200 shadow-2xs hover:shadow-xs transition-all duration-200"
                    >
                      <div className="flex flex-col md:flex-row md:items-start gap-4 justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-teal-600" />
                            <span className="text-sm font-bold text-teal-900">
                              {article.pasal}
                            </span>
                          </div>
                          <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                            {article.text}
                          </p>
                        </div>
                        {/* Summary Badge/Box */}
                        <div className="md:w-64 p-3 bg-teal-50/30 border border-teal-500/10 rounded-lg">
                          <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider block mb-1">
                            Intisari Hukum
                          </span>
                          <p className="text-xs text-teal-900/80 leading-relaxed">
                            {article.summary}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white py-12 px-6 rounded-2xl border border-gray-100 text-center">
              <p className="text-gray-400 text-sm font-medium">
                Tidak ada pasal yang cocok dengan kata kunci pencarian Anda.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="mt-3 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
