import React, { useState } from "react";
import { Users, AlertCircle, CheckCircle, ChevronRight, HelpCircle, Info } from "lucide-react";

interface DecisionStep {
  id: string;
  question: string;
  info?: string;
  options: {
    label: string;
    nextStep?: string;
    result?: {
      title: string;
      desc: string;
      status: "success" | "warning";
    };
  }[];
}

export default function WaliTree() {
  const [currentStepId, setCurrentStepId] = useState<string>("step-1");
  const [history, setHistory] = useState<string[]>([]);

  const steps: Record<string, DecisionStep> = {
    "step-1": {
      id: "step-1",
      question: "Apakah Ayah Kandung calon mempelai wanita masih hidup dan memenuhi syarat (Muslim, Berakal, Baligh)?",
      info: "Sesuai Pasal 20 & 21 KHI, Ayah Kandung adalah urutan pertama Wali Nasab yang paling berhak menikahkan.",
      options: [
        {
          label: "Ya, Hidup & Memenuhi Syarat",
          result: {
            title: "Wali Nasab: Ayah Kandung",
            desc: "Pernikahan harus dilakukan oleh Ayah Kandung secara langsung, atau Ayah Kandung mewakilkan kewaliannya kepada orang lain/KUA (Wakil Wali).",
            status: "success"
          }
        },
        {
          label: "Tidak (Sudah Wafat / Hilang / Tidak Memenuhi Syarat)",
          nextStep: "step-2"
        }
      ]
    },
    "step-2": {
      id: "step-2",
      question: "Apakah Kakek (Ayah dari Ayah Kandung) masih hidup dan memenuhi syarat?",
      info: "Jika Ayah Kandung sudah wafat, perwalian bergeser lurus ke atas ke garis kakek.",
      options: [
        {
          label: "Ya, Kakek Masih Hidup & Memenuhi Syarat",
          result: {
            title: "Wali Nasab: Kakek dari Pihak Ayah",
            desc: "Kakek dari pihak ayah bertindak sebagai Wali Nasab menggantikan Ayah Kandung yang telah tiada.",
            status: "success"
          }
        },
        {
          label: "Tidak Ada / Sudah Wafat",
          nextStep: "step-3"
        }
      ]
    },
    "step-3": {
      id: "step-3",
      question: "Apakah calon mempelai wanita memiliki Saudara Laki-laki Kandung (Seayah Seibu)?",
      info: "Jika garis lurus ke atas (ayah, kakek) tidak ada, perwalian bergeser ke saudara laki-laki kandung.",
      options: [
        {
          label: "Ya, Ada & Memenuhi Syarat",
          result: {
            title: "Wali Nasab: Saudara Laki-Laki Kandung",
            desc: "Saudara laki-laki kandung (kakak atau adik laki-laki kandung yang sudah baligh) berhak bertindak sebagai wali nikah.",
            status: "success"
          }
        },
        {
          label: "Tidak Ada",
          nextStep: "step-4"
        }
      ]
    },
    "step-4": {
      id: "step-4",
      question: "Apakah ada Saudara Laki-laki Seayah (Satu Ayah Beda Ibu)?",
      options: [
        {
          label: "Ya, Ada & Memenuhi Syarat",
          result: {
            title: "Wali Nasab: Saudara Laki-Laki Seayah",
            desc: "Saudara laki-laki seayah bertindak sebagai wali nikah.",
            status: "success"
          }
        },
        {
          label: "Tidak Ada",
          nextStep: "step-5"
        }
      ]
    },
    "step-5": {
      id: "step-5",
      question: "Apakah ada Keponakan Laki-laki (Anak Laki-laki dari Saudara Laki-laki Kandung)?",
      options: [
        {
          label: "Ya, Ada",
          result: {
            title: "Wali Nasab: Anak Laki-laki dari Saudara Laki-laki Kandung",
            desc: "Keponakan laki-laki kandung berhak menggantikan kedudukan perwalian.",
            status: "success"
          }
        },
        {
          label: "Tidak Ada",
          nextStep: "step-6"
        }
      ]
    },
    "step-6": {
      id: "step-6",
      question: "Apakah ada Paman dari pihak Ayah (Saudara Laki-laki Kandung/Seayah dari Ayah)?",
      options: [
        {
          label: "Ya, Ada",
          result: {
            title: "Wali Nasab: Paman (Saudara Kandung/Seayah dari Ayah)",
            desc: "Paman dari pihak ayah berhak bertindak sebagai wali nikah.",
            status: "success"
          }
        },
        {
          label: "Tidak Ada / Sudah Wafat Semua",
          nextStep: "step-7"
        }
      ]
    },
    "step-7": {
      id: "step-7",
      question: "Apakah ada Sepupu Laki-laki (Anak Laki-laki dari Paman)?",
      options: [
        {
          label: "Ya, Ada",
          result: {
            title: "Wali Nasab: Anak Laki-laki Paman (Sepupu)",
            desc: "Sepupu laki-laki kandung atau seayah berhak bertindak sebagai wali nikah.",
            status: "success"
          }
        },
        {
          label: "Tidak Ada Sama Sekali",
          nextStep: "step-8"
        }
      ]
    },
    "step-8": {
      id: "step-8",
      question: "Apakah Wali Nasab ada namun enggan/menolak menikahkan (Adlal), atau berada di tempat yang sangat jauh/tidak diketahui keberadaannya?",
      info: "Pasal 23 KHI mengatur pergeseran perwalian dari Wali Nasab ke Wali Hakim jika wali nasab adlal (enggan) atau ghaib.",
      options: [
        {
          label: "Ya (Wali Adlal / Enggan / Ghaib)",
          result: {
            title: "Peralihan: Wali Hakim",
            desc: "Pernikahan dapat dilangsungkan dengan bantuan Kepala KUA sebagai Wali Hakim, namun untuk kasus Wali Adlal (enggan), Anda harus melampirkan surat keputusan penetapan wali adlal terlebih dahulu dari Pengadilan Agama.",
            status: "warning"
          }
        },
        {
          label: "Tidak (Benar-benar tidak ada kerabat laki-laki muslim sama sekali)",
          result: {
            title: "Solusi Akhir: Wali Hakim KUA",
            desc: "Jika tidak ada wali nasab sama sekali (misal: mualaf, anak angkat, atau garis keluarga muslim terputus), maka Kepala KUA setempat akan bertindak sebagai Wali Hakim untuk menikahkan Anda secara sah menurut hukum Islam & negara.",
            status: "success"
          }
        }
      ]
    }
  };

  const activeStep = steps[currentStepId] || steps["step-1"];

  const handleOptionClick = (option: any) => {
    if (option.nextStep) {
      setHistory([...history, currentStepId]);
      setCurrentStepId(option.nextStep);
    } else if (option.result) {
      setHistory([...history, currentStepId]);
      setCurrentStepId(JSON.stringify(option.result));
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setCurrentStepId(prev);
      setHistory(history.slice(0, -1));
    }
  };

  const handleRestart = () => {
    setCurrentStepId("step-1");
    setHistory([]);
  };

  // Check if activeStep is actually a result JSON
  let isResult = false;
  let resultObj: any = null;
  try {
    if (currentStepId.startsWith("{")) {
      resultObj = JSON.parse(currentStepId);
      isResult = true;
    }
  } catch (e) {
    isResult = false;
  }

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs" id="wali-tree-section">
      <div className="flex items-center gap-2 border-b border-gray-50 pb-4 mb-6">
        <Users className="w-5 h-5 text-teal-600" />
        <div>
          <h3 className="font-bold text-gray-900 text-sm">
            Wali Nikah Checker
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Telusuri dan tentukan siapa wali nikah yang sah menurut urutan hukum Islam & KHI Pasal 21.
          </p>
        </div>
      </div>

      {!isResult ? (
        <div className="space-y-6 max-w-2xl mx-auto py-4">
          {/* Progress bar */}
          <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
            <span>Tahap Penelusuran Wali</span>
            <span>Langkah {history.length + 1}</span>
          </div>
          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-500 transition-all duration-300"
              style={{ width: `${((history.length + 1) / 8) * 100}%` }}
            />
          </div>

          <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
            <h4 className="text-sm font-bold text-gray-800 leading-relaxed">
              {activeStep.question}
            </h4>
          </div>

          {activeStep.info && (
            <div className="flex items-start gap-2.5 p-3.5 bg-teal-50/40 border border-teal-500/10 rounded-lg text-xs text-teal-900/80 leading-relaxed">
              <Info className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
              <p>{activeStep.info}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {activeStep.options.map((option, idx) => (
              <button
                key={idx}
                id={`wali-opt-${idx}`}
                onClick={() => handleOptionClick(option)}
                className="w-full p-4 border border-gray-100 hover:border-teal-500/30 hover:bg-teal-50/5 rounded-xl text-xs font-semibold text-gray-700 text-left transition-all duration-150 flex items-center justify-between cursor-pointer"
              >
                <span>{option.label}</span>
                <ChevronRight className="w-4 h-4 text-teal-600" />
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-50 text-xs">
            {history.length > 0 ? (
              <button
                onClick={handleBack}
                className="px-4 py-2 border border-gray-200 text-gray-500 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Kembali
              </button>
            ) : (
              <div />
            )}
            <button
              onClick={handleRestart}
              className="text-teal-600 font-bold hover:underline cursor-pointer"
            >
              Mulai Ulang
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-xl mx-auto py-6 text-center space-y-5">
          <div className="flex justify-center">
            {resultObj.status === "success" ? (
              <div className="w-14 h-14 bg-teal-50 border border-teal-100 text-teal-600 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 stroke-[2.5]" />
              </div>
            ) : (
              <div className="w-14 h-14 bg-amber-50 border border-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                <AlertCircle className="w-8 h-8 stroke-[2.5]" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest block">
              Hasil Rekomendasi Wali
            </span>
            <h4 className="text-lg font-bold text-gray-900">
              {resultObj.title}
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed max-w-md mx-auto">
              {resultObj.desc}
            </p>
          </div>

          <div className="pt-4 border-t border-gray-50 flex justify-center gap-3">
            <button
              onClick={handleRestart}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs cursor-pointer"
            >
              Uji Wali Lain
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
