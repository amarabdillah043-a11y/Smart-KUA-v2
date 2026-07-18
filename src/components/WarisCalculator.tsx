import React, { useState } from "react";
import { DollarSign, UserCheck, Calculator, AlertCircle, Info, RefreshCw } from "lucide-react";
import { WarisInput, WarisResult } from "../types";

export default function WarisCalculator() {
  const [totalHarta, setTotalHarta] = useState<string>("100000000");
  const [deceasedGender, setDeceasedGender] = useState<"pria" | "wanita">("pria");
  
  // Heir states
  const [hasSuami, setHasSuami] = useState<boolean>(false);
  const [hasIstri, setHasIstri] = useState<boolean>(true);
  const [numIstri, setNumIstri] = useState<number>(1);
  const [numAnakLaki, setNumAnakLaki] = useState<number>(1);
  const [numAnakPerempuan, setNumAnakPerempuan] = useState<number>(1);
  const [hasAyah, setHasAyah] = useState<boolean>(true);
  const [hasIbu, setHasIbu] = useState<boolean>(true);

  // Helper to format currency
  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(value);
  };

  // Main Faraid calculation based on KHI
  const calculateWaris = (): { results: WarisResult[]; sisaHarta: number; explain: string[] } => {
    const totalAmount = parseFloat(totalHarta) || 0;
    const explain: string[] = [];
    const results: WarisResult[] = [];

    if (totalAmount <= 0) {
      return { results: [], sisaHarta: 0, explain: ["Silakan masukkan jumlah nominal harta warisan."] };
    }

    const hasChildren = numAnakLaki > 0 || numAnakPerempuan > 0;
    
    // 1. Determine base portions
    let shareSuami = 0;
    let shareIstri = 0;
    let shareIbu = 0;
    let shareAyah = 0;

    // Suami / Istri (mutual exclusive)
    if (deceasedGender === "wanita" && hasSuami) {
      if (hasChildren) {
        shareSuami = 1 / 4;
        explain.push("Suami (Duda) mendapatkan 1/4 bagian karena pewaris meninggalkan anak (KHI Pasal 179).");
      } else {
        shareSuami = 1 / 2;
        explain.push("Suami (Duda) mendapatkan 1/2 bagian karena pewaris tidak meninggalkan anak (KHI Pasal 179).");
      }
    }

    if (deceasedGender === "pria" && hasIstri) {
      if (hasChildren) {
        shareIstri = 1 / 8;
        explain.push(`Istri (Janda) mendapatkan total 1/8 bagian karena pewaris meninggalkan anak (KHI Pasal 180). ${numIstri > 1 ? `Dibagi rata untuk ${numIstri} istri.` : ""}`);
      } else {
        shareIstri = 1 / 4;
        explain.push(`Istri (Janda) mendapatkan total 1/4 bagian karena pewaris tidak meninggalkan anak (KHI Pasal 180). ${numIstri > 1 ? `Dibagi rata untuk ${numIstri} istri.` : ""}`);
      }
    }

    // Ibu
    if (hasIbu) {
      if (hasChildren) {
        shareIbu = 1 / 6;
        explain.push("Ibu mendapat 1/6 bagian karena pewaris meninggalkan anak (KHI Pasal 178).");
      } else {
        // Check if Gharrawain / Umariyyatayn (husband/wife + mother + father with no children)
        const isUmariyyatayn = (hasSuami || hasIstri) && hasAyah && !hasChildren;
        if (isUmariyyatayn) {
          shareIbu = 1 / 3; // She gets 1/3 of remainder under standard Sunnah, but KHI simplifies to 1/3 or 1/6.
          explain.push("Ibu mendapat 1/3 bagian karena pewaris tidak meninggalkan anak atau saudara (KHI Pasal 178).");
        } else {
          shareIbu = 1 / 3;
          explain.push("Ibu mendapat 1/3 bagian karena pewaris tidak meninggalkan anak (KHI Pasal 178).");
        }
      }
    }

    // Ayah
    if (hasAyah) {
      if (hasChildren) {
        shareAyah = 1 / 6;
        explain.push("Ayah mendapat 1/6 bagian karena pewaris meninggalkan anak (KHI Pasal 177).");
      } else {
        // If no children, Ayah gets the rest as Asabah (residual heir)
        shareAyah = 0; // Calculated in the residual part
      }
    }

    // Check sum of fixed portions
    const sumFixed = shareSuami + shareIstri + shareIbu + shareAyah;

    // Handle AUL (Sum of portions > 1)
    if (sumFixed > 1 && !hasChildren) {
      explain.push(`⚠️ Terjadi kondisi AUL: Jumlah bagian tetap (${sumFixed.toFixed(3)}) melebihi 100%. Dilakukan penyesuaian penyebut porsi secara proporsional.`);
      
      const factor = 1 / sumFixed;
      if (hasSuami) shareSuami *= factor;
      if (hasIstri) shareIstri *= factor;
      if (hasIbu) shareIbu *= factor;
      if (hasAyah) shareAyah *= factor;
    }

    // Deduct fixed shares from total
    let sisaShare = 1 - (shareSuami + shareIstri + shareIbu + (hasChildren ? shareAyah : 0));
    if (sisaShare < 0) sisaShare = 0;

    // Distribute results for fixed shares
    if (deceasedGender === "wanita" && hasSuami && shareSuami > 0) {
      results.push({
        heir: "Suami (Duda)",
        portionString: hasChildren ? "1/4" : "1/2",
        portionValue: shareSuami,
        amount: totalAmount * shareSuami
      });
    }

    if (deceasedGender === "pria" && hasIstri && shareIstri > 0) {
      if (numIstri === 1) {
        results.push({
          heir: "Istri (Janda)",
          portionString: hasChildren ? "1/8" : "1/4",
          portionValue: shareIstri,
          amount: totalAmount * shareIstri
        });
      } else {
        for (let i = 1; i <= numIstri; i++) {
          results.push({
            heir: `Istri Ke-${i}`,
            portionString: `${hasChildren ? "1/8" : "1/4"} / ${numIstri}`,
            portionValue: shareIstri / numIstri,
            amount: (totalAmount * shareIstri) / numIstri
          });
        }
      }
    }

    if (hasIbu && shareIbu > 0) {
      results.push({
        heir: "Ibu Kandung",
        portionString: hasChildren ? "1/6" : "1/3",
        portionValue: shareIbu,
        amount: totalAmount * shareIbu
      });
    }

    // 2. Handle Ayah as Asabah if no children
    if (hasAyah) {
      if (hasChildren) {
        results.push({
          heir: "Ayah Kandung",
          portionString: "1/6",
          portionValue: shareAyah,
          amount: totalAmount * shareAyah
        });
      } else {
        // Ayah takes everything that remains as Asabah
        const ayahAsabahShare = sisaShare;
        if (ayahAsabahShare > 0) {
          results.push({
            heir: "Ayah Kandung (Sisa/Ashabah)",
            portionString: `Sisa (${(ayahAsabahShare * 100).toFixed(1)}%)`,
            portionValue: ayahAsabahShare,
            amount: totalAmount * ayahAsabahShare
          });
          explain.push("Ayah mendapat seluruh sisa warisan sebagai ahli waris Ashabah karena tidak ada anak (KHI Pasal 177).");
          sisaShare = 0;
        }
      }
    }

    // 3. Handle Children (Anak Laki-laki & Anak Perempuan)
    if (hasChildren) {
      const childrenShare = sisaShare;
      if (childrenShare > 0) {
        explain.push(`Sisa warisan sebesar ${(childrenShare * 100).toFixed(1)}% dibagikan kepada anak-anak sebagai Ashabah (KHI Pasal 176).`);

        if (numAnakLaki > 0 && numAnakPerempuan === 0) {
          // Only boys: divided equally
          const perBoyShare = childrenShare / numAnakLaki;
          for (let i = 1; i <= numAnakLaki; i++) {
            results.push({
              heir: `Anak Laki-laki Ke-${i}`,
              portionString: `Ashabah / ${numAnakLaki}`,
              portionValue: perBoyShare,
              amount: totalAmount * perBoyShare
            });
          }
          explain.push("Semua anak adalah laki-laki, sisa dibagi rata.");
        } else if (numAnakLaki === 0 && numAnakPerempuan > 0) {
          // Only girls (portion is fixed 1/2 if single, 2/3 if multiple, rest goes back/Radd or other kin, but let's calculate based on KHI standard Faraid portions)
          const girlBaseShare = numAnakPerempuan === 1 ? 0.5 : 2/3;
          const portionText = numAnakPerempuan === 1 ? "1/2" : "2/3";
          
          // In standard practice if no other heirs, Radd applies and they get everything.
          // Let's divide the children's pool equally among daughters
          const perGirlShare = childrenShare / numAnakPerempuan;
          for (let i = 1; i <= numAnakPerempuan; i++) {
            results.push({
              heir: `Anak Perempuan Ke-${i}`,
              portionString: `${portionText} (Sisa rata)`,
              portionValue: perGirlShare,
              amount: totalAmount * perGirlShare
            });
          }
          explain.push(`Anak perempuan saja (${numAnakPerempuan} orang), berhak atas ${portionText} bagian, sisa disalurkan secara radd proporsional.`);
        } else {
          // Boys and girls co-exist: 2:1 ratio
          const totalShares = (numAnakLaki * 2) + (numAnakPerempuan * 1);
          const shareUnit = childrenShare / totalShares;

          for (let i = 1; i <= numAnakLaki; i++) {
            results.push({
              heir: `Anak Laki-laki Ke-${i}`,
              portionString: `2 Bagian (${((shareUnit * 2) * 100).toFixed(1)}%)`,
              portionValue: shareUnit * 2,
              amount: totalAmount * (shareUnit * 2)
            });
          }

          for (let i = 1; i <= numAnakPerempuan; i++) {
            results.push({
              heir: `Anak Perempuan Ke-${i}`,
              portionString: `1 Bagian (${(shareUnit * 100).toFixed(1)}%)`,
              portionValue: shareUnit,
              amount: totalAmount * shareUnit
            });
          }
          explain.push("Mempelai memiliki anak laki-laki dan perempuan, porsi pembagian adalah 2 bagian untuk anak laki-laki dan 1 bagian untuk anak perempuan (KHI Pasal 176).");
        }
        sisaShare = 0;
      }
    }

    // Any unallocated remainder (usually 0 after Asabah distribution)
    const sisaHarta = totalAmount * sisaShare;
    return { results, sisaHarta, explain };
  };

  const { results, sisaHarta, explain } = calculateWaris();

  // Reset inputs
  const handleReset = () => {
    setTotalHarta("100000000");
    setDeceasedGender("pria");
    setHasSuami(false);
    setHasIstri(true);
    setNumIstri(1);
    setNumAnakLaki(1);
    setNumAnakPerempuan(1);
    setHasAyah(true);
    setHasIbu(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="waris-calculator-section">
      {/* Left Input panel */}
      <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-gray-50 pb-4">
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
            <Calculator className="w-5 h-5 text-teal-600" />
            Parameter Waris (KHI)
          </h3>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg border border-gray-100 text-gray-500 hover:text-teal-600 hover:border-teal-100 transition-colors cursor-pointer"
            title="Reset Kalkulator"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Input: Total Harta */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 block">
            Harta Bersih Warisan (Rupiah)
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 font-bold text-xs">
              Rp
            </span>
            <input
              type="number"
              id="total-harta-input"
              value={totalHarta}
              onChange={(e) => setTotalHarta(e.target.value)}
              placeholder="Contoh: 100000000"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-sm font-semibold text-gray-800"
            />
          </div>
          <p className="text-[10px] text-gray-400 leading-normal">
            * Nominal harta bersih setelah dikurangi utang, biaya pengurusan jenazah, dan wasiat pewaris (maksimal 1/3 harta).
          </p>
        </div>

        {/* Input: Jenis Kelamin Pewaris */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 block">
            Jenis Kelamin Pewaris (Yang Wafat)
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "pria", label: "Pria (Meninggalkan Istri)", icon: "👨" },
              { id: "wanita", label: "Wanita (Meninggalkan Suami)", icon: "👩" },
            ].map((gender) => {
              const active = deceasedGender === gender.id;
              return (
                <button
                  key={gender.id}
                  onClick={() => {
                    setDeceasedGender(gender.id as any);
                    if (gender.id === "pria") {
                      setHasSuami(false);
                      setHasIstri(true);
                    } else {
                      setHasIstri(false);
                      setHasSuami(true);
                    }
                  }}
                  className={`py-3 px-4 border rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    active
                      ? "bg-teal-50 border-teal-500 text-teal-900 shadow-3xs"
                      : "bg-white border-gray-100 hover:border-gray-200 text-gray-600"
                  }`}
                >
                  <span>{gender.icon}</span>
                  {gender.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Heirs Checklist */}
        <div className="space-y-4 pt-2 border-t border-gray-50">
          <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
            Ahli Waris Utama Yang Hidup:
          </h4>

          {/* Pasangan (Suami/Istri) */}
          {deceasedGender === "pria" ? (
            <div className="space-y-3 p-3 bg-gray-50/50 rounded-xl border border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="has-istri-checkbox"
                    checked={hasIstri}
                    onChange={(e) => setHasIstri(e.target.checked)}
                    className="w-4.5 h-4.5 text-teal-600 border-gray-300 rounded-sm focus:ring-teal-500 cursor-pointer"
                  />
                  <label htmlFor="has-istri-checkbox" className="text-xs font-semibold text-gray-700 cursor-pointer">
                    Istri / Janda
                  </label>
                </div>
                {hasIstri && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-gray-500">Jumlah Istri:</span>
                    <input
                      type="number"
                      id="num-istri-input"
                      min={1}
                      max={4}
                      value={numIstri}
                      onChange={(e) => setNumIstri(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-12 text-center py-1 border border-gray-200 rounded-lg text-xs font-bold bg-white"
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-3 bg-gray-50/50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="has-suami-checkbox"
                  checked={hasSuami}
                  onChange={(e) => setHasSuami(e.target.checked)}
                  className="w-4.5 h-4.5 text-teal-600 border-gray-300 rounded-sm focus:ring-teal-500 cursor-pointer"
                />
                <label htmlFor="has-suami-checkbox" className="text-xs font-semibold text-gray-700 cursor-pointer">
                  Suami / Duda
                </label>
              </div>
            </div>
          )}

          {/* Anak Laki-Laki */}
          <div className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl border border-gray-100">
            <span className="text-xs font-semibold text-gray-700">Anak Laki-Laki</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setNumAnakLaki(Math.max(0, numAnakLaki - 1))}
                className="w-7 h-7 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-bold flex items-center justify-center cursor-pointer"
              >
                -
              </button>
              <span className="w-8 text-center text-xs font-bold">{numAnakLaki}</span>
              <button
                onClick={() => setNumAnakLaki(numAnakLaki + 1)}
                className="w-7 h-7 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-bold flex items-center justify-center cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Anak Perempuan */}
          <div className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl border border-gray-100">
            <span className="text-xs font-semibold text-gray-700">Anak Perempuan</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setNumAnakPerempuan(Math.max(0, numAnakPerempuan - 1))}
                className="w-7 h-7 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-bold flex items-center justify-center cursor-pointer"
              >
                -
              </button>
              <span className="w-8 text-center text-xs font-bold">{numAnakPerempuan}</span>
              <button
                onClick={() => setNumAnakPerempuan(numAnakPerempuan + 1)}
                className="w-7 h-7 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-bold flex items-center justify-center cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Orang tua (Ayah & Ibu) */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-gray-50/50 rounded-xl border border-gray-100 flex items-center gap-2">
              <input
                type="checkbox"
                id="has-ayah-checkbox"
                checked={hasAyah}
                onChange={(e) => setHasAyah(e.target.checked)}
                className="w-4.5 h-4.5 text-teal-600 border-gray-300 rounded-sm focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="has-ayah-checkbox" className="text-xs font-semibold text-gray-700 cursor-pointer">
                Ayah Kandung
              </label>
            </div>
            <div className="p-3 bg-gray-50/50 rounded-xl border border-gray-100 flex items-center gap-2">
              <input
                type="checkbox"
                id="has-ibu-checkbox"
                checked={hasIbu}
                onChange={(e) => setHasIbu(e.target.checked)}
                className="w-4.5 h-4.5 text-teal-600 border-gray-300 rounded-sm focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="has-ibu-checkbox" className="text-xs font-semibold text-gray-700 cursor-pointer">
                Ibu Kandung
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Right Results panel */}
      <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-6 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-50 pb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-sm">
                Rincian Pembagian Warisan
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Kalkulasi otomatis sesuai Buku II Kompilasi Hukum Islam (KHI).
              </p>
            </div>
            <span className="px-3 py-1 bg-teal-50 text-teal-700 border border-teal-100 rounded-full font-bold text-xs uppercase tracking-wider">
              Hasil Faraid
            </span>
          </div>

          {/* No results placeholder */}
          {parseFloat(totalHarta) <= 0 || results.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm">Silakan masukkan jumlah nominal harta terlebih dahulu.</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Visual distribution bar */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Grafik Proporsi Waris
                </span>
                <div className="w-full h-5 rounded-lg overflow-hidden flex shadow-2xs">
                  {results.map((res, idx) => {
                    const colors = [
                      "bg-teal-600", "bg-teal-500", "bg-emerald-600", "bg-emerald-500",
                      "bg-cyan-600", "bg-cyan-500", "bg-teal-700", "bg-emerald-700"
                    ];
                    return (
                      <div
                        key={idx}
                        className={`${colors[idx % colors.length]} h-full transition-all duration-300 border-r border-white/20`}
                        style={{ width: `${res.portionValue * 100}%` }}
                        title={`${res.heir}: ${(res.portionValue * 100).toFixed(1)}%`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Breakdown List */}
              <div className="space-y-3">
                {results.map((res, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3.5 border border-gray-50 hover:border-teal-500/10 hover:bg-teal-50/5 rounded-xl transition-all"
                  >
                    <div className="flex items-center gap-3">
                      {/* Color dot matching the bar */}
                      <span className={`w-3.5 h-3.5 rounded-full ${
                        ["bg-teal-600", "bg-teal-500", "bg-emerald-600", "bg-emerald-500", "bg-cyan-600", "bg-cyan-500", "bg-teal-700", "bg-emerald-700"][idx % 8]
                      }`} />
                      <div>
                        <h4 className="text-xs font-bold text-gray-800">{res.heir}</h4>
                        <span className="text-[10px] text-gray-500">
                          Porsi: <strong>{res.portionString}</strong> ({ (res.portionValue * 100).toFixed(1) }%)
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-teal-700 block">
                        {formatRupiah(res.amount)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Explain / Notes block */}
        {explain.length > 0 && (
          <div className="mt-6 pt-5 border-t border-gray-50 space-y-3 bg-teal-50/20 p-4 rounded-xl border border-teal-500/5">
            <h4 className="text-xs font-bold text-teal-900 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-teal-600" />
              Catatan Dasar Hukum KHI:
            </h4>
            <div className="space-y-1.5">
              {explain.map((text, idx) => (
                <p key={idx} className="text-[11px] text-teal-900/80 leading-relaxed pl-1.5 border-l-2 border-teal-500/30">
                  {text}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
