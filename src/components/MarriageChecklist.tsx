import React, { useState } from "react";
import { Check, ClipboardList, Info, HelpCircle } from "lucide-react";

export default function MarriageChecklist() {
  const [under21, setUnder21] = useState(false);
  const [status, setStatus] = useState<"single" | "cerai_hidup" | "cerai_mati">("single");
  const [differentKua, setDifferentKua] = useState(false);
  const [isTniPolri, setIsTniPolri] = useState(false);
  const [isPolygamy, setIsPolygamy] = useState(false);

  // Generate dynamic documents list
  const getRequiredDocuments = () => {
    const docs = [
      {
        id: "doc-n1",
        title: "Surat Pengantar Nikah (Model N1)",
        desc: "Diberikan oleh Kelurahan/Desa asal domisili mempelai.",
        source: "Kelurahan/Desa"
      },
      {
        id: "doc-n2",
        title: "Surat Permohonan Kehendak Nikah (Model N2)",
        desc: "Formulir pendaftaran nikah di KUA.",
        source: "Kelurahan/Desa"
      },
      {
        id: "doc-n4",
        title: "Surat Persetujuan Mempelai (Model N4)",
        desc: "Surat pernyataan kesepakatan kedua calon mempelai tanpa paksaan.",
        source: "Kelurahan/Desa"
      },
      {
        id: "doc-id-card",
        title: "Fotokopi KTP & Kartu Keluarga (KK)",
        desc: "Untuk kedua calon mempelai dan masing-masing orang tua.",
        source: "Pribadi"
      },
      {
        id: "doc-birth-cert",
        title: "Fotokopi Akta Kelahiran atau Surat Kenal Lahir",
        desc: "Dokumen bukti kelahiran kedua calon mempelai.",
        source: "Pribadi"
      },
      {
        id: "doc-photo",
        title: "Pas foto ukuran 2x3 (4 lembar) dan 4x6 (2 lembar)",
        desc: "Foto terbaru dengan latar belakang warna biru (pakaian rapi/berkerah).",
        source: "Pribadi"
      },
      {
        id: "doc-health",
        title: "Sertifikat Layak Kawin / Imunisasi TT",
        desc: "Surat keterangan pemeriksaan kesehatan & imunisasi Tetanus Toksoid dari Puskesmas, serta sertifikat Elsimil.",
        source: "Puskesmas / BKKBN"
      }
    ];

    if (under21) {
      docs.push({
        id: "doc-n5",
        title: "Surat Izin Orang Tua (Model N5)",
        desc: "Bagi calon pengantin yang berusia di bawah 21 tahun, ditandatangani orang tua.",
        source: "Kelurahan/Desa / Orang Tua"
      });
    }

    if (status === "cerai_hidup") {
      docs.push({
        id: "doc-akta-cerai",
        title: "Akta Cerai Asli",
        desc: "Dari Pengadilan Agama bagi duda/janda cerai hidup.",
        source: "Pengadilan Agama"
      });
    } else if (status === "cerai_mati") {
      docs.push({
        id: "doc-n6",
        title: "Surat Kematian Pasangan (Model N6)",
        desc: "Dari Kelurahan/Desa bagi duda/janda cerai mati, atau Akta Kematian dari Dukcapil.",
        source: "Kelurahan/Desa / Dukcapil"
      });
    }

    if (differentKua) {
      docs.push({
        id: "doc-rekomendasi",
        title: "Surat Rekomendasi Nikah",
        desc: "Dibuat oleh KUA asal domisili jika akad nikah dilaksanakan di luar wilayah kecamatan domisili pengantin.",
        source: "KUA Asal Domisili"
      });
    }

    if (isTniPolri) {
      docs.push({
        id: "doc-izin-komandan",
        title: "Surat Izin Kawin dari Atasan/Komandan",
        desc: "Surat persetujuan resmi dari instansi militer/kepolisian bagi anggota aktif.",
        source: "Instansi / Kesatuan"
      });
    }

    if (isPolygamy) {
      docs.push({
        id: "doc-izin-pengadilan",
        title: "Penetapan Izin Poligami dari Pengadilan Agama",
        desc: "Keputusan hukum inkrah yang memberikan izin kepada suami untuk beristri lebih dari seorang.",
        source: "Pengadilan Agama"
      });
    }

    return docs;
  };

  const selectedDocs = getRequiredDocuments();

  return (
    <div className="space-y-8" id="marriage-checklist-section">
      {/* Intro timeline */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-teal-600" />
          Alur & Tahapan Pendaftaran Nikah KUA
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {[
            { step: "1", title: "Surat RT/RW & Desa", desc: "Minta surat pengantar dari RT/RW lalu bawa ke Kelurahan untuk dibuatkan form N1, N2, N4." },
            { step: "2", title: "Cek Kesehatan", desc: "Lakukan pemeriksaan kesehatan & imunisasi TT di Puskesmas untuk mendapat sertifikat Elsimil." },
            { step: "3", title: "Daftar KUA / Online", desc: "Daftar di KUA tujuan (atau via simkah.kemenag.go.id) paling lambat 10 hari kerja sebelum akad." },
            { step: "4", title: "Pemeriksaan Berkas", desc: "Mempelai, wali, dan saksi diverifikasi dokumennya di KUA, lalu mengikuti bimbingan perkawinan." },
            { step: "5", title: "Akad Nikah", desc: "Akad nikah di KUA (GRATIS jam kerja) atau di luar KUA/Rumah (bayar PNBP Rp 600.000)." },
          ].map((item, idx) => (
            <div key={idx} className="relative flex flex-col items-center text-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 border border-teal-200 flex items-center justify-center font-bold text-sm z-10 shadow-xs">
                {item.step}
              </div>
              <h4 className="font-bold text-xs text-gray-800">{item.title}</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed">{item.desc}</p>
              {idx < 4 && (
                <div className="hidden md:block absolute top-5 left-[calc(50%+20px)] right-[calc(-50%+20px)] h-0.5 bg-gray-100 z-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Checklist Generator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Questionnaire */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-5">
          <h3 className="font-bold text-sm text-gray-800 uppercase tracking-widest border-b border-gray-50 pb-3">
            Sesuaikan Kondisi Anda
          </h3>

          {/* Q1: Usia */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-600 block">
              Batas Usia Anda:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="under-21-checkbox"
                checked={under21}
                onChange={(e) => setUnder21(e.target.checked)}
                className="w-4 h-4 text-teal-600 border-gray-300 rounded-sm focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="under-21-checkbox" className="text-xs text-gray-700 cursor-pointer">
                Salah satu calon berusia di bawah 21 tahun
              </label>
            </div>
          </div>

          {/* Q2: Status pernikahan sebelumnya */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-600 block">
              Status Pernikahan Sebelumnya:
            </label>
            <div className="grid grid-cols-1 gap-2">
              {[
                { value: "single", label: "Belum Pernah Menikah" },
                { value: "cerai_hidup", label: "Duda / Janda (Cerai Hidup)" },
                { value: "cerai_mati", label: "Duda / Janda (Cerai Mati)" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-center gap-3 p-2.5 border rounded-lg cursor-pointer text-xs transition-all ${
                    status === opt.value
                      ? "bg-teal-50/40 border-teal-500/20 text-teal-900 font-medium"
                      : "border-gray-100 hover:border-gray-200 text-gray-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="marital-status"
                    checked={status === opt.value}
                    onChange={() => setStatus(opt.value as any)}
                    className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          {/* Q3: Lokasi Nikah */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-600 block">
              Lokasi Akad Nikah:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="diff-kua-checkbox"
                checked={differentKua}
                onChange={(e) => setDifferentKua(e.target.checked)}
                className="w-4 h-4 text-teal-600 border-gray-300 rounded-sm focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="diff-kua-checkbox" className="text-xs text-gray-700 cursor-pointer">
                Akad nikah di luar kecamatan domisili
              </label>
            </div>
          </div>

          {/* Q4: TNI/Polri */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-600 block">
              Pekerjaan Khusus:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="tni-polri-checkbox"
                checked={isTniPolri}
                onChange={(e) => setIsTniPolri(e.target.checked)}
                className="w-4 h-4 text-teal-600 border-gray-300 rounded-sm focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="tni-polri-checkbox" className="text-xs text-gray-700 cursor-pointer">
                Salah satu calon anggota TNI/POLRI aktif
              </label>
            </div>
          </div>

          {/* Q5: Poligami */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-600 block">
              Rencana Pernikahan:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="polygamy-checkbox"
                checked={isPolygamy}
                onChange={(e) => setIsPolygamy(e.target.checked)}
                className="w-4 h-4 text-teal-600 border-gray-300 rounded-sm focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="polygamy-checkbox" className="text-xs text-gray-700 cursor-pointer">
                Pernikahan Poligami (Istri kedua/lebih)
              </label>
            </div>
          </div>
        </div>

        {/* Right column: Checklist Results */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-gray-50 pb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-sm">
                Daftar Persyaratan Berkas Pendaftaran Nikah Anda
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Berdasarkan kondisi yang Anda pilih, siapkan berkas berikut ini:
              </p>
            </div>
            <span className="px-3 py-1 bg-teal-50 text-teal-700 border border-teal-100 rounded-full font-bold text-xs">
              {selectedDocs.length} Dokumen Diperlukan
            </span>
          </div>

          <div className="space-y-3.5">
            {selectedDocs.map((doc) => (
              <div
                key={doc.id}
                id={`req-doc-item-${doc.id}`}
                className="flex items-start gap-4 p-4 border border-gray-50 hover:border-teal-500/10 hover:bg-teal-50/10 rounded-xl transition-all duration-200"
              >
                <div className="w-5.5 h-5.5 rounded-md bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-gray-800">{doc.title}</h4>
                    <span className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded-sm text-[9px] font-bold uppercase tracking-wider">
                      Asal: {doc.source}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{doc.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-teal-50/50 p-4 border border-teal-200/20 rounded-xl space-y-2 mt-4">
            <h4 className="text-xs font-bold text-teal-900 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-teal-600" />
              Penting Diketahui Calon Pengantin
            </h4>
            <ul className="list-disc pl-4 text-[11px] text-teal-900/80 space-y-1">
              <li>Pendaftaran nikah idealnya dilakukan paling lambat <strong>10 hari kerja</strong> sebelum tanggal akad nikah.</li>
              <li>Jika mendaftar kurang dari 10 hari kerja, harus melampirkan <strong>Surat Dispensasi</strong> dari Camat setempat.</li>
              <li>Sertifikat kesehatan calon pengantin (Elsimil) wajib diisi untuk mendeteksi dini pencegahan stunting.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
