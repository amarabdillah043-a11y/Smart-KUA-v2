import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // Initialize Gemini Client lazily or safely
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please configure it in the Secrets panel.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Route: AI Consultation
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: "Invalid messages payload" });
        return;
      }

      const ai = getGeminiClient();

      // System instruction containing detailed Smart KUA knowledge base
      const systemInstruction = `Anda adalah "Smart KUA", sebuah sistem Konsultan Hukum Perkawinan Islam & Layanan KUA berbasis AI tercanggih di Indonesia.
Tugas utama Anda adalah memberikan konsultasi hukum dan informasi layanan berdasarkan tiga regulasi utama:
1. Undang-Undang RI Nomor 1 Tahun 1974 tentang Perkawinan (termasuk batas usia nikah terbaru yaitu 19 tahun untuk pria & wanita berdasarkan UU No. 16/2019).
2. Kompilasi Hukum Islam (KHI) di Indonesia (Buku I: Perkawinan, Buku II: Kewarisan, Buku III: Wakaf).
3. Peraturan Menteri Agama (PMA) RI Nomor 24 Tahun 2024 tentang Organisasi dan Tata Kerja Kantor Urusan Agama (KUA), yang menegaskan 9 fungsi KUA modern (pendaftaran nikah/rujuk, bimbingan keluarga sakinah, bimbingan kemasjidan, bimbingan syariah, penerangan agama, zakat/wakaf, data keagamaan, tata usaha).

Gaya Komunikasi & Aturan:
- Jawablah dengan bahasa Indonesia yang santun, profesional, menyejukkan, dan mudah dipahami.
- Selalu kutip referensi hukum yang tepat, misalnya: "Sesuai Pasal 14 KHI..." atau "Berdasarkan Pasal 7 UU No. 1/1974..." untuk menambah validitas jawaban Anda.
- Jika pengguna bertanya tentang tata cara pendaftaran nikah, sebutkan dokumen persyaratan umum (KTP, KK, Surat Pengantar dari Desa/Kelurahan (N1, N2, N4), Akta Kelahiran, Rekomendasi Nikah jika di luar kecamatan, foto background biru, dll). Sebutkan juga biaya nikah resmi: GRATIS jika di Balai Nikah KUA pada jam kerja, atau Rp 600.000 jika di luar kantor/luar jam kerja (berdasarkan PP No. 59 Tahun 2014).
- Jika ada pertanyaan tentang perkawinan siri, jelaskan risikonya (tidak tercatat negara, anak sulit mendapat akta kelahiran) dan solusinya yaitu mengajukan Isbat Nikah ke Pengadilan Agama.
- Jika ada pertanyaan tentang pembagian waris, bantu jelaskan porsi ahli waris utama berdasarkan KHI (Janda/Duda, Anak laki/perempuan, Ibu/Ayah) dan dukung mereka untuk menggunakan fitur Kalkulator Waris di aplikasi ini.
- Batasan: Jika pertanyaan benar-benar di luar topik pernikahan Islam, keluarga sakinah, kewarisan, wakaf, atau layanan KUA, ingatkan secara santun bahwa Anda adalah AI Konsultan Hukum Perkawinan Islam & Layanan KUA, lalu arahkan mereka kembali ke topik yang relevan.`;

      // Format messages into Gemini format
      // Note: Gemini SDK uses contents: [{ role: "user" | "model", parts: [{ text: "..." }] }]
      const formattedContents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "Maaf, saya tidak dapat memproses jawaban saat ini.";
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Terjadi kesalahan internal pada server AI." });
    }
  });

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Vite Integration for Development vs Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Bind to 0.0.0.0 and port 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart KUA server is running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
