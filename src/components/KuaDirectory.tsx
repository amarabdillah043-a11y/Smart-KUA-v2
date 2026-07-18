import React, { useState } from "react";
import { MapPin, Search, Copy, Check, ExternalLink, Phone, Clock, Building, Navigation } from "lucide-react";

interface KuaEntry {
  id: string;
  name: string;
  address: string;
  phone?: string;
  schedule?: string;
  headOfKua?: string;
}

export default function KuaDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const kuaList: KuaEntry[] = [
    {
      id: "cempaka",
      name: "KUA Kecamatan Cempaka",
      address: "Jl. H. Mistar Cokrokusumo No. 58, Kelurahan Cempaka, Kecamatan Cempaka, Kota Banjarbaru, Kalimantan Selatan 70732.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)",
      headOfKua: "Kepala KUA Kec. Cempaka"
    },
    {
      id: "liang-anggang",
      name: "KUA Kecamatan Liang Anggang",
      address: "Kelurahan Landasan Ulin Barat, Kecamatan Liang Anggang, Kota Banjarbaru, Kalimantan Selatan 70723.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)",
      headOfKua: "Kepala KUA Kec. Liang Anggang"
    },
    {
      id: "landasan-ulin",
      name: "KUA Kecamatan Landasan Ulin",
      address: "Jl. Trikora No. 195, Kelurahan Guntung Manggis, Kecamatan Landasan Ulin, Kota Banjarbaru, Kalimantan Selatan 70721.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)",
      headOfKua: "Kepala KUA Kec. Landasan Ulin"
    },
    {
      id: "banjarbaru-utara",
      name: "KUA Kecamatan Banjarbaru Utara",
      address: "Jl. Melati, Kelurahan Komet, Kecamatan Banjarbaru Utara, Kota Banjarbaru, Kalimantan Selatan 70714.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)",
      headOfKua: "Kepala KUA Kec. Banjarbaru Utara"
    },
    {
      id: "banjarbaru-selatan",
      name: "KUA Kecamatan Banjarbaru Selatan",
      address: "Jl. Kerinci No. 19, Kelurahan Guntung Manggis, Kecamatan Landasan Ulin (wilayah kerja KUA Banjarbaru Selatan), Kota Banjarbaru, Kalimantan Selatan 70714.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)",
      headOfKua: "Kepala KUA Kec. Banjarbaru Selatan"
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredKua = kuaList.filter((kua) =>
    kua.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    kua.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6" id="kua-directory-section">
      {/* Banner / Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 text-xs font-bold bg-teal-50 text-teal-700 rounded-full border border-teal-100 uppercase tracking-widest">
              Layanan Informasi Lokal
            </span>
            <h2 className="text-xl font-bold text-gray-900 mt-2">
              Direktori KUA Kota Banjarbaru
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Daftar alamat Kantor Urusan Agama (KUA) resmi di wilayah Kota Banjarbaru, Provinsi Kalimantan Selatan.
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
            id="kua-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari KUA Kecamatan atau kata kunci alamat..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-sm transition-all bg-gray-50/40 hover:bg-gray-50/10"
          />
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredKua.length > 0 ? (
          filteredKua.map((kua) => (
            <div
              key={kua.id}
              id={`kua-card-${kua.id}`}
              className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-teal-500/25 hover:shadow-xs transition-all duration-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Title badge */}
                <div className="flex items-start justify-between">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-teal-700">
                    <Building className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-gray-100 text-gray-600 rounded-md uppercase tracking-wider">
                    Banjarbaru
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-bold text-gray-900 text-sm leading-tight">
                    {kua.name}
                  </h3>
                  <p className="text-[11px] text-gray-400 font-medium">
                    Provinsi Kalimantan Selatan
                  </p>
                </div>

                <hr className="border-gray-50" />

                {/* Info Block */}
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{kua.address}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{kua.schedule}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{kua.phone}</span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => handleCopy(kua.id, kua.address)}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 border border-gray-100 hover:border-teal-500/20 hover:bg-teal-50/10 rounded-xl text-xs font-semibold text-gray-600 hover:text-teal-900 transition-all cursor-pointer"
                >
                  {copiedId === kua.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-gray-400" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    kua.name + " " + kua.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 px-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-3xs hover:shadow-2xs"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Buka Peta</span>
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white py-12 px-6 rounded-2xl border border-gray-100 text-center">
            <p className="text-gray-400 text-sm font-medium">
              Tidak ada KUA Kecamatan yang cocok dengan kata kunci pencarian Anda.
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

      {/* Map note / Disclaimer */}
      <div className="bg-amber-50/40 p-4 border border-amber-200/20 rounded-xl">
        <p className="text-xs text-amber-800 leading-relaxed">
          ⚠️ <strong>Informasi Perjalanan:</strong> Seluruh alamat bersumber dari pemutakhiran berkala Kantor Wilayah Kementerian Agama Kota Banjarbaru. Disarankan melakukan konfirmasi atau verifikasi alamat via google maps atau kontak Kemenag sebelum berkunjung untuk urusan kedinasan.
        </p>
      </div>
    </div>
  );
}
