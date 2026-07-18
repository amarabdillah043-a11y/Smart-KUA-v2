export interface LawArticle {
  id: string;
  pasal: string;
  text: string;
  summary: string;
}

export interface LawSection {
  title: string;
  articles: LawArticle[];
}

export interface LawDocument {
  title: string;
  abbreviation: string;
  description: string;
  sections: LawSection[];
}

export const LEGAL_DOCUMENTS: LawDocument[] = [
  {
    title: "Undang-Undang RI Nomor 1 Tahun 1974 tentang Perkawinan",
    abbreviation: "UU 1/1974",
    description: "Undang-undang dasar yang mengatur legalitas, syarat, pencegahan, pembatalan, hak & kewajiban suami istri, harta benda, dan putusnya perkawinan di Indonesia.",
    sections: [
      {
        title: "Dasar Perkawinan (Pasal 1 - 5)",
        articles: [
          {
            id: "uu-1-1974-p1",
            pasal: "Pasal 1",
            text: "Perkawinan adalah ikatan lahir batin antara seorang pria dan seorang wanita sebagai suami istri dengan tujuan membentuk keluarga atau rumah tangga yang bahagia dan kekal berdasarkan Ketuhanan Yang Maha Esa.",
            summary: "Definisi perkawinan sebagai ikatan lahir batin untuk membentuk keluarga bahagia & kekal berazas Ketuhanan."
          },
          {
            id: "uu-1-1974-p2",
            pasal: "Pasal 2",
            text: "(1) Perkawinan adalah sah apabila dilakukan menurut hukum masing-masing agama dan kepercayaannya itu.\n(2) Tiap-tiap perkawinan dicatat menurut peraturan perundang-undangan yang berlaku.",
            summary: "Syarat sah perkawinan (menurut agama) dan kewajiban pencatatan oleh negara (KUA/Catatan Sipil)."
          },
          {
            id: "uu-1-1974-p3",
            pasal: "Pasal 3",
            text: "(1) Pada asasnya seorang pria hanya boleh memiliki seorang isteri. Seorang wanita hanya boleh memiliki seorang suami.\n(2) Pengadilan dapat memberi izin kepada seorang suami untuk beristeri lebih dari seorang apabila dikehendaki oleh pihak-pihak yang bersangkutan.",
            summary: "Asas monogami dalam perkawinan di Indonesia, dengan pengecualian poligami atas izin Pengadilan."
          },
          {
            id: "uu-1-1974-p4",
            pasal: "Pasal 4",
            text: "(1) Dalam hal seorang suami akan beristri lebih dari seorang, ia wajib mengajukan permohonan ke Pengadilan di daerah tempat tinggalnya.\n(2) Pengadilan hanya memberi izin apabila: a. istri tidak dapat menjalankan kewajibannya; b. istri mendapat cacat badan/penyakit yang tidak dapat disembuhkan; c. istri tidak dapat melahirkan keturunan.",
            summary: "Prosedur dan alasan mendasar yang diperbolehkan bagi suami untuk mengajukan permohonan poligami ke Pengadilan."
          },
          {
            id: "uu-1-1974-p5",
            pasal: "Pasal 5",
            text: "(1) Syarat mengajukan poligami ke Pengadilan: a. adanya persetujuan dari istri/istri-istri; b. kepastian suami mampu menjamin keperluan hidup istri-istri dan anak-anak; c. jaminan suami berlaku adil terhadap mereka.",
            summary: "Syarat kumulatif poligami: persetujuan istri, kemampuan finansial, dan jaminan keadilan dari suami."
          }
        ]
      },
      {
        title: "Syarat-Syarat Perkawinan (Pasal 6 - 12)",
        articles: [
          {
            id: "uu-1-1974-p6",
            pasal: "Pasal 6",
            text: "(1) Perkawinan didasarkan atas persetujuan kedua calon mempelai.\n(2) Untuk melangsungkan perkawinan seorang yang belum mencapai umur 21 tahun harus mendapat izin kedua orang tua.",
            summary: "Azas kesukarelaan (persetujuan kedua mempelai) dan kewajiban izin orang tua bagi yang di bawah 21 tahun."
          },
          {
            id: "uu-1-1974-p7",
            pasal: "Pasal 7",
            text: "(1) Perkawinan hanya diizinkan bila pihak pria mencapai umur 19 tahun dan pihak wanita sudah mencapai usia 16 tahun (Catatan: Telah direvisi oleh UU 16/2019 menjadi 19 tahun untuk pria dan wanita).\n(2) Penyimpangan dapat meminta dispensasi nikah kepada Pengadilan Agama/Negeri oleh orang tua.",
            summary: "Batasan umur minimal pernikahan (19 tahun) dan mekanisme dispensasi nikah melalui Pengadilan."
          },
          {
            id: "uu-1-1974-p8",
            pasal: "Pasal 8",
            text: "Perkawinan dilarang antara dua orang yang: a. Berhubungan darah lurus ke atas/bawah; b. Berhubungan darah menyamping (saudara, paman/bibi); c. Berhubungan semenda (mertua, anak tiri, menantu, ipar); d. Berhubungan susuan; e. Berhubungan saudara dengan istri (dimadu) jika poligami; f. Memiliki larangan perkawinan oleh agamanya.",
            summary: "Daftar larangan perkawinan (nasab, semenda, susuan, kemahraman, dan larangan keagamaan)."
          },
          {
            id: "uu-1-1974-p9",
            pasal: "Pasal 9",
            text: "Seorang yang terikat tali perkawinan dengan orang lain tidak dapat kawin lagi, kecuali dalam hal yang tersebut dalam Pasal 3 ayat (2) dan Pasal 4.",
            summary: "Larangan poliandri dan larangan perkawinan baru bagi yang masih terikat perkawinan tanpa izin pengadilan."
          },
          {
            id: "uu-1-1974-p10",
            pasal: "Pasal 10",
            text: "Apabila suami dan istri yang telah cerai kawin lagi satu dengan yang lain dan bercerai lagi untuk kedua kalinya, maka di antara mereka tidak boleh dilangsungkan perkawinan lagi, sepanjang hukum masing-masing agama tidak menentukan lain.",
            summary: "Larangan menikah kembali bagi pasangan yang sudah bercerai sebanyak dua kali (talak tiga / muhallil)."
          }
        ]
      },
      {
        title: "Perjanjian Perkawinan & Harta Benda (Pasal 29 - 37)",
        articles: [
          {
            id: "uu-1-1974-p29",
            pasal: "Pasal 29",
            text: "(1) Pada waktu atau sebelum perkawinan dilangsungkan, kedua pihak atas persetujuan bersama dapat mengajukan perjanjian tertulis yang disahkan oleh pegawai pencatat perkawinan, setelah mana isinya berlaku terhadap pihak ketiga.",
            summary: "Legalitas perjanjian perkawinan (prenuptial/postnuptial agreement) yang disahkan oleh KUA/Pencatat Nikah."
          },
          {
            id: "uu-1-1974-p35",
            pasal: "Pasal 35",
            text: "(1) Harta benda yang diperoleh selama perkawinan menjadi harta bersama.\n(2) Harta bawaan dari masing-masing suami dan isteri dan harta benda yang diperoleh masing-masing sebagai hadiah atau warisan, adalah di bawah penguasaan masing-masing.",
            summary: "Pembedaan antara Harta Bersama (Gono-gini) yang didapat saat menikah, dengan Harta Bawaan/Warisan/Hadiah."
          }
        ]
      }
    ]
  },
  {
    title: "Kompilasi Hukum Islam (KHI) di Indonesia",
    abbreviation: "KHI",
    description: "Pedoman hukum materiil bagi lingkungan Peradilan Agama Islam di Indonesia yang mencakup Hukum Perkawinan (Buku I), Kewarisan (Buku II), dan Wakaf (Buku III).",
    sections: [
      {
        title: "Ketentuan Umum & Rukun Perkawinan (Pasal 1 - 29)",
        articles: [
          {
            id: "khi-p2",
            pasal: "Pasal 2",
            text: "Perkawinan menurut hukum Islam adalah pernikahan, yaitu akad yang sangat kuat atau mitssaqan ghalidzan untuk mentaati perintah Allah dan melaksanakannya merupakan ibadah.",
            summary: "Perkawinan sebagai ikatan sakral (mitsaqan ghalidzan) dan sarana ibadah."
          },
          {
            id: "khi-p14",
            pasal: "Pasal 14",
            text: "Untuk melaksanakan perkawinan harus ada:\na. Calon Suami;\nb. Calon Isteri;\nc. Wali nikah;\nd. Dua orang saksi; dan\ne. Ijab dan Kabul.",
            summary: "Rukun Nikah dalam Islam: Calon suami, calon istri, Wali nikah, Dua orang saksi laki-laki muslim, dan Ijab Kabul."
          },
          {
            id: "khi-p19",
            pasal: "Pasal 19",
            text: "Wali nikah dalam perkawinan merupakan rukun yang harus dipenuhi bagi calon mempelai wanita yang bertindak untuk menikahkannya.",
            summary: "Pentingnya kedudukan Wali Nikah bagi keabsahan pernikahan mempelai wanita."
          },
          {
            id: "khi-p20",
            pasal: "Pasal 20",
            text: "(1) Yang bertindak sebagai wali nikah ialah seorang laki-laki yang memenuhi syarat hukum Islam yakni muslim, aqil dan baligh.\n(2) Wali nikah terdiri dari: a. Wali nasab; b. Wali hakim.",
            summary: "Syarat umum Wali Nikah (Laki-laki, Muslim, Berakal, Baligh) dan pengelompokan wali menjadi Nasab dan Hakim."
          },
          {
            id: "khi-p21",
            pasal: "Pasal 21",
            text: "Urutan kedudukan Wali Nasab:\n1. Kelompok kerabat laki-laki garis lurus keatas: ayah, kakek dari ayah, dst.\n2. Kelompok saudara laki-laki kandung/seayah & keturunan laki-laki mereka.\n3. Kelompok paman (saudara laki-laki kandung/seayah dari ayah) & keturunan laki-laki mereka.\n4. Kelompok saudara laki-laki kandung/seayah kakek & keturunan laki-laki mereka.",
            summary: "Hierarki urutan Wali Nasab. Wali yang lebih dekat derajatnya harus didahulukan, jika tidak, nikah tidak sah tanpa pergeseran yang legal."
          },
          {
            id: "khi-p23",
            pasal: "Pasal 23",
            text: "(1) Wali hakim baru dapat bertindak apabila wali nasab tidak ada, tidak mungkin dihadirkannya, gaib, adlal (enggan/membangkang).\n(2) Dalam hal wali adlal/enggan, wali hakim bertindak setelah ada Putusan Pengadilan Agama.",
            summary: "Ketentuan peralihan ke Wali Hakim jika wali nasab tidak ada atau adlal (enggan), memerlukan penetapan Pengadilan Agama jika adlal."
          }
        ]
      },
      {
        title: "Kawin Hamil & Poligami (Pasal 53 - 59)",
        articles: [
          {
            id: "khi-p53",
            pasal: "Pasal 53",
            text: "(1) Seorang wanita hamil di luar nikah, dapat dikawinkan dengan pria yang menghamilinya.\n(2) Perkawinan dapat dilangsungkan tanpa menunggu kelahiran anaknya.\n(3) Tidak diperlukan perkawinan ulang setelah anak yang dikandung lahir.",
            summary: "Aturan kawin hamil: sah menikah dengan pria yang menghamili, tanpa menunggu kelahiran dan tidak perlu nikah ulang."
          }
        ]
      },
      {
        title: "Kewarisan (Buku II Pasal 171 - 180)",
        articles: [
          {
            id: "khi-p171",
            pasal: "Pasal 171",
            text: "b. Pewaris adalah orang yang pada saat meninggalnya beragama Islam, meninggalkan ahli waris dan harta peninggalan.\nc. Ahli waris adalah orang yang mempunyai hubungan darah atau perkawinan dengan pewaris, beragama Islam dan tidak terhalang menjadi ahli waris.",
            summary: "Definisi Pewaris dan Ahli Waris yang disyaratkan beragama Islam."
          },
          {
            id: "khi-p174",
            pasal: "Pasal 174",
            text: "(1) Kelompok Ahli Waris:\na. Hubungan darah:\n- Laki-laki: ayah, anak laki-laki, saudara laki-laki, paman, kakek.\n- Perempuan: ibu, anak perempuan, saudara perempuan, nenek.\nb. Hubungan perkawinan: duda atau janda.\n(2) Apabila semua ahli waris ada, yang berhak hanya: anak, ayah, ibu, janda/duda.",
            summary: "Penggolongan ahli waris dan penentuan Ahli Waris Utama yang menutup (menghijab) kerabat jauh."
          },
          {
            id: "khi-p176",
            pasal: "Pasal 176",
            text: "Anak perempuan:\n- Bila hanya seorang mendapat 1/2 (separoh) bagian.\n- Bila 2 orang atau lebih mendapat 2/3 bagian bersama-sama.\n- Jika bersama anak laki-laki, bagian laki-laki berbanding perempuan adalah 2:1.",
            summary: "Aturan bagian waris anak perempuan dan perbandingan bagian anak laki-laki & perempuan (2:1)."
          },
          {
            id: "khi-p177",
            pasal: "Pasal 177",
            text: "Ayah mendapat 1/3 bagian bila pewaris tidak meninggalkan anak. Bila ada anak, ayah mendapat 1/6 bagian.",
            summary: "Bagian waris ayah kandung: 1/3 (jika tanpa anak) atau 1/6 (jika ada anak)."
          },
          {
            id: "khi-p178",
            pasal: "Pasal 178",
            text: "(1) Ibu mendapat 1/6 bagian bila ada anak atau dua saudara atau lebih. Bila tidak ada anak atau saudara, mendapat 1/3 bagian.\n(2) Ibu mendapat 1/3 dari sisa sesudah diambil janda/duda bila bersama ayah.",
            summary: "Bagian waris ibu kandung: 1/6 (jika ada anak/saudara) atau 1/3 (jika tidak ada)."
          },
          {
            id: "khi-p179",
            pasal: "Pasal 179",
            text: "Duda mendapat 1/2 bagian bila pewaris tidak meninggalkan anak, dan mendapat 1/4 bagian bila ada anak.",
            summary: "Bagian waris suami (duda): 1/2 (tanpa anak) atau 1/4 (ada anak)."
          },
          {
            id: "khi-p180",
            pasal: "Pasal 180",
            text: "Janda mendapat 1/4 bagian bila pewaris tidak meninggalkan anak, dan mendapat 1/8 bagian bila ada anak.",
            summary: "Bagian waris istri (janda): 1/4 (tanpa anak) atau 1/8 (ada anak)."
          }
        ]
      }
    ]
  },
  {
    title: "PMA Nomor 24 Tahun 2024 tentang Organisasi & Tata Kerja KUA",
    abbreviation: "PMA 24/2024",
    description: "Peraturan Kementerian Agama terbaru yang mengatur struktur, kedudukan, tugas, dan 9 fungsi utama Kantor Urusan Agama (KUA) sebagai Unit Pelaksana Teknis.",
    sections: [
      {
        title: "Tugas & Fungsi KUA (Pasal 1 - 5)",
        articles: [
          {
            id: "pma-p2",
            pasal: "Pasal 2",
            text: "(1) KUA berada di bawah dan bertanggung jawab kepada Direktur Jenderal (Bimas Islam) serta secara fungsional dibina oleh direktorat bina KUA.\n(3) KUA dipimpin oleh seorang Kepala.",
            summary: "Kedudukan administratif KUA di bawah naungan Dirjen Bimas Islam Kemenag RI."
          },
          {
            id: "pma-p3",
            pasal: "Pasal 3",
            text: "KUA mempunyai tugas melaksanakan layanan bimbingan masyarakat Islam.",
            summary: "Tugas pokok KUA untuk melayani bimbingan masyarakat Islam."
          },
          {
            id: "pma-p4",
            pasal: "Pasal 4",
            text: "Dalam melaksanakan tugas, KUA menyelenggarakan fungsi:\na. pelayanan, pengawasan, pencatatan pernikahan, dan pelaporan nikah dan rujuk;\nb. pelayanan bimbingan perkawinan dan keluarga sakinah;\nc. pelayanan bimbingan kemasjidan;\nd. pelayanan konsultasi syariah;\ne. pelayanan bimbingan dan penerangan agama Islam;\nf. pelayanan bimbingan zakat dan wakaf;\ng. pengelolaan data dan pemanfaatan informasi keagamaan; dan\nh. pelaksanaan ketatausahaan dan kerumahtanggaan KUA.",
            summary: "Sembilan (9) fungsi utama KUA modern. Tidak hanya urusan nikah, tapi juga bimbingan keluarga, masjid, syariah, zakat, wakaf, dan data keagamaan."
          }
        ]
      }
    ]
  }
];
