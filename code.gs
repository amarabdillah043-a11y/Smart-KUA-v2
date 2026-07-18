/**
 * Smart KUA - Google Apps Script Backend
 * Portal Konsultasi Hukum Perkawinan Islam, Kalkulator Waris KHI, & Direktori KUA
 */

function doGet(e) {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Smart KUA Banjarbaru')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Returns the directory of KUA in Kota Banjarbaru
 */
function getKuaDirectory() {
  return [
    {
      id: "cempaka",
      name: "KUA Kecamatan Cempaka",
      address: "Jl. H. Mistar Cokrokusumo No. 58, Kelurahan Cempaka, Kecamatan Cempaka, Kota Banjarbaru, Kalimantan Selatan 70732.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)"
    },
    {
      id: "liang-anggang",
      name: "KUA Kecamatan Liang Anggang",
      address: "Kelurahan Landasan Ulin Barat, Kecamatan Liang Anggang, Kota Banjarbaru, Kalimantan Selatan 70723.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)"
    },
    {
      id: "landasan-ulin",
      name: "KUA Kecamatan Landasan Ulin",
      address: "Jl. Trikora No. 195, Kelurahan Guntung Manggis, Kecamatan Landasan Ulin, Kota Banjarbaru, Kalimantan Selatan 70721.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)"
    },
    {
      id: "banjarbaru-utara",
      name: "KUA Kecamatan Banjarbaru Utara",
      address: "Jl. Melati, Kelurahan Komet, Kecamatan Banjarbaru Utara, Kota Banjarbaru, Kalimantan Selatan 70714.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)"
    },
    {
      id: "banjarbaru-selatan",
      name: "KUA Kecamatan Banjarbaru Selatan",
      address: "Jl. Kerinci No. 19, Kelurahan Guntung Manggis, Kecamatan Landasan Ulin (wilayah kerja KUA Banjarbaru Selatan), Kota Banjarbaru, Kalimantan Selatan 70714.",
      phone: "0811-5555-xxx (Hubungi Kemenag Banjarbaru)",
      schedule: "Senin - Kamis (07.30 - 16.00), Jumat (07.30 - 16.30)"
    }
  ];
}

/**
 * Server-side calculation of inheritance share (Faraid) according to Kompilasi Hukum Islam (KHI)
 */
function calculateWarisServer(data) {
  var totalHarta = parseFloat(data.totalHarta) || 0;
  var deceasedGender = data.deceasedGender; // "pria" or "wanita"
  var hasSuami = data.hasSuami;
  var hasIstri = data.hasIstri;
  var numIstri = parseInt(data.numIstri) || 1;
  var numAnakLaki = parseInt(data.numAnakLaki) || 0;
  var numAnakPerempuan = parseInt(data.numAnakPerempuan) || 0;
  var hasAyah = data.hasAyah;
  var hasIbu = data.hasIbu;

  var results = [];
  var explain = [];

  if (totalHarta <= 0) {
    return { results: [], explain: ["Nominal harta tidak valid."] };
  }

  var hasChildren = (numAnakLaki > 0 || numAnakPerempuan > 0);
  
  var shareSuami = 0;
  var shareIstri = 0;
  var shareIbu = 0;
  var shareAyah = 0;

  // Suami / Istri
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
      explain.push("Istri (Janda) mendapat total 1/8 bagian karena pewaris meninggalkan anak (KHI Pasal 180).");
    } else {
      shareIstri = 1 / 4;
      explain.push("Istri (Janda) mendapat total 1/4 bagian karena pewaris tidak meninggalkan anak (KHI Pasal 180).");
    }
  }

  // Ibu
  if (hasIbu) {
    if (hasChildren) {
      shareIbu = 1 / 6;
      explain.push("Ibu mendapat 1/6 bagian karena pewaris meninggalkan anak (KHI Pasal 178).");
    } else {
      shareIbu = 1 / 3;
      explain.push("Ibu mendapat 1/3 bagian karena pewaris tidak meninggalkan anak (KHI Pasal 178).");
    }
  }

  // Ayah
  if (hasAyah) {
    if (hasChildren) {
      shareAyah = 1 / 6;
      explain.push("Ayah mendapat 1/6 bagian karena pewaris meninggalkan anak (KHI Pasal 177).");
    }
  }

  // AUL adjustment if total fixed exceeds 1
  var sumFixed = shareSuami + shareIstri + shareIbu + shareAyah;
  if (sumFixed > 1 && !hasChildren) {
    var factor = 1 / sumFixed;
    if (hasSuami) shareSuami *= factor;
    if (hasIstri) shareIstri *= factor;
    if (hasIbu) shareIbu *= factor;
    if (hasAyah) shareAyah *= factor;
    explain.push("Terjadi kondisi AUL (total bagian pasti melebihi 100%). Porsi disesuaikan secara proporsional.");
  }

  // Remaining share for children/Asabah
  var sisaShare = 1 - (shareSuami + shareIstri + shareIbu + (hasChildren ? shareAyah : 0));
  if (sisaShare < 0) sisaShare = 0;

  // Add results for primary heirs
  if (deceasedGender === "wanita" && hasSuami && shareSuami > 0) {
    results.push({ heir: "Suami (Duda)", portion: (shareSuami * 100).toFixed(1) + "%", amount: totalHarta * shareSuami });
  }
  if (deceasedGender === "pria" && hasIstri && shareIstri > 0) {
    var totalIstriAmount = totalHarta * shareIstri;
    if (numIstri === 1) {
      results.push({ heir: "Istri (Janda)", portion: (shareIstri * 100).toFixed(1) + "%", amount: totalIstriAmount });
    } else {
      for (var i = 1; i <= numIstri; i++) {
        results.push({ heir: "Istri Ke-" + i, portion: ((shareIstri / numIstri) * 100).toFixed(1) + "%", amount: totalIstriAmount / numIstri });
      }
    }
  }
  if (hasIbu && shareIbu > 0) {
    results.push({ heir: "Ibu Kandung", portion: (shareIbu * 100).toFixed(1) + "%", amount: totalHarta * shareIbu });
  }
  if (hasAyah) {
    if (hasChildren) {
      results.push({ heir: "Ayah Kandung", portion: (shareAyah * 100).toFixed(1) + "%", amount: totalHarta * shareAyah });
    } else {
      var ayahAsabahShare = sisaShare;
      if (ayahAsabahShare > 0) {
        results.push({ heir: "Ayah Kandung (Sisa/Ashabah)", portion: (ayahAsabahShare * 100).toFixed(1) + "%", amount: totalHarta * ayahAsabahShare });
        explain.push("Ayah mendapat seluruh sisa sebagai Ashabah karena tidak ada keturunan.");
        sisaShare = 0;
      }
    }
  }

  // Children distribution
  if (hasChildren && sisaShare > 0) {
    explain.push("Sisa warisan sebesar " + (sisaShare * 100).toFixed(1) + "% dibagikan kepada anak sebagai Ashabah (KHI Pasal 176).");
    if (numAnakLaki > 0 && numAnakPerempuan === 0) {
      var perBoy = sisaShare / numAnakLaki;
      for (var b = 1; b <= numAnakLaki; b++) {
        results.push({ heir: "Anak Laki-Laki " + b, portion: (perBoy * 100).toFixed(1) + "%", amount: totalHarta * perBoy });
      }
    } else if (numAnakLaki === 0 && numAnakPerempuan > 0) {
      var perGirl = sisaShare / numAnakPerempuan;
      for (var g = 1; g <= numAnakPerempuan; g++) {
        results.push({ heir: "Anak Perempuan " + g, portion: (perGirl * 100).toFixed(1) + "%", amount: totalHarta * perGirl });
      }
    } else {
      var totalUnits = (numAnakLaki * 2) + (numAnakPerempuan * 1);
      var unitShare = sisaShare / totalUnits;
      for (var b = 1; b <= numAnakLaki; b++) {
        results.push({ heir: "Anak Laki-Laki " + b, portion: ((unitShare * 2) * 100).toFixed(1) + "%", amount: totalHarta * (unitShare * 2) });
      }
      for (var g = 1; g <= numAnakPerempuan; g++) {
        results.push({ heir: "Anak Perempuan " + g, portion: (unitShare * 100).toFixed(1) + "%", amount: totalHarta * unitShare });
      }
      explain.push("Rasio pembagian anak laki-laki dan perempuan adalah 2:1 sesuai ketentuan syariah.");
    }
  }

  return {
    results: results,
    explain: explain
  };
}

/**
 * Optional: Saves simulated registrations into a Google Sheet
 * To use this, bind the script to a Google Sheet and ensure sheet is named "Pendaftaran"
 */
function submitPendaftaranToSheet(data) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Pendaftaran");
    if (!sheet) {
      // Create sheet if it does not exist
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Pendaftaran");
      sheet.appendRow(["Tanggal", "Nama Pengirim", "Email", "Pilihan KUA", "Catatan"]);
    }
    sheet.appendRow([
      new Date(),
      data.nama || "Anonim",
      data.email || "-",
      data.kua || "-",
      data.catatan || "-"
    ]);
    return { success: true, message: "Data pendaftaran berhasil disimpan ke Google Sheet!" };
  } catch (err) {
    return { success: false, message: "Penyimpanan lokal sukses (Hubungkan script ke Spreadsheet untuk menyimpan data secara otomatis)." };
  }
}
